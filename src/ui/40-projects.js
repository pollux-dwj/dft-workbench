/* =========================================================================
 * Projects — VS Code-style research explorer, archive & restore, project
 * workspace. Project/task/conclusion/memo data stays in the shared state;
 * this module only renders and delegates intents to the root app.
 * ========================================================================= */

const DFW_PROJECT_COLORS = ['#2563eb', '#0f766e', '#d97706', '#7c3aed', '#dc2626', '#0891b2', '#c026d3', '#4d7c0f'];

function ensureProjectUi(app) {
  if (!app.ui.projects) app.ui.projects = {};
  const pu = app.ui.projects;
  if (pu.composer === undefined) pu.composer = null;
  if (pu.composerError === undefined) pu.composerError = null;
  if (pu.showArchived === undefined) pu.showArchived = true;
  if (!pu.expanded || typeof pu.expanded !== 'object') pu.expanded = {};
  if (!pu.groupExpanded || typeof pu.groupExpanded !== 'object') pu.groupExpanded = {};
  const projects = (app.state && app.state.projects) || [];
  if (!pu.selectedId || !projects.some((p) => p.id === pu.selectedId)) {
    const first = activeProjectsSorted(app.state || {})[0] || projects[0];
    pu.selectedId = first ? first.id : null;
  }
  if (pu.composer && pu.composer.mode === 'edit' && pu.composer.projectId && !projects.some((p) => p.id === pu.composer.projectId)) {
    pu.composer = null;
    pu.composerError = null;
  }
  return pu;
}

function projectStats(app, projectId) {
  const { state } = app;
  const tasks = (state.tasks || []).filter((t) => t.projectId === projectId && !t.archivedAt);
  const running = tasks.filter((t) => t.lifecycle?.status === 'running').length;
  const pending = tasks.filter((t) => t.lifecycle?.status === 'pending').length;
  const ended = tasks.filter((t) => ['ended', 'missing'].includes(t.lifecycle?.status)).length;
  const plans = (state.plans || []).filter((p) => p.projectId === projectId);
  const pendingPlans = plans.filter(planIsPending);
  const conclusions = (state.conclusions || []).filter((c) => c.projectId === projectId);
  const activeConclusions = conclusions.filter((c) => c.status !== 'archived');
  const memos = (state.memos || []).filter((m) => m.projectId === projectId);
  const openMemos = memos.filter((m) => !m.done);
  return { tasks, running, pending, ended, plans, pendingPlans, conclusions, activeConclusions, memos, openMemos };
}

function projectLifecycleMeta(project) {
  return project && project.status === 'archived'
    ? { key: 'archived', label: '已归档', tone: 'gray' }
    : { key: 'active', label: '进行中', tone: 'blue' };
}

/* --------------------------------------------------------------- tree rows */

