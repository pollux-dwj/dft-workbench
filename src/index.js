/**
 * 轻量 DFT 研究台 v2 — host side.
 *
 * Owns the durable workbench state and all privileged operations:
 *   - read-only HPC snapshot over a configured local SSH alias
 *   - pure domain validation (src/domain.js) for every ledger mutation
 *   - explicit sbatch / scancel actions, only after a UI confirmation
 *   - a small same-origin HTTP API consumed by the sidebar page
 *
 * No demo data is generated here. When the cluster is unreachable the last good
 * snapshot is kept and the UI is told it is stale.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import {
  emptyState,
  markSyncFailure,
  mergeSync,
  reduceAction,
  summarizeWorkbench,
} from './src/domain.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.DFT_BENCH_DATA_DIR || path.join(ROOT, 'data');
const STATE_PATH = path.join(DATA_DIR, 'workbench-state.json');
const SCRIPT_PATH = path.join(ROOT, 'remote', 'collect_snapshot.py');
const SSH_BIN = process.env.DFT_BENCH_SSH || (existsSync('C:\\Windows\\System32\\OpenSSH\\ssh.exe')
  ? 'C:\\Windows\\System32\\OpenSSH\\ssh.exe'
  : 'ssh');
const SSH_ALIAS = process.env.DFT_BENCH_SSH_HOST || '';
const ALLOWED_WORKDIR_ROOT = normalizeWorkdirRoot(process.env.DFT_BENCH_ALLOWED_WORKDIR_ROOT || '');
const API_PREFIX = '/dft-bench-api';
const MAX_BODY = 1024 * 1024;
const COLLECTOR_ENV_NAMES = [
  'DFT_BENCH_REMOTE_ROOT',
  'DFT_BENCH_REMOTE_USER',
  'DFT_BENCH_OPS_DIR',
  'DFT_BENCH_STATE_FILE',
];

function nowIso() { return new Date().toISOString(); }

function normalizeWorkdirRoot(value) {
  const root = String(value || '').trim().replace(/\\/g, '/');
  if (!root) return '';
  const trimmed = root.replace(/\/+$/, '');
  return `${trimmed}/`;
}

/**
 * Forward deployment-specific collector settings through the SSH stdin script.
 * The remote side may also set these variables itself; non-empty host values win.
 */
function buildCollectorScript(script) {
  const assignments = COLLECTOR_ENV_NAMES
    .map((name) => [name, process.env[name]])
    .filter(([, value]) => typeof value === 'string' && value.length > 0);
  if (!assignments.length) return script;
  const marker = 'COLLECTOR_VERSION = "1.0.0"';
  if (!script.includes(marker)) {
    throw Object.assign(new Error('远端采集脚本缺少版本标记，无法注入配置'), { code: 'COLLECTOR_CONFIG_MARKER_MISSING' });
  }
  const lines = assignments.map(([name, value]) => `os.environ[${JSON.stringify(name)}] = ${JSON.stringify(value)}`);
  return script.replace(marker, `${marker}\n${lines.join('\n')}`);
}

function readJsonBody(req, limit = MAX_BODY) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(Object.assign(new Error('请求体过大'), { statusCode: 413, code: 'BODY_TOO_LARGE' }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) { resolve({}); return; }
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text.trim() ? JSON.parse(text) : {});
      } catch {
        reject(Object.assign(new Error('请求体不是合法 JSON'), { statusCode: 400, code: 'INVALID_JSON' }));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  if (res.writableEnded) return;
  res.statusCode = statusCode;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.setHeader('x-content-type-options', 'nosniff');
  res.end(JSON.stringify(payload));
}

function publicError(error) {
  return {
    code: error && error.code ? String(error.code) : 'INTERNAL_ERROR',
    message: error && error.message ? String(error.message) : '操作失败',
  };
}

function loadState() {
  try {
    if (existsSync(STATE_PATH)) {
      const parsed = JSON.parse(readFileSync(STATE_PATH, 'utf8'));
      if (parsed && parsed.schema === 2) return parsed;
    }
  } catch (error) {
    console.error('[dft-bench] failed to read state, starting fresh:', error && error.message);
  }
  return emptyState(Date.now());
}

