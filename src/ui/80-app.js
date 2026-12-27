/* 80-app.js — root controller for the lightweight DFT research bench.
 * The UI modules above render HTML strings. This file owns state, fetching,
 * event delegation, overlays, sync timers and the React <-> DOM bridge.
 */

const DFW_VIEWS = [
  { id: 'overview', label: '总览', icon: 'activity' },
  { id: 'tasks', label: '任务台账', icon: 'list' },
  { id: 'queue', label: '投递队列', icon: 'queue' },
  { id: 'projects', label: '项目', icon: 'folder' },
  { id: 'conclusions', label: '结论', icon: 'quote' },
  { id: 'memos', label: '备忘', icon: 'note' },
  { id: 'server', label: '服务器', icon: 'server' },
];
const DFW_VIEW_IDS = new Set(DFW_VIEWS.map((v) => v.id));
const DFW_API_BASE = '/dft-bench-api';

function dfwErrorText(error) {
  if (!error) return '未知错误';
  const data = error.data;
  const raw = data && data.error && (data.error.message || data.error.code)
    ? String(data.error.message || data.error.code)
    : String(error.message || error);
  if (error.status === 401 || /401|unauthor/i.test(raw)) return '后端已响应，但当前会话尚未授权（401）。请刷新页面或稍后重试。';
  if (/Failed to fetch|NetworkError|Load failed/i.test(raw)) return '无法连接研究台后端，请确认页面后端正在运行。';
  return raw;
}