function explorerTaskRow(task, app, archived) {
  const { state, now } = app;
  const project = (state.projects || []).find((p) => p.id === task.projectId);
  const life = lifecycleMeta(task);
  const status = task.lifecycle?.status || '';
  const stage = task.job?.stage || task.topic || '未标注阶段';
  const eligible = ['ended', 'missing'].includes(status);
  const maxF = Number(task.analysis?.maxF);
  const force = Number.isFinite(maxF) && maxF > 0 ? `maxF ${fmtForce(maxF)}` : (task.analysis?.kind === 'static' ? '静态 SCF' : '');
  const sub = archived
    ? `归档于 ${esc(task.archivedAt ? fmtWhen(Date.parse(task.archivedAt) || task.archivedAt, now) : '—')}${task.archiveNote ? ` · ${esc(task.archiveNote)}` : ''}`
    : `${esc(stage)}${force ? ` · ${esc(force)}` : ''}`;
  return `<div class="dfw-tree-task ${archived ? 'is-archived' : ''} ${task.compare ? 'is-compared' : ''}" data-task-id="${esc(task.id)}" data-id="${esc(task.id)}" role="treeitem">
    <button type="button" class="dfw-tree-task-main" data-action="task-open" data-id="${esc(task.id)}" title="查看 ${esc(task.job?.name || task.id)} 详情">
      <span class="dfw-tree-task-dot dfw-tone-bg-${esc(life.tone)}"></span>
      <span class="dfw-tree-task-text"><span class="dfw-tree-task-name">${esc(task.job?.name || task.id)} <em>#${esc(task.id)}</em></span><span class="dfw-tree-task-sub">${sub}${project ? ` · ${esc(project.shortName || project.name || '')}` : ''}</span></span>
    </button>
    <span class="dfw-tree-task-acts">
      ${archived
        ? `<button type="button" class="dfw-tree-iconbtn" data-action="task-restore" data-id="${esc(task.id)}" title="恢复这个已归档任务" aria-label="恢复任务 ${esc(task.job?.name || task.id)}">${ic('restore', '', 13)}</button>`
        : eligible ? `<button type="button" class="dfw-tree-iconbtn" data-action="task-archive" data-id="${esc(task.id)}" title="归档这个已结束的任务" aria-label="归档任务 ${esc(task.job?.name || task.id)}">${ic('archive', '', 13)}</button>` : ''}
      <button type="button" class="dfw-tree-iconbtn" data-action="task-open" data-id="${esc(task.id)}" title="打开任务详情" aria-label="打开任务 ${esc(task.job?.name || task.id)}">${ic('arrowRight', '', 13)}</button>
    </span>
  </div>`;
}

function explorerProjectRow(project, app, pu, archivedProject) {
  const { state, now } = app;
  const tasks = (state.tasks || []).filter((t) => t.projectId === project.id && !t.archivedAt);
  const archivedTasks = (state.tasks || []).filter((t) => t.projectId === project.id && t.archivedAt);
  const expanded = archivedProject ? false : pu.expanded[project.id] !== false;
  const selected = pu.selectedId === project.id;
  const color = safeColor(project.color);
  const initials = String(project.shortName || project.name || 'P').slice(0, 2).toUpperCase();
  const running = tasks.filter((t) => t.lifecycle?.status === 'running').length;
  const archGroupKey = `${project.id}:archived`;
  const archOpen = pu.groupExpanded[archGroupKey] !== false;
  const activeGroupKey = `${project.id}:active`;
  const activeOpen = pu.groupExpanded[activeGroupKey] !== false;
  const resetKey = `${project.id}:reset`;
  const expandedValue = String(expanded);

  let children = '';
  if (!archivedProject && expanded) {
    children = `<div class="dfw-tree-branch" role="group">
      <button type="button" class="dfw-tree-groupbar" data-action="project-group-toggle" data-id="${esc(project.id)}" data-group="active" aria-expanded="${activeOpen}" title="${activeOpen ? '收起活跃任务' : '展开活跃任务'}">${ic(activeOpen ? 'chevronDown' : 'chevronRight', '', 12)}<span>任务</span><em>${tasks.length}</em>${running ? `<i class="dfw-tree-live">${running} 运行中</i>` : ''}</button>
      ${activeOpen ? (tasks.length
        ? `<div class="dfw-tree-tasks">${tasks.map((t) => explorerTaskRow(t, app, false)).join('')}</div>`
        : `<div class="dfw-tree-emptyhint">这个项目暂时没有未归档任务。</div>`) : ''}
      ${archivedTasks.length ? `<div class="dfw-tree-group is-archived dfw-tree-archivedtasks" data-group="archived" data-id="${esc(project.id)}">
        <button type="button" class="dfw-tree-groupbar" data-action="project-group-toggle" data-id="${esc(project.id)}" data-group="archived" aria-expanded="${archOpen}" title="${archOpen ? '收起已归档任务' : '展开已归档任务'}">${ic(archOpen ? 'chevronDown' : 'chevronRight', '', 12)}<span>已归档任务</span><em>${archivedTasks.length}</em></button>
        ${archOpen ? `<div class="dfw-tree-tasks">${archivedTasks.map((t) => explorerTaskRow(t, app, true)).join('')}</div>` : ''}
      </div>` : ''}
    </div>`;
  }

  return `<div class="dfw-tree-project ${selected ? 'is-selected' : ''} ${archivedProject ? 'is-archived' : ''}" data-project-id="${esc(project.id)}" data-id="${esc(project.id)}" data-expanded="${expandedValue}" role="treeitem" aria-selected="${selected}" aria-expanded="${expandedValue}">
    <div class="dfw-tree-project-row" style="--pc:${color}">
      <button type="button" class="dfw-tree-chev" data-action="project-tree-toggle" data-id="${esc(project.id)}" aria-expanded="${expandedValue}" aria-label="${expandedValue === 'true' ? '收起' : '展开'}项目 ${esc(project.name)}" title="${archivedProject ? '已归档项目' : (expandedValue === 'true' ? '收起项目任务' : '展开项目任务')}">${ic(archivedProject ? 'archive' : expandedValue === 'true' ? 'chevronDown' : 'chevronRight', '', 13)}</button>
      <button type="button" class="dfw-tree-project-main" data-action="project-select" data-id="${esc(project.id)}" aria-label="选择项目 ${esc(project.name)}">
        <span class="dfw-tree-project-mark">${esc(initials)}</span>
        <span class="dfw-tree-project-text"><span class="dfw-tree-project-name">${esc(project.name || '未命名项目')}</span><span class="dfw-tree-project-sub">${esc(project.shortName || '')}${project.key ? ` · ${esc(project.key)}` : ''} · ${tasks.length} 任务${running ? ` · ${running} 运行中` : ''}</span></span>
      </button>
      ${archivedProject
        ? `<button type="button" class="dfw-tree-iconbtn" data-action="project-restore-prepare" data-id="${esc(project.id)}" title="恢复项目到进行中" aria-label="恢复项目 ${esc(project.name)}">${ic('restore', '', 13)}</button>`
        : `<button type="button" class="dfw-tree-iconbtn" data-action="project-edit" data-id="${esc(project.id)}" title="编辑项目" aria-label="编辑项目 ${esc(project.name)}">${ic('edit', '', 13)}</button>`}
    </div>
    ${children}
  </div>`;
}

