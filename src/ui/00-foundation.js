/* =========================================================================
 * DFT Operations Workbench — v2 client foundation
 * Loaded inside the DSH client module factory. No imports beyond React.
 * ========================================================================= */

/* Shared constants (PLUGIN_ID, PANEL_ID, SIDEBAR_LABEL) and the React
 * createElement helper `h` are provided by src/client.template.js. */
const API_PREFIX = '/dft-bench-api';
const APP_NAME = '计算运行台';
const AGENT_SOURCE = 'dftBenchPage';

const h = (...args) => React.createElement(...args);

/* ------------------------------------------------------------------ icons */

const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.7"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
  queue: '<path d="M4 6h16M4 12h11M4 18h7"/><path d="m17 15 3 3 3-3" transform="translate(-2 0)"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
  quote: '<path d="M9.5 6C6.5 7.4 5 9.8 5 13v5h5v-6H7.5c.2-1.7 1.1-2.9 2.9-3.6L9.5 6Zm9 0c-3 1.4-4.5 3.8-4.5 7v5h5v-6h-2.5c.2-1.7 1.1-2.9 2.9-3.6L18.5 6Z"/>',
  note: '<path d="M6 3h9l4 4v14H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5M8 12h7M8 16h5"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h4M11 16.5h4"/>',
  sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6.1 9a7 7 0 0 1 11.6-1.8L20 9M4 15l2.3 2.3A7 7 0 0 0 18 15"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4.2-4.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  arrowRight: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H4M10 6l-6 6 6 6"/>',
  arrowUp: '<path d="M12 20V4M6 10l6-6 6 6"/>',
  arrowDown: '<path d="M12 4v16M6 14l6 6 6-6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  alert: '<path d="M12 3.5 2.8 19.5h18.4L12 3.5Z"/><path d="M12 9.5v4.5M12 17.2h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  activity: '<path d="M2 12h4l2.3-7 4.2 14 3-9 2 2H22"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  external: '<path d="M14 4h6v6M20 4l-8 8"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-9.3 8.3 8.5 8.5 0 0 1-3.3-.8L3 21l1.6-4.6A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11h8M8 15h5"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>',
  edit: '<path d="M4 20h4L20 8l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  send: '<path d="m21 3-9.8 18-2.2-7-7-2L21 3Z"/><path d="M9 14 21 3" transform="translate(-1 1)"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"/>',
  archive: '<path d="M3 4h18v5H3zM5 9v11h14V9"/><path d="M9.5 13h5"/>',
  restore: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  play: '<path d="m8 5 11 7-11 7V5Z"/>',
  power: '<path d="M12 2v10M18.4 6.6a9 9 0 1 1-12.8 0"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6l-8-3Z"/><path d="m8.5 12 2.3 2.3 4.7-4.6"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>',
  sort: '<path d="M8 5v14M5 8l3-3 3 3M16 19V5M13 16l3 3 3-3"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  dot: '<circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>',
  atom: '<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9.2" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9.2" ry="4" transform="rotate(150 12 12)"/>',
  trendUp: '<path d="m3 17 6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
  trendDown: '<path d="m3 7 6 6 4-4 8 9"/><path d="M15 18h6v-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  inbox: '<path d="M4 5h16l2 10v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4L4 5Z"/><path d="M3 15h5l2 3h4l2-3h5"/>',
  flask: '<path d="M9 3h6M10 3v6L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7 15h10"/>',
  rocket: '<path d="M14 4c3.5-1.5 6-1 6-1s.5 2.5-1 6c-1.2 2.9-3.4 5.3-6.5 7.2L10 13.5C11.9 10.4 14.3 8.2 14 4Z" transform="translate(0 1)"/><path d="M10 13.5 6.5 11 4 13l3 1M14 18l2.5-3.5-2-3.5M5 19c1.5-1.5 3-1.5 4-1"/>',
  select: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8 12 3 3 5-6"/>',
};