function saveState(state) {
  mkdirSync(DATA_DIR, { recursive: true });
  const temp = `${STATE_PATH}.tmp`;
  writeFileSync(temp, `${JSON.stringify(state, null, 2)}\n`, 'utf8');
  renameSync(temp, STATE_PATH);
}

function parseJsonLoose(text) {
  const cleaned = String(text || '').replace(/^\uFEFF/, '').trim();
  if (!cleaned) throw new Error('SSH 没有返回数据');
  try { return JSON.parse(cleaned); } catch { /* try to locate the JSON document */ }
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start >= 0 && end > start) {
    return JSON.parse(cleaned.slice(start, end + 1));
  }
  throw new Error(`SSH 返回内容不是 JSON：${cleaned.slice(0, 240)}`);
}

function runSshScript(script, { timeoutMs = 75000, maxBytes = 12 * 1024 * 1024 } = {}) {
  return new Promise((resolve, reject) => {
    if (!SSH_ALIAS) {
      reject(Object.assign(new Error('未配置 DFT_BENCH_SSH_HOST（SSH 别名）；请先在 DSH 启动环境中设置'), { code: 'SSH_HOST_NOT_CONFIGURED' }));
      return;
    }
    let finished = false;
    const child = spawn(SSH_BIN, [
      '-o', 'BatchMode=yes',
      '-o', 'ConnectTimeout=8',
      '-o', 'ServerAliveInterval=10',
      '-o', 'ServerAliveCountMax=2',
      SSH_ALIAS,
      'python -',
    ], { windowsHide: true, env: process.env });

    const out = [];
    const err = [];
    let outSize = 0;
    let errSize = 0;
    const timer = setTimeout(() => {
      if (finished) return;
      finished = true;
      try { child.kill(); } catch { /* ignore */ }
      reject(Object.assign(new Error(`SSH 读取超时（${Math.round(timeoutMs / 1000)} 秒）`), { code: 'SSH_TIMEOUT' }));
    }, timeoutMs);

    child.on('error', (error) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      reject(Object.assign(new Error(`无法启动 ssh（${SSH_BIN}）：${error.message}`), { code: 'SSH_SPAWN_FAILED' }));
    });
    child.stdout.on('data', (chunk) => {
      outSize += chunk.length;
      if (outSize > maxBytes) {
        if (!finished) {
          finished = true;
          clearTimeout(timer);
          try { child.kill(); } catch { /* ignore */ }
          reject(Object.assign(new Error('SSH 返回数据超过上限'), { code: 'SSH_OUTPUT_TOO_LARGE' }));
        }
        return;
      }
      out.push(chunk);
    });
    child.stderr.on('data', (chunk) => {
      if (errSize < 65536) { err.push(chunk); errSize += chunk.length; }
    });
    child.on('close', (code) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      const stdout = Buffer.concat(out).toString('utf8');
      const stderr = Buffer.concat(err).toString('utf8').trim();
      if (code !== 0) {
        reject(Object.assign(new Error(`SSH 命令退出码 ${code}${stderr ? `：${stderr.slice(0, 500)}` : ''}`), { code: 'SSH_EXIT', stderr }));
        return;
      }
      resolve({ stdout, stderr });
    });
    child.stdin.on('error', () => { /* the connection may close early; close handler reports it */ });
    child.stdin.end(script, 'utf8');
  });
}

function decodeRemoteDate(value) {
  const s = String(value || '').trim();
  if (!s || s === 'Unknown' || s === 'None' || s === 'N/A') return null;
  const normalized = /T/.test(s) ? s : s.replace(' ', 'T');
  const withZone = /(?:[zZ]|[+-]\d\d:?\d\d)$/.test(normalized) ? normalized : `${normalized}+08:00`;
  const ms = Date.parse(withZone);
  return Number.isFinite(ms) ? ms : null;
}