/* ---------------------------------------------------------- detail pane */

function renderProjectWorkspace(project, app) {
  const { state, now } = app;
  const st = projectStats(app, project.id);
  const archived = project.status === 'archived';
  const color = safeColor(project.color);
  const blockedArchive = st.running + st.pending > 0;
  const archiveBlockedTitle = blockedArchive ? `仍有 ${st.running + st.pending} 个运行中/排队中任务，暂不能归档；请等作业结束后再归档。` : '归档项目';
  const active = (state.tasks || []).filter((t) => t.projectId === project.id && !t.archivedAt).sort((a, b) => {
    const rank = (t) => (t.lifecycle?.status === 'running' ? 0 : t.lifecycle?.status === 'pending' ? 1 : 2);
    return rank(a) - rank(b);
  });
  const recentTasks = active.slice(0, 6);
  const plans = (state.plans || []).filter((p) => p.projectId === project.id && planIsPending(p));
  const conclusions = (state.conclusions || []).filter((c) => c.projectId === project.id && c.status !== 'archived').slice(0, 4);
  const memos = (state.memos || []).filter((m) => m.projectId === project.id && !m.done).slice(0, 4);
  const archivedNote = project.archivedAt ? `归档于 ${fmtWhen(Date.parse(project.archivedAt) || project.archivedAt, now)}${project.archiveNote ? ` · ${esc(project.archiveNote)}` : ''}` : '';
  return `<article class="dfw-project-workspace ${archived ? 'is-archived' : ''}" data-project-id="${esc(project.id)}" style="--pc:${color};--pc-soft:${hexToRgba(color, 0.1)}">
    <header class="dfw-ws-head">
      <div class="dfw-ws-identity"><span class="dfw-ws-mark">${esc(String(project.shortName || project.name || 'P').slice(0, 2).toUpperCase())}</span><div class="dfw-ws-title"><div class="dfw-ws-kicker">${ic(archived ? 'archive' : 'folder', '', 13)} ${archived ? 'ARCHIVED PROJECT' : 'RESEARCH WORKSPACE'}${project.key ? ` · ${esc(project.key)}` : ''}</div><h2>${esc(project.name || '未命名项目')}</h2><div class="dfw-ws-tags"><span class="dfw-ws-short">${esc(project.shortName || '—')}</span>${archived ? badge('已归档', 'gray') : badge('进行中', 'blue')}${st.running ? badge(`${st.running} 运行中`, 'teal') : ''}</div></div></div>
      <div class="dfw-ws-actions">
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="project-edit" data-id="${esc(project.id)}">${ic('edit', '', 14)} 编辑</button>
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="project-open-tasks" data-id="${esc(project.id)}">${ic('list', '', 14)} 任务</button>
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="project-open-conclusions" data-id="${esc(project.id)}">${ic('quote', '', 14)} 结论</button>
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="project-open-memos" data-id="${esc(project.id)}">${ic('note', '', 14)} 备忘</button>
        ${archived
          ? `<button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="project-restore-prepare" data-id="${esc(project.id)}">${ic('restore', '', 14)} 恢复项目</button>`
          : `<button type="button" class="dfw-btn dfw-btn-sm ${blockedArchive ? 'dfw-btn-disabled' : 'dfw-btn-soft-amber'}" data-action="project-archive-prepare" data-id="${esc(project.id)}" ${blockedArchive ? 'disabled aria-disabled="true"' : ''} title="${esc(archiveBlockedTitle)}">${ic('archive', '', 14)} 归档项目</button>`}
      </div>
    </header>
    ${archived
      ? `<div class="dfw-ws-notice is-archived">${ic('archive', '', 15)}<span>${esc(archivedNote || '项目已归档，数据和原文件均保留。')}　恢复后重新进入日常视图与归档统计。</span></div>`
      : blockedArchive
        ? `<div class="dfw-ws-notice is-warn">${ic('info', '', 15)}<span>仍有 ${st.running} 个运行中${st.pending ? `、${st.pending} 个排队中` : ''}任务，暂不能归档；请等作业结束后再归档。任务与结论数据始终保留。</span></div>`
        : `<div class="dfw-ws-notice is-ready">${ic('check', '', 15)}<span>当前没有运行中或排队任务，可以归档收束这个项目；归档不会删除任何任务、结论、备忘或原文件。</span></div>`}
    <p class="dfw-ws-desc">${esc(project.description || '还没有项目描述。可以在编辑中补充研究对象、目标或当前阶段。')}</p>
    <div class="dfw-ws-stats">
      <div class="dfw-ws-stat"><strong>${st.running}</strong><span>运行中</span><em>${ic('activity', '', 15)}</em></div>
      <div class="dfw-ws-stat"><strong>${st.tasks.length}</strong><span>未归档任务</span><em>${ic('list', '', 15)}</em></div>
      <div class="dfw-ws-stat"><strong>${st.pendingPlans.length}</strong><span>待投计划</span><em>${ic('clock', '', 15)}</em></div>
      <div class="dfw-ws-stat"><strong>${st.activeConclusions.length}</strong><span>活跃结论</span><em>${ic('quote', '', 15)}</em></div>
      <div class="dfw-ws-stat"><strong>${st.openMemos.length}</strong><span>未完成备忘</span><em>${ic('note', '', 15)}</em></div>
    </div>
    <div class="dfw-ws-grid">
      <section class="dfw-ws-card dfw-ws-tasks">
        <div class="dfw-ws-card-head"><div><div class="dfw-card-eyebrow">${ic('list', '', 12)} TASKS</div><h3>项目任务</h3></div><button type="button" class="dfw-textlink" data-action="project-open-tasks" data-id="${esc(project.id)}">全部 ${st.tasks.length} ${ic('arrowRight', '', 12)}</button></div>
        ${recentTasks.length ? `<div class="dfw-ws-tasklist">${recentTasks.map((t) => {
          const life = lifecycleMeta(t);
          const info = predictionInfo(t);
          return `<button type="button" class="dfw-ws-task" data-action="task-open" data-id="${esc(t.id)}"><span class="dfw-ws-task-dot dfw-tone-bg-${esc(life.tone)}"></span><span class="dfw-ws-task-main"><strong>${esc(t.job?.name || t.id)}</strong><em>#${esc(t.id)} · ${esc(t.job?.stage || t.topic || '—')}</em></span><span class="dfw-ws-task-state dfw-tone-${esc(life.tone)}">${esc(life.label)}${info.key === 'estimated' && t.prediction?.etaMs ? ` · ${esc(fmtRemaining(info.remaining))} 后` : ''}</span>${ic('arrowRight', '', 14)}</button>`;
        }).join('')}</div>` : `<div class="dfw-ws-empty">${ic('inbox', '', 20)}<span>这个项目还没有未归档任务。</span></div>`}
        ${active.length > recentTasks.length ? `<div class="dfw-ws-more">还有 ${active.length - recentTasks.length} 个任务，在任务台账中查看全部。</div>` : ''}
      </section>
      <div class="dfw-ws-side">
        <section class="dfw-ws-card">
          <div class="dfw-ws-card-head"><div><div class="dfw-card-eyebrow">${ic('clock', '', 12)} QUEUE</div><h3>待投计划</h3></div><button type="button" class="dfw-textlink" data-action="project-open-tasks" data-id="${esc(project.id)}">去队列 ${ic('arrowRight', '', 12)}</button></div>
          ${plans.length ? `<div class="dfw-ws-minilist">${plans.slice(0, 4).map((p) => `<button type="button" class="dfw-ws-mini" data-action="plan-edit" data-id="${esc(p.id)}"><span class="dfw-ws-mini-ic">${ic('clock', '', 14)}</span><span><strong>${esc(p.title || '未命名计划')}</strong><em>${esc(p.cores ?? '—')} 核 · ${esc(p.topic || '未分主题')}</em></span></button>`).join('')}</div>` : `<div class="dfw-ws-empty dfw-ws-empty-sm">${ic('check', '', 18)}<span>没有待投递计划。</span></div>`}
        </section>
        <section class="dfw-ws-card">
          <div class="dfw-ws-card-head"><div><div class="dfw-card-eyebrow">${ic('quote', '', 12)} KNOWLEDGE</div><h3>最近结论与备忘</h3></div><button type="button" class="dfw-textlink" data-action="project-open-conclusions" data-id="${esc(project.id)}">结论 ${ic('arrowRight', '', 12)}</button></div>
          ${(conclusions.length || memos.length) ? `<div class="dfw-ws-minilist">${conclusions.map((c) => `<button type="button" class="dfw-ws-mini" data-action="conclusion-detail-open" data-id="${esc(c.id)}"><span class="dfw-ws-mini-ic dfw-tone-teal">${ic('quote', '', 14)}</span><span><strong>${esc(c.title || '未命名结论')}</strong><em>${esc(c.topic || '未分主题')} · ${esc(c.confidence || '待评估')}</em></span></button>`).join('')}${memos.map((m) => `<button type="button" class="dfw-ws-mini" data-action="memo-detail-open" data-id="${esc(m.id)}"><span class="dfw-ws-mini-ic">${ic('note', '', 14)}</span><span><strong>${esc(m.title || '未命名备忘')}</strong><em>未完成 · ${esc(m.topic || '随手记')}</em></span></button>`).join('')}</div>` : `<div class="dfw-ws-empty dfw-ws-empty-sm">${ic('sparkles', '', 18)}<span>还没有结论或备忘，从一次任务分析开始记录。</span></div>`}
        </section>
      </div>
    </div>
  </article>`;
}