function ic(name, cls = '', size = 18) {
  const body = ICONS[name] || ICONS.dot;
  return `<svg class="dfw-ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

function DftGlyph({ size = 24, strokeWidth = 1.6 }) {
  return h(
    'svg',
    { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', focusable: 'false' },
    h('path', { d: 'M12 2.9 20 7.35v9.3L12 21.1 4 16.65v-9.3L12 2.9Z', stroke: 'currentColor', strokeWidth, strokeLinejoin: 'round' }),
    h('path', { d: 'M12 8.4v6.2M8.8 11.9h6.4', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', opacity: 0.5 }),
    h('circle', { cx: 12, cy: 7.6, r: 1.5, fill: 'currentColor' }),
    h('circle', { cx: 8.2, cy: 14.7, r: 1.5, fill: 'currentColor' }),
    h('circle', { cx: 15.8, cy: 14.7, r: 1.5, fill: 'currentColor' }),
    h('circle', { cx: 12, cy: 12, r: 2.1, fill: 'currentColor' }),
  );
}

function DftBenchIcon(props) {
  const size = props && typeof props.size === 'number' ? props.size : 22;
  const active = !!(props && props.active);
  return h(DftGlyph, { size, strokeWidth: active ? 1.95 : 1.6 });
}

/* ------------------------------------------------------------------ safety */

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function safeColor(value, fallback = '#0f766e') {
  return /^#[0-9a-fA-F]{3,8}$/.test(String(value || '')) ? String(value) : fallback;
}

function hexToRgba(hex, alpha = 1) {
  let raw = String(hex || '').replace('#', '');
  if (raw.length === 3) raw = raw.split('').map((ch) => ch + ch).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(raw)) raw = '0f766e';
  const r = parseInt(raw.slice(0, 2), 16);
  const g = parseInt(raw.slice(2, 4), 16);
  const b = parseInt(raw.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function truncate(text, max = 42) {
  const str = String(text == null ? '' : text);
  return str.length > max ? `${str.slice(0, max - 1)}…` : str;
}

/* ---------------------------------------------------------------- time / fmt */

const CONF_LABEL = { high: '高置信', medium: '中置信', low: '低置信', walltime: '时限推算' };
const CONF_TONE = { high: 'green', medium: 'blue', low: 'amber', walltime: 'gray' };

function fmtWhen(ms, now = Date.now(), withDate = true) {
  const value = Number(ms);
  if (!Number.isFinite(value)) return '—';
  const date = new Date(value);
  const today = new Date(now);
  const hm = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  const sameDay = date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth() && date.getDate() === today.getDate();
  if (sameDay || !withDate) return hm;
  return `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${hm}`;
}

function fmtDateTime(ms) {
  const value = Number(ms);
  if (!Number.isFinite(value)) return '—';
  const d = new Date(value);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function fmtDateLabel(ms) {
  const d = new Date(ms || Date.now());
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日 · 周${weekdays[d.getDay()]}`;
}

function fmtRelative(ms, now = Date.now()) {
  const value = Number(ms);
  if (!Number.isFinite(value)) return '';
  const diff = value - now;
  if (Math.abs(diff) < 60000) return diff >= 0 ? '不到 1 分钟' : '刚刚';
  const future = diff > 0;
  const mins = Math.round(Math.abs(diff) / 60000);
  let text;
  if (mins < 60) text = `${mins} 分钟`;
  else if (mins < 1440) {
    const hrs = Math.floor(mins / 60);
    const rest = mins % 60;
    text = rest ? `${hrs} 小时 ${rest} 分` : `${hrs} 小时`;
  } else text = `${(mins / 1440).toFixed(1)} 天`;
  return future ? `${text}后` : `${text}前`;
}

function fmtDuration(seconds) {
  const value = Number(seconds);
  if (!Number.isFinite(value) || value < 0) return '—';
  if (value < 60) return `${Math.round(value)} 秒`;
  if (value < 3600) return `${Math.round(value / 60)} 分钟`;
  if (value < 86400) {
    const h = Math.floor(value / 3600);
    const m = Math.round((value % 3600) / 60);
    return m ? `${h}h ${m}m` : `${h}h`;
  }
  const d = Math.floor(value / 86400);
  const h = Math.round((value % 86400) / 3600);
  return h ? `${d}d ${h}h` : `${d}d`;
}

function fmtRemaining(seconds) {
  const value = Number(seconds);
  if (!Number.isFinite(value) || value <= 0) return '即将';
  if (value < 3600) return `${Math.max(1, Math.round(value / 60))} 分钟`;
  return `${(value / 3600).toFixed(1)} 小时`;
}

function fmtNum(value, digits = 2) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(digits);
}

function fmtForce(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  if (n < 0.001) return n.toExponential(1);
  if (n < 0.1) return n.toFixed(4);
  return n.toFixed(3);
}

