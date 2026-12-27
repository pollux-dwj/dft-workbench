#!/usr/bin/env node
/**
 * Repository self-check for the lightweight DFT research bench.
 *
 * It runs with Node.js alone (no DSH host, browser, SSH or HPC access). All
 * domain fixtures are in-memory, so no private workbench state is required.
 */
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(path.join(ROOT, rel), 'utf8');
const exists = (rel) => existsSync(path.join(ROOT, rel));
const results = [];
const normalizeText = (text) => text.replace(/\r\n?/g, '\n');

async function check(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
    console.log(`  ok   ${name}`);
  } catch (error) {
    results.push({ name, ok: false });
    console.log(`  FAIL ${name}\n       ${error?.message || error}`);
  }
}

const pkg = JSON.parse(read('package.json'));
const domain = await import(pathToFileURL(path.join(ROOT, 'src', 'domain.js')).href);
const uiModules = [
  '00-foundation.js', '10-overview.js', '20-tasks.js', '30-queue.js',
  '40-projects.js', '50-knowledge.js', '60-server.js', '70-agent.js', '80-app.js',
];
const styleModules = [
  '01-base.css', '02-overview.css', '03-tasks.css', '04-queue-projects.css',
  '05-knowledge-server-agent.css', '06-agent.css', '06-round2.css',
];

await check('package manifest describes the DSH plugin bundle', () => {
  assert.equal(pkg.type, 'module');
  assert.equal(pkg.name, '@dsh-local/view-89f2e89a-5ff1-493e-a144-3c16df3ce6d9');
  assert.equal(pkg.version, '2.0.0');
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.main, './index.js');
  assert.equal(pkg.exports['.'], './index.js');
  assert.equal(pkg.exports['./client'], './client.js');
  assert.equal(pkg.exports['./icon'], './icon.svg');
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
  assert.deepEqual(pkg.dsh.client.inject, [
    '@deepseek-ai/dsh-client-ui-layout',
    '@deepseek-ai/dsh-client-ui-sidebar',
  ]);
  assert.ok(pkg.scripts.build && pkg.scripts.check && pkg.scripts.test);
  assert.match(pkg.engines.node, />=\s*20/);
  for (const rel of ['client.js', 'index.js', 'src', 'scripts', 'remote', 'README.md', 'LICENSE']) {
    assert.ok(pkg.files.includes(rel), `files must include ${rel}`);
  }
  assert.ok(pkg.files.includes('docs/screenshots'), 'files must include docs/screenshots');
  assert.ok(exists('LICENSE'));
  assert.match(read('LICENSE'), /MIT License/);
  assert.match(read('LICENSE'), /Copyright \(c\) 2026 pollux-dwj/);
});

await check('source, runtime assets and community files are present', () => {
  for (const name of uiModules) assert.ok(exists(`src/ui/${name}`), `missing src/ui/${name}`);
  for (const name of styleModules) assert.ok(exists(`src/styles/${name}`), `missing src/styles/${name}`);
  for (const rel of [
    'src/domain.js', 'src/index.js', 'src/client.template.js', 'remote/collect_snapshot.py',
    'cordis.patch.yml', 'icon.svg', 'locale/zh.json', 'locale/en.json',
    'README.md', 'LICENSE', '.gitignore', '.gitattributes', 'data/.gitkeep',
  ]) {
    assert.ok(exists(rel), `missing ${rel}`);
  }
  for (const old of ['src/styles.css', 'scripts/initial-data.mjs', 'data/initial-content.txt', 'docs/DETAIL.md']) {
    assert.ok(!exists(old), `legacy file should not be present: ${old}`);
  }
});