async function dfwApi(path, { method = 'GET', body, allowNotOk = false } = {}) {
  let res;
  try {
    res = await fetch(`${DFW_API_BASE}${path}`, {
      method,
      credentials: 'same-origin',
      headers: body !== undefined ? { 'content-type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    const err = new Error('网络请求失败，无法连接研究台后端。');
    err.cause = error;
    throw err;
  }
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (error) { /* non JSON error page */ }
  if (!data) {
    const err = new Error(`后端返回了非 JSON 响应（HTTP ${res.status}）。请刷新页面或稍后重试。`);
    err.status = res.status;
    throw err;
  }
  if (!res.ok || (data.ok === false && !allowNotOk)) {
    const err = new Error(dfwErrorText({ data, message: `HTTP ${res.status}` }));
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

function createDftBenchApp(hostEl, getCtx) {
  const app = {
    host: hostEl,
    getCtx: typeof getCtx === 'function' ? getCtx : () => null,
    state: null,
    summary: null,
    loaded: false,
    bootLoading: true,
    bootError: '',
    syncing: false,
    now: Date.now(),
    toast: null,
    ui: {
      view: 'overview',
      overviewTaskId: null,
      overviewChart: 'force',
      helpOpen: false,
      mobileNav: false,
    },
    agentRuntime: null,
    _unmounted: false,
  };
  return app;
}

/* ------------------------------------------------------------------ state */

function dfwAbsorbState(app, data, { syncFlag = true } = {}) {
  if (!data) return;
  if (data.state) {
    app.state = data.state;
    app.loaded = true;
    app.bootError = '';
  }
  if (data.summary !== undefined) app.summary = data.summary;
  if (syncFlag && typeof data.syncing === 'boolean') app.syncing = data.syncing;
  app.now = Date.now();
  dfwSyncUiFromState(app);
}

function dfwSyncUiFromState(app) {
  const state = app.state;
  if (!state) return;
  const tasks = state.tasks || [];
  const tu = ensureTaskUi(app);
  // Comparison selection is derived from persisted task.compare flags. Store it
  // in tu.selected so the existing task renderers can keep their simple shape.
  tu.selected = tasks.filter((t) => t.compare === true).map((t) => t.id);
  if (tu.detailId && !tasks.some((t) => String(t.id) === String(tu.detailId))) tu.detailId = null;
  if (!tasks.some((t) => String(t.id) === String(tu.selected[0])) && tu.compareOpen && !tu.selected.length) tu.compareOpen = false;

  const cu = ensureConclusionUi(app);
  if (cu.detailId && cu.detailId !== 'new' && !(state.conclusions || []).some((c) => String(c.id) === String(cu.detailId))) {
    cu.detailId = null;
    cu.pendingDraft = null;
  }
  if (cu.pendingDraft && String(cu.pendingDraft.id) !== String(cu.detailId)) cu.pendingDraft = null;

  const mu = ensureMemoUi(app);
  if (mu.detailId && mu.detailId !== 'new' && !(state.memos || []).some((m) => String(m.id) === String(mu.detailId))) {
    mu.detailId = null;
    mu.pendingDraft = null;
  }

  const q = ensureQueueUi(app);
  if (q.composer && q.composer.mode === 'edit' && q.composer.planId && !(state.plans || []).some((p) => p.id === q.composer.planId)) {
    q.composer = null;
    q.composerError = null;
  }
  const pu = ensureProjectUi(app);
  if (pu.composer && pu.composer.mode === 'edit' && pu.composer.projectId && !(state.projects || []).some((p) => p.id === pu.composer.projectId)) {
    pu.composer = null;
    pu.composerError = null;
  }
  const ag = ensureAgentUi(app);
  if (ag.threadId && !(state.threads || []).some((t) => t.id === ag.threadId)) ag.threadId = null;
  if (ag.open && ag.context && ag.context.type !== 'general' && ag.context.id) {
    const exists = ag.context.type === 'task'
      ? tasks.some((t) => String(t.id) === String(ag.context.id))
      : ag.context.type === 'conclusion'
        ? (state.conclusions || []).some((c) => String(c.id) === String(ag.context.id))
        : (state.memos || []).some((m) => String(m.id) === String(ag.context.id));
    if (!exists) ag.context = { type: 'general', id: '' };
  }
  const selected = new Set(tu.selected);
  if (app.ui.overviewTaskId && !tasks.some((t) => String(t.id) === String(app.ui.overviewTaskId))) app.ui.overviewTaskId = null;
  if (app.ui.overviewTaskId && !selected) { /* overviewTaskId is independent of compare */ }
  if (app.ui.view && !DFW_VIEW_IDS.has(app.ui.view)) app.ui.view = 'overview';
}

/* ---------------------------------------------------------- focus & paint */

function dfwCaptureFocus(app) {
  const ae = document.activeElement;
  if (!ae || !app.host || !app.host.contains(ae)) return null;
  let selector = null;
  if (ae.dataset && ae.dataset.ui) {
    selector = `[data-ui="${ae.dataset.ui}"]`;
  } else if (ae.id) {
    selector = `[id="${ae.id}"]`;
  } else if (ae.name && ae.form && ae.form.dataset && ae.form.dataset.form) {
    selector = `form[data-form="${ae.form.dataset.form}"] [name="${ae.name}"]`;
  }
  if (!selector) return null;
  let start = null;
  let end = null;
  try { start = ae.selectionStart; end = ae.selectionEnd; } catch (_) { /* not a text field */ }
  return { selector, start, end };
}

function dfwRestoreFocus(app, snap) {
  if (!snap || !app.host) return;
  let el = null;
  try { el = app.host.querySelector(snap.selector); } catch (_) { el = null; }
  if (!el) return;
  try {
    el.focus({ preventScroll: true });
    if (typeof snap.start === 'number' && typeof snap.end === 'number' && typeof el.setSelectionRange === 'function') {
      el.setSelectionRange(snap.start, snap.end);
    }
  } catch (_) { /* focus is best-effort */ }
}

function dfwScheduleToastClear(app, id) {
  clearTimeout(app._toastTimer);
  app._toastTimer = setTimeout(() => {
    if (app._unmounted) return;
    if (app.toast && app.toast.id === id) {
      app.toast = null;
      dfwPaint(app);
    }
  }, 4200);
}

function dfwToast(app, text, tone = 'ok') {
  const id = (app._toastSeq = (app._toastSeq || 0) + 1);
  app.toast = { id, text: String(text || ''), tone };
  dfwScheduleToastClear(app, id);
  return id;
}

function dfwScrollTop(app) {
  const scroller = app.host && app.host.querySelector('[data-dfw-scroll]');
  return scroller ? scroller.scrollTop : 0;
}

function dfwIsEditing(app) {
  const ae = document.activeElement;
  if (!ae || !app.host || !app.host.contains(ae)) return false;
  const tag = String(ae.tagName || '').toUpperCase();
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

function dfwPaint(app) {
  if (app._unmounted || !app.host) return;
  // An in-place stream owns the Agent DOM until its turn finishes. Background
  // refreshes (auto-sync, toast expiry, visibility events) must not replace the
  // whole page underneath an active stream: that was the visible flicker bug.
  const streamingAgent = app.ui && app.ui.agent;
  if (app._agentStreaming && streamingAgent && streamingAgent.busy) return;
  app.now = Date.now();
  if (app.state) dfwSyncUiFromState(app);
  const focusSnap = dfwCaptureFocus(app);
  const scrollTop = dfwScrollTop(app);
  const agentBody = app.host.querySelector('.dfw-agent-body');
  const agentOldTop = agentBody ? agentBody.scrollTop : 0;
  const agentAtBottom = agentBody ? (agentBody.scrollHeight - agentBody.scrollTop - agentBody.clientHeight < 80) : true;
  let html;
  try {
    html = !app.loaded ? dfwRenderBoot(app) : dfwRenderApp(app);
  } catch (error) {
    console.error('[dft-research-bench] render failed', error);
    html = dfwRenderFatal(app, error);
  }
  app.host.innerHTML = html;
  const scroller = app.host.querySelector('[data-dfw-scroll]');
  if (scroller) scroller.scrollTop = scrollTop;
  const newAgentBody = app.host.querySelector('.dfw-agent-body');
  if (newAgentBody) {
    if (app._agentScrollBottom || agentAtBottom) newAgentBody.scrollTop = newAgentBody.scrollHeight;
    else newAgentBody.scrollTop = agentOldTop;
  }
  if (app._agentScrollBottom && newAgentBody) app._agentScrollBottom = false;
  if (app._focusAfterPaint) {
    const target = app.host.querySelector(app._focusAfterPaint);
    app._focusAfterPaint = null;
    if (target) {
      try { target.focus({ preventScroll: false }); } catch (_) { /* ignore */ }
    }
  } else {
    dfwRestoreFocus(app, focusSnap);
  }
}

/* --------------------------------------------------------------- rendering */

function dfwRenderBoot(app) {
  const error = app.bootError && !app.bootLoading;
  return `<div class="dfw-boot">
    <div class="dfw-boot-card ${error ? 'is-error' : ''}">
      <div class="dfw-boot-mark">${error ? ic('alert', '', 34) : `<span class="dfw-spinner">${ic('atom', '', 34)}</span>`}</div>
      <div class="dfw-eyebrow">DFT RESEARCH BENCH</div>
      <h1>${error ? '暂时无法打开研究台' : '正在打开轻量 DFT 研究台'}</h1>
      <p>${error ? esc(app.bootError) : '正在读取本机台账，并检查 HPC 的最近同步状态。真实数据只会显示在授权的 DSH 会话内。'}</p>
      ${error ? `<div class="dfw-boot-actions"><button type="button" class="dfw-btn dfw-btn-primary" data-action="boot-retry">${ic('refresh', '', 15)} 重新连接</button></div><small>如果刚重载过插件，后端可能需要几秒钟完成挂载；也可以稍后刷新整个 DSH 页面。</small>` : `<div class="dfw-boot-progress"><i></i></div>`}
    </div>
  </div>`;
}

function dfwRenderFatal(app, error) {
  return `<div class="dfw-boot"><div class="dfw-boot-card is-error">
    <div class="dfw-boot-mark">${ic('alert', '', 34)}</div>
    <div class="dfw-eyebrow">RENDER ERROR</div>
    <h1>页面渲染遇到问题</h1>
    <p>${esc(String(error && error.message ? error.message : error || '未知错误'))}</p>
    <div class="dfw-boot-actions"><button type="button" class="dfw-btn dfw-btn-primary" data-action="boot-retry">${ic('refresh', '', 15)} 重试</button></div>
    <small>请把这条错误信息发给维护者；你的数据未受影响。</small>
  </div></div>`;
}

function dfwRenderTopbar(app) {
  const state = app.state || {};
  const server = state.server || {};
  const tasks = state.tasks || [];
  const running = tasks.filter((t) => t.lifecycle && t.lifecycle.status === 'running').length;
  const pendingPlans = (state.plans || []).filter((p) => p.status === 'pending' || p.status === 'draft' || !p.submittedAt && !p.status).length;
  const memosOpen = (state.memos || []).filter((m) => !m.done).length;
  const lastSync = server.lastSyncAt ? Date.parse(server.lastSyncAt) : 0;
  const syncLabel = app.syncing ? '正在更新 SSH…' : server.lastError ? '更新未成功' : '更新 SSH 服务器';
  const syncSub = app.syncing ? '正在读取 HPC 实时状态' : server.lastError ? (lastSync ? `异常 · ${fmtRelative(lastSync, app.now)}同步过` : '点击重试') : lastSync ? `${fmtRelative(lastSync, app.now)}已更新` : '点击获取实时快照';
  const syncTitle = lastSync ? `点击从 HPC 更新 SSH 快照 · 最近成功：${fmtWhen(lastSync, app.now)}` : '点击从 HPC 更新 SSH 快照（当前尚无成功记录）';
  const nav = DFW_VIEWS.map((v) => {
    let count = 0;
    if (v.id === 'tasks') count = running;
    else if (v.id === 'queue') count = pendingPlans;
    else if (v.id === 'memos') count = memosOpen;
    return `<button type="button" role="tab" aria-selected="${app.ui.view === v.id}" class="dfw-navbtn ${app.ui.view === v.id ? 'is-active' : ''}" data-action="nav" data-view="${v.id}">${ic(v.icon, '', 15)}<span>${esc(v.label)}</span>${count ? `<em>${count}</em>` : ''}</button>`;
  }).join('');
  return `<header class="dfw-topbar">
    <div class="dfw-topbar-inner">
      <button type="button" class="dfw-brand" data-action="nav" data-view="overview" aria-label="回到总览">
        <span class="dfw-brand-mark"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2.9 20 7.35v9.3L12 21.1 4 16.65v-9.3L12 2.9Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 8.4v6.2M8.8 11.9h6.4" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" opacity="0.55"/><circle cx="12" cy="7.6" r="1.5" fill="currentColor"/><circle cx="8.2" cy="14.7" r="1.5" fill="currentColor"/><circle cx="15.8" cy="14.7" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="2.1" fill="currentColor"/></svg></span>
        <span class="dfw-brand-text"><strong>轻量 DFT 研究台</strong><small>HPC · 当前账号 · 本地台账</small></span>
      </button>
      <nav class="dfw-nav" role="tablist" aria-label="研究台视图">${nav}</nav>
      <div class="dfw-topbar-actions">
        <button type="button" class="dfw-syncpill ${app.syncing ? 'is-busy' : ''} ${server.lastError ? 'is-error' : ''}" data-action="sync" aria-label="${esc(syncTitle)}" title="${esc(syncTitle)}${server.lastError ? ` · 最近错误：${esc(server.lastError)}` : ''}" ${app.syncing ? 'disabled' : ''}>
          ${ic('refresh', '', 14)}<span><strong>${esc(syncLabel)}</strong><small>${esc(syncSub)}</small></span>
        </button>
        <button type="button" class="dfw-topicon" data-action="metrics-help-open" title="指标口径与预测说明" aria-label="指标口径与预测说明">${ic('info', '', 17)}</button>
        <button type="button" class="dfw-topagent" data-action="agent-open" data-general="1" title="在独立 DSH 会话中进行只读分析">${ic('sparkles', '', 15)}<span>Agent 分析</span></button>
      </div>
    </div>
  </header>`;
}

function dfwRenderFooter(app) {
  const server = app.state && app.state.server ? app.state.server : {};
  const lastSync = server.lastSyncAt ? Date.parse(server.lastSyncAt) : 0;
  return `<footer class="dfw-footer">
    <div class="dfw-footer-left">${ic('atom', '', 15)}<span>轻量 DFT 研究台</span><em>HPC · 当前账号</em></div>
    <div class="dfw-footer-right">
      <span>${ic('shield', '', 13)} 同步只读；提交 / 取消须二次确认</span>
      <span>${ic('clock', '', 13)} ${lastSync ? `最近同步 ${esc(fmtWhen(lastSync, app.now))}` : '尚未同步'}</span>
    </div>
  </footer>`;
}

function dfwRenderView(app) {
  switch (app.ui.view) {
    case 'tasks': return renderTasksView(app);
    case 'queue': return renderQueueView(app);
    case 'projects': return renderProjectsView(app);
    case 'conclusions': return renderConclusionsView(app);
    case 'memos': return renderMemosView(app);
    case 'server': return renderServerView(app);
    case 'overview':
    default: return renderOverview(app);
  }
}

function dfwRenderHelpOverlay(app) {
  if (!app.ui.helpOpen) return '';
  return `<div class="dfw-overlay dfw-overlay-help" role="dialog" aria-modal="true" aria-label="指标口径与预测说明">
    <button type="button" class="dfw-overlay-scrim" data-action="help-close" aria-label="关闭说明"></button>
    <div class="dfw-overlay-panel dfw-help-panel">
      <div class="dfw-overlay-top"><button type="button" class="dfw-back" data-action="help-close">${ic('arrowLeft', '', 16)} 返回研究台</button><div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">METRICS &amp; METHOD</span><button type="button" class="dfw-iconbtn" data-action="help-close" aria-label="关闭说明">${ic('close', '', 18)}</button></div></div>
      <div class="dfw-help-head"><div class="dfw-eyebrow">HOW TO READ THIS DESK</div><h2>指标口径与预测说明</h2><p>这个工作台只把可观察的东西画成趋势。凡是从趋势外推的时间，都只是启发式估计，不等同于作业结束。</p></div>
      <div class="dfw-help-grid">
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('activity', '', 20)}</span><h3>最大残余力 maxF</h3><p>取 OUTCAR 末尾 <code>TOTAL-FORCE</code> 块中每个原子受力向量的模（3–5 列平方和开根号），再取最大值。只有弛豫 / 离子步任务适用；静态 SCF 和 K 点检查没有“力收敛”，会明确显示为不适用。</p><p class="dfw-muted">是否达到目标由任务 INCAR 的 <code>EDIFFG</code> 决定；台账中的 <code>outcarConverged</code> 与由 maxF 推导的阈值分开保留。</p></article>
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('trendDown', '', 20)}</span><h3>能量收敛 E0 / dE</h3><p><code>E0</code> 是 OSZICAR 最后一步离子电子步的总能；<code>dE</code> 是相邻离子步或 SCF 步之间的能量差。总览与详情中的能量曲线、SCF 残差曲线均直接来自最新 OUTCAR/OSZICAR，不使用占位数据。</p></article>
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('clock', '', 20)}</span><h3>收敛时间 ETA</h3><p>用最近若干离子步的 <code>log(maxF)</code> 对步数做线性回归，结合该任务实际观测到的单步耗时，估计达到目标力所需的时间。只有趋势下降、样本足够且拟合有解释力时才标记为“可估计”；否则显示“暂不可估”，不硬凑时间。</p><p class="dfw-muted">ETA 同时受作业墙钟上限约束；Slurm 分区的真实排队与调度不会被本地线性外推改变。</p></article>
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('rocket', '', 20)}</span><h3>下一投递窗口</h3><p>按当前 Slurm 运行任务的最早结束 / 墙钟时间、待释放核数和台账配额（默认 280 核）推算“最早出现空档”的时间。它假设作业按其墙钟或预测结束时间退场，<strong>不是</strong> Slurm 调度器承诺。</p><p class="dfw-muted">你可以在“服务器”页调整配额上限与自动同步；窗口会在新同步后重算。</p></article>
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('refresh', '', 20)}</span><h3>同步与数据来源</h3><p>同步通过本机配置的 SSH 别名 只读访问 HPC：读取 <code>squeue</code> / <code>scontrol</code> 和作业目录里最新的 OUTCAR、OSZICAR，再写回本机台账。不会改动服务器文件。</p><p class="dfw-muted">阶段目录可能滞后于实际输出，所以阶段以最新输出文件与 Slurm 状态为准。最近同步 / 失败原因在顶部与“服务器”页可见。</p></article>
        <article class="dfw-help-card"><span class="dfw-help-ic">${ic('shield', '', 20)}</span><h3>真实提交与取消</h3><p>投递队列的“准备投递”会先运行 <code>sbatch --test-only submit.slurm</code> 做只读预检并展示命令；只有预检通过且你再次点击确认，才会真正 <code>sbatch</code>。取消作业使用 <code>scancel</code>，同样需要确认。手动“记录为已投递”只写本机台账。</p></article>
        <article class="dfw-help-card dfw-help-card-wide"><span class="dfw-help-ic">${ic('sparkles', '', 20)}</span><h3>Agent 分析</h3><p>Agent 在独立的 DSH 会话中只读查看本页快照，不会自动提交作业、取消计算或改写台账。把回复带入结论详情后，它只是一个未保存的草稿，必须由你在结论编辑区审阅并点击保存。</p></article>
      </div>
      <div class="dfw-help-foot"><button type="button" class="dfw-btn dfw-btn-primary" data-action="help-close">${ic('check', '', 15)} 知道了</button></div>
    </div>
  </div>`;
}

function dfwRenderToast(app) {
  if (!app.toast) return '';
  const tone = app.toast.tone || 'ok';
  const icon = tone === 'error' ? 'alert' : tone === 'info' ? 'info' : 'check';
  return `<div class="dfw-toast is-${esc(tone)}" role="status" aria-live="polite">${ic(icon, '', 16)}<span>${esc(app.toast.text)}</span><button type="button" class="dfw-toast-close" data-action="toast-close" aria-label="关闭提示">${ic('close', '', 13)}</button></div>`;
}

function dfwRenderApp(app) {
  let viewHtml;
  try {
    viewHtml = dfwRenderView(app);
  } catch (error) {
    console.error('[dft-research-bench] view render failed', error);
    viewHtml = `<div class="dfw-view"><div class="dfw-card dfw-render-error">${ic('alert', '', 22)}<div><h2>这个视图渲染失败</h2><p>${esc(String(error && error.message ? error.message : error))}</p></div><button type="button" class="dfw-btn dfw-btn-primary" data-action="boot-retry">${ic('refresh', '', 14)} 重新加载</button></div></div>`;
  }
  return `<div class="dfw-app" data-dfw-view="${esc(app.ui.view)}">
    <div class="dfw-scroll" data-dfw-scroll>
      ${dfwRenderTopbar(app)}
      <main class="dfw-main" id="dfw-main" tabindex="-1">${viewHtml}</main>
      ${dfwRenderFooter(app)}
    </div>
    ${dfwRenderGlobalOverlays(app)}
    ${renderActionConfirm(app)}
    ${dfwRenderHelpOverlay(app)}
    ${renderAgentDrawer(app)}
    ${dfwRenderToast(app)}
  </div>`;
}

/* Task / memo / conclusion overlays are opened from several views (watch-list
   arrows from the overview, memo preview cards, archive lists …). The per-view
   renderers already mount them while their own view is visible; mount the same
   dialogs globally for cross-view openings so they never disappear silently. */
function dfwRenderGlobalOverlays(app) {
  const view = app.ui.view;
  let html = '';
  if (view !== 'tasks') {
    const tu = ensureTaskUi(app);
    const detailTask = tu.detailId ? (app.state.tasks || []).find((t) => t.id === tu.detailId) : null;
    if (detailTask) html += renderTaskDetailOverlay(app, detailTask);
  }
  if (view !== 'memos') {
    const mu = ensureMemoUi(app);
    if (mu.detailId) html += renderMemoDetailOverlay(app);
  }
  if (view !== 'conclusions') {
    const cu = ensureConclusionUi(app);
    if (cu.detailId) html += renderConclusionDetailOverlay(app);
  }
  return html;
}

/* ------------------------------------------------------------------- boot */

async function dfwBoot(app) {
  if (app._unmounted) return;
  app.bootLoading = true;
  app.bootError = '';
  if (!app.loaded) dfwPaint(app);
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (app._unmounted) return;
    try {
      const data = await dfwApi('/state');
      dfwAbsorbState(app, data);
      app.bootLoading = false;
      app.bootError = '';
      dfwPaint(app);
      dfwAfterBoot(app);
      return;
    } catch (error) {
      lastError = error;
      if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 1300));
    }
  }
  if (app._unmounted) return;
  app.bootLoading = false;
  app.bootError = dfwErrorText(lastError);
  dfwPaint(app);
}

function dfwAfterBoot(app) {
  setTimeout(() => { if (!app._unmounted) dfwMaybeAutoSync(app); }, 1400);
}

function dfwStartTimers(app) {
  app._tick = setInterval(() => {
    if (app._unmounted) return;
    app.now = Date.now();
    dfwMaybeAutoSync(app);
  }, 15000);
  app._visibility = () => {
    if (app._unmounted || document.hidden) return;
    app.now = Date.now();
    dfwMaybeAutoSync(app);
    if (app.loaded) {
      // Refresh relative timestamps only if the user is not editing.
      if (!dfwIsEditing(app)) dfwPaint(app);
    }
  };
  document.addEventListener('visibilitychange', app._visibility);
}

function dfwMaybeAutoSync(app) {
  if (app._unmounted || !app.loaded || app.syncing || app.bootLoading || document.hidden) return;
  if (!app.state || !app.state.settings || app.state.settings.autoSync === false) return;
  const server = app.state.server || {};
  const last = Math.max(
    Date.parse(server.lastSyncAt || 0) || 0,
    Date.parse(server.lastAttemptAt || 0) || 0,
  );
  const interval = Math.max(30, Number(app.state.settings.syncIntervalSec) || 180) * 1000;
  if (!last || Date.now() - last >= interval) {
    dfwSync(app, { manual: false });
  }
}

async function dfwSync(app, { manual = true } = {}) {
  if (app._unmounted) return false;
  if (app.syncing) {
    if (manual) {
      dfwToast(app, '已有一个同步正在进行，请稍候。', 'info');
      dfwPaint(app);
    }
    return false;
  }
  app.syncing = true;
  if (manual) dfwPaint(app);
  try {
    const data = await dfwApi('/sync', { method: 'POST', body: {} });
    dfwAbsorbState(app, data, { syncFlag: false });
    app.syncing = false;
    if (manual) {
      dfwToast(app, data.joined ? '已附上正在进行的同步。' : '已同步 HPC 队列与最新输出。', 'ok');
      dfwPaint(app);
    } else if (!dfwIsEditing(app)) {
      dfwPaint(app);
    }
    return true;
  } catch (error) {
    app.syncing = false;
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data, { syncFlag: false });
    if (manual) {
      dfwToast(app, `同步失败：${dfwErrorText(error)}`, 'error');
      dfwPaint(app);
    } else if (!dfwIsEditing(app)) {
      dfwPaint(app);
    }
    return false;
  }
}

/* -------------------------------------------------------- generic actions */

async function dfwAction(app, action, payload = {}) {
  const data = await dfwApi('/action', { method: 'POST', body: { action, payload } });
  if (data.state) dfwAbsorbState(app, data);
  else {
    // A few endpoints only return summary; refresh so the UI is never stale.
    try { const fresh = await dfwApi('/state'); dfwAbsorbState(app, fresh); } catch (_) { /* keep local state */ }
  }
  return data;
}

async function dfwRefreshState(app) {
  const data = await dfwApi('/state');
  dfwAbsorbState(app, data);
  return data;
}

function dfwFindTask(app, id) {
  return (app.state.tasks || []).find((t) => String(t.id) === String(id)) || null;
}

function dfwPlanSort(a, b) {
  return (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
}

function dfwFormValue(form, name) {
  const el = form && form.elements ? form.elements.namedItem(name) : null;
  if (!el) return '';
  if (typeof el.value === 'string') return el.value;
  return '';
}

function dfwOpenConfirm(app, confirm) {
  app.ui.confirm = confirm;
  app.ui.helpOpen = false;
  dfwPaint(app);
}

async function dfwPreviewSubmit(app, planId, confirmRef) {
  const c = confirmRef || app.ui.confirm;
  if (!c || c.type !== 'submit-plan') return;
  c.previewStatus = 'loading';
  c.previewOutput = '';
  c.previewError = '';
  c.busy = false;
  c.error = '';
  dfwPaint(app);
  try {
    const data = await dfwApi('/job-action', {
      method: 'POST',
      body: { op: 'preview-submit', planId },
      allowNotOk: true,
    });
    if (app.ui.confirm !== c) return;
    if (data.state) dfwAbsorbState(app, data);
    c.previewStatus = data.ok ? 'ok' : 'fail';
    c.previewOutput = String(data.output || data.command || '');
    const apiError = data.error && typeof data.error === 'object'
      ? String(data.error.message || data.error.code || '')
      : String(data.error || '');
    c.previewError = data.ok ? '' : String(apiError || data.stderr || data.output || 'sbatch --test-only 未通过。');
    c.state = data.state || null;
    dfwPaint(app);
  } catch (error) {
    if (app.ui.confirm !== c) return;
    c.previewStatus = 'error';
    c.previewError = dfwErrorText(error);
    dfwPaint(app);
  }
}

async function dfwExecuteConfirm(app) {
  const c = app.ui.confirm;
  if (!c || c.busy) return;
  if (c.type === 'submit-plan') {
    if (c.previewStatus !== 'ok') return;
    c.busy = true;
    c.error = '';
    dfwPaint(app);
    try {
      const data = await dfwApi('/job-action', { method: 'POST', body: { op: 'submit-plan', planId: c.planId, confirm: true } });
      if (data.state) dfwAbsorbState(app, data);
      const jobId = data.slurmJobId || data.jobId || data.submittedJobId || (data.result && data.result.jobId) || '';
      app.ui.confirm = null;
      const msg = jobId ? `已提交到 HPC：Slurm #${jobId}。下一次同步后会进入任务台账。` : '已提交到 HPC。下一次同步后会进入任务台账。';
      dfwToast(app, msg, 'ok');
      dfwPaint(app);
      setTimeout(() => { if (!app._unmounted) dfwSync(app, { manual: false }); }, 900);
    } catch (error) {
      c.busy = false;
      c.error = dfwErrorText(error);
      if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
      dfwPaint(app);
    }
    return;
  }
  if (c.type === 'cancel-job') {
    c.busy = true;
    c.error = '';
    dfwPaint(app);
    try {
      const data = await dfwApi('/job-action', { method: 'POST', body: { op: 'cancel-job', jobId: c.jobId, confirm: true } });
      if (data.state) dfwAbsorbState(app, data);
      app.ui.confirm = null;
      dfwToast(app, `已发送 scancel #${c.jobId}。下一次同步会刷新作业状态。`, 'ok');
      dfwPaint(app);
      setTimeout(() => { if (!app._unmounted) dfwSync(app, { manual: false }); }, 900);
    } catch (error) {
      c.busy = false;
      c.error = dfwErrorText(error);
      if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
      dfwPaint(app);
    }
    return;
  }
  if (c.type === 'delete-plan' || c.type === 'archive-project' || c.type === 'restore-project' || c.type === 'delete-conclusion' || c.type === 'delete-memo') {
    c.busy = true;
    c.error = '';
    dfwPaint(app);
    let action = '';
    let payload = {};
    let okMsg = '';
    if (c.type === 'delete-plan') { action = 'plan.delete'; payload = { id: c.planId }; okMsg = '计划已删除。'; }
    else if (c.type === 'archive-project') { action = 'project.archive'; payload = { id: c.projectId }; okMsg = '项目已归档，可在项目页随时恢复。'; }
    else if (c.type === 'restore-project') { action = 'project.restore'; payload = { id: c.projectId }; okMsg = '项目已恢复为进行中。'; }
    else if (c.type === 'delete-conclusion') { action = 'conclusion.delete'; payload = { id: c.conclusionId }; okMsg = '结论已永久删除。'; }
    else if (c.type === 'delete-memo') { action = 'memo.delete'; payload = { id: c.memoId }; okMsg = '备忘已永久删除。'; }
    try {
      const data = await dfwAction(app, action, payload);
      if (c.type === 'delete-conclusion') {
        const cu = ensureConclusionUi(app);
        if (String(cu.detailId) === String(c.conclusionId)) { cu.detailId = null; cu.pendingDraft = null; cu.deleteArmed = false; }
      }
      if (c.type === 'delete-memo') {
        const mu = ensureMemoUi(app);
        if (String(mu.detailId) === String(c.memoId)) { mu.detailId = null; mu.pendingDraft = null; mu.deleteArmed = false; }
      }
      app.ui.confirm = null;
      dfwToast(app, okMsg, 'ok');
      dfwPaint(app);
    } catch (error) {
      c.busy = false;
      c.error = dfwErrorText(error);
      if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
      dfwPaint(app);
    }
    return;
  }
  // Fallback for any future generic confirmation: close without doing damage.
  app.ui.confirm = null;
  dfwPaint(app);
}

/* ------------------------------------------------------------ Agent flows */

function dfwAgentContextFromButton(app, btn) {
  const type = btn.dataset.contextType || '';
  const id = btn.dataset.contextId || btn.dataset.id || '';
  if (type) return { type, id: String(id) };
  if (btn.closest('.dfw-overlay-task')) {
    const tu = ensureTaskUi(app);
    return { type: 'task', id: String(tu.detailId || '') };
  }
  return { type: 'general', id: '' };
}

function dfwOpenAgent(app, context, prompt = '') {
  const ag = ensureAgentUi(app);
  const same = ag.open && ag.context && ag.context.type === context.type && String(ag.context.id) === String(context.id);
  const threads = agentThreadsFor(app, context) || [];
  ag.context = { type: context.type || 'general', id: String(context.id || '') };
  ag.open = true;
  ag.maximized = false;
  ag.unavailable = '';
  ag.applyError = '';
  if (!ag.busy) {
    ag.error = '';
    if (!same) {
      ag.threadId = threads[0] ? threads[0].id : null;
      ag.sessionId = threads[0] && threads[0].sessionId ? threads[0].sessionId : null;
      ag.input = prompt || '';
      ag.live = '';
      ag.applyText = '';
    } else if (prompt) {
      ag.input = prompt;
    }
    if (ag.threadId) {
      const th = (app.state.threads || []).find((t) => t.id === ag.threadId);
      if (th) ag.sessionId = th.sessionId || ag.sessionId || null;
    }
    ag.applyTarget = ag.context.type === 'conclusion' && ag.context.id ? ag.context.id : 'new';
  }
  app._agentScrollBottom = true;
  app._focusAfterPaint = '[data-ui="agent-input"]';
  dfwPaint(app);
  // Model catalog / this thread's saved selection are loaded after the first
  // paint so opening the drawer never waits on the network. Failures are
  // rendered inline by dfwPaintAgentModel with a retry action.
  if (typeof dfwAgentOnOpen === 'function') dfwAgentOnOpen(app);
}

function dfwApplyAgent(app) {
  const ag = ensureAgentUi(app);
  const text = String(ag.applyText || '').trim();
  if (!text) {
    ag.applyError = '没有可带入的 Agent 回复。请先让 Agent 完成一轮分析。';
    dfwPaint(app);
    return;
  }
  const cu = ensureConclusionUi(app);
  let target = String(ag.applyTarget || 'new');
  const exists = target === 'new' || (app.state.conclusions || []).some((c) => String(c.id) === target);
  if (!exists) target = 'new';
  cu.detailId = target;
  cu.pendingDraft = { id: target, patch: { summary: text } };
  cu.error = '';
  cu.deleteArmed = false;
  ag.open = false;
  app.ui.view = 'conclusions';
  app._focusAfterPaint = '[data-ui="conclusion-summary"]';
  app._newDraftNotice = true;
  dfwToast(app, '已把回复带入结论详情，请审阅、补充后点击保存。', 'ok');
  dfwPaint(app);
}

/* `dfwPaint` replaces the whole host.  Agent conversations must stay steady
 * while tokens arrive, so opening a stream and committing its reply are both
 * done in place: the drawer, transcript container and composer textarea keep
 * their identity, caret, draft and scroll position from the first token
 * through the final message. */
function dfwAgentSubbarInnerHtml(app, ag) {
  const threads = agentThreadsFor(app, ag.context) || [];
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  const threadOptions = [{ value: '__new__', label: '＋ 新对话（当前场景）' }, ...threads.map((t) => ({
    value: t.id,
    label: `${t.title || '分析对话'} · ${fmtWhen(agentTime(t.updatedAt || t.createdAt), app.now)}`,
  }))];
  const selectedThread = thread && threads.some((t) => t.id === thread.id) ? thread.id : '__new__';
  return `<div class="dfw-agent-subbarinner">
    <div class="dfw-agent-threadselwrap">
      <label class="dfw-agent-threadlabel" for="dfw-agent-thread">对话</label>
      <div class="dfw-agent-threadsel">${selectHtml('agentThread', threadOptions, selectedThread, 'id="dfw-agent-thread" data-change="agent-thread" aria-label="当前场景的历史对话"')}</div>
    </div>
    <div class="dfw-agent-threadactions">
      <button type="button" class="dfw-agent-ghostbtn" data-action="agent-new" ${ag.busy ? 'disabled' : ''} title="开始新对话">${ic('plus', '', 14)} <span>新对话</span></button>
      ${thread ? `<button type="button" class="dfw-agent-ghostbtn dfw-agent-delete${ag.deleteArmed === thread.id ? ' is-armed' : ''}" data-action="agent-delete" ${ag.busy ? 'disabled' : ''} title="删除当前对话的本地记录；已在主对话中打开的 DSH 会话不受影响">${ic('trash', '', 14)} <span>${ag.deleteArmed === thread.id ? '确认删除' : '删除'}</span></button>` : ''}
    </div>
  </div>`;
}

function dfwAgentStreamParts(app) {
  const layer = app.host && app.host.querySelector ? app.host.querySelector('#dfw-agent-layer') : null;
  if (!layer) return null;
  const drawer = layer.querySelector('.dfw-agent-drawer');
  const body = layer.querySelector('.dfw-agent-body');
  const threadBox = body ? body.querySelector('.dfw-agent-thread') : null;
  const input = layer.querySelector('[data-ui="agent-input"]');
  const footer = layer.querySelector('.dfw-agent-composer');
  if (!drawer || !body || !threadBox || !input || !footer) return null;
  return { layer, drawer, body, threadBox, input, footer, doc: app.host.ownerDocument || (typeof document !== 'undefined' ? document : null) };
}

function dfwAgentPatchStreamChrome(app, parts, streaming) {
  const ag = ensureAgentUi(app);
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  const subbar = parts.drawer.querySelector('.dfw-agent-subbar');
  if (subbar) subbar.innerHTML = dfwAgentSubbarInnerHtml(app, ag);

  const actions = parts.drawer.querySelector('.dfw-agent-headactions');
  if (actions) {
    const pill = actions.querySelector('.dfw-agent-busy-pill');
    if (streaming && !pill) {
      const node = parts.doc.createElement('span');
      node.className = 'dfw-agent-busy-pill';
      node.setAttribute('role', 'status');
      node.innerHTML = '<i class="dfw-agent-busydot" aria-hidden="true"></i> 正在生成';
      actions.insertBefore(node, actions.firstChild);
    } else if (!streaming && pill) {
      pill.remove();
    }
  }

  const modelctl = parts.drawer.querySelector('[data-agent-modelctl]');
  if (modelctl) modelctl.innerHTML = agentModelCtlHtml(app, ag);

  const box = parts.footer.querySelector('.dfw-agent-composerbox');
  if (box) box.classList.toggle('is-busy', streaming);
  const sugg = parts.footer.querySelector('.dfw-agent-suggestions');
  if (sugg) sugg.style.display = streaming ? 'none' : '';

  const available = Boolean(app.agentRuntime) && !ag.unavailable;
  const sessionId = (thread && thread.sessionId) || ag.sessionId || '';
  const composeActions = parts.footer.querySelector('.dfw-agent-composeactions');
  if (composeActions) {
    const continueBtn = sessionId
      ? `<button type="button" class="dfw-agent-ghostbtn dfw-agent-continue" data-action="agent-continue" title="把当前页面 Agent 对话交给当前主对话，并发送一条交接消息继续分析" ${(ag.busy || ag.handoffBusy) ? 'disabled' : ''}>${ic('external', '', 13)} <span>${ag.handoffBusy ? '正在交给主对话…' : '在主对话继续'}</span></button>`
      : '';
    const tail = streaming
      ? `<button type="button" class="dfw-agent-iconbtn dfw-agent-stop" data-action="agent-stop" aria-label="停止生成" title="停止生成">${ic('stop', '', 15)}</button>`
      : `<button type="button" class="dfw-agent-iconbtn dfw-agent-send" data-action="agent-send" aria-label="发送消息" title="发送（Ctrl + Enter）" ${(!available || !String(parts.input.value || '').trim()) ? 'disabled' : ''}>${ic('arrowUp', '', 16)}</button>`;
    composeActions.innerHTML = continueBtn + tail;
  }
  const hint = parts.footer.querySelector('.dfw-agent-keyhint');
  if (hint) hint.innerHTML = streaming ? `${ic('info', '', 12)} 正在生成，可点停止取消本轮` : 'Enter 换行 · Ctrl + Enter 发送';
  parts.drawer.setAttribute('aria-busy', streaming ? 'true' : 'false');
}

function dfwAgentLiveMessageHtml(app) {
  const ag = ensureAgentUi(app);
  return `<div class="dfw-agent-msg is-assistant is-live" data-agent-live data-message-id="__live__">
    <div class="dfw-agent-msg-meta"><span class="dfw-agent-avatar assistant" aria-hidden="true">${ic('sparkles', '', 13)}</span><span class="dfw-agent-author">Agent</span><time data-agent-live-status>正在生成…</time></div>
    <div class="dfw-agent-bubble"><div class="dfw-agent-livebody" data-ui="agent-live-body">${agentLiveInnerHtml(ag)}</div></div>
  </div>`;
}

function dfwAgentStreamBegin(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open || !ag.busy) return false;
  const parts = dfwAgentStreamParts(app);
  if (!parts) return false;
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  const messages = (thread && thread.messages) || [];
  const userMsg = messages.length ? messages[messages.length - 1] : null;
  if (!userMsg || userMsg.role !== 'user') return false;
  const prior = messages.slice(0, -1);

  // Append only. Existing committed message nodes stay in the DOM (never replace
  // threadBox.innerHTML on a continuation turn) so their scroll position and
  // identity survive the turn boundary. Drop transient idle-only siblings first.
  Array.from(parts.threadBox.children).forEach((node) => {
    if (node.classList && (node.classList.contains('dfw-agent-welcome') || node.classList.contains('dfw-agent-error') || node.classList.contains('dfw-agent-apply') || node.classList.contains('is-live'))) node.remove();
  });
  const committed = Array.from(parts.threadBox.children).filter((node) => node.classList && node.classList.contains('dfw-agent-msg') && !node.classList.contains('is-live'));
  const sameIds = committed.length === prior.length && committed.every((node, index) => node.getAttribute('data-message-id') === String(prior[index].id || ''));
  if (!sameIds) {
    // Only reconcile when the DOM and state genuinely disagree (e.g. a repaired
    // local thread). In the normal path this branch is never taken.
    parts.threadBox.innerHTML = prior.map((m) => agentMessageHtml(m, app)).join('');
  }
  parts.threadBox.insertAdjacentHTML('beforeend', agentMessageHtml(userMsg, app) + dfwAgentLiveMessageHtml(app));
  app._agentStreaming = true;
  parts.input.value = '';
  dfwAgentPatchStreamChrome(app, parts, true);
  // Keep the caret in the composer: the user can keep typing a follow-up or
  // draft while the reply streams in. This also lets them stop at any moment.
  try {
    parts.input.focus({ preventScroll: true });
    parts.input.setSelectionRange(0, 0);
  } catch (_) { try { parts.input.focus(); } catch (_) { /* ignore */ } }
  parts.body.scrollTop = parts.body.scrollHeight;
  app._agentScrollBottom = false;
  return true;
}

function dfwAgentStreamFinish(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open || ag.busy) return false;
  const parts = dfwAgentStreamParts(app);
  if (!parts) return false;
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  const messages = (thread && thread.messages) || [];
  const liveNode = parts.threadBox.querySelector(':scope > [data-agent-live]');
  if (!liveNode) return false;
  const active = parts.doc ? parts.doc.activeElement : null;
  const hadInputFocus = active === parts.input;
  const selStart = parts.input.selectionStart;
  const selEnd = parts.input.selectionEnd;
  const prevScroll = parts.body.scrollTop;
  const nearBottom = (parts.body.scrollHeight - parts.body.scrollTop - parts.body.clientHeight) < 32;

  // Promote the existing live node into the committed assistant message: same
  // outer element and same DOM id, no rebuild of the transcript. Only its inner
  // markup changes from raw stream text to the final rendered Markdown.
  const last = messages.length ? messages[messages.length - 1] : null;
  const assistant = last && last.role === 'assistant' ? last : null;
  if (assistant) {
    const tmp = parts.doc.createElement('div');
    tmp.innerHTML = agentMessageHtml(assistant, app);
    const fresh = tmp.firstElementChild;
    if (fresh) {
      liveNode.className = fresh.className;
      if (fresh.hasAttribute('data-message-id')) liveNode.setAttribute('data-message-id', fresh.getAttribute('data-message-id'));
      else liveNode.removeAttribute('data-message-id');
      liveNode.removeAttribute('data-agent-live');
      liveNode.innerHTML = fresh.innerHTML;
    } else {
      liveNode.remove();
    }
  } else {
    // A failed/aborted turn without assistant text: keep the user message, drop
    // the empty live bubble and show the error line below it.
    liveNode.remove();
  }
  parts.threadBox.querySelectorAll(':scope > .dfw-agent-error, :scope > .dfw-agent-apply').forEach((node) => node.remove());
  if (ag.error) parts.threadBox.insertAdjacentHTML('beforeend', `<div class="dfw-agent-error" role="alert">${ic('alert', '', 14)} <span>${esc(ag.error)}</span></div>`);
  if (!ag.busy) parts.threadBox.insertAdjacentHTML('beforeend', renderAgentApply(app, ag));
  app._agentStreaming = false;
  dfwAgentPatchStreamChrome(app, parts, false);
  if (nearBottom) parts.body.scrollTop = parts.body.scrollHeight;
  else parts.body.scrollTop = prevScroll;
  try {
    if (hadInputFocus || (parts.doc && parts.doc.activeElement === parts.doc.body)) {
      parts.input.focus({ preventScroll: true });
      if (typeof selStart === 'number' && typeof selEnd === 'number') parts.input.setSelectionRange(selStart, selEnd);
    }
  } catch (_) { /* focus is best effort */ }
  return true;
}

async function dfwSendAgent(app) {
  const ag = ensureAgentUi(app);
  if (ag.busy) return;
  const text = String(ag.input || '').trim();
  if (!text) return;
  if (!app.agentRuntime) {
    ag.error = 'Agent 运行时尚未就绪。请刷新页面后重试。';
    dfwPaint(app);
    return;
  }
  ag.error = '';
  ag.applyError = '';
  ag.live = '';
  ag.applyText = '';
  ag.busy = true;
  app._agentScrollBottom = true;
  const context = { type: ag.context.type || 'general', id: String(ag.context.id || '') };
  const prompt = buildAgentPrompt(app, context, text);
  const nowIso = new Date().toISOString();
  let threadId = ag.threadId || null;
  let streamUiStarted = false;
  try {
    if (!threadId) {
      const beforeIds = new Set((app.state.threads || []).map((t) => t.id));
      await dfwAction(app, 'thread.create', {
        contextType: context.type,
        contextId: context.id,
        title: truncate(text, 34),
        transport: 'dsh',
        messages: [{ role: 'user', content: text, createdAt: nowIso }],
      });
      const added = (app.state.threads || []).filter((t) => !beforeIds.has(t.id));
      const found = added[0] || (app.state.threads || []).find((t) => t.contextType === context.type && String(t.contextId) === String(context.id));
      if (!found) throw new Error('线程创建后未能读取本地会话记录。');
      threadId = found.id;
      ag.threadId = threadId;
    } else {
      await dfwAction(app, 'thread.append', { id: threadId, message: { role: 'user', content: text, createdAt: nowIso } });
    }
    ag.input = '';
    streamUiStarted = dfwAgentStreamBegin(app);
    if (!streamUiStarted) dfwPaint(app);
    const threadForAsk = () => (app.state.threads || []).find((t) => t.id === threadId) || { id: threadId };
    const result = await app.agentRuntime.ask(threadForAsk(), prompt, {
      model: ag.model || undefined,
      onSession: async (sid) => {
        ag.sessionId = sid;
        if (threadId) {
          try { await dfwAction(app, 'thread.update', { id: threadId, patch: { sessionId: sid, transport: 'dsh' } }); } catch (_) { /* response can still continue */ }
        }
      },
      onDelta: (liveText) => {
        ag.live = liveText;
        dfwPaintAgentLive(app);
      },
    });
    ag.busy = false;
    ag.live = '';
    const content = String(result && result.text ? result.text : '').trim();
    if (content) {
      if (threadId) {
        try {
          await dfwAction(app, 'thread.append', {
            id: threadId,
            message: { role: 'assistant', content, createdAt: new Date().toISOString(), meta: result && result.sessionId ? { sessionId: result.sessionId } : {} },
          });
        } catch (error) {
          ag.error = `回复已生成，但写入本地线程失败：${dfwErrorText(error)}`;
        }
      }
      ag.applyText = content;
      ag.applyError = '';
      if (ag.context.type === 'conclusion' && ag.context.id) ag.applyTarget = ag.context.id;
      else if (!ag.applyTarget) ag.applyTarget = 'new';
    }
    if (result && result.sessionId) ag.sessionId = result.sessionId;
    if (!result || !result.ok) {
      if (result && result.aborted) ag.error = '已停止本轮生成。';
      else ag.error = result && result.error ? result.error : 'Agent 未返回可用回复。';
    }
  } catch (error) {
    ag.busy = false;
    ag.live = '';
    ag.error = dfwErrorText(error);
  }
  if (streamUiStarted) {
    app._agentScrollBottom = false;
    const finishedInPlace = dfwAgentStreamFinish(app);
    if (!finishedInPlace) { app._agentStreaming = false; dfwPaint(app); }
  } else {
    app._agentScrollBottom = true;
    dfwPaint(app);
  }
}

function dfwOpenMainSession(app, sessionId) {
  const ctx = typeof app.getCtx === 'function' ? app.getCtx() : null;
  if (!ctx) throw new Error('无法访问 DSH 上下文。');
  const candidates = [];
  // Cordis client Context throws on reading a service that was not declared
  // in `inject`, so probe each route defensively instead of touching unknown
  // properties such as `ctx.workspace` while building the list.
  try { candidates.push(ctx.uiWorkspace); } catch (_) { /* not declared here */ }
  try {
    if (typeof ctx.get === 'function') candidates.push(ctx.get('uiWorkspace'));
  } catch (_) { /* service unavailable */ }
  for (const candidate of candidates) {
    if (candidate && typeof candidate.openSession === 'function') return candidate.openSession(sessionId);
  }
  throw new Error('当前 DSH 版本未提供打开主对话会话的入口（uiWorkspace.openSession）。');
}

function dfwResolveUiSession(ctx) {
  try { if (ctx && ctx.uiSession) return ctx.uiSession; } catch (_) { /* not declared here */ }
  try {
    if (ctx && typeof ctx.get === 'function') return ctx.get('uiSession') || null;
  } catch (_) { /* service unavailable */ }
  return null;
}

function dfwResolveSessions(ctx) {
  try { if (ctx && ctx.sessions) return ctx.sessions; } catch (_) { /* not declared here */ }
  try {
    if (ctx && typeof ctx.get === 'function') return ctx.get('sessions') || null;
  } catch (_) { /* service unavailable */ }
  return null;
}

function dfwCurrentMainSessionId(ctx) {
  const uiSession = dfwResolveUiSession(ctx);
  if (!uiSession) return '';
  const sources = [];
  try { if (uiSession.adapter && uiSession.adapter.current) sources.push(uiSession.adapter.current); } catch (_) { /* ignore */ }
  try { if (uiSession.current) sources.push(uiSession.current); } catch (_) { /* ignore */ }
  for (const source of sources) {
    try {
      const value = source && typeof source.getSnapshot === 'function'
        ? source.getSnapshot()
        : (source && typeof source === 'object' && 'value' in source ? source.value : null);
      if (value && value.key) return String(value.key);
    } catch (_) { /* try the next source shape */ }
  }
  return '';
}

function dfwIsPageAgentSession(app, row) {
  if (!row) return false;
  const id = String(row.id || '');
  if (id && (app.state.threads || []).some((t) => t && String(t.sessionId || '') === id)) return true;
  const title = String(row.displayTitle || row.title || '');
  // Page Agent sessions are created from `buildAgentPrompt`, whose first line
  // is this fixed prefix. They are the sessions that "在主对话继续" used to
  // open before the handoff behaviour existed; never treat them as the user's
  // real main conversation.
  return /^你是「轻量 DFT 研究台」页面/.test(title) || title.includes('页面内的分析助手');
}

function dfwFindMainSessionId(app, ctx) {
  const sessions = dfwResolveSessions(ctx);
  let byId = {};
  try {
    const snap = sessions && sessions.list && typeof sessions.list.getSnapshot === 'function'
      ? sessions.list.getSnapshot() : null;
    byId = snap && snap.byId ? snap.byId : {};
  } catch (_) { /* fall through with empty list */ }
  const rows = Object.values(byId || {}).filter((row) => row && row.id);
  const isRealUserSession = (row) => row && !dfwIsPageAgentSession(app, row)
    && row.origin !== 'subagent' && !row.parentId && row.blank !== true;
  const currentId = dfwCurrentMainSessionId(ctx);
  if (currentId && !dfwIsPageAgentSession(app, byId[currentId] || { id: currentId })) return currentId;
  const mainRows = rows.filter((row) => isRealUserSession(row) && Number((row.retainedBy && row.retainedBy.mainView) || 0) > 0);
  const pool = mainRows.length ? mainRows : rows.filter(isRealUserSession);
  pool.sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0));
  return pool.length ? String(pool[0].id) : '';
}