function normalizeSlurmState(rawState) {
  const first = String(rawState || 'UNKNOWN').trim().toUpperCase().split(/\s+/)[0] || 'UNKNOWN';
  if (first === 'CANCELLED' || first === 'CANCELLED+') return 'CANCELLED';
  if (first === 'OUT_OF_MEMORY') return 'OUT_OF_MEMORY';
  if (first === 'NODE_FAIL') return 'NODE_FAIL';
  return first;
}

/**
 * Resolve final sacct rows for jobs that were running in the previous ledger
 * but have left squeue between two observations. Missing data is reported as
 * missing by mergeSync, never guessed.
 */
async function fetchEndedJobs(ids) {
  const clean = Array.from(new Set(ids.map((id) => String(id || '').trim()).filter((id) => /^\d+$/.test(id))));
  if (!clean.length) return [];
  const script = [
    '# -*- coding: utf-8 -*-',
    'import json, subprocess',
    'ids = ' + JSON.stringify(clean),
    "cmd = ['sacct', '-X', '-n', '-P', '-j', ','.join(ids), '--format=JobIDRaw,JobName,State,ExitCode,ElapsedRaw,Start,End,AllocCPUS,Partition']",
    'out = ""',
    'try:',
    "    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)",
    '    so, se = p.communicate()',
    '    out = so.decode("utf-8", "replace") if hasattr(so, "decode") else so',
    'except Exception:',
    '    out = ""',
    'rows = []',
    'for line in out.splitlines():',
    "    parts = line.split('|')",
    '    if len(parts) < 9: continue',
    '    jid = parts[0].strip()',
    "    if '.' in jid: continue",
    '    merged = []',
    '    i = 0',
    '    while i < len(parts):',
    "        if parts[i].endswith('+') and i + 1 < len(parts):",
    '            merged.append(parts[i] + parts[i + 1])',
    '            i += 2',
    '        else:',
    '            merged.append(parts[i])',
    '            i += 1',
    '    if len(merged) < 9: continue',
    '    rows.append({jobId: merged[0].strip(), name: merged[1].strip(), stateRaw: merged[2].strip(), exitCode: merged[3].strip(), elapsedRaw: merged[4].strip(), start: merged[5].strip(), end: merged[6].strip(), cores: merged[7].strip(), partition: merged[8].strip()})',
    'print(json.dumps({"rows": rows}))',
  ].join('\n');
  try {
    const { stdout } = await runSshScript(script, { timeoutMs: 25000, maxBytes: 512 * 1024 });
    const parsed = parseJsonLoose(stdout);
    return (parsed.rows || []).map((row) => {
      const elapsed = Number(row.elapsedRaw);
      return {
        jobId: row.jobId,
        name: row.name,
        state: normalizeSlurmState(row.stateRaw),
        exitCode: row.exitCode,
        startAtMs: decodeRemoteDate(row.start),
        endAtMs: decodeRemoteDate(row.end),
        elapsedSeconds: Number.isFinite(elapsed) ? elapsed : null,
        cores: Number(row.cores) || undefined,
        partition: row.partition || undefined,
      };
    });
  } catch (error) {
    console.error('[dft-bench] sacct ended lookup failed (non-fatal):', error && error.message);
    return [];
  }
}

function validateWorkdir(workdir) {
  const value = String(workdir || '').trim();
  if (!ALLOWED_WORKDIR_ROOT) {
    throw Object.assign(new Error('未配置 DFT_BENCH_ALLOWED_WORKDIR_ROOT；请先设置允许提交作业的 HPC 目录根路径'), { code: 'WORKDIR_ROOT_NOT_CONFIGURED' });
  }
  if (!value) throw Object.assign(new Error('该计划没有填写作业目录，只能作为草案'), { code: 'MISSING_WORKDIR' });
  if (/[\r\n\u0000]/.test(value)) throw Object.assign(new Error('作业目录包含非法字符'), { code: 'INVALID_WORKDIR' });
  if (!value.startsWith(ALLOWED_WORKDIR_ROOT) || value.includes('..')) {
    throw Object.assign(new Error(`作业目录必须位于 ${ALLOWED_WORKDIR_ROOT}`), { code: 'INVALID_WORKDIR' });
  }
  return value.replace(/\/+$/, '');
}