function fmtEnergy(value, digits = 4) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(digits);
}

function fmtSci(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  const exp = Math.floor(Math.log10(Math.abs(n)));
  if (exp >= -2 && exp <= 2) return String(Number(n.toPrecision(3)));
  return n.toExponential(1);
}

function shortText(value, max = 80) {
  const s = String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function commaList(value, max = 3) {
  const arr = Array.isArray(value) ? value : [];
  if (!arr.length) return '—';
  if (arr.length <= max) return arr.join('、');
  return `${arr.slice(0, max).join('、')} 等 ${arr.length} 项`;
}

/* ------------------------------------------------------------ domain-ish UI */

const PHASE_META = {
  optimizing: { label: '离子步优化中', tone: 'blue' },
  first_step: { label: '首步优化', tone: 'blue' },
  force_reached: { label: '力已达阈值', tone: 'amber' },
  converged: { label: '已收敛', tone: 'green' },
  scf_running: { label: '电子步 SCF', tone: 'teal' },
  scf_converged: { label: 'SCF 已收敛', tone: 'green' },
  insufficient: { label: '数据不足', tone: 'gray' },
};

function projectMap(state) {
  const map = new Map();
  for (const p of state.projects || []) map.set(p.id, p);
  return map;
}

function taskProject(state, task) {
  return (state.projects || []).find((p) => p.id === task.projectId) || null;
}

function phaseInfo(task, now = Date.now()) {
  const life = task.lifecycle || {};
  if (life.status && life.status !== 'running') {
    const label = life.stateLabel || (life.status === 'ended' ? '已结束' : life.status === 'pending' ? '排队中' : '暂无数据');
    const tone = life.status === 'ended' ? 'gray' : life.status === 'pending' ? 'amber' : 'gray';
    return { label, tone, note: life.endedAt ? `${fmtDateTime(Date.parse(life.endedAt) || life.endedAt)} 结束` : '' };
  }
  if (task.job && (task.job.state === 'PENDING' || task.job.state === 'CONFIGURING')) return { label: 'Slurm 排队中', tone: 'amber', note: '' };
  const a = task.analysis || {};
  const meta = PHASE_META[a.phase] || { label: '运行中', tone: 'blue' };
  return { ...meta, note: '' };
}

function predictionInfo(task) {
  const p = task.prediction || {};
  const a = task.analysis || {};
  const kind = p.status;
  if (kind === 'estimated') {
    return { key: 'estimated', tone: 'blue', label: '预计收敛', etaMs: p.etaMs, when: fmtWhen(p.etaMs), confidence: p.confidence, remaining: p.remainingSeconds, steps: p.stepsRemaining, note: p.note || '' };
  }
  if (kind === 'reached') return { key: 'reached', tone: 'green', label: '已到达阈值', etaMs: p.etaMs || Date.now(), when: '现在', confidence: 'high' };
  if (kind === 'closing') return { key: 'closing', tone: 'amber', label: '接近阈值', confidence: p.confidence, note: p.note || '趋势接近目标，但尚未确认收敛' };
  if (kind === 'not_decreasing') return { key: 'not_decreasing', tone: 'red', label: '无法外推', note: p.note || '最近 maxF 未稳定下降' };
  if (kind === 'static_scf') {
    const lim = (a.scfStepLimit || task.job?.incar?.nelm || 0);
    return { key: 'static_scf', tone: 'teal', label: '静态 SCF', detail: lim ? `第 ${a.scfSteps || 0} / ${lim} 步` : `第 ${a.scfSteps || 0} 步`, note: p.note || '静态计算不提供离子步 ETA' };
  }
  if (kind === 'warming_up') return { key: 'warming_up', tone: 'gray', label: '数据不足', detail: `仅 ${p.usedPoints || a.ionicSteps || 0} 步`, note: p.note || '至少需要 3 个有效离子步' };
  if (kind === 'no_target') return { key: 'no_target', tone: 'gray', label: '无收敛目标', note: p.note || 'INCAR 未给出负的 EDIFFG' };
  if (kind === 'waiting_queue') return { key: 'waiting', tone: 'amber', label: '等待排队', note: p.note || '' };
  if (kind === 'ended') return { key: 'ended', tone: 'gray', label: '作业已结束', note: p.note || '' };
  if (kind === 'missing') return { key: 'missing', tone: 'gray', label: '数据缺失', note: p.note || '' };
  return { key: 'unavailable', tone: 'gray', label: '暂不可用', note: p.note || '' };
}

function lifecycleMeta(task) {
  const life = task.lifecycle || {};
  if (life.status === 'running') return { label: '运行中', tone: 'green' };
  if (life.status === 'pending') return { label: '排队中', tone: 'amber' };
  if (life.status === 'ended') return { label: life.stateLabel || '已结束', tone: 'gray' };
  return { label: '未找到作业', tone: 'gray' };
}

function predictLabelShort(info) {
  if (info.key === 'estimated') return `${info.when} 左右`;
  if (info.key === 'static_scf') return info.detail || '静态 SCF';
  if (info.key === 'not_decreasing') return '暂不外推';
  if (info.key === 'warming_up') return '数据不足';
  if (info.key === 'reached') return '已达阈值';
  if (info.key === 'closing') return '接近阈值';
  return info.label;
}

function calcKindLabel(task) {
  const j = task.job || {};
  if (j.calcKind === 'static' || j.calcKind === 'static_scf') return '静态 SCF';
  if (j.calcKind === 'relax') return '结构弛豫';
  return j.calcType || '—';
}

function targetForceOf(task) {
  if (Number.isFinite(Number(task.analysis?.targetForce))) return Number(task.analysis.targetForce);
  const raw = Number(task.job?.incar?.ediffg);
  return Number.isFinite(raw) && raw < 0 ? Math.abs(raw) : null;
}

function compareSelection(tasks) {
  return (tasks || []).filter((t) => t.compare);
}

/* ------------------------------------------------------------- risk engine */

function collectRisks(state, now = Date.now()) {
  const risks = [];
  const tasks = state.tasks || [];
  for (const task of tasks) {
    if (!task.lifecycle || task.lifecycle.status !== 'running') continue;
    const a = task.analysis || {};
    const p = task.prediction || {};
    const job = task.job || {};
    const target = targetForceOf(task);
    const base = { taskId: task.id, name: job.name || task.id, projectId: task.projectId };
    if (p.status === 'not_decreasing') {
      const ratio = target ? `，仍是 gate 的 ${(Number(a.maxF || 0) / target).toFixed(0)} 倍` : '';
      risks.push({ ...base, severity: 'high', icon: 'trendUp', title: '力未稳定下降', text: `最近 maxF ${fmtForce(a.maxF)} eV/Å${ratio}；线性外推已暂停。` });
    } else if (p.status === 'beyond_walltime' || (p.status === 'estimated' && p.etaMs && p.walltimeEndMs && p.etaMs > p.walltimeEndMs)) {
      const predictedAt = p.rawEtaMs || p.etaMs;
      risks.push({ ...base, severity: 'high', icon: 'clock', title: '预测超出作业时限', text: `趋势外推 ETA ${fmtWhen(predictedAt)} 晚于作业结束 ${fmtWhen(p.walltimeEndMs)}；暂按最晚时限估计释放。` });
    } else if (p.status === 'closing') {
      risks.push({ ...base, severity: 'medium', icon: 'target', title: '接近收敛阈值', text: `maxF ${fmtForce(a.maxF)} eV/Å，处于目标附近，等待 OUTCAR 最终确认。` });
    }
    if (a.kind === 'static') {
      const limit = Number(a.scfStepLimit || job.incar?.nelm || 0);
      const steps = Number(a.scfSteps || 0);
      if (limit && steps / limit >= 0.7 && !a.scfConverged) {
        risks.push({ ...base, severity: 'medium', icon: 'activity', title: 'SCF 接近步数上限', text: `已走 ${steps} / ${limit} 个电子步，OUTCAR 尚未出现 EDIFF 收敛标记。` });
      }
    }
    const end = Number(job.endAtMs);
    if (Number.isFinite(end) && end > now && end - now < 8 * 3600 * 1000) {
      risks.push({ ...base, severity: end - now < 4 * 3600 * 1000 ? 'high' : 'medium', icon: 'clock', title: '距作业时限不足 8 小时', text: `Slurm 时限还剩 ${fmtDuration((end - now) / 1000)}（${fmtWhen(end)} 结束）。` });
    }
    if (a.kind === 'relax' && a.forceReached && !a.outcarConverged) {
      risks.push({ ...base, severity: 'medium', icon: 'check', title: '力已达阈值，等待最终确认', text: 'maxF 已低于目标；OUTCAR 尚未出现 reached required accuracy。' });
    }
  }
  const weight = { high: 0, medium: 1, low: 2 };
  return risks.sort((a, b) => (weight[a.severity] ?? 9) - (weight[b.severity] ?? 9));
}

/* ------------------------------------------------------------------ charts */

let chartSerial = 0;

function niceTicks(min, max, count = 4) {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [];
  if (max <= min) return [min];
  const rough = (max - min) / Math.max(1, count);
  const mag = Math.pow(10, Math.floor(Math.log10(rough)));
  const norm = rough / mag;
  const step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
  const first = Math.ceil(min / step) * step;
  const ticks = [];
  for (let v = first; v <= max + step * 0.001; v += step) ticks.push(Number(v.toFixed(10)));
  return ticks;
}

function axisNumber(value, log = false) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '';
  if (log) {
    if (n >= 0.01) return String(Number(n.toPrecision(2)));
    return n.toExponential(0).replace('e-', 'e-');
  }
  const abs = Math.abs(n);
  if (abs === 0) return '0';
  if (abs >= 1000) return n.toFixed(0);
  if (abs >= 100) return n.toFixed(1);
  return n.toFixed(2);
}