function dfwHandoffScene(app, context) {
  const type = context && context.type ? String(context.type) : 'general';
  const id = context && context.id !== undefined && context.id !== null ? String(context.id) : '';
  const state = app.state || {};
  if (type === 'task') {
    const task = (state.tasks || []).find((t) => String(t.id) === id);
    if (task) return `任务台账：${(task.job && (task.job.jobId || task.job.name)) || task.topic || id}`;
    return '任务台账';
  }
  if (type === 'conclusion') {
    const item = (state.conclusions || []).find((c) => String(c.id) === id);
    return item ? `结论：${item.title || id}` : '结论台账';
  }
  if (type === 'memo') {
    const item = (state.memos || []).find((m) => String(m.id) === id);
    return item ? `备忘：${item.title || id}` : '备忘台账';
  }
  return '工作台总览（一般分析）';
}

function dfwBuildMainHandoff(app, thread, context) {
  const MAX = 6500;
  const messages = (thread && Array.isArray(thread.messages) ? thread.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant'))
    .map((m) => `${m.role === 'user' ? '用户' : '页面 Agent'}：${String(m.content || '').trim()}`)
    .filter((line) => !/：$/.test(line));
  let transcript = messages.join('\n\n');
  let clipped = false;
  if (transcript.length > MAX) {
    transcript = transcript.slice(-MAX);
    clipped = true;
  }
  const scene = dfwHandoffScene(app, context);
  const header = '【轻量 DFT 研究台 · 主对话继续】\n'
    + '我在「轻量 DFT 研究台」页面内的 Agent 对话里做了一段分析。请接手下面的上下文，在当前主对话中继续，不要从头重复。\n'
    + '你可以使用当前主对话可用的工具；涉及实时任务或服务器数据时，以工作台实时同步或只读查询为准，不要编造。\n';
  const body = transcript
    ? `\n场景：${scene}\n\n--- 页面 Agent 对话记录${clipped ? '（较早内容已省略）' : ''} ---\n${transcript}\n--- 记录结束 ---\n`
    : `\n场景：${scene}\n（当前页面 Agent 对话尚无消息记录。）\n`;
  return `${header}${body}\n请直接接着上面的分析继续：先用要点确认你已掌握的关键结论与未决问题，再给出下一步判断和可执行建议。`;
}

async function dfwContinueInMain(app) {
  const ag = ensureAgentUi(app);
  if (ag.busy || ag.handoffBusy) {
    dfwToast(app, '请先停止当前生成，再在主对话继续。', 'info');
    dfwPaint(app);
    return;
  }
  const ctx = typeof app.getCtx === 'function' ? app.getCtx() : null;
  if (!ctx) {
    dfwToast(app, '无法访问 DSH 上下文，不能继续到主对话。', 'error');
    dfwPaint(app);
    return;
  }
  const sessions = dfwResolveSessions(ctx);
  if (!sessions || typeof sessions.retain !== 'function') {
    dfwToast(app, '当前 DSH 版本未提供主对话会话服务（sessions.retain）。', 'error');
    dfwPaint(app);
    return;
  }
  const targetId = dfwFindMainSessionId(app, ctx);
  if (!targetId) {
    dfwToast(app, '未找到可继续的主对话。请先在左侧打开一个主对话，再回到工作台点击此按钮。', 'info');
    dfwPaint(app);
    return;
  }
  const thread = (app.state.threads || []).find((t) => t.id === ag.threadId) || null;
  const handoff = dfwBuildMainHandoff(app, thread, ag.context);
  ag.handoffBusy = true;
  ag.error = '';
  dfwPaint(app);
  let ref = null;
  try {
    ref = sessions.retain(targetId, { source: 'dftBenchPage' });
    const binding = await ref.ready;
    const session = binding && binding.session;
    if (!session || typeof session.prompt !== 'function') throw new Error('DSH 主对话会话不支持发送消息。');
    const res = await session.prompt([{ type: 'text', text: handoff }], 'queue');
    if (!res || res.ok !== true) throw new Error((res && res.error && res.error.message) || 'DSH 没有接受这条交接消息。');
    await dfwOpenMainSession(app, targetId);
    ag.open = false;
    ag.handoffBusy = false;
    dfwToast(app, '已把当前对话交给主对话，并发送了一条交接消息。', 'ok');
  } catch (error) {
    ag.handoffBusy = false;
    ag.error = `交给主对话失败：${dfwErrorText(error)}`;
    dfwToast(app, ag.error, 'error');
    dfwPaint(app);
  } finally {
    try { if (ref && typeof ref.release === 'function') ref.release(); } catch (_) { /* ignore */ }
  }
}

/* --------------------------------------------------------- knowledge save */

function dfwCollectConclusionForm(form) {
  const val = (name) => String(dfwFormValue(form, name) || '').trim();
  const evidence = [];
  try { form.querySelectorAll('input[name="evidenceJobIds"]:checked').forEach((el) => evidence.push(String(el.value))); } catch (_) { /* ignore */ }
  return {
    title: val('title'),
    projectId: val('projectId'),
    topic: val('topic'),
    tags: val('tags').split(/[,，]/).map((s) => s.trim()).filter(Boolean),
    confidence: val('confidence') || 'pending',
    summary: val('summary'),
    evidenceJobIds: evidence,
  };
}

async function dfwSaveConclusion(app, form, { silent = false } = {}) {
  const cu = ensureConclusionUi(app);
  const existingId = String(dfwFormValue(form, 'id') || '').trim();
  const payload = dfwCollectConclusionForm(form);
  if (!payload.title) {
    cu.error = '请填写结论标题（必填）。';
    cu.pendingDraft = { id: existingId || 'new', patch: payload };
    dfwToast(app, cu.error, 'error');
    dfwPaint(app);
    app._focusAfterPaint = '[data-ui="conclusion-title"]';
    return null;
  }
  cu.error = '';
  cu.pendingDraft = { id: existingId || 'new', patch: payload };
  try {
    let savedId = existingId;
    if (existingId) {
      await dfwAction(app, 'conclusion.update', { id: existingId, patch: payload });
    } else {
      const beforeIds = new Set((app.state.conclusions || []).map((c) => c.id));
      await dfwAction(app, 'conclusion.create', payload);
      const added = (app.state.conclusions || []).filter((c) => !beforeIds.has(c.id));
      const found = added.find((c) => c.title === payload.title) || added[0];
      if (!found) throw new Error('结论已保存，但未能读取新建记录。');
      savedId = found.id;
    }
    cu.detailId = savedId;
    cu.pendingDraft = null;
    cu.error = '';
    cu.deleteArmed = false;
    if (!silent) dfwToast(app, existingId ? '结论已保存。' : '结论已创建并保存。', 'ok');
    return (app.state.conclusions || []).find((c) => String(c.id) === String(savedId)) || { id: savedId, ...payload };
  } catch (error) {
    cu.error = dfwErrorText(error);
    cu.pendingDraft = { id: existingId || 'new', patch: payload };
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
    if (!silent) dfwToast(app, `保存失败：${cu.error}`, 'error');
    dfwPaint(app);
    return null;
  }
}

function dfwCollectMemoForm(form) {
  const val = (name) => String(dfwFormValue(form, name) || '').trim();
  return {
    title: val('title'),
    projectId: val('projectId'),
    tags: val('tags').split(/[,，]/).map((s) => s.trim()).filter(Boolean),
    body: val('body'),
  };
}

async function dfwSaveMemo(app, form, { silent = false } = {}) {
  const mu = ensureMemoUi(app);
  const existingId = String(dfwFormValue(form, 'id') || '').trim();
  const payload = dfwCollectMemoForm(form);
  const doneEl = form.querySelector('[name="done"]');
  if (existingId && doneEl) payload.done = !!doneEl.checked;
  if (!payload.title) {
    mu.error = '请填写备忘标题（必填）。';
    mu.pendingDraft = { id: existingId || 'new', patch: payload };
    if (!silent) dfwToast(app, mu.error, 'error');
    dfwPaint(app);
    return null;
  }
  mu.error = '';
  mu.pendingDraft = { id: existingId || 'new', patch: payload };
  try {
    let savedId = existingId;
    if (existingId) {
      await dfwAction(app, 'memo.update', { id: existingId, patch: payload });
    } else {
      const beforeIds = new Set((app.state.memos || []).map((m) => m.id));
      await dfwAction(app, 'memo.create', payload);
      const added = (app.state.memos || []).filter((m) => !beforeIds.has(m.id));
      const found = added.find((m) => m.title === payload.title) || added[0];
      if (!found) throw new Error('备忘已保存，但未能读取新建记录。');
      savedId = found.id;
    }
    mu.detailId = savedId;
    mu.pendingDraft = null;
    mu.error = '';
    mu.deleteArmed = false;
    if (!silent) dfwToast(app, existingId ? '备忘已保存。' : '备忘已创建。', 'ok');
    return (app.state.memos || []).find((m) => String(m.id) === String(savedId)) || { id: savedId, ...payload };
  } catch (error) {
    mu.error = dfwErrorText(error);
    mu.pendingDraft = { id: existingId || 'new', patch: payload };
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
    if (!silent) dfwToast(app, `保存失败：${mu.error}`, 'error');
    dfwPaint(app);
    return null;
  }
}

async function dfwSavePlan(app, form) {
  const q = ensureQueueUi(app);
  const id = String(dfwFormValue(form, 'id') || '').trim();
  const title = String(dfwFormValue(form, 'title') || '').trim();
  const projectId = String(dfwFormValue(form, 'projectId') || '').trim();
  const topic = String(dfwFormValue(form, 'topic') || '').trim();
  const coresRaw = String(dfwFormValue(form, 'cores') || '').trim();
  const estRaw = String(dfwFormValue(form, 'estMinutes') || '').trim();
  const workdir = String(dfwFormValue(form, 'workdir') || '').trim();
  const note = String(dfwFormValue(form, 'note') || '').trim();
  const cores = Number(coresRaw);
  const estMinutes = estRaw === '' ? null : Number(estRaw);
  const draft = { title, projectId, topic, cores: Number.isFinite(cores) ? cores : coresRaw, estMinutes: Number.isFinite(estMinutes) ? estMinutes : null, workdir, note };
  const setDraft = () => {
    if (!q.composer) q.composer = { mode: id ? 'edit' : 'create', planId: id || undefined, defaults: {}, projectId };
    q.composer.defaults = draft;
    q.composer.projectId = projectId;
  };
  let message = '';
  if (!title) message = '请填写计划名称。';
  else if (!projectId) message = '请选择归属项目。';
  else if (!/^\d+$/.test(coresRaw) || !Number.isInteger(cores) || cores < 1 || cores > 280) message = '需要核数必须是 1–280 的整数。';
  else if (estRaw !== '' && (!Number.isFinite(estMinutes) || estMinutes < 0)) message = '预估耗时必须是非负数字。';
  if (message) {
    setDraft();
    q.composerError = message;
    dfwToast(app, message, 'error');
    dfwPaint(app);
    return false;
  }
  try {
    if (id) await dfwAction(app, 'plan.update', { id, patch: draft });
    else await dfwAction(app, 'plan.create', draft);
    q.composer = null;
    q.composerError = null;
    dfwToast(app, id ? '计划已更新。' : '已加入待投递队列。', 'ok');
    dfwPaint(app);
    return true;
  } catch (error) {
    setDraft();
    q.composerError = dfwErrorText(error);
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
    dfwToast(app, `保存失败：${q.composerError}`, 'error');
    dfwPaint(app);
    return false;
  }
}

async function dfwSaveProject(app, form) {
  const pu = ensureProjectUi(app);
  const id = String(dfwFormValue(form, 'id') || '').trim();
  const name = String(dfwFormValue(form, 'name') || '').trim();
  const shortName = String(dfwFormValue(form, 'shortName') || '').trim();
  const description = String(dfwFormValue(form, 'description') || '').trim();
  let color = '';
  try {
    const checked = form.querySelector('input[name="color"]:checked');
    color = checked ? String(checked.value || '') : '';
  } catch (_) { color = ''; }
  const draft = { name, shortName, description, color };
  const setDraft = () => {
    if (!pu.composer) pu.composer = { mode: id ? 'edit' : 'create', projectId: id || undefined };
    pu.composer.defaults = draft;
  };
  if (!name) {
    setDraft();
    pu.composerError = '请填写项目名称。';
    dfwToast(app, pu.composerError, 'error');
    dfwPaint(app);
    return false;
  }
  try {
    if (id) await dfwAction(app, 'project.update', { id, patch: draft });
    else await dfwAction(app, 'project.create', draft);
    pu.composer = null;
    pu.composerError = null;
    dfwToast(app, id ? '项目已更新。' : '项目已创建。', 'ok');
    dfwPaint(app);
    return true;
  } catch (error) {
    setDraft();
    pu.composerError = dfwErrorText(error);
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
    dfwToast(app, `保存失败：${pu.composerError}`, 'error');
    dfwPaint(app);
    return false;
  }
}

async function dfwSubmitMark(app, form) {
  const c = app.ui.confirm;
  if (!c || c.type !== 'mark-submitted' || c.busy) return;
  // Read the external (form="dfw-mark-form") controls before repainting:
  // dfwPaint replaces the whole host, detaching the old form and its
  // associated inputs, so reading them after the loading repaint loses them.
  const slurmJobId = String(dfwFormValue(form, 'slurmJobId') || '').trim();
  const message = String(dfwFormValue(form, 'message') || '').trim();
  c.slurmJobId = slurmJobId;
  c.message = message;
  c.busy = true;
  c.error = '';
  dfwPaint(app);
  try {
    await dfwAction(app, 'plan.markSubmitted', { id: c.planId, slurmJobId, message });
    app.ui.confirm = null;
    dfwToast(app, slurmJobId ? `已记录为已投递：Slurm #${slurmJobId}。` : '已记录为已投递。', 'ok');
    dfwPaint(app);
    setTimeout(() => { if (!app._unmounted) dfwSync(app, { manual: false }); }, 1000);
  } catch (error) {
    c.busy = false;
    c.error = dfwErrorText(error);
    if (error && error.data && error.data.state) dfwAbsorbState(app, error.data);
    dfwPaint(app);
  }
}

async function dfwMovePlan(app, id, dir) {
  const state = app.state;
  const plan = (state.plans || []).find((p) => p.id === id);
  if (!plan) return;
  const siblings = (state.plans || []).filter((p) => p.projectId === plan.projectId).sort(dfwPlanSort);
  const idx = siblings.findIndex((p) => p.id === id);
  if (idx < 0) return;
  let beforeId;
  if (dir < 0) {
    if (idx <= 0) return;
    beforeId = siblings[idx - 1].id;
  } else {
    if (idx >= siblings.length - 1) return;
    beforeId = siblings[idx + 2] ? siblings[idx + 2].id : null;
  }
  try {
    await dfwAction(app, 'plan.move', { id, projectId: plan.projectId, beforeId });
    dfwPaint(app);
  } catch (error) {
    dfwToast(app, `调整顺序失败：${dfwErrorText(error)}`, 'error');
    dfwPaint(app);
  }
}

/* --------------------------------------------------------- change handlers */

async function dfwHandleChange(app, el) {
  const change = el.dataset.change;
  if (!change) return;
  switch (change) {
    case 'agent-model':
    case 'agent-effort': {
      dfwAgentChangeModel(app, el);
      return;
    }
    case 'task-project': {
      const tu = ensureTaskUi(app);
      tu.project = el.value || 'all';
      dfwPaint(app);
      return;
    }
    case 'overview-task': {
      app.ui.overviewTaskId = el.value || null;
      dfwPaint(app);
      return;
    }
    case 'queue-project-filter': {
      const q = ensureQueueUi(app);
      q.projectFilter = el.value || 'all';
      dfwPaint(app);
      return;
    }
    case 'plan-move-project': {
      const id = el.dataset.id;
      const projectId = el.value || '';
      if (!id || !projectId) return;
      try {
        await dfwAction(app, 'plan.move', { id, projectId, beforeId: null });
        dfwToast(app, '计划已移动到新项目。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `移动失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'conclusion-project': {
      const cu = ensureConclusionUi(app);
      cu.project = el.value || 'all';
      dfwPaint(app);
      return;
    }
    case 'memo-project': {
      const mu = ensureMemoUi(app);
      mu.project = el.value || 'all';
      dfwPaint(app);
      return;
    }
    case 'server-interval': {
      const value = Number(el.value);
      if (!Number.isFinite(value) || value <= 0) return;
      try {
        await dfwAction(app, 'settings.update', { syncIntervalSec: value });
        dfwToast(app, '自动同步间隔已更新。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `更新失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'agent-thread': {
      const ag = ensureAgentUi(app);
      if (ag.busy) {
        dfwToast(app, '当前分析仍在生成，请先停止或等它结束再切换对话。', 'info');
        dfwPaint(app);
        return;
      }
      const value = el.value;
      ag.threadId = value && value !== '__new__' ? value : null;
      const thread = (app.state.threads || []).find((t) => t.id === ag.threadId);
      ag.sessionId = thread ? thread.sessionId || null : null;
      ag.error = '';
      ag.live = '';
      ag.applyError = '';
      ag.applyText = '';
      ag.input = '';
      app._agentScrollBottom = true;
      app._focusAfterPaint = '[data-ui="agent-input"]';
      dfwPaint(app);
      dfwAgentThreadChanged(app);
      return;
    }
    case 'agent-apply-target': {
      const ag = ensureAgentUi(app);
      ag.applyTarget = el.value || 'new';
      ag.applyError = '';
      dfwPaint(app);
      return;
    }
    default:
      return;
  }
}

/* ----------------------------------------------------------- input handlers */

function dfwHandleInput(app, el) {
  const ui = el.dataset.ui || el.dataset.input || '';
  const value = el.value;
  if (ui === 'task-search') {
    ensureTaskUi(app).query = value;
    dfwPaint(app);
    return;
  }
  if (ui === 'conclusion-search') {
    ensureConclusionUi(app).query = value;
    dfwPaint(app);
    return;
  }
  if (ui === 'memo-search') {
    ensureMemoUi(app).query = value;
    dfwPaint(app);
    return;
  }
  if (ui === 'agent-input') {
    const ag = ensureAgentUi(app);
    ag.input = value;
    // Only the Send button depends on the input text; update it in place so
    // typing (including IME composition) never fights a full re-render.
    const send = app.host.querySelector('[data-action="agent-send"]');
    if (send && !ag.busy && app.agentRuntime) send.disabled = !value.trim();
    return;
  }
  if (ui === 'agent-apply-text') {
    ensureAgentUi(app).applyText = value;
    return;
  }
  // Other text fields are read from the live DOM on submit. Their state is kept
  // in the form itself; we don't re-render on every keystroke.
}

/* ---------------------------------------------------------- action handlers */

async function dfwStartKnowledgeAgent(app, kind, btn) {
  const isConclusion = kind === 'conclusion';
  const id = String(btn.dataset.id || '').trim();
  if (!id) return;
  const form = app.host.querySelector(isConclusion ? '#dfw-conclusion-form' : '#dfw-memo-form');
  if (form) {
    const hidden = String(dfwFormValue(form, 'id') || '').trim();
    if (hidden === id) {
      const saved = isConclusion ? await dfwSaveConclusion(app, form, { silent: true }) : await dfwSaveMemo(app, form, { silent: true });
      if (!saved) return;
      dfwPaint(app);
    }
  }
  if (isConclusion) {
    const c = (app.state.conclusions || []).find((x) => String(x.id) === id);
    if (!c) { dfwToast(app, '找不到要分析的结论，可能已被删除。', 'error'); dfwPaint(app); return; }
    dfwOpenAgent(app, { type: 'conclusion', id: c.id }, dfwAgentPromptForConclusion(c));
  } else {
    const m = (app.state.memos || []).find((x) => String(x.id) === id);
    if (!m) { dfwToast(app, '找不到要梳理的备忘，可能已被删除。', 'error'); dfwPaint(app); return; }
    const prompt = `请帮我梳理这条研究备忘「${m.title}」：\n\n${m.body || '（暂无正文）'}\n\n所属项目：${(app.state.projects || []).find((p) => p.id === m.projectId)?.name || '未归属'}\n请结合当前台账把它放回研究进展中，给出：1）下一步最值得做的一件事；2）可以等待的事；3）风险或遗漏。`;
    dfwOpenAgent(app, { type: 'memo', id: m.id }, prompt);
  }
}

async function dfwHandleAction(app, action, btn) {
  switch (action) {
    case 'boot-retry':
      await dfwBoot(app);
      return;
    case 'toast-close':
      app.toast = null;
      clearTimeout(app._toastTimer);
      dfwPaint(app);
      return;
    case 'nav': {
      const view = btn.dataset.view;
      if (view && DFW_VIEW_IDS.has(view)) {
        app.ui.view = view;
        app.ui.mobileNav = false;
        app._resetScroll = true;
        dfwPaint(app);
        const scroller = app.host.querySelector('[data-dfw-scroll]');
        if (scroller) scroller.scrollTop = 0;
      }
      return;
    }
    case 'metrics-help-open':
      app.ui.helpOpen = true;
      dfwPaint(app);
      return;
    case 'help-close':
      app.ui.helpOpen = false;
      dfwPaint(app);
      return;
    case 'sync':
      await dfwSync(app, { manual: true });
      return;
    case 'copy-text':
    case 'task-stage-copy': {
      const text = btn.dataset.text || '';
      if (!text) return;
      const ok = copyToClipboard(text);
      dfwToast(app, ok ? (action === 'task-stage-copy' ? '阶段路径已复制。' : '已复制到剪贴板。') : '复制失败，请手动选择文本。', ok ? 'ok' : 'error');
      dfwPaint(app);
      return;
    }
    case 'overview-chart':
      app.ui.overviewChart = btn.dataset.value || 'force';
      dfwPaint(app);
      return;
    case 'agent-open': {
      const prompt = btn.dataset.prompt || '';
      const context = btn.dataset.general ? { type: 'general', id: '' } : dfwAgentContextFromButton(app, btn);
      dfwOpenAgent(app, context, prompt);
      return;
    }
    case 'agent-close': {
      const ag = ensureAgentUi(app);
      // Closing is always allowed, even mid-stream; releasing the in-place lock
      // lets the drawer actually disappear. The pending turn keeps running and
      // commits its reply to local state when it resolves.
      app._agentStreaming = false;
      ag.open = false;
      dfwPaint(app);
      return;
    }
    case 'agent-maximize': {
      dfwAgentToggleMaximize(app);
      return;
    }
    case 'agent-model-retry': {
      await dfwAgentRetryModel(app);
      return;
    }
    case 'agent-new': {
      const ag = ensureAgentUi(app);
      if (ag.busy) return;
      ag.threadId = null;
      ag.deleteArmed = null;
      ag.sessionId = null;
      ag.input = '';
      ag.error = '';
      ag.live = '';
      ag.applyText = '';
      ag.applyError = '';
      app._focusAfterPaint = '[data-ui="agent-input"]';
      dfwPaint(app);
      dfwAgentThreadChanged(app);
      return;
    }
    case 'agent-delete': {
      const ag = ensureAgentUi(app);
      if (ag.busy || !ag.threadId) return;
      if (ag.deleteArmed !== ag.threadId) {
        ag.deleteArmed = ag.threadId;
        dfwPaint(app);
        return;
      }
      const id = ag.threadId;
      ag.deleteArmed = null;
      try {
        await dfwAction(app, 'thread.delete', { id });
      } catch (e) {
        ag.error = (e && e.message) || String(e);
        dfwPaint(app);
        return;
      }
      if (ag.threadId === id) {
        ag.threadId = null;
        ag.sessionId = null;
        ag.input = '';
        ag.error = '';
        ag.live = '';
        ag.applyText = '';
        ag.applyError = '';
      }
      dfwToast(app, '已删除当前对话的本地记录。', 'ok');
      dfwPaint(app);
      dfwAgentThreadChanged(app);
      return;
    }
    case 'agent-suggest': {
      const ag = ensureAgentUi(app);
      if (ag.busy) return;
      ag.input = btn.dataset.text || '';
      ag.error = '';
      app._focusAfterPaint = '[data-ui="agent-input"]';
      dfwPaint(app);
      return;
    }
    case 'agent-send':
      await dfwSendAgent(app);
      return;
    case 'agent-stop': {
      try { if (app.agentRuntime) app.agentRuntime.abort(); } catch (_) { /* ignore */ }
      dfwToast(app, '正在停止生成…', 'info');
      dfwPaint(app);
      return;
    }
    case 'agent-continue':
      await dfwContinueInMain(app);
      return;
    case 'agent-apply':
      dfwApplyAgent(app);
      return;
    case 'conclusion-agent':
      await dfwStartKnowledgeAgent(app, 'conclusion', btn);
      return;
    case 'memo-agent':
      await dfwStartKnowledgeAgent(app, 'memo', btn);
      return;
    case 'task-filter': {
      const tu = ensureTaskUi(app);
      tu.filter = btn.dataset.value || 'all';
      dfwPaint(app);
      return;
    }
    case 'task-filter-reset': {
      const tu = ensureTaskUi(app);
      tu.filter = 'all';
      tu.project = 'all';
      tu.query = '';
      dfwPaint(app);
      return;
    }
    case 'task-sort-toggle': {
      const tu = ensureTaskUi(app);
      const order = ['eta', 'name', 'force'];
      tu.sort = order[(order.indexOf(tu.sort) + 1) % order.length];
      dfwPaint(app);
      return;
    }
    case 'task-open': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const tu = ensureTaskUi(app);
      tu.detailId = id;
      tu.compareOpen = false;
      dfwPaint(app);
      return;
    }
    case 'task-detail-close': {
      ensureTaskUi(app).detailId = null;
      dfwPaint(app);
      return;
    }
    case 'task-select': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const tu = ensureTaskUi(app);
      try {
        await dfwAction(app, 'task.toggleCompare', { id });
        const t = dfwFindTask(app, id);
        if (t && t.compare) dfwToast(app, '已加入对比台。', 'info');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `更新对比选择失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'task-archive': {
      const id = btn.dataset.id || '';
      if (!id) return;
      try {
        await dfwAction(app, 'task.archive', { id });
        dfwToast(app, '任务已归档，可在「已归档」中恢复。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `归档任务失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'task-restore': {
      const id = btn.dataset.id || '';
      if (!id) return;
      try {
        await dfwAction(app, 'task.restore', { id });
        dfwToast(app, '任务已恢复到活跃台账。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `恢复任务失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'task-clear-selection': {
      const tu = ensureTaskUi(app);
      const ids = [...tu.selected];
      if (!ids.length) return;
      for (const id of ids) {
        try { await dfwAction(app, 'task.toggleCompare', { id }); } catch (error) {
          dfwToast(app, `清空选择失败：${dfwErrorText(error)}`, 'error');
          dfwPaint(app);
          return;
        }
      }
      tu.compareOpen = false;
      dfwPaint(app);
      return;
    }
    case 'task-compare-open': {
      const tu = ensureTaskUi(app);
      if (!tu.selected.length) {
        dfwToast(app, '先选择至少一个任务再加入对比台。', 'info');
        dfwPaint(app);
        return;
      }
      tu.compareOpen = true;
      dfwPaint(app);
      return;
    }
    case 'task-compare-close': {
      ensureTaskUi(app).compareOpen = false;
      dfwPaint(app);
      return;
    }
    case 'job-cancel-prepare': {
      const id = btn.dataset.id || '';
      const task = dfwFindTask(app, id);
      if (!task) {
        dfwToast(app, '找不到这个任务，可能刚刚结束并完成了同步。', 'error');
        dfwPaint(app);
        return;
      }
      dfwOpenConfirm(app, { type: 'cancel-job', jobId: task.id, busy: false, error: '' });
      return;
    }
    case 'queue-cores': {
      const q = ensureQueueUi(app);
      const value = Number(btn.dataset.value);
      if (Number.isFinite(value) && value > 0) q.wantCores = value;
      dfwPaint(app);
      return;
    }
    case 'queue-groupby': {
      const q = ensureQueueUi(app);
      q.groupBy = btn.dataset.value === 'topic' ? 'topic' : 'project';
      dfwPaint(app);
      return;
    }
    case 'plan-new': {
      const q = ensureQueueUi(app);
      const projectId = btn.dataset.project || (q.projectFilter && q.projectFilter !== 'all' ? q.projectFilter : '');
      const cores = Number(btn.dataset.cores || q.wantCores || 28);
      q.composer = { mode: 'create', defaults: { projectId, cores }, projectId };
      q.composerError = null;
      app._focusAfterPaint = 'form[data-form="plan"] [name="title"]';
      dfwPaint(app);
      return;
    }
    case 'plan-edit': {
      const q = ensureQueueUi(app);
      const plan = (app.state.plans || []).find((p) => p.id === btn.dataset.id);
      if (!plan) { dfwToast(app, '找不到这个计划，可能已被删除。', 'error'); dfwPaint(app); return; }
      q.composer = {
        mode: 'edit',
        planId: plan.id,
        projectId: plan.projectId,
        defaults: {
          title: plan.title || '', projectId: plan.projectId || '', topic: plan.topic || '',
          cores: plan.cores ?? 28, estMinutes: plan.estMinutes ?? '', workdir: plan.workdir || '', note: plan.note || '',
        },
      };
      q.composerError = null;
      app._focusAfterPaint = 'form[data-form="plan"] [name="title"]';
      dfwPaint(app);
      return;
    }
    case 'plan-composer-close': {
      const q = ensureQueueUi(app);
      q.composer = null;
      q.composerError = null;
      dfwPaint(app);
      return;
    }
    case 'plan-submit-prepare': {
      const id = btn.dataset.id || '';
      const plan = (app.state.plans || []).find((p) => p.id === id);
      if (!plan) { dfwToast(app, '找不到这个计划。', 'error'); dfwPaint(app); return; }
      if (!plan.workdir) { dfwToast(app, '这个计划没有填写作业目录，无法预检。请先编辑。', 'info'); dfwPaint(app); return; }
      const c = { type: 'submit-plan', planId: id, previewStatus: 'loading', previewOutput: '', previewError: '', busy: false, error: '', resultOutput: '' };
      app.ui.confirm = c;
      app.ui.helpOpen = false;
      await dfwPreviewSubmit(app, id, c);
      return;
    }
    case 'confirm-preview-retry': {
      const c = app.ui.confirm;
      if (!c || c.type !== 'submit-plan') return;
      await dfwPreviewSubmit(app, c.planId, c);
      return;
    }
    case 'confirm-execute':
      await dfwExecuteConfirm(app);
      return;
    case 'confirm-close': {
      const c = app.ui.confirm;
      if (c && c.busy) return;
      app.ui.confirm = null;
      dfwPaint(app);
      return;
    }
    case 'plan-mark-prepare': {
      const id = btn.dataset.id || '';
      dfwOpenConfirm(app, { type: 'mark-submitted', planId: id, busy: false, error: '' });
      return;
    }
    case 'plan-delete-prepare': {
      const id = btn.dataset.id || '';
      dfwOpenConfirm(app, { type: 'delete-plan', planId: id, busy: false, error: '' });
      return;
    }
    case 'plan-reopen': {
      const id = btn.dataset.id || '';
      if (!id) return;
      try {
        await dfwAction(app, 'plan.reopen', { id });
        dfwToast(app, '计划已重新打开为待投递。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `重新打开失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'plan-move-up':
      await dfwMovePlan(app, btn.dataset.id || '', -1);
      return;
    case 'plan-move-down':
      await dfwMovePlan(app, btn.dataset.id || '', 1);
      return;
    case 'project-select': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const pu = ensureProjectUi(app);
      pu.selectedId = id;
      dfwPaint(app);
      return;
    }
    case 'project-tree-toggle': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const pu = ensureProjectUi(app);
      const currentlyExpanded = pu.expanded[id] !== false;
      pu.expanded[id] = !currentlyExpanded;
      dfwPaint(app);
      return;
    }
    case 'project-group-toggle': {
      const id = btn.dataset.id || '';
      const group = btn.dataset.group || 'active';
      if (!id) return;
      const pu = ensureProjectUi(app);
      const key = `${id}:${group}`;
      const currentlyExpanded = pu.groupExpanded[key] !== false;
      pu.groupExpanded[key] = !currentlyExpanded;
      dfwPaint(app);
      return;
    }
    case 'project-new': {
      const pu = ensureProjectUi(app);
      pu.composer = { mode: 'create', defaults: { name: '', shortName: '', description: '', color: '' } };
      pu.composerError = null;
      app._focusAfterPaint = 'form[data-form="project"] [name="name"]';
      dfwPaint(app);
      return;
    }
    case 'project-edit': {
      const pu = ensureProjectUi(app);
      const p = (app.state.projects || []).find((x) => x.id === btn.dataset.id);
      if (!p) { dfwToast(app, '找不到这个项目。', 'error'); dfwPaint(app); return; }
      pu.composer = { mode: 'edit', projectId: p.id, defaults: { name: p.name || '', shortName: p.shortName || '', description: p.description || '', color: p.color || '' } };
      pu.composerError = null;
      app._focusAfterPaint = 'form[data-form="project"] [name="name"]';
      dfwPaint(app);
      return;
    }
    case 'project-composer-close': {
      const pu = ensureProjectUi(app);
      pu.composer = null;
      pu.composerError = null;
      dfwPaint(app);
      return;
    }
    case 'project-archive-prepare': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const p = (app.state.projects || []).find((x) => x.id === id);
      if (p && p.status === 'archived') return;
      dfwOpenConfirm(app, { type: 'archive-project', projectId: id, busy: false, error: '' });
      return;
    }
    case 'project-restore-prepare': {
      const id = btn.dataset.id || '';
      if (!id) return;
      dfwOpenConfirm(app, { type: 'restore-project', projectId: id, busy: false, error: '' });
      return;
    }
    case 'project-restore': {
      const id = btn.dataset.id || '';
      if (!id) return;
      try {
        await dfwAction(app, 'project.restore', { id });
        dfwToast(app, '项目已恢复为进行中。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `恢复失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'project-open-tasks': {
      app.ui.view = 'tasks';
      const tu = ensureTaskUi(app);
      tu.project = btn.dataset.id || 'all';
      tu.filter = 'all';
      tu.query = '';
      dfwPaint(app);
      return;
    }
    case 'project-open-conclusions': {
      app.ui.view = 'conclusions';
      const cu = ensureConclusionUi(app);
      cu.project = btn.dataset.id || 'all';
      cu.status = 'active';
      cu.query = '';
      dfwPaint(app);
      return;
    }
    case 'project-open-memos': {
      app.ui.view = 'memos';
      const mu = ensureMemoUi(app);
      mu.project = btn.dataset.id || 'all';
      mu.filter = 'open';
      mu.query = '';
      dfwPaint(app);
      return;
    }
    case 'projects-toggle-archived': {
      const pu = ensureProjectUi(app);
      pu.showArchived = !pu.showArchived;
      dfwPaint(app);
      return;
    }
    case 'conclusion-new': {
      const cu = ensureConclusionUi(app);
      cu.detailId = 'new';
      cu.pendingDraft = null;
      cu.error = '';
      cu.deleteArmed = false;
      app._focusAfterPaint = '[data-ui="conclusion-title"]';
      dfwPaint(app);
      return;
    }
    case 'conclusion-detail-open': {
      const cu = ensureConclusionUi(app);
      const id = btn.dataset.id || '';
      if (!id) return;
      if (String(cu.detailId) !== String(id)) { cu.pendingDraft = null; cu.deleteArmed = false; }
      cu.detailId = id;
      cu.error = '';
      dfwPaint(app);
      return;
    }
    case 'conclusion-detail-close': {
      const cu = ensureConclusionUi(app);
      cu.detailId = null;
      cu.pendingDraft = null;
      cu.error = '';
      cu.deleteArmed = false;
      dfwPaint(app);
      return;
    }
    case 'conclusion-status': {
      const cu = ensureConclusionUi(app);
      cu.status = btn.dataset.value || 'active';
      dfwPaint(app);
      return;
    }
    case 'conclusion-filter-reset': {
      const cu = ensureConclusionUi(app);
      cu.status = 'active';
      cu.project = 'all';
      cu.query = '';
      dfwPaint(app);
      return;
    }
    case 'conclusion-archive':
    case 'conclusion-restore': {
      const cu = ensureConclusionUi(app);
      const id = btn.dataset.id || '';
      if (!id) return;
      try {
        await dfwAction(app, action === 'conclusion-archive' ? 'conclusion.archive' : 'conclusion.restore', { id });
        dfwToast(app, action === 'conclusion-archive' ? '结论已归档，可在归档筛选中查看和恢复。' : '结论已恢复为活跃。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `操作失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'conclusion-delete-ask': {
      const cu = ensureConclusionUi(app);
      cu.deleteArmed = true;
      cu.error = '';
      dfwPaint(app);
      return;
    }
    case 'conclusion-delete-cancel': {
      ensureConclusionUi(app).deleteArmed = false;
      dfwPaint(app);
      return;
    }
    case 'conclusion-delete-confirm': {
      const cu = ensureConclusionUi(app);
      if (!cu.deleteArmed) return;
      const id = btn.dataset.id || cu.detailId || '';
      if (!id) return;
      cu.deleteArmed = false;
      try {
        await dfwAction(app, 'conclusion.delete', { id });
        if (String(cu.detailId) === String(id)) { cu.detailId = null; cu.pendingDraft = null; }
        dfwToast(app, '结论已永久删除。', 'ok');
        dfwPaint(app);
      } catch (error) {
        cu.error = dfwErrorText(error);
        dfwToast(app, `删除失败：${cu.error}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'memo-new': {
      const mu = ensureMemoUi(app);
      mu.detailId = 'new';
      mu.pendingDraft = null;
      mu.error = '';
      mu.deleteArmed = false;
      app._focusAfterPaint = '#dfw-memo-form [name="title"]';
      dfwPaint(app);
      return;
    }
    case 'memo-detail-open': {
      const mu = ensureMemoUi(app);
      const id = btn.dataset.id || '';
      if (!id) return;
      if (String(mu.detailId) !== String(id)) { mu.pendingDraft = null; mu.deleteArmed = false; }
      mu.detailId = id;
      mu.error = '';
      dfwPaint(app);
      return;
    }
    case 'memo-detail-close': {
      const mu = ensureMemoUi(app);
      mu.detailId = null;
      mu.pendingDraft = null;
      mu.error = '';
      mu.deleteArmed = false;
      dfwPaint(app);
      return;
    }
    case 'memo-filter': {
      const mu = ensureMemoUi(app);
      mu.filter = btn.dataset.value || 'open';
      dfwPaint(app);
      return;
    }
    case 'memo-filter-reset': {
      const mu = ensureMemoUi(app);
      mu.filter = 'open';
      mu.project = 'all';
      mu.query = '';
      dfwPaint(app);
      return;
    }
    case 'memo-toggle': {
      const id = btn.dataset.id || '';
      if (!id) return;
      const before = (app.state.memos || []).find((m) => String(m.id) === String(id));
      const wasDone = before ? !!before.done : false;
      try {
        await dfwAction(app, 'memo.toggle', { id });
        const mu = ensureMemoUi(app);
        if (mu.detailId && String(mu.detailId) === String(id) && mu.pendingDraft) delete mu.pendingDraft;
        dfwToast(app, wasDone ? '已恢复为待完成。' : '已标记为完成。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `更新备忘状态失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'memo-delete-ask': {
      const mu = ensureMemoUi(app);
      mu.deleteArmed = true;
      mu.error = '';
      dfwPaint(app);
      return;
    }
    case 'memo-delete-cancel': {
      ensureMemoUi(app).deleteArmed = false;
      dfwPaint(app);
      return;
    }
    case 'memo-delete-confirm': {
      const mu = ensureMemoUi(app);
      if (!mu.deleteArmed) return;
      const id = btn.dataset.id || mu.detailId || '';
      if (!id) return;
      mu.deleteArmed = false;
      try {
        await dfwAction(app, 'memo.delete', { id });
        if (String(mu.detailId) === String(id)) { mu.detailId = null; mu.pendingDraft = null; }
        dfwToast(app, '备忘已永久删除。', 'ok');
        dfwPaint(app);
      } catch (error) {
        mu.error = dfwErrorText(error);
        dfwToast(app, `删除失败：${mu.error}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'server-autosync-toggle': {
      const current = !!(app.state.settings && app.state.settings.autoSync);
      const next = !current;
      try {
        await dfwAction(app, 'settings.update', { autoSync: next });
        dfwToast(app, next ? '已开启自动同步。' : '已关闭自动同步；仍可手动同步。', 'ok');
        dfwPaint(app);
        if (next) setTimeout(() => { if (!app._unmounted) dfwMaybeAutoSync(app); }, 400);
      } catch (error) {
        dfwToast(app, `更新失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    case 'server-clear-error': {
      try {
        await dfwAction(app, 'server.clearError', {});
        dfwToast(app, '已清除最近一次同步错误。', 'ok');
        dfwPaint(app);
      } catch (error) {
        dfwToast(app, `清除失败：${dfwErrorText(error)}`, 'error');
        dfwPaint(app);
      }
      return;
    }
    default:
      console.warn('[dft-research-bench] unhandled action', action);
      return;
  }
}

/* ------------------------------------------------------------- form submits */

async function dfwHandleSubmit(app, form) {
  const kind = form.dataset.form || '';
  if (kind === 'plan') { await dfwSavePlan(app, form); return; }
  if (kind === 'project') { await dfwSaveProject(app, form); return; }
  if (kind === 'conclusion') {
    if (app.ui.confirm) return;
    const cu = ensureConclusionUi(app);
    const wasNew = !String(dfwFormValue(form, 'id') || '').trim();
    const saved = await dfwSaveConclusion(app, form);
    if (saved) {
      dfwPaint(app);
      if (wasNew) app._focusAfterPaint = '[data-ui="conclusion-title"]';
      // focus rule only matters if a later paint occurs; no extra paint here
      app._focusAfterPaint = null;
    }
    return;
  }
  if (kind === 'memo') {
    const mu = ensureMemoUi(app);
    if (String(mu.detailId) === 'new' || !String(dfwFormValue(form, 'id') || '').trim()) {
      const saved = await dfwSaveMemo(app, form);
      if (saved) dfwPaint(app);
    } else {
      const saved = await dfwSaveMemo(app, form);
      if (saved) dfwPaint(app);
    }
    return;
  }
  if (kind === 'mark-submitted') { await dfwSubmitMark(app, form); return; }
}

/* --------------------------------------------------------- event delegation */

function dfwAttachEvents(app) {
  const host = app.host;
  app._onClick = async (event) => {
    const target = event.target;
    if (!target || !target.closest) return;
    const btn = target.closest('[data-action]');
    if (!btn || !host.contains(btn)) return;
    if (btn.disabled || btn.getAttribute('aria-disabled') === 'true') {
      if (btn.dataset.action !== 'agent-send') event.preventDefault();
      return;
    }
    // Prevent default for buttons inside forms so nothing accidentally submits.
    if (btn.tagName === 'BUTTON') event.preventDefault();
    if (btn.dataset.action === 'sync' && app.syncing) return;
    try {
      await dfwHandleAction(app, btn.dataset.action, btn);
    } catch (error) {
      console.error('[dft-research-bench] action failed', btn.dataset.action, error);
      dfwToast(app, `操作失败：${dfwErrorText(error)}`, 'error');
      dfwPaint(app);
    }
  };
  app._onChange = async (event) => {
    const target = event.target;
    if (!target || !target.dataset || !target.dataset.change) return;
    try {
      await dfwHandleChange(app, target);
    } catch (error) {
      console.error('[dft-research-bench] change failed', target.dataset.change, error);
      dfwToast(app, `更新失败：${dfwErrorText(error)}`, 'error');
      dfwPaint(app);
    }
  };
  app._onInput = (event) => {
    const target = event.target;
    if (!target || !target.dataset) return;
    if (target.dataset.ui || target.dataset.input) {
      try { dfwHandleInput(app, target); } catch (error) { console.error('[dft-research-bench] input failed', error); }
    }
  };
  app._onSubmit = async (event) => {
    const form = event.target;
    if (!form || !form.dataset || !form.dataset.form || !host.contains(form)) return;
    event.preventDefault();
    try {
      await dfwHandleSubmit(app, form);
    } catch (error) {
      console.error('[dft-research-bench] submit failed', form.dataset.form, error);
      dfwToast(app, `提交失败：${dfwErrorText(error)}`, 'error');
      dfwPaint(app);
    }
  };
  app._onKeydown = async (event) => {
    if (event.key === 'Escape') {
      if (app.ui.helpOpen) { app.ui.helpOpen = false; event.preventDefault(); dfwPaint(app); return; }
      if (app.ui.confirm) {
        if (app.ui.confirm.busy) return;
        app.ui.confirm = null; event.preventDefault(); dfwPaint(app); return;
      }
      if (ensureAgentUi(app).open) {
        // First Esc leaves the enlarged overlay without losing draft/focus;
        // a second Esc closes the side drawer.
        if (ensureAgentUi(app).maximized) { dfwAgentExitMaximize(app); event.preventDefault(); return; }
        app._agentStreaming = false;
        ensureAgentUi(app).open = false; event.preventDefault(); dfwPaint(app); return;
      }
      const tu = ensureTaskUi(app);
      if (tu.compareOpen) { tu.compareOpen = false; event.preventDefault(); dfwPaint(app); return; }
      if (tu.detailId) { tu.detailId = null; event.preventDefault(); dfwPaint(app); return; }
      const q = ensureQueueUi(app);
      if (q.composer) { q.composer = null; q.composerError = null; event.preventDefault(); dfwPaint(app); return; }
      const pu = ensureProjectUi(app);
      if (pu.composer) { pu.composer = null; pu.composerError = null; event.preventDefault(); dfwPaint(app); return; }
      const cu = ensureConclusionUi(app);
      if (cu.detailId) { cu.detailId = null; cu.pendingDraft = null; event.preventDefault(); dfwPaint(app); return; }
      const mu = ensureMemoUi(app);
      if (mu.detailId) { mu.detailId = null; mu.pendingDraft = null; event.preventDefault(); dfwPaint(app); return; }
      return;
    }
    if ((event.key === 'Enter' && (event.ctrlKey || event.metaKey)) && event.target && event.target.dataset && event.target.dataset.ui === 'agent-input') {
      event.preventDefault();
      const ag = ensureAgentUi(app);
      if (!ag.busy && String(ag.input || '').trim()) await dfwSendAgent(app);
    }
  };
  host.addEventListener('click', app._onClick);
  host.addEventListener('change', app._onChange);
  host.addEventListener('input', app._onInput);
  host.addEventListener('submit', app._onSubmit);
  document.addEventListener('keydown', app._onKeydown);
  app._listeners = true;
}

function dfwDetachEvents(app) {
  const host = app.host;
  if (app._onClick) host.removeEventListener('click', app._onClick);
  if (app._onChange) host.removeEventListener('change', app._onChange);
  if (app._onInput) host.removeEventListener('input', app._onInput);
  if (app._onSubmit) host.removeEventListener('submit', app._onSubmit);
  if (app._onKeydown) document.removeEventListener('keydown', app._onKeydown);
  if (app._visibility) document.removeEventListener('visibilitychange', app._visibility);
  clearInterval(app._tick);
  clearTimeout(app._toastTimer);
}

/* ------------------------------------------------------------ React bridge */

function DftBenchShell(props) {
  const hostRef = React.useRef(null);
  React.useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let app = null;
    try {
      const ctx = typeof props.getCtx === 'function' ? props.getCtx() : null;
      app = createDftBenchApp(host, () => ctx);
      try {
        app.agentRuntime = createDftAgentRuntime(() => ctx);
      } catch (error) {
        console.warn('[dft-research-bench] agent runtime unavailable', error);
        const ag = ensureAgentUi(app);
        ag.unavailable = `Agent 运行时初始化失败：${String(error && error.message ? error.message : error)}`;
        app.agentRuntime = null;
      }
      dfwAttachEvents(app);
      dfwPaint(app);
      dfwStartTimers(app);
      dfwBoot(app);
      host.__dfwApp = app;
    } catch (error) {
      console.error('[dft-research-bench] mount failed', error);
      host.innerHTML = dfwRenderFatal(app || {}, error);
    }
    return () => {
      if (!app) return;
      app._unmounted = true;
      dfwDetachEvents(app);
      try { if (app.agentRuntime && typeof app.agentRuntime.dispose === 'function') app.agentRuntime.dispose(); } catch (_) { /* ignore */ }
      try { delete host.__dfwApp; } catch (_) { /* ignore */ }
      try { host.innerHTML = ''; } catch (_) { /* ignore */ }
    };
  }, []);
  return h('div', { className: 'dfw-host', ref: hostRef });
}

const __internals = {
  DFW_API_BASE,
  DFW_VIEWS,
  createDftBenchApp,
  dfwAction,
  dfwApi,
  dfwBoot,
  dfwPaint,
  DftBenchShell,
};