function remoteJobScript(command, jobId, workdir) {
  const lines = [
    '# -*- coding: utf-8 -*-',
    'import json, subprocess',
    'try:',
  ];
  if (command === 'scancel') {
    lines.push(`    cmd = ['scancel', ${JSON.stringify(String(jobId))}]`);
    lines.push('    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)');
    lines.push('    so, se = p.communicate()');
    lines.push("    out = (so + se)");
    lines.push("    out = out.decode('utf-8', 'replace') if hasattr(out, 'decode') else out");
    lines.push("    print(json.dumps({'ok': p.returncode == 0, 'returncode': p.returncode, 'output': out[:4000]}))");
  } else {
    lines.push(`    cmd = ['sbatch', ${command === 'preview' ? "'--test-only', 'submit.slurm'" : "'submit.slurm'"}]`);
    lines.push(`    p = subprocess.Popen(cmd, cwd=${JSON.stringify(workdir)}, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)`);
    lines.push('    so, se = p.communicate()');
    lines.push("    out = so.decode('utf-8', 'replace') if hasattr(so, 'decode') else so");
    lines.push("    print(json.dumps({'ok': p.returncode == 0, 'returncode': p.returncode, 'output': out[:6000]}))");
  }
  lines.push('except Exception as e:');
  lines.push("    print(json.dumps({'ok': False, 'returncode': -1, 'output': str(e)}))");
  return lines.join('\n');
}

function nextStateRevision() { return Number(state.revision) || 0; }

let state = loadState();
let syncPromise = null;
let lastSyncStartedAt = 0;

async function syncNow() {
  if (syncPromise) return syncPromise;
  if (!existsSync(SCRIPT_PATH)) {
    throw Object.assign(new Error(`缺少远端采集脚本：${SCRIPT_PATH}`), { code: 'COLLECTOR_MISSING' });
  }
  syncPromise = (async () => {
    lastSyncStartedAt = Date.now();
    try {
      const script = buildCollectorScript(readFileSync(SCRIPT_PATH, 'utf8'));
      const { stdout, stderr } = await runSshScript(script, { timeoutMs: 85000, maxBytes: 10 * 1024 * 1024 });
      const remote = parseJsonLoose(stdout);
      if (!remote || remote.ok === false) {
        throw Object.assign(new Error((remote && (remote.error || remote.message)) || '远端采集失败'), { code: 'REMOTE_COLLECTOR_FAILED' });
      }
      if (!Array.isArray(remote.jobs)) throw Object.assign(new Error('远端采集结果缺少 jobs 数组'), { code: 'REMOTE_BAD_PAYLOAD' });
      const incomingIds = new Set(remote.jobs.map((j) => String(j.jobId || j.id || '')));
      const vanished = state.tasks
        .filter((t) => ['running', 'pending'].includes(t.lifecycle?.status) && !incomingIds.has(String(t.id)))
        .map((t) => t.id);
      let ended = Array.isArray(remote.ended) ? remote.ended.slice() : [];
      if (vanished.length) {
        const fetched = await fetchEndedJobs(vanished);
        const have = new Set(ended.map((e) => String(e.jobId || e.id || '')));
        for (const row of fetched) if (!have.has(String(row.jobId))) ended.push(row);
      }
      const merged = mergeSync(state, { ...remote, ended }, Date.now());
      state = merged;
      saveState(state);
      if (stderr) console.error('[dft-bench] collector stderr:', stderr.slice(0, 1200));
      return state;
    } catch (error) {
      state = markSyncFailure(state, error && error.message ? error.message : '同步失败', Date.now());
      saveState(state);
      throw error;
    } finally {
      syncPromise = null;
    }
  })();
  return syncPromise;
}