function chartSvg(points, cfg = {}) {
  const raw = (points || []).filter((p) => Number.isFinite(Number(p.x)) && Number.isFinite(Number(p.y)) && (!cfg.logY || Number(p.y) > 0));
  if (!raw.length) return `<div class="dfw-chart-empty">${esc(cfg.empty || '暂无可绘制的数据')}</div>`;
  const pts = raw.map((p) => ({ ...p, x: Number(p.x), y: Number(p.y) }));
  const W = 720;
  const H = cfg.height || 236;
  const m = { l: 60, r: 22, t: 28, b: 34 };
  const threshold = Number(cfg.threshold);
  const hasThreshold = cfg.logY && Number.isFinite(threshold) && threshold > 0;
  let values = pts.map((p) => (cfg.logY ? Math.log10(p.y) : p.y));
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (lo === hi) { const pad = Math.abs(lo) * 0.05 || 1; lo -= pad; hi += pad; }
  const padY = (hi - lo) * 0.16;
  lo -= padY; hi += padY;
  if (hasThreshold) {
    const tv = cfg.logY ? Math.log10(threshold) : threshold;
    if (tv < lo) lo = tv - (hi - lo) * 0.12;
    if (tv > hi) hi = tv + (hi - lo) * 0.12;
  }
  const xMin = pts[0].x;
  const xMax = pts[pts.length - 1].x;
  const xSpan = xMax - xMin || 1;
  const mapX = (x) => m.l + ((x - xMin) / xSpan) * (W - m.l - m.r);
  const mapY = (v) => m.t + ((hi - v) / (hi - lo)) * (H - m.t - m.b);
  let ticks = [];
  if (cfg.logY) {
    const rawLo = Math.pow(10, lo);
    const rawHi = Math.pow(10, hi);
    ticks = niceTicks(rawLo, rawHi, 4).filter((v) => v > 0 && v >= rawLo * 0.9 && v <= rawHi * 1.1);
    if (!ticks.length) ticks = [rawLo, Math.sqrt(rawLo * rawHi), rawHi];
  } else {
    ticks = niceTicks(lo, hi, 4);
  }
  const y = (p) => mapY(cfg.logY ? Math.log10(p.y) : p.y);
  const coords = pts.map((p) => ({ x: mapX(p.x), y: y(p), raw: p }));
  const line = coords.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ');
  const area = `${line} L${coords[coords.length - 1].x.toFixed(2)} ${(H - m.b).toFixed(2)} L${coords[0].x.toFixed(2)} ${(H - m.b).toFixed(2)} Z`;
  const color = cfg.color || '#2563eb';
  const gid = `dfwChartGrad${++chartSerial}`;
  const showDots = pts.length <= 18;
  let grid = '';
  for (const t of ticks) {
    const yy = mapY(cfg.logY ? Math.log10(t) : t);
    if (!Number.isFinite(yy)) continue;
    grid += `<line x1="${m.l}" x2="${W - m.r}" y1="${yy.toFixed(2)}" y2="${yy.toFixed(2)}" class="dfw-grid-line"/>`;
    grid += `<text x="${m.l - 10}" y="${(yy + 4).toFixed(2)}" text-anchor="end" class="dfw-axis-text">${esc(axisNumber(t, cfg.logY))}</text>`;
  }
  const xTickCount = Math.min(5, pts.length);
  const xIdx = Array.from(new Set(Array.from({ length: xTickCount }, (_, i) => Math.round(i * (pts.length - 1) / Math.max(1, xTickCount - 1)))));
  let xAxis = '';
  for (const idx of xIdx) {
    const p = coords[idx];
    xAxis += `<text x="${p.x.toFixed(2)}" y="${H - 10}" text-anchor="middle" class="dfw-axis-text">${esc(cfg.xFormat ? cfg.xFormat(p.raw.x) : p.raw.x)}</text>`;
  }
  let thresholdLine = '';
  if (hasThreshold) {
    const yy = mapY(Math.log10(threshold));
    thresholdLine = `<line x1="${m.l}" x2="${W - m.r}" y1="${yy.toFixed(2)}" y2="${yy.toFixed(2)}" class="dfw-threshold-line" stroke="${esc(cfg.thresholdColor || '#c47a1a')}"/>`;
    if (cfg.thresholdLabel) thresholdLine += `<text x="${W - m.r - 4}" y="${(yy - 7).toFixed(2)}" text-anchor="end" class="dfw-threshold-text" fill="${esc(cfg.thresholdColor || '#c47a1a')}">${esc(cfg.thresholdLabel)}</text>`;
  }
  let dots = '';
  coords.forEach((p, i) => {
    if (!showDots && i !== coords.length - 1) return;
    dots += `<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="${i === coords.length - 1 ? 4.2 : 2.8}" fill="${i === coords.length - 1 ? '#ffffff' : color}" stroke="${color}" stroke-width="${i === coords.length - 1 ? 2.6 : 1.2}" class="dfw-chart-dot"><title>${esc(cfg.tipFormat ? cfg.tipFormat(p.raw) : `${p.raw.x}: ${p.raw.y}`)}</title></circle>`;
  });
  const last = coords[coords.length - 1];
  const lastLabel = cfg.lastFormat ? cfg.lastFormat(last.raw.y) : (cfg.logY ? fmtSci(last.raw.y) : String(Number(last.raw.y.toFixed(3))));
  const labelW = Math.max(52, lastLabel.length * 7.2 + 18);
  const placeLeft = last.x + labelW + 10 > W - m.r;
  const lx = placeLeft ? Math.max(m.l, last.x - labelW - 8) : Math.min(W - m.r - labelW, last.x + 8);
  const ly = Math.max(m.t - 2, last.y - 30);
  const lastBadge = `<g class="dfw-last-badge"><rect x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" width="${labelW.toFixed(1)}" height="22" rx="7" fill="#101c2e"/><text x="${(lx + labelW / 2).toFixed(1)}" y="${(ly + 15).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="600">${esc(lastLabel)}</text><line x1="${last.x.toFixed(1)}" y1="${(ly + 22).toFixed(1)}" x2="${last.x.toFixed(1)}" y2="${(last.y - 5).toFixed(1)}" stroke="#101c2e" stroke-width="1" stroke-dasharray="2 3" opacity="0.45"/></g>`;
  return `<svg class="dfw-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.ariaLabel || '趋势图')}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${esc(color)}" stop-opacity="0.18"/><stop offset="1" stop-color="${esc(color)}" stop-opacity="0.01"/></linearGradient></defs>
    ${cfg.title ? `<text x="${m.l}" y="16" class="dfw-chart-title">${esc(cfg.title)}</text>` : ''}
    ${grid}${xAxis}${thresholdLine}
    <path d="${area}" fill="url(#${gid})"/>
    <path d="${line}" fill="none" stroke="${esc(color)}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}${lastBadge}
  </svg>`;
}