/* ----------------------------------------------------------- project view */

function renderProjectsView(app) {
  const pu = ensureProjectUi(app);
  const { state } = app;
  const projects = activeProjectsSorted(state);
  const active = projects.filter((p) => p.status !== 'archived');
  const archived = projects.filter((p) => p.status === 'archived');
  const selected = projects.find((p) => p.id === pu.selectedId) || active[0] || projects[0] || null;
  const selectedArchived = !!selected && selected.status === 'archived';
  const openGroups = [
    ...active.map((p) => `<div class="dfw-tree-group dfw-tree-active" data-group="active">${explorerProjectRow(p, app, pu, false)}</div>`),
    ...(archived.length && pu.showArchived
      ? [`<div class="dfw-tree-group is-archived dfw-tree-archive-group" data-group="projects-archived"><div class="dfw-tree-sectionlabel">${ic('archive', '', 12)} 已归档项目 <em>${archived.length}</em></div>${archived.map((p) => explorerProjectRow(p, app, pu, true)).join('')}</div>`]
      : []),
  ].join('');
  const totalRunning = (state.tasks || []).filter((t) => !t.archivedAt && t.lifecycle?.status === 'running').length;
  const totalArchived = archived.length;
  const archivedTasks = (state.tasks || []).filter((t) => t.archivedAt).length;

  return `<div class="dfw-view dfw-view-projects">
    ${pageHead({
      eyebrow: 'PROJECTS / RESEARCH EXPLORER',
      title: '项目浏览器',
      sub: `${active.length} 个进行中项目 · ${totalRunning} 个运行中作业 · ${totalArchived} 个项目已归档。左侧展开研究项目与任务，右侧是该项目的工作区；归档不会删除数据与原文件。`,
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="projects-toggle-archived" aria-pressed="${pu.showArchived}">${ic('archive', '', 14)} ${pu.showArchived ? '隐藏已归档' : `显示已归档${archived.length ? `（${archived.length}）` : ''}`}</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="project-new">${ic('plus', '', 15)} 新建项目</button>`,
    })}
    <div class="dfw-explorer">
      <aside class="dfw-explorer-pane" aria-label="项目树">
        <div class="dfw-explorer-panehead"><div><div class="dfw-card-eyebrow">${ic('folder', '', 12)} EXPLORER</div><h2>研究工作区</h2></div><span class="dfw-explorer-total">${active.length + archived.length} 项目</span></div>
        <div class="dfw-explorer-filter"><label class="dfw-searchbox dfw-explorer-search">${ic('search', '', 14)}<input type="search" placeholder="搜索项目 / 任务…" value="${esc(pu.query || '')}" data-input="project-search" aria-label="搜索项目或任务" autocomplete="off" spellcheck="false" /></label></div>
        <div class="dfw-tree dfw-tree-scroll" role="tree" aria-label="项目与任务树">${openGroups || `<div class="dfw-tree-empty">${ic('folder', '', 18)}<span>还没有项目。点击右上角“新建项目”开始。</span></div>`}</div>
        <div class="dfw-explorer-foot">${ic('info', '', 13)}<span>点击项目查看工作区；点击箭头展开任务。已归档任务只出现在各自的“已归档任务”分组，可随时恢复。</span></div>
      </aside>
      <section class="dfw-explorer-detail" aria-label="项目工作区">
        ${selected ? renderProjectWorkspace(selected, app) : `<div class="dfw-card dfw-explorer-blank">${emptyState({ icon: 'folder', title: '还没有项目', text: '创建第一个研究项目，把现有任务、队列与结论收束到同一条研究主线。', actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="project-new">${ic('plus', '', 15)} 新建项目</button>` })}</div>`}
      </section>
    </div>
    <div class="dfw-project-rulecard">${ic('shield', '', 16)}<div><strong>归档规则</strong><span>项目或任务仍有运行中 / 排队中作业时不能归档；结束后才可归档项目。归档项目会收起在“已归档项目”中，归档任务会从活跃台账、对比台与风险统计中移除。结论可按研究主题独立归档；所有归档均可恢复，不删除源文件。${archivedTasks ? `当前共有 ${archivedTasks} 个已归档任务。` : ''}</span></div></div>
    ${renderProjectComposer(app)}
  </div>`;
}

