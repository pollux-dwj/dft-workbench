/**
 * DFT Workbench v2 — pure domain logic.
 *
 * Everything here is real-data oriented: no demo jobs, no fabricated
 * conclusions. Server observations are merged into a local ledger; every
 * human/Agent edit goes through reduceAction so it is validated and
 * persisted by the host route.
 */

export const SCHEMA_VERSION = 2;
export const DEFAULT_QUOTA = 280;
export const QUOTA_MIN = 1;
export const QUOTA_MAX = 4096;
export const MAX_TEXT = 24000;

// Optional per-deployment project name presets, keyed by the top-level folder
// name reported by the collector. Kept empty in the public template; users can
// fill this object locally without changing the sync/merge logic.
export const PROJECT_PRESETS = {};

const PALETTE = ['#2f5cf6', '#0e9a8a', '#c97812', '#7b5ce6', '#d5506b', '#0a84c6', '#648a22', '#b2611d'];

const JOB_STATE_LABELS = {
  RUNNING: '运行中',
  PENDING: '排队中',
  COMPLETED: '已完成',
  FAILED: '失败',
  CANCELLED: '已取消',
  TIMEOUT: '超时',
  OUT_OF_MEMORY: '内存不足',
  NODE_FAIL: '节点故障',
  PREEMPTED: '被抢占',
  UNKNOWN: '状态未知',
};

const CONFIDENCE_LABELS = { high: '高', medium: '中', low: '低', pending: '待验证' };

function clone(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}

function iso(ms) {
  return new Date(ms).toISOString();
}

function text(value, max = 200) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/\u0000/g, '').slice(0, max);
}

function hasText(value, max = 200) {
  return text(value, max).trim();
}