function forceChart(task, height = 236) {
  const pts = (task.job?.ionicSteps || []).map((s) => ({ x: Number(s.step), y: Number(s.maxF) }));
  const target = targetForceOf(task);
  const info = predictionInfo(task);
  return chartSvg(pts, {
    logY: true,
    threshold: target,
    thresholdLabel: target ? `gate ${target} eV/Å` : '',
    color: '#2563eb',
    height,
    ariaLabel: `${task.job?.name || task.id} 力收敛趋势`,
    lastFormat: (v) => `${fmtForce(v)} eV/Å`,
    tipFormat: (p) => `离子步 ${p.x} · maxF ${fmtForce(p.y)} eV/Å`,
    empty: info.key === 'static_scf' ? '静态 SCF 不产出力收敛序列' : '离子步数据尚未写入 OUTCAR',
  });
}

function energyChart(task, height = 236) {
  const pts = (task.job?.ionicSteps || []).map((s) => ({ x: Number(s.step), y: Number(s.e0) }));
  return chartSvg(pts, {
    color: '#0f766e',
    height,
    ariaLabel: `${task.job?.name || task.id} 总能趋势`,
    lastFormat: (v) => `${fmtNumberFixed(v, 4)} eV`,
    tipFormat: (p) => `离子步 ${p.x} · E0 ${fmtEnergy(p.y)} eV`,
    empty: '暂无可绘制的总能序列',
  });
}