/* ------------------------------------------------------- project composer */

function renderProjectComposer(app) {
  const pu = ensureProjectUi(app);
  const c = pu.composer;
  if (!c) return '';
  const { state } = app;
  const editing = c.mode === 'edit' && c.projectId;
  const p = editing ? (state.projects || []).find((x) => x.id === c.projectId) : null;
  const colors = DFW_PROJECT_COLORS;
  const dv = (k, fallback) => (c.defaults && Object.prototype.hasOwnProperty.call(c.defaults, k) ? c.defaults[k] : fallback);
  const currentColor = dv('color', p?.color || c.color || colors[(state.projects || []).length % colors.length]) || colors[(state.projects || []).length % colors.length];
  return `<div class="dfw-overlay dfw-overlay-composer" role="dialog" aria-modal="true" aria-label="${editing ? '编辑项目' : '新建项目'}">
    <button type="button" class="dfw-overlay-scrim" data-action="project-composer-close" aria-label="关闭项目编辑"></button>
    <div class="dfw-overlay-panel dfw-composer-panel dfw-composer-panel-sm">
      <div class="dfw-overlay-top"><button type="button" class="dfw-back" data-action="project-composer-close">${ic('arrowLeft', '', 16)} 返回项目</button><div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">PROJECT</span><button type="button" class="dfw-iconbtn" data-action="project-composer-close" aria-label="关闭项目编辑">${ic('close', '', 18)}</button></div></div>
      <div class="dfw-composer-head"><div class="dfw-eyebrow">${editing ? 'EDIT PROJECT' : 'NEW PROJECT'}</div><h2>${editing ? '编辑项目' : '新建项目'}</h2><p>项目是任务、待投递队列、结论与备忘的共同归属；归档不会删除任何数据。</p></div>
      <form class="dfw-form" data-form="project" autocomplete="off"><input type="hidden" name="id" value="${esc(p?.id || '')}" />
        <div class="dfw-form-grid">
          <label class="dfw-field dfw-field-wide"><span>项目名称 <em>必填 · 最多 60 字</em></span><input class="dfw-input" name="name" value="${esc(dv('name', p?.name || ''))}" maxlength="60" placeholder="例如：金属表面吸附研究" required /></label>
          <label class="dfw-field"><span>短名称 <em>用于泳道与标签 · 最多 6 字</em></span><input class="dfw-input" name="shortName" value="${esc(dv('shortName', p?.shortName || ''))}" maxlength="6" placeholder="例如：表面模型" /></label>
          <div class="dfw-field"><span>项目色</span><div class="dfw-colors" role="radiogroup" aria-label="项目色">${colors.map((col) => `<label class="dfw-coloropt" style="--pc:${col}"><input type="radio" name="color" value="${col}" ${col.toLowerCase() === String(currentColor).toLowerCase() ? 'checked' : ''} /><span></span></label>`).join('')}</div></div>
          <label class="dfw-field dfw-field-wide"><span>项目描述</span><textarea class="dfw-textarea" name="description" rows="4" maxlength="300" placeholder="研究对象、目标、当前阶段或归档说明…">${esc(dv('description', p?.description || ''))}</textarea></label>
        </div>
        ${pu.composerError ? `<div class="dfw-form-error" role="alert">${ic('alert', '', 15)} ${esc(pu.composerError)}</div>` : ''}
        <div class="dfw-form-foot"><div class="dfw-form-hint">${ic('info', '', 14)} <span>项目归档是可逆操作；只有没有运行中 / 排队任务的项目可以归档。</span></div><div class="dfw-form-actions"><button type="button" class="dfw-btn dfw-btn-ghost" data-action="project-composer-close">取消</button><button type="submit" class="dfw-btn dfw-btn-primary">${ic('check', '', 15)} ${editing ? '保存修改' : '创建项目'}</button></div></div>
      </form>
    </div>
  </div>`;
}