function appendSubmissionAudit(action, detail, ok = true) {
  state.audit = Array.isArray(state.audit) ? state.audit.slice(-59) : [];
  state.audit.push({
    id: `A-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    at: nowIso(), action, ok, detail: String(detail || '').slice(0, 300),
  });
  state.updatedAt = nowIso();
  state.revision = (Number(state.revision) || 0) + 1;
}

async function handleJobAction(body) {
  const op = String(body?.op || '');
  const planId = String(body?.planId || '');
  const jobId = String(body?.jobId || '');
  if (op === 'preview-submit') {
    const plan = state.plans.find((p) => p.id === planId);
    if (!plan) throw Object.assign(new Error('找不到该待投递计划'), { code: 'PLAN_NOT_FOUND' });
    const workdir = validateWorkdir(plan.workdir);
    const result = parseJsonLoose((await runSshScript(remoteJobScript('preview', '', workdir), { timeoutMs: 35000, maxBytes: 256 * 1024 })).stdout);
    return { ok: Boolean(result.ok), output: String(result.output || '').slice(0, 6000), command: `cd ${workdir} && sbatch --test-only submit.slurm`, preview: true };
  }
  if (op === 'submit-plan') {
    if (body?.confirm !== true) throw Object.assign(new Error('投递前必须由用户在确认框确认'), { code: 'CONFIRM_REQUIRED' });
    const plan = state.plans.find((p) => p.id === planId);
    if (!plan) throw Object.assign(new Error('找不到该待投递计划'), { code: 'PLAN_NOT_FOUND' });
    if ((plan.status || 'pending') !== 'pending') throw Object.assign(new Error('该计划已投递或已关闭'), { code: 'PLAN_NOT_PENDING' });
    const workdir = validateWorkdir(plan.workdir);
    const result = parseJsonLoose((await runSshScript(remoteJobScript('submit', '', workdir), { timeoutMs: 45000, maxBytes: 256 * 1024 })).stdout);
    const output = String(result.output || '').slice(0, 6000);
    if (!result.ok) throw Object.assign(new Error(`sbatch 失败：${output || '未知错误'}`), { code: 'SBATCH_FAILED' });
    const match = /Submitted batch job\s+(\d+)/i.exec(output);
    const slurmJobId = match ? match[1] : '';
    state = reduceAction(state, 'plan.markSubmitted', { id: plan.id, slurmJobId, message: output }, Date.now());
    saveState(state);
    return { ok: true, output, slurmJobId, command: `cd ${workdir} && sbatch submit.slurm`, state };
  }
  if (op === 'cancel-job') {
    if (body?.confirm !== true) throw Object.assign(new Error('取消前必须由用户确认'), { code: 'CONFIRM_REQUIRED' });
    if (!/^\d+$/.test(jobId)) throw Object.assign(new Error('作业编号无效'), { code: 'INVALID_JOB_ID' });
    const task = state.tasks.find((t) => t.id === jobId);
    if (!task) throw Object.assign(new Error('找不到该作业'), { code: 'TASK_NOT_FOUND' });
    if (!['running', 'pending'].includes(task.lifecycle?.status)) throw Object.assign(new Error('该作业已不在运行或排队中'), { code: 'TASK_NOT_ACTIVE' });
    const result = parseJsonLoose((await runSshScript(remoteJobScript('scancel', jobId, ''), { timeoutMs: 30000, maxBytes: 256 * 1024 })).stdout);
    const output = String(result.output || '').slice(0, 3000);
    if (!result.ok) throw Object.assign(new Error(`scancel 失败：${output || '未知错误'}`), { code: 'SCANCEL_FAILED' });
    appendSubmissionAudit('job.cancel', `${jobId} ${task.job?.name || ''} via scancel`);
    saveState(state);
    return { ok: true, output, message: `已向 Slurm 发送 scancel ${jobId}。正在运行阶段的进度可能丢失；请同步确认状态。`, state };
  }
  throw Object.assign(new Error(`不支持的操作：${op}`), { code: 'UNKNOWN_JOB_OP' });
}

/** Wait for the DSH web server so the API route is registered on every load. */
export const inject = ['webServer'];

export function apply(ctx) {
  const webServer = ctx && ctx.webServer;
  if (!webServer || typeof webServer.register !== 'function') {
    console.error('[dft-bench] webServer unavailable; workbench API not registered');
    return;
  }
  const off = webServer.register({
    kind: 'prefix',
    path: API_PREFIX,
    auth: 'required',
    handler: async (req, res) => {
      const pathname = new URL(req.url || '/', 'http://localhost').pathname.replace(/\/+$/, '') || '/';
      const route = pathname.startsWith(API_PREFIX) ? pathname.slice(API_PREFIX.length) || '/' : pathname;
      try {
        if (req.method === 'GET' && route === '/ping') {
          sendJson(res, 200, { ok: true, service: 'dft-bench', version: 2, host: SSH_ALIAS, now: nowIso(), stateBytes: existsSync(STATE_PATH) ? readFileSync(STATE_PATH).length : 0 });
          return;
        }
        if (req.method === 'GET' && route === '/state') {
          sendJson(res, 200, { ok: true, state, summary: summarizeWorkbench(state, Date.now()), syncing: Boolean(syncPromise), apiPrefix: API_PREFIX });
          return;
        }
        if (req.method === 'POST' && route === '/action') {
          const body = await readJsonBody(req);
          if (body.expectedRevision !== undefined && Number(body.expectedRevision) !== (Number(state.revision) || 0)) {
            throw Object.assign(new Error('工作台已被其他来源更新，请刷新后重试'), { code: 'REVISION_CONFLICT', statusCode: 409 });
          }
          state = reduceAction(state, body.action, body.payload || {}, Date.now());
          saveState(state);
          sendJson(res, 200, { ok: true, state, summary: summarizeWorkbench(state, Date.now()) });
          return;
        }
        if (req.method === 'POST' && route === '/sync') {
          if (syncPromise) {
            // Serialise callers onto the in-flight refresh instead of starting
            // a second SSH round trip.
            try {
              const current = await syncPromise;
              sendJson(res, 200, { ok: true, state: current, summary: summarizeWorkbench(current, Date.now()), joined: true });
            } catch (error) {
              sendJson(res, 502, { ok: false, error: publicError(error), state, summary: summarizeWorkbench(state, Date.now()) });
            }
            return;
          }
          try {
            const current = await syncNow();
            sendJson(res, 200, { ok: true, state: current, summary: summarizeWorkbench(current, Date.now()), syncedAt: current.server.lastSyncAt });
          } catch (error) {
            sendJson(res, 502, { ok: false, error: publicError(error), state, summary: summarizeWorkbench(state, Date.now()) });
          }
          return;
        }
        if (req.method === 'POST' && route === '/job-action') {
          const body = await readJsonBody(req);
          const result = await handleJobAction(body);
          sendJson(res, 200, { ...result, state: result.state || state, summary: summarizeWorkbench(result.state || state, Date.now()) });
          return;
        }
        sendJson(res, 404, { ok: false, error: { code: 'NOT_FOUND', message: `未知接口 ${req.method} ${route}` } });
      } catch (error) {
        const status = Number(error && error.statusCode) || (error && error.code === 'CONFIRM_REQUIRED' ? 400 : 500);
        console.error('[dft-bench] API error:', error && error.message);
        sendJson(res, status, { ok: false, error: publicError(error), state });
      }
    },
  });
  if (ctx.effect) ctx.effect(() => off, 'dft-bench: http');
}

/** Test hooks for local verification only (not part of the DSH plugin surface). */
export const __test = {
  getState: () => state,
  setState: (next) => { state = next; },
  syncNow,
  handleJobAction,
  fetchEndedJobs,
  normalizeSlurmState,
  decodeRemoteDate,
  validateWorkdir,
  buildCollectorScript,
  paths: { ROOT, DATA_DIR, STATE_PATH, SCRIPT_PATH },
  resetForTests: () => { state = emptyState(Date.now()); },
};