function fmtNumberFixed(value, digits = 4) {
  const n = Number(value);
  return Number.isFinite(n) ? n.toFixed(digits) : '—';
}

function scfEnergyChart(task, height = 236) {
  const pts = (task.job?.scfSteps || []).map((s) => ({ x: Number(s.iter), y: Number(s.e) }));
  return chartSvg(pts, {
    color: '#7c3aed',
    height,
    ariaLabel: `${task.job?.name || task.id} SCF 总能趋势`,
    lastFormat: (v) => `${fmtNumberFixed(v, 4)} eV`,
    tipFormat: (p) => `电子步 ${p.x} · E ${fmtEnergy(p.y)} eV`,
    empty: '暂无 SCF 序列',
  });
}

function scfResidualChart(task, height = 236) {
  const pts = (task.job?.scfSteps || [])
    .map((s) => ({ x: Number(s.iter), y: Math.abs(Number(s.dE !== undefined ? s.dE : s.de)) }))
    .filter((p) => Number.isFinite(p.y) && p.y > 0);
  const ediff = Number(task.job?.incar?.ediff);
  return chartSvg(pts, {
    logY: true,
    threshold: Number.isFinite(ediff) && ediff > 0 ? ediff : undefined,
    thresholdLabel: Number.isFinite(ediff) && ediff > 0 ? `EDIFF ${fmtSci(ediff)}` : '',
    color: '#c2410c',
    height,
    ariaLabel: `${task.job?.name || task.id} SCF 残差`,
    lastFormat: (v) => `|ΔE| ${fmtSci(v)}`,
    tipFormat: (p) => `电子步 ${p.x} · |ΔE| ${fmtSci(p.y)}`,
    empty: '暂无 SCF 残差序列',
  });
}