function finiteNumber(value) {
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

function toMs(value) {
  const n = finiteNumber(value);
  if (n === null || n <= 0) return null;
  return n < 1e12 ? Math.round(n * 1000) : Math.round(n);
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function uniqueStrings(value, maxItems = 32, maxLen = 120) {
  const out = [];
  const seen = new Set();
  for (const item of asArray(value)) {
    const s = text(item, maxLen).trim();
    if (!s || seen.has(s)) continue;
    seen.add(s);
    out.push(s);
    if (out.length >= maxItems) break;
  }
  return out;
}

function hashString(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function randomToken(length = 5) {
  return Math.random().toString(36).slice(2, 2 + length).padEnd(length, '0');
}

function nextNumericId(existing, prefix) {
  let max = 0;
  for (const item of existing) {
    const m = new RegExp(`^${prefix}-(\\d+)$`).exec(item.id || '');
    if (m) max = Math.max(max, Number(m[1]));
  }
  return `${prefix}-${String(max + 1).padStart(3, '0')}`;
}

function actionError(code, message) {
  const err = new Error(message);
  err.code = code;
  return err;
}

function requireProject(state, id) {
  const project = state.projects.find((p) => p.id === id);
  if (!project) throw actionError('PROJECT_NOT_FOUND', '找不到该项目');
  return project;
}

function requireActiveProject(state, id) {
  const project = requireProject(state, id);
  if (project.status !== 'active') throw actionError('PROJECT_ARCHIVED', '项目已归档，不能向其添加条目');
  return project;
}

export function emptyState(nowMs = Date.now()) {
  return {
    schema: SCHEMA_VERSION,
    revision: 0,
    createdAt: iso(nowMs),
    updatedAt: iso(nowMs),
    settings: {
      quotaCap: DEFAULT_QUOTA,
      autoSync: true,
      syncIntervalSec: 180,
    },
    projects: [],
    tasks: [],
    plans: [],
    memos: [],
    conclusions: [],
    threads: [],
    submissions: [],
    audit: [],
    server: {
      host: 'HPC',
      alias: '',
      connected: false,
      lastSyncAt: null,
      lastAttemptAt: null,
      lastError: null,
      installed: false,
      usage: null,
      stateSnapshot: null,
      priorityOrder: [],
      nextRequiredAction: '',
      suggestions: [],
      nextWindows: null,
    },
  };
}

function projectIdForDir(state, dir) {
  const key = text(dir, 160).trim();
  const preset = PROJECT_PRESETS[key];
  if (preset) {
    if (!state.projects.some((p) => p.id === preset.id)) return preset.id;
    return preset.id;
  }
  const slug = key.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 26) || 'dir';
  return `p-${slug}-${hashString(key).slice(0, 4)}`;
}

function ensureProjectForTask(state, task, nowMs) {
  const dir = task.job?.projectDir || task.job?.relPath || task.job?.workdir || '';
  let projectId = task.projectId;
  if (!projectId || !state.projects.some((p) => p.id === projectId)) {
    projectId = projectIdForDir(state, dir || '未分组');
    if (!state.projects.some((p) => p.id === projectId)) {
      const preset = PROJECT_PRESETS[dir];
      const display = preset ? preset.name : (dir || '未分组');
      const order = state.projects.reduce((max, p) => Math.max(max, Number(p.order) || 0), 0) + 1;
      state.projects.push({
        id: projectId,
        key: dir,
        name: display,
        shortName: preset ? preset.shortName : (text(dir, 5) || 'NEW'),
        color: preset ? preset.color : PALETTE[state.projects.length % PALETTE.length],
        description: preset ? preset.description : `服务器目录 ${dir}`,
        order,
        status: 'active',
        archivedAt: null,
        archiveNote: '',
        createdAt: iso(nowMs),
      });
    }
    task.projectId = projectId;
  }
  return projectId;
}

function normalizeJob(raw) {
  const job = raw && typeof raw === 'object' ? raw : {};
  const state = text(job.state || job.jobState || 'UNKNOWN', 24).toUpperCase();
  const startAtMs = toMs(job.startAtMs ?? job.startEpoch ?? job.startTimeEpoch ?? job.start_time_epoch);
  const endAtMs = toMs(job.endAtMs ?? job.endEpoch ?? job.endTimeEpoch ?? job.end_time_epoch);
  const submitAtMs = toMs(job.submitAtMs ?? job.submitEpoch ?? job.submitTimeEpoch ?? job.submit_time_epoch);
  const nowMs = Date.now();
  let elapsedSeconds = finiteNumber(job.elapsedSeconds);
  if (elapsedSeconds === null && startAtMs) elapsedSeconds = Math.max(0, Math.round((nowMs - startAtMs) / 1000));
  const incar = job.incar && typeof job.incar === 'object' ? job.incar : {};
  const ionicSteps = asArray(job.ionicSteps)
    .map((p, i) => ({
      step: finiteNumber(p?.step) ?? i + 1,
      e0: finiteNumber(p?.e0),
      f: finiteNumber(p?.f),
      de: finiteNumber(p?.de),
      maxF: finiteNumber(p?.maxF),
    }))
    .filter((p) => p.maxF !== null || p.e0 !== null || p.f !== null);
  const scfSteps = asArray(job.scfSteps)
    .map((p, i) => ({
      iter: finiteNumber(p?.iter) ?? i + 1,
      e: finiteNumber(p?.e),
      de: finiteNumber(p?.de ?? p?.dE),
      dE: finiteNumber(p?.dE ?? p?.de),
    }))
    .filter((p) => p.e !== null || p.de !== null);
  const scfStepCount = finiteNumber(job.scfStepsCount ?? job.lastScfIter) ?? scfSteps.length;
  const convergence = {
    outcarConverged: Boolean(job.outcarConverged ?? job.convergence?.outcarConverged),
    ionicStepCount: finiteNumber(job.ionicStepCount) ?? ionicSteps.length,
    scfSteps: scfStepCount,
    scfStepLimit: finiteNumber(job.nElecTarget ?? incar.nelm),
    scfConverged: Boolean(job.scfConverged),
    lastMaxF: finiteNumber(job.lastMaxF) ?? (ionicSteps.length ? ionicSteps[ionicSteps.length - 1].maxF : null),
  };
  const calcKind = job.calcKind === 'static' || job.calcType === 'static' || (Number(incar.nsw) === 0 && Number(incar.ibrion) === -1)
    ? 'static'
    : 'relax';
  const rawKpoints = Array.isArray(job.kpoints)
    ? job.kpoints.join('x')
    : (job.kpoints && typeof job.kpoints === 'object'
      ? (Array.isArray(job.kpoints.mesh) ? job.kpoints.mesh.join('x') : text(job.kpoints.raw || job.kpoints.mode || '', 120))
      : job.kpoints);
  const elements = asArray(job.elements).map((e) => text(e, 8)).filter(Boolean);
  const counts = asArray(job.counts).map((n) => finiteNumber(n)).filter((n) => n !== null);
  const natoms = finiteNumber(job.natoms) ?? (counts.length ? counts.reduce((a, b) => a + b, 0) : null);
  const freeAtoms = Array.isArray(job.freeAtoms)
    ? job.freeAtoms.length
    : (finiteNumber(job.freeAtomCount ?? job.freeAtoms ?? job.free_T ?? job.freeT) ?? finiteNumber(job.free_atoms));
  const fixedAtomsRaw = finiteNumber(job.fixedAtomCount ?? job.fixed_F ?? job.fixedAtoms ?? job.fixedF) ?? finiteNumber(job.fixed_atoms);
  const fixedAtoms = fixedAtomsRaw ?? (natoms !== null && freeAtoms !== null ? Math.max(0, natoms - freeAtoms) : null);
  const lastScfDelta = finiteNumber(job.lastDE) ?? (scfSteps.length ? (scfSteps[scfSteps.length - 1].de ?? null) : null);
  return {
    jobId: text(job.jobId ?? job.id ?? '', 40).trim(),
    name: text(job.name || job.jobName || '', 120) || text(job.jobId ?? '', 40),
    state,
    stateLabel: JOB_STATE_LABELS[state] || state,
    partition: text(job.partition || '', 32),
    user: text(job.user || '', 40),
    cores: Math.max(0, Math.round(finiteNumber(job.cores) ?? 0)),
    nodes: text(job.nodes || '', 80),
    workdir: text(job.workdir || '', 500),
    relPath: text(job.relPath || '', 500),
    projectDir: text(job.projectDir || '', 180),
    startAtMs,
    endAtMs,
    submitAtMs,
    elapsedSeconds: elapsedSeconds === null ? null : Math.max(0, Math.round(elapsedSeconds)),
    timeLimitSeconds: finiteNumber(job.timeLimitSeconds),
    incar: {
      encut: finiteNumber(incar.encut),
      ediff: finiteNumber(incar.ediff),
      ediffg: finiteNumber(incar.ediffg),
      nsw: finiteNumber(incar.nsw),
      ibrion: finiteNumber(incar.ibrion),
      nelm: finiteNumber(incar.nelm),
      ispin: finiteNumber(incar.ispin),
      lmaxmix: finiteNumber(incar.lmaxmix),
      ivdw: finiteNumber(incar.ivdw),
      ldau: text(incar.ldau ?? '', 16),
      ldauu: text(incar.ldauu ?? '', 48),
      ldaul: text(incar.ldaul ?? '', 48),
      ldauj: text(incar.ldauj ?? '', 48),
      lreal: text(incar.lreal || '', 24),
      algo: text(incar.algo || '', 24),
      prec: text(incar.prec || '', 24),
      isif: finiteNumber(incar.isif),
    },
    kpoints: text(rawKpoints || '', 80),
    calcKind,
    calcType: text(job.calcType || calcKind, 40),
    stage: text(job.stage || '', 120),
    stageDir: text(job.stageDir || '', 700),
    stageSource: text(job.stageSource || '', 120),
    stageUpdatedAt: text(job.stageUpdatedAt || '', 60),
    topic: text(job.topic || '', 80),
    wave: text(job.wave || '', 120),
    priority: text(job.priority || '', 200),
    elements,
    counts,
    natoms,
    freeAtoms,
    fixedAtoms,
    adsOIndices: asArray(job.adsOIndices).map((n) => finiteNumber(n)).filter((n) => n !== null),
    rotationDeg: finiteNumber(job.rotationDeg),
    ionicSteps: ionicSteps.slice(-36),
    scfSteps: scfSteps.slice(-30),
    outcarBytes: finiteNumber(job.outcarBytes),
    oszicarBytes: finiteNumber(job.oszicarBytes),
    outcarMtimeMs: toMs(job.outcarMtimeMs ?? job.outcarMtime),
    oszicarMtimeMs: toMs(job.oszicarMtimeMs ?? job.oszicarMtime),
    convergence,
    lastScfDelta,
    readAtMs: toMs(job.readAtMs) || Date.now(),
    issue: text(job.issue || '', 300),
    scontrol: text(job.scontrol || '', 2000),
  };
}

export function jobStateLabel(state) {
  return JOB_STATE_LABELS[state] || state || '—';
}

export function confidenceLabel(value) {
  return CONFIDENCE_LABELS[value] || value || '—';
}

export function buildAnalysis(job) {
  const j = job || {};
  const incar = j.incar || {};
  const targetForce = finiteNumber(incar.ediffg) !== null && incar.ediffg < 0
    ? Math.abs(incar.ediffg)
    : (finiteNumber(j.targetForce) !== null && j.targetForce > 0 ? finiteNumber(j.targetForce) : null);
  const ionic = asArray(j.ionicSteps);
  const last = ionic.length ? ionic[ionic.length - 1] : null;
  // VASP writes a zero TOTAL-FORCE placeholder before the first ionic step.
  // A zero here means "no ionic force data yet", not "force reached the gate".
  const maxF = last
    ? (finiteNumber(last.maxF) ?? finiteNumber(j.convergence?.lastMaxF))
    : null;
  const forceReached = targetForce !== null && maxF !== null ? maxF <= targetForce : null;
  const outcarConverged = Boolean(j.convergence?.outcarConverged);
  const isStatic = j.calcKind === 'static';
  let phase = 'insufficient';
  if (isStatic) {
    phase = j.convergence?.scfConverged ? 'scf_converged' : 'scf_running';
  } else if (outcarConverged) {
    phase = 'converged';
  } else if (forceReached === true) {
    phase = 'force_reached';
  } else if (ionic.length >= 2 && maxF !== null) {
    phase = 'optimizing';
  } else if (maxF !== null) {
    phase = 'first_step';
  }
  return {
    kind: j.calcKind || 'relax',
    targetForce,
    maxF,
    lastE0: last ? last.e0 : null,
    lastF: last ? last.f : null,
    lastStep: last ? last.step : null,
    ionicSteps: j.convergence?.ionicStepCount ?? ionic.length,
    outcarConverged,
    scfConverged: Boolean(j.convergence?.scfConverged),
    scfSteps: j.convergence?.scfSteps ?? asArray(j.scfSteps).length,
    scfStepLimit: finiteNumber(j.convergence?.scfStepLimit) ?? finiteNumber(incar.nelm),
    forceReached,
    phase,
  };
}

/**
 * Heuristic convergence-time estimate. It is deliberately explicit about
 * confidence and never labels an estimate as fact. A walltime is always an
 * upper bound, but for next-window planning a predicted earlier release is
 * useful only when the trend is real.
 */
export function buildPrediction(task, nowMs = Date.now()) {
  const job = task?.job || {};
  const lifecycle = task?.lifecycle?.status;
  const analysis = buildAnalysis(job);
  const base = {
    generatedAtMs: nowMs,
    applicable: false,
    kind: analysis.kind,
    status: 'unavailable',
    targetForce: analysis.targetForce,
    confidence: 'none',
    etaMs: null,
    remainingSeconds: null,
    stepsRemaining: null,
    secondsPerStep: null,
    slopePerStep: null,
    r2: null,
    usedPoints: 0,
    walltimeEndMs: job.endAtMs || null,
    note: '',
  };
  if (lifecycle !== 'running' && lifecycle !== 'pending') {
    return { ...base, status: 'not_running', note: '作业不在运行队列中' };
  }
  if (lifecycle === 'pending') {
    return { ...base, status: 'waiting_queue', note: '作业仍在 Slurm 排队，尚无运行收敛数据' };
  }
  if (analysis.kind === 'static') {
    return {
      ...base,
      status: 'static_scf',
      etaMs: null,
      note: analysis.scfConverged ? '静态 SCF 已收敛；无离子步' : '静态 SCF 无离子弛豫，不进行离子步收敛时间外推',
    };
  }
  if (analysis.outcarConverged) {
    return { ...base, applicable: true, status: 'reached', confidence: 'high', etaMs: nowMs, remainingSeconds: 0, stepsRemaining: 0, note: 'OUTCAR 已出现 reached required accuracy' };
  }
  if (analysis.targetForce === null) {
    return { ...base, status: 'no_target', note: 'INCAR 未给出负的 EDIFFG，无法给出力收敛目标' };
  }
  const points = asArray(job.ionicSteps)
    .filter((p) => finiteNumber(p.step) !== null && finiteNumber(p.maxF) !== null && p.maxF > 0)
    .map((p) => ({ step: Number(p.step), maxF: Number(p.maxF) }))
    .sort((a, b) => a.step - b.step);
  if (points.length < 3) {
    return { ...base, status: 'warming_up', usedPoints: points.length, note: `目前仅 ${points.length} 个可用离子步，至少需要 3 步才能估计趋势` };
  }
  const totalSteps = Math.max(1, Number(analysis.ionicSteps) || points.length);
  const startMs = job.startAtMs;
  const elapsed = startMs ? Math.max(0, (nowMs - startMs) / 1000) : finiteNumber(job.elapsedSeconds);
  let secPerStep = elapsed !== null && elapsed !== undefined && totalSteps > 0 ? elapsed / totalSteps : null;
  if (secPerStep !== null && (!Number.isFinite(secPerStep) || secPerStep <= 0)) secPerStep = null;

  const recent = points.slice(-7);
  const xs = recent.map((p) => p.step);
  const ys = recent.map((p) => Math.log(Math.max(p.maxF, 1e-14)));
  const n = recent.length;
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < n; i += 1) {
    sxx += (xs[i] - meanX) ** 2;
    sxy += (xs[i] - meanX) * (ys[i] - meanY);
    syy += (ys[i] - meanY) ** 2;
  }
  if (sxx <= 0) {
    return { ...base, status: 'warming_up', usedPoints: n, note: '离子步编号没有变化，无法拟合趋势' };
  }
  const slope = sxy / sxx;
  const r2 = syy > 0 ? Math.min(1, Math.max(0, (sxy * sxy) / (sxx * syy))) : 0;
  const last = recent[recent.length - 1];
  const forceReached = last.maxF <= analysis.targetForce;

  if (forceReached) {
    const one = secPerStep !== null ? Math.round(secPerStep) : 60;
    return {
      ...base,
      applicable: true,
      status: 'closing',
      confidence: 'medium',
      etaMs: nowMs + Math.max(30, one) * 1000,
      remainingSeconds: Math.max(30, one),
      stepsRemaining: 1,
      secondsPerStep: secPerStep,
      slopePerStep: slope,
      r2,
      usedPoints: n,
      note: '最新一步 maxF 已低于目标；VASP 尚未写入收敛标志，预计还需完成当前离子步收尾',
    };
  }

  // A flat or rising force history cannot support an ETA. Fall back to
  // walltime only in the queue planner, never pretend precision here.
  if (!(slope < -0.01) || r2 < 0.45) {
    return {
      ...base,
      applicable: true,
      status: 'not_decreasing',
      confidence: 'low',
      slopePerStep: slope,
      r2,
      usedPoints: n,
      secondsPerStep: secPerStep,
      note: '最近几步 maxF 未呈现稳定的对数下降趋势，暂不外推，仅以作业时限作为释放上界',
    };
  }

  const rawSteps = (Math.log(last.maxF) - Math.log(analysis.targetForce)) / (-slope);
  const stepsRemaining = Math.max(1, Math.ceil(Math.max(0, rawSteps)));
  let remainingSeconds = secPerStep !== null ? Math.max(30, stepsRemaining * secPerStep) : null;
  const etaMs = remainingSeconds !== null ? nowMs + remainingSeconds * 1000 : null;
  const walltimeEndMs = job.endAtMs || null;
  const exceedsWalltime = Boolean(etaMs !== null && walltimeEndMs !== null && etaMs > walltimeEndMs);

  let confidence = 'low';
  if (n >= 5 && r2 >= 0.8 && secPerStep !== null && stepsRemaining <= 40) confidence = 'high';
  else if (n >= 3 && r2 >= 0.62 && secPerStep !== null) confidence = 'medium';

  return {
    ...base,
    applicable: true,
    status: exceedsWalltime ? 'beyond_walltime' : 'estimated',
    confidence,
    etaMs: exceedsWalltime && walltimeEndMs ? walltimeEndMs : etaMs,
    remainingSeconds: remainingSeconds === null ? null : Math.round(remainingSeconds),
    stepsRemaining,
    secondsPerStep: secPerStep,
    slopePerStep: slope,
    r2,
    usedPoints: n,
    rawEtaMs: etaMs,
    exceedsWalltime,
    note: exceedsWalltime
      ? '趋势外推所需时间超过作业时限；队列窗口按最晚时限估计'
      : secPerStep === null
        ? '缺少可用的单步耗时，无法换算时钟时间'
        : '基于最近离子步的 log(maxF) 线性趋势 × 已观测平均单步耗时（启发式）',
  };
}

function releaseInfo(task, nowMs) {
  if (task.lifecycle?.status !== 'running') return null;
  const job = task.job || {};
  const pred = task.prediction || {};
  const wallMs = job.endAtMs || null;
  let atMs = null;
  let source = 'walltime';
  if (pred.status === 'reached') {
    atMs = nowMs;
    source = 'prediction';
  } else if (pred.status === 'estimated' && pred.etaMs) {
    atMs = pred.status === 'estimated' ? pred.etaMs : wallMs;
    source = 'prediction';
  } else if (pred.status === 'closing' && pred.etaMs) {
    atMs = pred.etaMs;
    source = 'prediction';
  }
  if (source === 'walltime' || atMs === null) {
    atMs = wallMs;
    source = 'walltime';
  }
  if (atMs === null) return null;
  atMs = Math.max(nowMs, atMs);
  if (wallMs && atMs > wallMs) {
    atMs = wallMs;
    source = 'walltime';
  }
  return {
    jobId: task.job?.jobId || task.id,
    name: task.job?.name || task.id,
    cores: Number(task.job?.cores) || 0,
    atMs,
    source,
    confidence: source === 'prediction' ? (pred.confidence || 'low') : 'walltime',
  };
}

function confidenceRank(value) {
  if (value === 'high') return 3;
  if (value === 'medium') return 2;
  if (value === 'low') return 1;
  return 0;
}

/* ------------------------------------------------------- task archive helpers */

/**
 * Archive is user-owned metadata on a task (`archivedAt` + `archiveNote`).
 * Archived tasks stay inspectable but are hidden from active task lists,
 * compare selection, risk warnings and live capacity/running counts.
 */
export function isTaskArchived(task) {
  return Boolean(task && task.archivedAt);
}

/** Only jobs that have stopped (ended / missing) may be archived. */
export function isTaskArchiveEligible(task) {
  const status = task?.lifecycle?.status;
  return status === 'ended' || status === 'missing';
}

export function computeNextWindows(state, nowMs = Date.now()) {
  const quota = Math.max(QUOTA_MIN, Number(state.settings?.quotaCap) || DEFAULT_QUOTA);
  const running = state.tasks.filter((t) => t.lifecycle?.status === 'running' && !isTaskArchived(t));
  // PENDING jobs already hold a reservation in the shared quota (squeue counts
  // their requested CPUs against the account limit). They must reduce the free
  // capacity for NEW submissions even though they are not consuming CPUs yet.
  // Otherwise the dashboard would claim a window is available "now" while the
  // account is actually at its cap and an earlier queued job is still waiting.
  const pending = state.tasks.filter((t) => t.lifecycle?.status === 'pending' && !isTaskArchived(t));
  const runningCpus = running.reduce((sum, t) => sum + (Number(t.job?.cores) || 0), 0);
  const pendingCpus = pending.reduce((sum, t) => sum + (Number(t.job?.cores) || 0), 0);
  const freeCpus = Math.max(0, quota - runningCpus - pendingCpus);
  const activeProjectIds = new Set(state.projects.filter((p) => p.status === 'active').map((p) => p.id));
  const pendingPlans = state.plans
    .filter((p) => (p.status || 'pending') === 'pending' && activeProjectIds.has(p.projectId))
    .slice()
    .sort((a, b) => (a.order || 0) - (b.order || 0));
  const releases = running
    .map((t) => releaseInfo(t, nowMs))
    .filter(Boolean)
    .sort((a, b) => a.atMs - b.atMs);

  function capacityWindow(need) {
    const coresNeeded = Math.max(1, Math.round(Number(need) || 0));
    if (coresNeeded > quota) {
      return {
        cores: coresNeeded,
        state: 'blocked',
        whenMs: null,
        sourceJobIds: [],
        sourceJobNames: [],
        confidence: 'none',
        note: `需要的核数超过本机预算 ${quota} 核；请调整计划核数`,
      };
    }
    if (freeCpus >= coresNeeded) {
      return {
        cores: coresNeeded,
        state: 'now',
        whenMs: nowMs,
        sourceJobIds: [],
        sourceJobNames: [],
        confidence: 'high',
        note: `当前空闲 ${freeCpus} 核，已满足 ${coresNeeded} 核`,
      };
    }
    const chunks = [];
    // PENDING jobs are already counted in `pendingCpus`, so the quota starts
    // over-subscribed when running + pending > quota. Keep the signed deficit
    // here (not the clamped `freeCpus`): every released core first closes that
    // deficit. A new plan only fits once cumulative releases exceed it.
    let freeForNew = quota - runningCpus - pendingCpus;
    for (const r of releases) {
      const released = Math.max(0, Number(r.cores) || 0);
      freeForNew += released;
      chunks.push(r);
      if (freeForNew >= coresNeeded) {
        const worst = Math.min(...chunks.map((c) => confidenceRank(c.confidence)));
        const confidence = worst >= 3 ? 'high' : worst >= 2 ? 'medium' : worst >= 1 ? 'low' : 'estimate';
        const sources = new Set(chunks.map((c) => c.source));
        const basis = sources.has('walltime') ? 'walltime' : 'prediction';
        return {
          cores: coresNeeded,
          state: 'waiting',
          whenMs: Math.max(nowMs, r.atMs),
          sourceJobIds: chunks.map((c) => c.jobId),
          sourceJobNames: chunks.map((c) => c.name),
          confidence: basis === 'walltime' ? 'estimate' : confidence,
          note: basis === 'walltime'
            ? '依据作业时限（而非收敛预测）估算最晚窗口；需先消化已排队作业的超额占用'
            : '依据收敛时间预测与当前占用估算；需先消化已排队作业的超额占用，预测仅为启发式参考',
        };
      }
    }
    return {
      cores: coresNeeded,
      state: 'unknown',
      whenMs: null,
      sourceJobIds: [],
      sourceJobNames: [],
      confidence: 'none',
      note: '当前运行数据没有可用的释放时间，暂时无法估算窗口',
    };
  }

  const windows = [28, 56].map((cores) => ({ label: `${cores} 核窗口`, ...capacityWindow(cores) }));
  let primary = null;
  if (pendingPlans.length) {
    const first = pendingPlans[0];
    const win = capacityWindow(first.cores || 28);
    const project = state.projects.find((p) => p.id === first.projectId);
    primary = {
      ...win,
      kind: 'plan',
      planId: first.id,
      planTitle: first.title,
      planCores: Number(first.cores) || 28,
      projectName: project?.name || '',
      label: `下一待投递 · ${first.title}`,
    };
  } else {
    const w28 = windows.find((w) => w.cores === 28);
    primary = w28 ? {
      ...w28,
      kind: 'capacity',
      planId: null,
      planTitle: '',
      planCores: 28,
      projectName: '',
      label: '下一 28 核窗口',
    } : null;
  }
  return {
    generatedAtMs: nowMs,
    quota,
    runningCpus,
    pendingCpus,
    freeCpus,
    runningJobs: running.length,
    pendingJobs: pending.length,
    pendingPlans: pendingPlans.length,
    releases,
    windows,
    primary,
  };
}

function refreshWindows(state, nowMs) {
  const windows = computeNextWindows(state, nowMs);
  state.server = state.server || {};
  state.server.nextWindows = windows;
  state.server.nextWindow = windows.primary;
  return windows;
}

function reindexPlans(state) {
  const byProject = new Map();
  for (const plan of state.plans) {
    if (!byProject.has(plan.projectId)) byProject.set(plan.projectId, []);
    byProject.get(plan.projectId).push(plan);
  }
  for (const list of byProject.values()) {
    list.sort((a, b) => (a.order || 0) - (b.order || 0) || String(a.createdAt || '').localeCompare(String(b.createdAt || '')));
    list.forEach((p, i) => { p.order = i; });
  }
}

function reindexProjects(state) {
  state.projects
    .slice()
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .forEach((p, i) => { p.order = i; });
}

function recordAudit(state, action, nowMs, ok = true, detail = '') {
  state.audit = asArray(state.audit).slice(-59);
  state.audit.push({ id: `A-${nowMs.toString(36)}-${randomToken(4)}`, at: iso(nowMs), action, ok, detail: text(detail, 300) });
}

function touch(state, nowMs) {
  state.revision = (Number(state.revision) || 0) + 1;
  state.updatedAt = iso(nowMs);
}

function normalizeTags(value) {
  return uniqueStrings(value, 10, 28);
}

function normalizeConfidence(value) {
  return ['high', 'medium', 'low', 'pending'].includes(value) ? value : 'pending';
}

function validateJobIds(state, value) {
  const known = new Set(state.tasks.map((t) => t.id));
  return uniqueStrings(value, 20, 40).filter((id) => known.has(id));
}

/**
 * Merge one successful remote observation. Remote `jobs` are current
 * squeue rows plus parsed OUTCAR/OSZICAR data; `ended` optionally carries
 * final states for previously tracked jobs that left the queue.
 */
export function mergeSync(rawState, remote, nowMs = Date.now()) {
  const state = clone(rawState);
  state.tasks = asArray(state.tasks);
  state.projects = asArray(state.projects);
  const prevById = new Map(state.tasks.map((t) => [t.id, t]));
  const incomingIds = new Set();
  const endedRemote = new Map();
  for (const raw of asArray(remote.ended)) {
    const job = normalizeJob(raw);
    if (job.jobId) endedRemote.set(job.jobId, job);
  }
  for (const raw of asArray(remote.jobs)) {
    const job = normalizeJob(raw);
    if (!job.jobId) continue;
    incomingIds.add(job.jobId);
    let task = prevById.get(job.jobId);
    if (!task) {
      task = {
        id: job.jobId,
        projectId: '',
        topic: '',
        tags: [],
        compare: false,
        note: '',
        archivedAt: null,
        archiveNote: '',
        createdAt: iso(nowMs),
        firstSeenAt: iso(nowMs),
        lastSyncedAt: null,
        lifecycle: null,
        job: null,
        prediction: null,
        analysis: null,
      };
      state.tasks.push(task);
      prevById.set(task.id, task);
    }
    const oldStatus = task.lifecycle?.status;
    task.job = job;
    task.lastSyncedAt = iso(nowMs);
    const isRunning = job.state === 'RUNNING';
    const isPending = job.state === 'PENDING';
    task.lifecycle = {
      status: isRunning ? 'running' : isPending ? 'pending' : 'ended',
      state: job.state,
      stateLabel: jobStateLabel(job.state),
      endedAt: isRunning || isPending ? null : (task.lifecycle?.endedAt || iso(job.endAtMs || nowMs)),
      happenedAt: oldStatus !== (isRunning ? 'running' : isPending ? 'pending' : 'ended') ? iso(nowMs) : (task.lifecycle?.happenedAt || null),
    };
    if (!task.projectId || !state.projects.some((p) => p.id === task.projectId)) {
      ensureProjectForTask(state, task, nowMs);
    }
    if (!task.topic) task.topic = job.topic || text(job.name.replace(/^W\d+[A-Z]?_?/, '').replace(/_/g, ' '), 80);
    task.analysis = buildAnalysis(job);
    task.prediction = buildPrediction(task, nowMs);
    // Archive metadata is user-owned and survives live syncs untouched. The
    // only exception is a job observed active again (e.g. archived while it was
    // briefly missing from the queue): active work must never stay hidden, so
    // auto-restore it rather than counting an archived task as running.
    if (task.archivedAt && (isRunning || isPending)) {
      task.archivedAt = null;
      task.archiveNote = '';
    }
  }

  // Previously tracked tasks that are no longer in the current list.
  for (const task of state.tasks) {
    if (incomingIds.has(task.id)) continue;
    const ended = endedRemote.get(task.id);
    if (ended) {
      task.job = { ...task.job, ...ended };
      task.lifecycle = {
        status: 'ended',
        state: ended.state || 'UNKNOWN',
        stateLabel: jobStateLabel(ended.state || 'UNKNOWN'),
        endedAt: ended.endAtMs ? iso(ended.endAtMs) : (task.lifecycle?.endedAt || iso(nowMs)),
        happenedAt: task.lifecycle?.happenedAt || iso(nowMs),
      };
      task.analysis = buildAnalysis(task.job);
      task.prediction = buildPrediction(task, nowMs);
      task.lastSyncedAt = iso(nowMs);
    } else if (task.lifecycle?.status === 'running' || task.lifecycle?.status === 'pending') {
      // The job disappeared between observations and no final record was
      // available. Keep the last known values, stop counting it as running,
      // and make the uncertainty visible instead of guessing an outcome.
      task.lifecycle = {
        status: 'missing',
        state: 'UNKNOWN',
        stateLabel: '已离开队列',
        endedAt: task.lifecycle?.endedAt || iso(nowMs),
        happenedAt: task.lifecycle?.happenedAt || iso(nowMs),
      };
      task.prediction = buildPrediction(task, nowMs);
      task.lastSyncedAt = iso(nowMs);
    }
  }

  state.server = state.server || {};
  state.server.host = text(remote.hostname || state.server.host || 'HPC', 80);
  state.server.lastSyncAt = iso(nowMs);
  state.server.lastAttemptAt = iso(nowMs);
  state.server.lastError = null;
  state.server.connected = true;
  state.server.installed = true;
  state.server.usage = remote.usage && typeof remote.usage === 'object' ? remote.usage : state.server.usage;
  if (remote.stateSnapshot && typeof remote.stateSnapshot === 'object') {
    state.server.stateSnapshot = {
      phase: text(remote.stateSnapshot.phase || '', 300),
      workflow: text(remote.stateSnapshot.workflow || '', 200),
      updatedAt: text(remote.stateSnapshot.updatedAt || '', 80),
      source: text(remote.stateSnapshot.source || '', 300),
      quotaCap: finiteNumber(remote.stateSnapshot.quotaCap),
    };
  }
  if (Array.isArray(remote.priorityOrder)) {
    state.server.priorityOrder = remote.priorityOrder.slice(0, 8).map((p) => ({
      id: text(p?.id || '', 80),
      label: text(p?.label || p?.id || '', 160),
      priority: finiteNumber(p?.priority),
      action: text(p?.action || p?.note || '', 600),
      banned: uniqueStrings(p?.banned, 8, 40),
    }));
  }
  state.server.nextRequiredAction = text(remote.nextRequiredAction || '', 4000);
  state.server.suggestions = asArray(remote.suggestions).slice(0, 8).map((s, i) => ({
    id: text(s?.id || `s-${i}`, 60),
    name: text(s?.name || '', 120),
    workdir: text(s?.workdir || '', 500),
    note: text(s?.note || '', 300),
    cores: finiteNumber(s?.cores) || 28,
    order: finiteNumber(s?.order) || i + 1,
  }));
  if (remote.stateSnapshot && finiteNumber(remote.stateSnapshot.quotaCap) !== null) {
    const cap = Number(remote.stateSnapshot.quotaCap);
    if (cap >= QUOTA_MIN && cap <= QUOTA_MAX) state.settings.quotaCap = cap;
  }
  if (remote.usage && finiteNumber(remote.usage.quotaCap) !== null) {
    const cap = Number(remote.usage.quotaCap);
    if (cap >= QUOTA_MIN && cap <= QUOTA_MAX) state.settings.quotaCap = cap;
  }
  reindexPlans(state);
  refreshWindows(state, nowMs);
  touch(state, nowMs);
  return state;
}

export function markSyncFailure(rawState, message, nowMs = Date.now()) {
  const state = clone(rawState);
  state.server = state.server || {};
  state.server.lastAttemptAt = iso(nowMs);
  state.server.lastError = text(message, 500) || '同步失败';
  // Keep the last good observations. A failed SSH/sync must never wipe the
  // ledger or make stale data look freshly updated.
  state.server.connected = Boolean(state.server.lastSyncAt) && false;
  touch(state, nowMs);
  return state;
}

function planSnapshot(state, plan, project) {
  return {
    id: plan.id,
    title: plan.title,
    cores: plan.cores,
    projectId: plan.projectId,
    projectName: project?.name || '',
    workdir: plan.workdir || '',
    topic: plan.topic || '',
  };
}

/**
 * Apply a single validated mutation. Returns a new state object.
 * Throws an Error with .code for invalid input, never a partial state.
 */
export function reduceAction(rawState, action, payload = {}, nowMs = Date.now()) {
  const state = clone(rawState);
  state.tasks = asArray(state.tasks);
  state.projects = asArray(state.projects);
  state.plans = asArray(state.plans);
  state.memos = asArray(state.memos);
  state.conclusions = asArray(state.conclusions);
  state.threads = asArray(state.threads);
  state.submissions = asArray(state.submissions);
  state.audit = asArray(state.audit);
  const name = text(action, 60);
  let auditDetail = '';

  switch (name) {
    case 'settings.update': {
      const p = payload || {};
      if (p.quotaCap !== undefined) {
        const n = Number(p.quotaCap);
        if (!Number.isFinite(n) || n < QUOTA_MIN || n > QUOTA_MAX) throw actionError('INVALID_QUOTA', `核数预算须在 ${QUOTA_MIN}–${QUOTA_MAX} 之间`);
        state.settings.quotaCap = Math.round(n);
      }
      if (p.autoSync !== undefined) state.settings.autoSync = Boolean(p.autoSync);
      if (p.syncIntervalSec !== undefined) {
        const n = Number(p.syncIntervalSec);
        if (!Number.isFinite(n)) throw actionError('INVALID_INTERVAL', '同步间隔无效');
        state.settings.syncIntervalSec = Math.max(60, Math.min(3600, Math.round(n)));
      }
      refreshWindows(state, nowMs);
      auditDetail = `quota=${state.settings.quotaCap}`;
      break;
    }

    case 'server.clearError': {
      state.server.lastError = null;
      break;
    }

    case 'project.create': {
      const p = payload || {};
      const pname = hasText(p.name, 60);
      if (!pname) throw actionError('INVALID_NAME', '项目名称不能为空');
      const id = `p-${hashString(pname + nowMs + randomToken(3)).slice(0, 8)}`;
      const color = /^#[0-9a-fA-F]{6}$/.test(p.color || '') ? p.color : PALETTE[state.projects.length % PALETTE.length];
      state.projects.push({
        id,
        key: '',
        name: pname,
        shortName: text(p.shortName || pname, 6) || 'NEW',
        color,
        description: text(p.description || '', 300),
        order: state.projects.reduce((m, x) => Math.max(m, Number(x.order) || 0), 0) + 1,
        status: 'active',
        archivedAt: null,
        archiveNote: '',
        createdAt: iso(nowMs),
      });
      auditDetail = pname;
      break;
    }

    case 'project.update': {
      const p = payload || {};
      const project = requireProject(state, p.id);
      const patch = p.patch && typeof p.patch === 'object' ? p.patch : {};
      const fields = { ...p, ...patch };
      if (fields.name !== undefined) {
        const v = hasText(fields.name, 60);
        if (!v) throw actionError('INVALID_NAME', '项目名称不能为空');
        project.name = v;
      }
      if (fields.shortName !== undefined) project.shortName = text(fields.shortName, 6) || project.shortName;
      if (fields.color !== undefined && /^#[0-9a-fA-F]{6}$/.test(fields.color)) project.color = fields.color;
      if (fields.description !== undefined) project.description = text(fields.description, 300);
      auditDetail = project.name;
      break;
    }

    case 'project.reorder': {
      const ids = uniqueStrings(payload?.ids, 200, 80);
      if (ids.length !== state.projects.length || !ids.every((id) => state.projects.some((p) => p.id === id))) {
        throw actionError('INVALID_ORDER', '项目排序列表不完整');
      }
      ids.forEach((id, i) => { requireProject(state, id).order = i; });
      break;
    }

    case 'project.archive': {
      const p = payload || {};
      const project = requireProject(state, p.id);
      if (project.status === 'archived') break;
      const activeJobs = state.tasks.filter((t) => t.projectId === project.id && ['running', 'pending'].includes(t.lifecycle?.status));
      if (activeJobs.length) throw actionError('PROJECT_HAS_RUNNING', `项目仍有 ${activeJobs.length} 个运行中/排队中任务，暂不能归档；可先等作业结束或调整归属`);
      project.status = 'archived';
      project.archivedAt = iso(nowMs);
      project.archiveNote = text(p.note || '', 300);
      refreshWindows(state, nowMs);
      auditDetail = project.name;
      break;
    }

    case 'project.restore': {
      const project = requireProject(state, payload?.id);
      project.status = 'active';
      project.archivedAt = null;
      project.archiveNote = '';
      refreshWindows(state, nowMs);
      auditDetail = project.name;
      break;
    }

    case 'task.update': {
      const p = payload || {};
      const patch = p.patch && typeof p.patch === 'object' ? p.patch : {};
      const task = state.tasks.find((t) => t.id === p.id);
      if (!task) throw actionError('TASK_NOT_FOUND', '找不到该任务');
      if (patch.topic !== undefined) task.topic = text(patch.topic, 80);
      if (patch.tags !== undefined) task.tags = normalizeTags(patch.tags);
      if (patch.note !== undefined) task.note = text(patch.note, 4000);
      if (patch.projectId !== undefined) {
        if (patch.projectId) ensureActiveProject(state, patch.projectId);
        task.projectId = patch.projectId;
      }
      auditDetail = task.job?.name || task.id;
      break;
    }

    case 'task.toggleCompare': {
      const task = state.tasks.find((t) => t.id === (payload?.id || ''));
      if (!task) throw actionError('TASK_NOT_FOUND', '找不到该任务');
      if (isTaskArchived(task)) throw actionError('TASK_ARCHIVED', '已归档任务不参与对比；请先恢复任务再选择对比');
      task.compare = !task.compare;
      auditDetail = `${task.job?.name || task.id} compare=${task.compare}`;
      break;
    }

    case 'task.archive': {
      const p = payload || {};
      const task = state.tasks.find((t) => t.id === p.id);
      if (!task) throw actionError('TASK_NOT_FOUND', '找不到该任务');
      // Idempotent: archiving an already archived task keeps the original
      // timestamp / note and does not throw.
      if (isTaskArchived(task)) {
        auditDetail = `${task.job?.name || task.id} already archived`;
        break;
      }
      const status = task.lifecycle?.status;
      if (status === 'running' || status === 'pending' || !isTaskArchiveEligible(task)) {
        const why = status === 'running' ? '仍在运行中' : status === 'pending' ? '还在排队中' : '状态未知';
        throw actionError('TASK_NOT_ENDED', `任务${why}，不能归档；只有已结束或已离开队列的任务可以归档，运行/排队中的任务请先等待结束或取消作业`);
      }
      task.archivedAt = iso(nowMs);
      task.archiveNote = text(p.note || '', 300);
      // Archived tasks must never remain in the compare selection.
      task.compare = false;
      auditDetail = `${task.job?.name || task.id}${task.archiveNote ? ` · ${task.archiveNote}` : ''}`;
      break;
    }

    case 'task.restore': {
      const task = state.tasks.find((t) => t.id === (payload?.id || ''));
      if (!task) throw actionError('TASK_NOT_FOUND', '找不到该任务');
      // Idempotent: restoring an active task is a harmless no-op.
      if (!isTaskArchived(task)) {
        auditDetail = `${task.job?.name || task.id} already active`;
        break;
      }
      task.archivedAt = null;
      task.archiveNote = '';
      auditDetail = task.job?.name || task.id;
      break;
    }

    case 'memo.create': {
      const p = payload || {};
      const title = hasText(p.title, 120);
      if (!title) throw actionError('INVALID_TITLE', '备忘标题不能为空');
      if (p.projectId) requireActiveProject(state, p.projectId);
      const id = nextNumericId(state.memos, 'MEMO');
      state.memos.push({
        id,
        title,
        body: text(p.body || '', MAX_TEXT),
        tags: normalizeTags(p.tags),
        projectId: text(p.projectId || '', 80),
        done: false,
        createdAt: iso(nowMs),
        updatedAt: iso(nowMs),
        doneAt: null,
      });
      auditDetail = `${id} ${title}`;
      break;
    }

    case 'memo.update': {
      const p = payload || {};
      const memo = state.memos.find((m) => m.id === p.id);
      if (!memo) throw actionError('MEMO_NOT_FOUND', '找不到该备忘');
      const patch = p.patch && typeof p.patch === 'object' ? p.patch : {};
      if (patch.title !== undefined) {
        const v = hasText(patch.title, 120);
        if (!v) throw actionError('INVALID_TITLE', '备忘标题不能为空');
        memo.title = v;
      }
      if (patch.body !== undefined) memo.body = text(patch.body, MAX_TEXT);
      if (patch.tags !== undefined) memo.tags = normalizeTags(patch.tags);
      if (patch.projectId !== undefined) {
        if (patch.projectId) requireActiveProject(state, patch.projectId);
        memo.projectId = text(patch.projectId, 80);
      }
      if (patch.done !== undefined) {
        memo.done = Boolean(patch.done);
        memo.doneAt = memo.done ? (memo.doneAt || iso(nowMs)) : null;
      }
      memo.updatedAt = iso(nowMs);
      auditDetail = `${memo.id} ${memo.title}`;
      break;
    }

    case 'memo.toggle': {
      const memo = state.memos.find((m) => m.id === payload?.id);
      if (!memo) throw actionError('MEMO_NOT_FOUND', '找不到该备忘');
      memo.done = typeof payload?.done === 'boolean' ? payload.done : !memo.done;
      memo.doneAt = memo.done ? iso(nowMs) : null;
      memo.updatedAt = iso(nowMs);
      auditDetail = `${memo.id} done=${memo.done}`;
      break;
    }

    case 'memo.delete': {
      const memo = state.memos.find((m) => m.id === payload?.id);
      if (!memo) throw actionError('MEMO_NOT_FOUND', '找不到该备忘');
      state.memos = state.memos.filter((m) => m.id !== memo.id);
      auditDetail = `${memo.id} ${memo.title}`;
      break;
    }

    case 'conclusion.create': {
      const p = payload || {};
      const title = hasText(p.title, 120);
      if (!title) throw actionError('INVALID_TITLE', '结论标题不能为空');
      if (p.projectId) requireActiveProject(state, p.projectId);
      const evidence = validateJobIds(state, p.evidenceJobIds);
      const id = nextNumericId(state.conclusions, 'CONC');
      state.conclusions.push({
        id,
        title,
        summary: text(p.summary || '', MAX_TEXT),
        projectId: text(p.projectId || '', 80),
        topic: text(p.topic || '', 80),
        evidenceJobIds: evidence,
        tags: normalizeTags(p.tags),
        confidence: normalizeConfidence(p.confidence),
        status: 'active',
        createdAt: iso(nowMs),
        updatedAt: iso(nowMs),
        archivedAt: null,
        sourceThreadId: text(p.sourceThreadId || '', 80),
      });
      auditDetail = `${id} ${title}`;
      break;
    }

    case 'conclusion.update': {
      const p = payload || {};
      const conclusion = state.conclusions.find((c) => c.id === p.id);
      if (!conclusion) throw actionError('CONCLUSION_NOT_FOUND', '找不到该结论');
      const patch = p.patch && typeof p.patch === 'object' ? p.patch : {};
      if (patch.title !== undefined) {
        const v = hasText(patch.title, 120);
        if (!v) throw actionError('INVALID_TITLE', '结论标题不能为空');
        conclusion.title = v;
      }
      if (patch.summary !== undefined) conclusion.summary = text(patch.summary, MAX_TEXT);
      if (patch.topic !== undefined) conclusion.topic = text(patch.topic, 80);
      if (patch.tags !== undefined) conclusion.tags = normalizeTags(patch.tags);
      if (patch.confidence !== undefined) conclusion.confidence = normalizeConfidence(patch.confidence);
      if (patch.evidenceJobIds !== undefined) conclusion.evidenceJobIds = validateJobIds(state, patch.evidenceJobIds);
      if (patch.projectId !== undefined) {
        if (patch.projectId) requireActiveProject(state, patch.projectId);
        conclusion.projectId = text(patch.projectId, 80);
      }
      conclusion.updatedAt = iso(nowMs);
      auditDetail = `${conclusion.id} ${conclusion.title}`;
      break;
    }

    case 'conclusion.archive': {
      const conclusion = state.conclusions.find((c) => c.id === payload?.id);
      if (!conclusion) throw actionError('CONCLUSION_NOT_FOUND', '找不到该结论');
      conclusion.status = 'archived';
      conclusion.archivedAt = iso(nowMs);
      conclusion.updatedAt = iso(nowMs);
      auditDetail = `${conclusion.id} ${conclusion.title}`;
      break;
    }

    case 'conclusion.restore': {
      const conclusion = state.conclusions.find((c) => c.id === payload?.id);
      if (!conclusion) throw actionError('CONCLUSION_NOT_FOUND', '找不到该结论');
      conclusion.status = 'active';
      conclusion.archivedAt = null;
      conclusion.updatedAt = iso(nowMs);
      auditDetail = `${conclusion.id} ${conclusion.title}`;
      break;
    }

    case 'conclusion.delete': {
      const conclusion = state.conclusions.find((c) => c.id === payload?.id);
      if (!conclusion) throw actionError('CONCLUSION_NOT_FOUND', '找不到该结论');
      state.conclusions = state.conclusions.filter((c) => c.id !== conclusion.id);
      auditDetail = `${conclusion.id} ${conclusion.title}`;
      break;
    }

    case 'plan.create': {
      const p = payload || {};
      const title = hasText(p.title, 100);
      if (!title) throw actionError('INVALID_TITLE', '待投递计划名称不能为空');
      const project = requireActiveProject(state, p.projectId);
      const cores = Number(p.cores ?? 28);
      if (!Number.isFinite(cores) || cores < 1 || cores > QUOTA_MAX) throw actionError('INVALID_CORES', '核数须为正整数');
      const est = p.estMinutes === undefined || p.estMinutes === null || p.estMinutes === '' ? null : Number(p.estMinutes);
      if (est !== null && (!Number.isFinite(est) || est < 0 || est > 100000)) throw actionError('INVALID_EST', '预计耗时无效');
      const id = nextNumericId(state.plans, 'PLAN');
      state.plans.push({
        id,
        projectId: project.id,
        title,
        topic: text(p.topic || '', 80),
        cores: Math.round(cores),
        estMinutes: est === null ? null : Math.round(est),
        workdir: text(p.workdir || '', 500),
        note: text(p.note || '', 2000),
        source: ['manual', 'server', 'agent'].includes(p.source) ? p.source : 'manual',
        sourceRef: text(p.sourceRef || '', 120),
        status: 'pending',
        order: 0,
        createdAt: iso(nowMs),
        updatedAt: iso(nowMs),
        createdBy: text(p.createdBy || 'user', 40),
      });
      reindexPlans(state);
      refreshWindows(state, nowMs);
      auditDetail = `${id} ${title}`;
      break;
    }

    case 'plan.update': {
      const p = payload || {};
      const plan = state.plans.find((x) => x.id === p.id);
      if (!plan) throw actionError('PLAN_NOT_FOUND', '找不到该待投递计划');
      const patch = p.patch && typeof p.patch === 'object' ? p.patch : {};
      if (patch.title !== undefined) {
        const v = hasText(patch.title, 100);
        if (!v) throw actionError('INVALID_TITLE', '计划名称不能为空');
        plan.title = v;
      }
      if (patch.topic !== undefined) plan.topic = text(patch.topic, 80);
      if (patch.cores !== undefined) {
        const n = Number(patch.cores);
        if (!Number.isFinite(n) || n < 1 || n > QUOTA_MAX) throw actionError('INVALID_CORES', '核数须为正整数');
        plan.cores = Math.round(n);
      }
      if (patch.estMinutes !== undefined) {
        if (patch.estMinutes === null || patch.estMinutes === '') plan.estMinutes = null;
        else {
          const n = Number(patch.estMinutes);
          if (!Number.isFinite(n) || n < 0 || n > 100000) throw actionError('INVALID_EST', '预计耗时无效');
          plan.estMinutes = Math.round(n);
        }
      }
      if (patch.workdir !== undefined) plan.workdir = text(patch.workdir, 500);
      if (patch.note !== undefined) plan.note = text(patch.note, 2000);
      if (patch.projectId !== undefined && patch.projectId !== plan.projectId) {
        validateProjectForPlan(state, patch.projectId);
        plan.projectId = patch.projectId;
      }
      plan.updatedAt = iso(nowMs);
      reindexPlans(state);
      refreshWindows(state, nowMs);
      auditDetail = `${plan.id} ${plan.title}`;
      break;
    }

    case 'plan.move': {
      const p = payload || {};
      const plan = state.plans.find((x) => x.id === p.id);
      if (!plan) throw actionError('PLAN_NOT_FOUND', '找不到该待投递计划');
      const targetProjectId = p.projectId || plan.projectId;
      requireActiveProject(state, targetProjectId);
      const sourceProjectId = plan.projectId;
      const targetSiblings = state.plans.filter((x) => x.projectId === targetProjectId && x.id !== plan.id).sort((a, b) => (a.order || 0) - (b.order || 0));
      let beforeId = p.beforeId;
      if (beforeId === undefined || beforeId === null) {
        // append: keep afterId if supplied, otherwise end
        beforeId = null;
      }
      let insertAt = targetSiblings.length;
      if (beforeId) {
        const idx = targetSiblings.findIndex((x) => x.id === beforeId);
        insertAt = idx >= 0 ? idx : targetSiblings.length;
      }
      plan.projectId = targetProjectId;
      plan.updatedAt = iso(nowMs);
      plan.order = insertAt * 1000 - 500;
      targetSiblings.forEach((x, i) => {
        if (i >= insertAt) x.order = (i + 1) * 1000;
        else x.order = i * 1000;
      });
      if (sourceProjectId !== targetProjectId) {
        state.plans
          .filter((x) => x.projectId === sourceProjectId && x.id !== plan.id)
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .forEach((x, i) => { x.order = i * 1000; });
      }
      // The synthetic 1000 step is normalised to dense 0..n-1 below.
      reindexPlans(state);
      refreshWindows(state, nowMs);
      auditDetail = `${plan.id} moved to ${targetProjectId}`;
      break;
    }

    case 'plan.delete': {
      const plan = state.plans.find((x) => x.id === payload?.id);
      if (!plan) throw actionError('PLAN_NOT_FOUND', '找不到该待投递计划');
      state.plans = state.plans.filter((x) => x.id !== plan.id);
      reindexPlans(state);
      refreshWindows(state, nowMs);
      auditDetail = `${plan.id} ${plan.title}`;
      break;
    }

    case 'plan.markSubmitted': {
      const plan = state.plans.find((x) => x.id === payload?.id);
      if (!plan) throw actionError('PLAN_NOT_FOUND', '找不到该待投递计划');
      plan.status = 'submitted';
      plan.submittedAt = iso(nowMs);
      plan.slurmJobId = text(payload?.slurmJobId || '', 40) || null;
      plan.submitMessage = text(payload?.message || '', 400);
      state.submissions = asArray(state.submissions).slice(-39);
      state.submissions.push({
        id: `SUB-${nowMs.toString(36)}-${randomToken(4)}`,
        planId: plan.id,
        slurmJobId: plan.slurmJobId,
        workdir: plan.workdir || '',
        title: plan.title,
        at: iso(nowMs),
        message: text(payload?.message || '', 400),
      });
      refreshWindows(state, nowMs);
      auditDetail = `${plan.id} sbatch ${plan.slurmJobId || ''}`;
      break;
    }

    case 'plan.reopen': {
      const plan = state.plans.find((x) => x.id === payload?.id);
      if (!plan) throw actionError('PLAN_NOT_FOUND', '找不到该待投递计划');
      plan.status = 'pending';
      plan.submittedAt = null;
      plan.slurmJobId = null;
      plan.submitMessage = '';
      plan.updatedAt = iso(nowMs);
      reindexPlans(state);
      refreshWindows(state, nowMs);
      auditDetail = `${plan.id} reopened`;
      break;
    }

    case 'thread.create': {
      const p = payload || {};
      const contextType = ['conclusion', 'task', 'general', 'memo'].includes(p.contextType) ? p.contextType : 'general';
      const id = nextNumericId(state.threads, 'TH');
      const messages = asArray(p.messages).slice(-120).map((m) => normalizeMessage(m, nowMs));
      state.threads.push({
        id,
        contextType,
        contextId: text(p.contextId || '', 80),
        title: text(p.title || '分析对话', 160),
        transport: p.transport === 'dsh' ? 'dsh' : 'local',
        sessionId: text(p.sessionId || '', 120) || null,
        messages,
        createdAt: iso(nowMs),
        updatedAt: iso(nowMs),
      });
      auditDetail = `${id} ${contextType}`;
      break;
    }

    case 'thread.append': {
      const thread = state.threads.find((t) => t.id === payload?.id);
      if (!thread) throw actionError('THREAD_NOT_FOUND', '找不到该对话');
      thread.messages = asArray(thread.messages).slice(-119);
      thread.messages.push(normalizeMessage(payload?.message, nowMs));
      thread.updatedAt = iso(nowMs);
      break;
    }

    case 'thread.update': {
      const thread = state.threads.find((t) => t.id === payload?.id);
      if (!thread) throw actionError('THREAD_NOT_FOUND', '找不到该对话');
      const patch = payload?.patch && typeof payload.patch === 'object' ? payload.patch : {};
      if (patch.title !== undefined) thread.title = text(patch.title, 160) || thread.title;
      if (patch.sessionId !== undefined) thread.sessionId = text(patch.sessionId, 120) || null;
      if (patch.transport !== undefined && ['local', 'dsh'].includes(patch.transport)) thread.transport = patch.transport;
      if (patch.messages !== undefined) {
        thread.messages = asArray(patch.messages).slice(-120).map((m) => normalizeMessage(m, nowMs));
      }
      thread.updatedAt = iso(nowMs);
      break;
    }

    case 'thread.delete': {
      state.threads = state.threads.filter((t) => t.id !== payload?.id);
      break;
    }

    default:
      throw actionError('UNKNOWN_ACTION', `未知操作：${name}`);
  }

  touch(state, nowMs);
  recordAudit(state, name, nowMs, true, auditDetail);
  return state;
}

function validateProjectForPlan(state, projectId) {
  const project = requireProject(state, projectId);
  if (project.status !== 'active') throw actionError('PROJECT_ARCHIVED', '目标项目已归档，不能放入队列');
  return project;
}

function normalizeMessage(raw, nowMs) {
  const m = raw && typeof raw === 'object' ? raw : {};
  const role = ['user', 'assistant', 'system'].includes(m.role) ? m.role : 'user';
  return {
    id: text(m.id || `MSG-${nowMs.toString(36)}-${randomToken(4)}`, 80),
    role,
    content: text(m.content || '', MAX_TEXT),
    createdAt: text(m.createdAt || iso(nowMs), 80),
    pending: Boolean(m.pending),
    error: text(m.error || '', 400),
    meta: m.meta && typeof m.meta === 'object' ? m.meta : undefined,
  };
}

/** Compute a compact, human-readable snapshot for Agent tools/prompts. */
export function summarizeWorkbench(state, nowMs = Date.now()) {
  const activeProjects = state.projects.filter((p) => p.status === 'active');
  // Archived tasks are out of the active ledger: they never count as running,
  // pending or ended work and never appear in runningJobs / risk surfaces.
  const activeTasks = state.tasks.filter((t) => !isTaskArchived(t));
  const summary = {
    generatedAt: iso(nowMs),
    quotaCap: state.settings?.quotaCap,
    lastSyncAt: state.server?.lastSyncAt || null,
    connected: Boolean(state.server?.connected),
    lastError: state.server?.lastError || null,
    counts: {
      running: activeTasks.filter((t) => t.lifecycle?.status === 'running').length,
      pending: activeTasks.filter((t) => t.lifecycle?.status === 'pending').length,
      ended: activeTasks.filter((t) => ['ended', 'missing'].includes(t.lifecycle?.status)).length,
      archivedTasks: state.tasks.length - activeTasks.length,
      archivedProjects: state.projects.filter((p) => p.status === 'archived').length,
      pendingPlans: state.plans.filter((p) => (p.status || 'pending') === 'pending' && activeProjects.some((pr) => pr.id === p.projectId)).length,
      activeConclusions: state.conclusions.filter((c) => c.status === 'active').length,
      openMemos: state.memos.filter((m) => !m.done).length,
    },
    projects: activeProjects.map((p) => ({ id: p.id, name: p.name, shortName: p.shortName })),
    runningJobs: activeTasks.filter((t) => t.lifecycle?.status === 'running').map((t) => ({
      jobId: t.id,
      name: t.job.name,
      cores: t.job.cores,
      project: state.projects.find((p) => p.id === t.projectId)?.name || '',
      stage: t.job.stage,
      maxF: t.analysis?.maxF,
      targetForce: t.analysis?.targetForce,
      prediction: t.prediction ? { status: t.prediction.status, etaMs: t.prediction.etaMs, confidence: t.prediction.confidence, note: t.prediction.note } : null,
    })),
    queue: state.plans.filter((p) => (p.status || 'pending') === 'pending' && activeProjects.some((pr) => pr.id === p.projectId)).map((p) => ({ id: p.id, title: p.title, projectId: p.projectId, cores: p.cores, workdir: p.workdir })),
    nextWindow: state.server?.nextWindow || null,
    conclusions: state.conclusions.filter((c) => c.status === 'active').map((c) => ({ id: c.id, title: c.title, confidence: c.confidence, updatedAt: c.updatedAt })),
    memos: state.memos.filter((m) => !m.done).map((m) => ({ id: m.id, title: m.title })),
  };
  return summary;
}