await check('screenshots are valid PNGs and referenced from README', () => {
  const screenshots = ['overview.png', 'tasks.png', 'task-detail.png', 'queue.png', 'server.png'];
  const readme = read('README.md');
  const doc = read('docs/screenshots/README.md');
  assert.match(doc, /合成演示数据/);
  assert.match(doc, /client\.js/);
  for (const name of screenshots) {
    const rel = `docs/screenshots/${name}`;
    assert.ok(exists(rel), `missing ${rel}`);
    const data = readFileSync(path.join(ROOT, rel));
    assert.deepEqual(
      [...data.subarray(0, 8)],
      [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
      `${rel} must be a PNG`,
    );
    assert.ok(data.length > 100_000, `${rel} looks unexpectedly small`);
    const width = data.readUInt32BE(16);
    const height = data.readUInt32BE(20);
    assert.ok(width >= 1400 && height >= 1000, `${rel} is unexpectedly small (${width}x${height})`);
    assert.ok(readme.includes(rel), `README should embed ${rel}`);
  }
});

await check('built artifacts match the current source', () => {
  const styleFiles = readdirSync(path.join(ROOT, 'src', 'styles')).filter((n) => n.endsWith('.css')).sort();
  const uiFiles = readdirSync(path.join(ROOT, 'src', 'ui')).filter((n) => n.endsWith('.js')).sort();
  assert.deepEqual(uiFiles, uiModules);
  assert.deepEqual(styleFiles, styleModules);
  const template = normalizeText(read('src/client.template.js'));
  const css = styleFiles.map((name) => normalizeText(read(`src/styles/${name}`))).join('\n');
  const ui = uiFiles.map((name) => normalizeText(read(`src/ui/${name}`))).join('\n\n');
  const client = template
    .replace("/*__DFT_CSS__*/ ''", () => JSON.stringify(css))
    .replace('/*__DFT_UI__*/', () => ui);
  assert.equal(
    normalizeText(read('client.js')),
    client.endsWith('\n') ? client : `${client}\n`,
    'client.js is stale — run npm run build',
  );
  const host = normalizeText(read('src/index.js'));
  assert.equal(
    normalizeText(read('index.js')),
    host.endsWith('\n') ? host : `${host}\n`,
    'index.js is stale — run npm run build',
  );
});

await check('built client is a complete DSH web bundle', () => {
  const client = read('client.js');
  assert.ok(client.length > 300_000, 'client.js is unexpectedly small');
  assert.match(client, /window\.__ModuleLoader__\.load\(\{/);
  assert.match(client, /轻量 DFT 研究台/);
  assert.match(client, /function createDftBenchApp\(/);
  assert.match(client, /function DftBenchShell\(/);
  assert.match(client, /function DftBenchIcon\(/);
  assert.match(client, /inject:\s*\[\s*'slots',\s*'layout',\s*'sessions',\s*'remote',\s*'remote\.session',\s*'remote\.models',\s*'uiWorkspace',\s*'uiSession'/);
  assert.doesNotMatch(client, /\/\*__DFT_[A-Z_]+__\*\//, 'unresolved build marker');
  assert.doesNotMatch(client, /<script|<\/script/i, 'unexpected literal script tag');
});

await check('built host exposes the local API and safety gates', () => {
  const host = read('index.js');
  assert.match(host, /export const inject\s*=\s*\['webServer'\]/);
  for (const marker of [
    "const API_PREFIX = '/dft-bench-api'", "auth: 'required'", '/action', '/sync', '/job-action',
    'preview-submit', 'submit-plan', 'cancel-job', 'buildCollectorScript', 'CONFIRM_REQUIRED',
    'DFT_BENCH_SSH_HOST', 'DFT_BENCH_ALLOWED_WORKDIR_ROOT', 'DFT_BENCH_DATA_DIR',
  ]) {
    assert.ok(host.includes(marker), `missing host marker: ${marker}`);
  }
});

await check('built JavaScript parses', () => {
  for (const file of ['client.js', 'index.js']) {
    const run = spawnSync(process.execPath, ['--check', path.join(ROOT, file)], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr || run.stdout);
  }
});

await check('pure domain starts empty and validates settings', () => {
  const T0 = 1766510000000;
  for (const name of ['emptyState', 'mergeSync', 'reduceAction', 'summarizeWorkbench', 'markSyncFailure']) {
    assert.equal(typeof domain[name], 'function', `domain.${name} must be a function`);
  }
  const state = domain.emptyState(T0);
  assert.equal(state.schema, 2);
  assert.equal(state.settings.quotaCap, domain.DEFAULT_QUOTA);
  assert.equal(state.server.host, 'HPC');
  assert.equal(state.server.alias, '');
  for (const key of ['tasks', 'projects', 'plans', 'conclusions', 'memos', 'threads', 'audit']) {
    assert.ok(Array.isArray(state[key]), `state.${key} must be an array`);
    assert.equal(state[key].length, 0, `state.${key} should start empty`);
  }
  const updated = domain.reduceAction(state, 'settings.update', { quotaCap: 512, autoSync: false, syncIntervalSec: 1 }, T0 + 1);
  assert.equal(updated.settings.quotaCap, 512);
  assert.equal(updated.settings.autoSync, false);
  assert.equal(updated.settings.syncIntervalSec, 60);
  assert.equal(state.settings.quotaCap, domain.DEFAULT_QUOTA, 'actions must not mutate the previous state');
  assert.throws(
    () => domain.reduceAction(state, 'settings.update', { quotaCap: 99999 }, T0 + 1),
    (error) => error?.code === 'INVALID_QUOTA',
  );
  assert.throws(
    () => domain.reduceAction(state, 'does.not.exist', {}, T0 + 1),
    (error) => error?.code === 'UNKNOWN_ACTION',
  );
});

await check('project → plan → submission flow is durable and JSON-safe', () => {
  const T0 = 1766510000000;
  const empty = domain.emptyState(T0);
  const withProject = domain.reduceAction(empty, 'project.create', { name: 'Demo surface study', shortName: 'DEMO' }, T0 + 1);
  assert.equal(withProject.projects.length, 1);
  const project = withProject.projects[0];
  assert.equal(project.name, 'Demo surface study');
  assert.equal(project.status, 'active');
  assert.match(project.id, /^p-[0-9a-f]{8}$/);

  const withPlan = domain.reduceAction(withProject, 'plan.create', {
    projectId: project.id,
    title: 'Demo relaxation',
    topic: 'demo',
    cores: 64,
    estMinutes: 120,
    workdir: '/path/to/your/hpc/work/demo',
  }, T0 + 2);
  assert.equal(withPlan.plans.length, 1);
  const plan = withPlan.plans[0];
  assert.equal(plan.status, 'pending');
  assert.equal(plan.cores, 64);
  assert.equal(plan.projectId, project.id);
  assert.match(plan.id, /^PLAN-\d+$/);

  const submitted = domain.reduceAction(withPlan, 'plan.markSubmitted', {
    id: plan.id,
    slurmJobId: '4242',
    message: 'Submitted batch job 4242',
  }, T0 + 3);
  assert.equal(submitted.plans[0].status, 'submitted');
  assert.equal(submitted.plans[0].slurmJobId, '4242');
  assert.equal(submitted.submissions.length, 1);
  assert.ok(submitted.revision > withPlan.revision);

  const roundTrip = JSON.parse(JSON.stringify(submitted));
  assert.deepEqual(roundTrip, submitted);
  const summary = domain.summarizeWorkbench(roundTrip, T0 + 4);
  assert.equal(summary.quotaCap, domain.DEFAULT_QUOTA);
  assert.ok(summary.counts && Array.isArray(summary.projects) && Array.isArray(summary.queue));
});

await check('README covers setup, privacy boundaries and licence', () => {
  const readme = read('README.md');
  for (const needle of [
    'DFT_BENCH_SSH_HOST', 'DFT_BENCH_SSH', 'DFT_BENCH_ALLOWED_WORKDIR_ROOT', 'DFT_BENCH_DATA_DIR',
    'DFT_BENCH_REMOTE_ROOT', 'DFT_BENCH_REMOTE_USER', 'DFT_BENCH_OPS_DIR', 'DFT_BENCH_STATE_FILE',
    'npm run build', 'npm test', 'MIT',
  ]) {
    assert.ok(readme.includes(needle), `README should mention ${needle}`);
  }
  for (const rel of ['locale/zh.json', 'locale/en.json']) {
    const meta = JSON.parse(read(rel)).meta;
    assert.ok(meta.title && meta.description, `${rel} needs meta.title and meta.description`);
  }
  const ignore = read('.gitignore');
  assert.ok(ignore.includes('/data/workbench-state.json'));
  assert.ok(ignore.includes('.env'));
  assert.match(read('.gitattributes'), /\* text=auto eol=lf/);
});

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
if (failed.length) process.exitCode = 1;