function usageDonut(usage, tasks, projects) {
  const total = Number(usage.quotaCap || 300) || 300;
  const used = Number(usage.cpusUsed || 0);
  const colorMap = new Map((projects || []).map((p) => [p.id, safeColor(p.color)]));
  const segs = (tasks || []).filter((t) => t.lifecycle?.status === 'running' && Number(t.job?.cores) > 0);
  const R = 78;
  const C = 2 * Math.PI * R;
  let offset = 0;
  let circles = '';
  for (const t of segs) {
    const ratio = Math.max(0, Number(t.job.cores) / total);
    const len = Math.max(0, ratio * C - 3);
    const color = colorMap.get(t.projectId) || '#0f766e';
    circles += `<circle cx="100" cy="100" r="${R}" fill="none" stroke="${esc(color)}" stroke-width="16" stroke-linecap="butt" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 100 100)" class="dfw-donut-seg"><title>${esc(t.job.name)} · ${t.job.cores} c</title></circle>`;
    offset += ratio * C;
  }
  return `<div class="dfw-donut-wrap">
    <svg class="dfw-donut" viewBox="0 0 200 200" role="img" aria-label="核配额使用 ${used} / ${total}">
      <circle cx="100" cy="100" r="${R}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="16"/>
      <circle cx="100" cy="100" r="62" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="1 5"/>
      ${circles}
      <circle cx="100" cy="100" r="91" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="1"/>
    </svg>
    <div class="dfw-donut-center"><strong>${esc(used)}<span> / ${esc(total)}</span></strong><small>核配额已分配</small></div>
  </div>`;
}

/* ----------------------------------------------------------------- markdown */

function miniMarkdown(text) {
  const raw = String(text == null ? '' : text).replace(/\r\n/g, '\n');
  if (!raw.trim()) return '';
  const blocks = raw.split(/```/);
  let html = '';
  blocks.forEach((chunk, index) => {
    if (index % 2 === 1) {
      const m = chunk.match(/^([\w+-]*)\n([\s\S]*)$/);
      const lang = m ? m[1] : '';
      const body = m ? m[2] : chunk;
      html += `<pre class="dfw-md-pre"><code>${esc(body.replace(/\n$/, ''))}</code></pre>`;
      return;
    }
    const lines = chunk.split('\n');
    let list = '';
    let para = [];
    const flushPara = () => {
      if (para.length) { html += `<p>${inlineMd(para.join(' '))}</p>`; para = []; }
    };
    const flushList = () => {
      if (list) { html += `<ul>${list}</ul>`; list = ''; }
    };
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) { flushPara(); flushList(); continue; }
      const heading = trimmed.match(/^(#{1,4})\s+(.*)$/);
      if (heading) {
        flushPara(); flushList();
        const lvl = Math.min(4, heading[1].length) + 2;
        html += `<h${lvl}>${inlineMd(heading[2])}</h${lvl}>`;
        continue;
      }
      const bullet = trimmed.match(/^[-*•]\s+(.*)$/);
      if (bullet) { flushPara(); list += `<li>${inlineMd(bullet[1])}</li>`; continue; }
      const ordered = trimmed.match(/^\d+[.)]\s+(.*)$/);
      if (ordered) { flushPara(); list += `<li>${inlineMd(ordered[1])}</li>`; continue; }
      if (/^>/.test(trimmed)) { flushPara(); flushList(); html += `<blockquote>${inlineMd(trimmed.replace(/^>\s?/, ''))}</blockquote>`; continue; }
      flushList();
      para.push(trimmed);
    }
    flushPara(); flushList();
  });
  return html;
}

function inlineMd(text) {
  let out = esc(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[\s(])\*([^*\n]+)\*(?=$|[\s).,;!?，。；！？])/g, '$1<em>$2</em>');
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
  return out;
}

/* --------------------------------------------------------------- UI helpers */

function badge(text, tone = 'gray', extra = '') {
  return `<span class="dfw-badge dfw-tone-${esc(tone)} ${extra}">${esc(text)}</span>`;
}

function dotBadge(text, tone = 'gray') {
  return `<span class="dfw-dotbadge dfw-tone-${esc(tone)}"><i></i>${esc(text)}</span>`;
}

function projectChip(project, extra = '') {
  if (!project) return '';
  const color = safeColor(project.color);
  return `<span class="dfw-project-chip ${extra}" style="--pc:${color};--pc-soft:${hexToRgba(color, 0.11)}"><i></i>${esc(project.shortName || project.name || '未分组')}</span>`;
}

function confidenceBadge(confidence) {
  if (!confidence) return '';
  return `<span class="dfw-conf dfw-tone-${CONF_TONE[confidence] || 'gray'}"><i></i>${esc(CONF_LABEL[confidence] || confidence)}</span>`;
}

function emptyState({ icon = 'inbox', title, text, actions = '', extraClass = '' }) {
  return `<div class="dfw-empty ${extraClass}">
    <div class="dfw-empty-icon">${ic(icon, '', 26)}</div>
    <h3>${esc(title)}</h3>
    <p>${esc(text)}</p>
    ${actions ? `<div class="dfw-empty-actions">${actions}</div>` : ''}
  </div>`;
}

function pageHead({ eyebrow, title, sub, actions = '' }) {
  return `<div class="dfw-pagehead">
    <div><div class="dfw-eyebrow">${esc(eyebrow)}</div><h1>${title}</h1><p class="dfw-pagesub">${sub}</p></div>
    ${actions ? `<div class="dfw-pagehead-actions">${actions}</div>` : ''}
  </div>`;
}

function fieldLabel(text, hint = '') {
  return `<div class="dfw-fieldlabel"><span>${esc(text)}</span>${hint ? `<em>${esc(hint)}</em>` : ''}</div>`;
}

function selectHtml(name, options, value, attrs = '') {
  return `<select class="dfw-input dfw-select" name="${esc(name)}" ${attrs}>${options.map((o) => `<option value="${esc(o.value)}"${String(o.value) === String(value) ? ' selected' : ''}>${esc(o.label)}</option>`).join('')}</select>`;
}

function copyToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).catch(() => {}); return true; }
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (err) {}
    ta.remove();
    return true;
  } catch (err) { return false; }
}
