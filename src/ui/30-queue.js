/* =========================================================================
 * Queue — project/topic lanes, dispatch planner, remote action confirmation
 * ========================================================================= */

function ensureQueueUi(app) {
  if (!app.ui.queue) app.ui.queue = { groupBy: 'project', projectFilter: 'all', wantCores: 28, composer: null };
  if (!app.ui.queue.groupBy) app.ui.queue.groupBy = 'project';
  if (!app.ui.queue.projectFilter) app.ui.queue.projectFilter = 'all';
  if (!app.ui.queue.wantCores) app.ui.queue.wantCores = 28;
  return app.ui.queue;
}

function activeProjectsSorted(state) {
  return [...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.name || '').localeCompare(String(b.name || '')));
}

function planIsPending(plan) {
  return (plan?.status || 'pending') === 'pending';
}

function simulateCapacityWindow(app, needCores) {
  const { state, now } = app;
  const quota = Math.max(1, Number(state.settings?.quotaCap) || 280);
  const need = Math.max(1, Math.round(Number(needCores) || 28));
  const running = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const pending = (state.tasks || []).filter((t) => t.lifecycle?.status === 'pending');
  const used = running.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0) + pending.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
  const free = Math.max(0, quota - used);
  if (need > quota) return { cores: need, state: 'blocked', whenMs: null, chunks: [], confidence: 'none', note: `超过预算上限 ${quota} 核，请缩小计划或调整预算` };
  if (free >= need) return { cores: need, state: 'now', whenMs: now, chunks: [], confidence: 'high', note: pending.length ? `扣除了 ${pending.length} 个排队作业的预留核数后，当前仍空闲 ${free} 核，已满足 ${need} 核` : `当前空闲 ${free} 核，已满足 ${need} 核` };
  const rank = { high: 3, medium: 2, low: 1 };
  const ranks = { high: 3, medium: 2, low: 1, estimate: 1, none: 0 };
  const releases = [...(state.server?.nextWindows?.releases || [])].filter((r) => Number.isFinite(Number(r.atMs))).sort((a, b) => a.atMs - b.atMs);
  // PENDING jobs are already included in `used`, so running + pending can
  // exceed the quota. Keep the signed deficit: each released core first closes
  // it, and only the excess becomes capacity for this new plan. Using clamped
  // `free` here would predict a window on the very first release while queued
  // jobs are still owed those cores.
  let freeForNew = quota - used;
  const chunks = [];
  for (const r of releases) {
    const released = Math.max(0, Number(r.cores) || 0);
    freeForNew += released;
    chunks.push(r);
    if (freeForNew >= need) {
      const worst = Math.min(...chunks.map((c) => rank[c.confidence] || 0));
      const conf = worst >= 3 ? 'high' : worst >= 2 ? 'medium' : 'low';
      const basis = chunks.some((c) => c.source === 'walltime') ? 'walltime' : 'prediction';
      return { cores: need, state: 'waiting', whenMs: Math.max(now, chunks[chunks.length - 1].atMs), chunks, confidence: basis === 'walltime' ? 'estimate' : conf, basis, note: basis === 'walltime' ? '此窗口按作业时限估算，属于最晚释放上界；需先消化已排队作业的超额占用，实际可能更早。' : '此窗口按收敛时间预测与当前占用累加估算；需先消化已排队作业的超额占用，预测是启发式，仅用于排程。' };
    }
  }
  return { cores: need, state: 'unknown', whenMs: null, chunks, confidence: 'none', note: '当前释放信息不足，暂时无法找到可满足的窗口。' };
}

function queueCapacityBar(state, running) {
  const pending = (state.tasks || []).filter((t) => t.lifecycle?.status === 'pending');
  const runningCores = running.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
  const pendingCores = pending.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
  const used = runningCores + pendingCores;
  const quota = Math.max(1, Number(state.settings?.quotaCap) || 280);
  // When queued reservations push running + pending above the policy cap, a
  // quota-scaled bar would exceed 100% and clip the pending segments. Scale
  // the visual track to the larger of quota and reserved cores so every
  // running/pending segment stays visible; the legend still reports the real
  // used / quota numbers.
  const scale = Math.max(quota, used, 1);
  const projects = activeProjectsSorted(state);
  const segs = projects.map((p) => {
    const runCores = running.filter((t) => t.projectId === p.id).reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
    const waitCores = pending.filter((t) => t.projectId === p.id).reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
    let seg = '';
    if (runCores) seg += `<span class="dfw-cap-seg" style="width:${Math.min(100, (runCores / scale) * 100)}%;background:${safeColor(p.color)}" title="${esc(p.name)} · 运行 ${runCores}c"></span>`;
    if (waitCores) seg += `<span class="dfw-cap-seg is-pending" style="width:${Math.min(100, (waitCores / scale) * 100)}%;background:${safeColor(p.color)}" title="${esc(p.name)} · 排队预留 ${waitCores}c"></span>`;
    return seg;
  }).join('');
  // Count any reserved core (running or queued) not mapped to a known project in the remainder.
  let known = 0;
  projects.forEach((p) => {
    known += running.filter((t) => t.projectId === p.id).reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
    known += pending.filter((t) => t.projectId === p.id).reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
  });
  const unassigned = Math.max(0, used - known);
  return `<div class="dfw-capbar" aria-label="核配额占用 ${used} / ${quota}"><div class="dfw-capbar-track">${segs}${unassigned ? `<span class="dfw-cap-seg dfw-cap-seg-other" style="width:${Math.min(100, (unassigned / scale) * 100)}%"></span>` : ''}${used < quota ? `<span class="dfw-cap-seg dfw-cap-seg-free" style="width:${((quota - used) / scale) * 100}%"></span>` : ''}</div><div class="dfw-capbar-legend"><span><i class="used"></i>已占（含排队预留） <strong>${used}</strong> / ${quota} c</span><span><i class="free"></i>空闲 <strong>${Math.max(0, quota - used)}</strong> c</span></div></div>`;
}

function renderCapacityCard(app) {
  const q = ensureQueueUi(app);
  const { state, now } = app;
  const want = Number(q.wantCores) || 28;
  const sim = simulateCapacityWindow(app, want);
  const coresOptions = [28, 56, 84, 112, 168, 280];
  const whenText = sim.state === 'now' ? '现在可投递' : sim.state === 'blocked' ? '超出预算' : sim.state === 'waiting' ? fmtWhen(sim.whenMs, now) : '暂无窗口';
  const sub = sim.state === 'now' ? 'Slurm 配额已有空闲，可以立即安排' : sim.state === 'waiting' ? `${fmtRelative(sim.whenMs, now)} · ${CONF_LABEL[sim.confidence] || sim.confidence}${sim.basis === 'walltime' ? '（按作业时限）' : ''}` : sim.state === 'blocked' ? `策略预算上限 ${state.settings?.quotaCap || 280} 核` : '等待更多运行或释放数据';
  const chunks = (sim.chunks || []).map((r) => `<li><span class="dfw-sim-dot ${r.source === 'walltime' ? 'walltime' : 'prediction'}"></span><span><strong>${esc(r.name)}</strong><em>释放 ${esc(r.cores)}c · ${esc(fmtWhen(r.atMs, now))} · ${esc(r.source === 'walltime' ? '时限' : '预测')}</em></span></li>`).join('');
  const pending = (state.plans || []).filter((p) => planIsPending(p) && (state.projects || []).some((pr) => pr.id === p.projectId && pr.status !== 'archived'));
  return `<aside class="dfw-card dfw-cap-card">
    <div class="dfw-card-eyebrow">${ic('sliders', '', 13)} WINDOW CALCULATOR</div>
    <h3>投递窗口计算器</h3>
    <p class="dfw-cap-sub">选择计划需要的核数，按当前占用与释放预测累加，估算最早可投递的窗口。</p>
    <div class="dfw-cap-options" role="group" aria-label="选择所需核数">${coresOptions.map((c) => `<button type="button" class="dfw-cap-opt ${want === c ? 'is-active' : ''}" data-action="queue-cores" data-value="${c}">${c}c</button>`).join('')}</div>
    <div class="dfw-cap-result dfw-cap-${sim.state}">
      <div class="dfw-cap-resultlabel">${want} 核 · 最早窗口</div>
      <div class="dfw-cap-when">${esc(whenText)}</div>
      <div class="dfw-cap-subline">${esc(sub)}</div>
      <p class="dfw-cap-note">${esc(sim.note)}</p>
      ${chunks ? `<ul class="dfw-sim-list">${chunks}</ul>` : ''}
    </div>
    ${pending.length ? `<div class="dfw-cap-pending">${ic('info', '', 13)} 当前有 ${pending.length} 个待投递计划；下一窗口会优先按该项目队列的首项计算。</div>` : ''}
    <button type="button" class="dfw-btn dfw-btn-primary dfw-btn-block" data-action="plan-new" data-cores="${want}" ${q.projectFilter && q.projectFilter !== 'all' ? `data-project="${esc(q.projectFilter)}"` : ''}>${ic('plus', '', 15)} 新建 ${want} 核待投递计划</button>
    <div class="dfw-cap-foot">${ic('shield', '', 13)} 只读估算，不会自动提交；实际投递需要命令确认。</div>
  </aside>`;
}

function planTopicTag(plan) {
  return plan.topic ? `<span class="dfw-topic-tag">${ic('flask', '', 12)} ${esc(plan.topic)}</span>` : `<span class="dfw-topic-tag is-empty">未标注课题</span>`;
}

function planSourceLabel(source) {
  return { manual: '手动创建', agent: 'Agent 建议', server: '来自服务器' }[source] || '手动创建';
}

function renderPlanCard(plan, index, siblings, project, app, { allowReorder = true, showProject = false, archived = false, total = 0 } = {}) {
  const { state, now } = app;
  const pending = planIsPending(plan);
  const cores = Number(plan.cores) || 28;
  const est = plan.estMinutes != null ? fmtRemaining(Number(plan.estMinutes) * 60) : '未估时';
  const projectForChip = project || (state.projects || []).find((p) => p.id === plan.projectId);
  const canMove = allowReorder && !archived;
  const activeProjs = activeProjectsSorted(state).filter((p) => p.status !== 'archived');
  const moveOptions = activeProjs.map((p) => ({ value: p.id, label: `归属：${p.shortName || p.name}` }));
  const submittedAt = plan.submittedAt ? fmtWhen(Date.parse(plan.submittedAt) || plan.submittedAt, now) : '';
  const planActions = [];
  if (pending) {
    if (plan.workdir) planActions.push(`<button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="plan-submit-prepare" data-id="${esc(plan.id)}">${ic('rocket', '', 14)} 准备投递</button>`);
    else planActions.push(`<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="plan-mark-prepare" data-id="${esc(plan.id)}">${ic('check', '', 14)} 记录为已投递</button>`);
    if (!archived) planActions.push(`<button type="button" class="dfw-btn dfw-btn-quiet dfw-btn-sm" data-action="plan-edit" data-id="${esc(plan.id)}">${ic('edit', '', 14)} 编辑</button>`);
  } else {
    planActions.push(`<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="plan-reopen" data-id="${esc(plan.id)}">${ic('restore', '', 14)} 重新打开</button>`);
  }
  planActions.push(`<button type="button" class="dfw-iconbtn dfw-iconbtn-danger" data-action="plan-delete-prepare" data-id="${esc(plan.id)}" title="删除计划" aria-label="删除计划 ${esc(plan.title)}">${ic('trash', '', 15)}</button>`);
  return `<article class="dfw-plan ${pending ? '' : 'is-submitted'} ${archived ? 'is-archived' : ''}" data-plan-id="${esc(plan.id)}">
    <div class="dfw-plan-order"><span class="dfw-plan-index">${String(index + 1).padStart(2, '0')}</span>${canMove ? `<div class="dfw-reorder"><button type="button" data-action="plan-move-up" data-id="${esc(plan.id)}" ${index === 0 ? 'disabled' : ''} title="上移" aria-label="上移 ${esc(plan.title)}">${ic('arrowUp', '', 13)}</button><button type="button" data-action="plan-move-down" data-id="${esc(plan.id)}" ${index === siblings.length - 1 ? 'disabled' : ''} title="下移" aria-label="下移 ${esc(plan.title)}">${ic('arrowDown', '', 13)}</button></div>` : ''}</div>
    <div class="dfw-plan-main">
      <div class="dfw-plan-titleline"><h4>${esc(plan.title)}</h4>${pending ? badge('待投递', 'amber') : badge('已投递', 'green')}${plan.source === 'agent' ? `<span class="dfw-ai-tag">${ic('sparkles', '', 12)} Agent 建议</span>` : ''}</div>
      <div class="dfw-plan-subline">${showProject ? projectChip(projectForChip) : ''}${planTopicTag(plan)}<span class="dfw-plan-metaitem">${ic('clock', '', 12)} 预估 ${esc(est)}</span><span class="dfw-plan-metaitem">${ic('server', '', 12)} 创建于 ${esc(fmtWhen(Date.parse(plan.createdAt) || plan.createdAt, now))}</span></div>
      <div class="dfw-plan-workdir">${ic('folder', '', 13)}${plan.workdir ? `<code title="${esc(plan.workdir)}">${esc(plan.workdir)}</code><button type="button" class="dfw-copyicon" data-action="copy-text" data-text="${esc(plan.workdir)}" title="复制作业目录" aria-label="复制作业目录">${ic('copy', '', 13)}</button>` : '<span class="dfw-missing">未填写作业目录（只能作为草案，或手动记录已投递）</span>'}</div>
      ${plan.note ? `<div class="dfw-plan-note">${esc(plan.note)}</div>` : ''}
      ${!pending ? `<div class="dfw-plan-submittedinfo">${ic('check', '', 13)} <span>${plan.slurmJobId ? `Slurm #${esc(plan.slurmJobId)} · ` : ''}记录于 ${esc(submittedAt || '—')}${plan.submitMessage ? ` · ${esc(shortText(plan.submitMessage, 80))}` : ''}</span></div>` : ''}
    </div>
    <div class="dfw-plan-side"><div class="dfw-plan-cores"><strong>${esc(cores)}</strong><span>cores</span></div>${showProject ? '' : `<div class="dfw-plan-projectmove">${selectHtml('planMove', moveOptions, plan.projectId || '', `data-change="plan-move-project" data-id="${esc(plan.id)}" aria-label="移动 ${esc(plan.title)} 到其他项目"`)}</div>`}<div class="dfw-plan-actions">${planActions.join('')}</div></div>
  </article>`;
}

function renderPlanComposer(app) {
  const q = ensureQueueUi(app);
  const c = q.composer;
  if (!c) return '';
  const { state } = app;
  const editing = c.mode === 'edit' && c.planId;
  const plan = editing ? (state.plans || []).find((p) => p.id === c.planId) : null;
  const active = activeProjectsSorted(state).filter((p) => p.status !== 'archived');
  const projects = active;
  const defaultProject = c.defaults?.projectId ?? plan?.projectId ?? c.projectId ?? projects[0]?.id ?? '';
  const projectOptions = projects.map((p) => ({ value: p.id, label: p.name || p.shortName }));
  if (defaultProject && !projects.some((p) => p.id === defaultProject)) {
    const old = (state.projects || []).find((p) => p.id === defaultProject);
    projectOptions.unshift({ value: defaultProject, label: `${old?.name || defaultProject}（已归档）` });
  }
  const workdirs = Array.from(new Set((state.tasks || []).map((t) => t.job?.workdir).filter(Boolean)));
  const val = (k, d = '') => esc(c.defaults && Object.prototype.hasOwnProperty.call(c.defaults, k) ? (c.defaults[k] ?? d) : plan ? (plan[k] ?? d) : d);
  return `<div class="dfw-overlay dfw-overlay-composer" role="dialog" aria-modal="true" aria-label="${editing ? '编辑待投递计划' : '新建待投递计划'}">
    <button type="button" class="dfw-overlay-scrim" data-action="plan-composer-close" aria-label="关闭计划编辑"></button>
    <div class="dfw-overlay-panel dfw-composer-panel">
      <div class="dfw-overlay-top"><button type="button" class="dfw-back" data-action="plan-composer-close">${ic('arrowLeft', '', 16)} 返回队列</button><div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">QUEUE COMPOSER</span><button type="button" class="dfw-iconbtn" data-action="plan-composer-close" aria-label="关闭计划编辑">${ic('close', '', 18)}</button></div></div>
      <div class="dfw-composer-head"><div class="dfw-eyebrow">${editing ? 'EDIT PLAN' : 'NEW PLAN'}</div><h2>${editing ? '编辑待投递计划' : '新建待投递计划'}</h2><p>用项目与课题把下一次投递归位。计划只在你确认具体命令后才会提交到 HPC。</p></div>
      <form class="dfw-form" data-form="plan" autocomplete="off">
        <input type="hidden" name="id" value="${esc(plan?.id || '')}" />
        <div class="dfw-form-grid">
          <label class="dfw-field dfw-field-wide"><span>计划名称 <em>必填</em></span><input class="dfw-input" name="title" value="${val('title')}" maxlength="100" placeholder="例如：表面弛豫续算 / 下一步能垒" required /></label>
          <label class="dfw-field"><span>归属项目 <em>必填</em></span>${selectHtml('projectId', projectOptions, defaultProject, 'required')}</label>
          <label class="dfw-field"><span>课题 / 主题</span><input class="dfw-input" name="topic" value="${val('topic')}" maxlength="80" placeholder="例如：吸附能与反应路径" /></label>
          <label class="dfw-field"><span>需要核数 <em>1–280</em></span><input class="dfw-input" type="number" name="cores" value="${val('cores', c.defaults?.cores ?? 28)}" min="1" max="280" step="1" required /></label>
          <label class="dfw-field"><span>预估耗时（分钟）</span><input class="dfw-input" type="number" name="estMinutes" value="${val('estMinutes', '')}" min="0" max="100000" step="1" placeholder="可选，仅用于队列规划" /></label>
          <label class="dfw-field dfw-field-wide"><span>作业目录 <em>submit.slurm 所在目录</em></span><input class="dfw-input dfw-input-mono" name="workdir" value="${val('workdir')}" list="dfw-workdir-list" maxlength="500" placeholder="/path/to/your/hpc/work/..." spellcheck="false" /><datalist id="dfw-workdir-list">${workdirs.map((w) => `<option value="${esc(w)}"></option>`).join('')}</datalist><small>允许根目录由宿主的 <code>DFT_BENCH_ALLOWED_WORKDIR_ROOT</code> 环境变量配置。留空则为草案，无法直接投递。</small></label>
          <label class="dfw-field dfw-field-wide"><span>备注 / 下一步说明</span><textarea class="dfw-textarea" name="note" rows="3" maxlength="2000" placeholder="为什么排在这里？前置依赖、输入文件检查、期望看到什么…">${val('note')}</textarea></label>
        </div>
        ${q.composerError ? `<div class="dfw-form-error" role="alert">${ic('alert', '', 15)} ${esc(q.composerError)}</div>` : ''}
        <div class="dfw-form-foot"><div class="dfw-form-hint">${ic('shield', '', 14)} <span>投递前会先做 <code>sbatch --test-only submit.slurm</code> 预检并展示完整命令；不会在这里直接提交。</span></div><div class="dfw-form-actions"><button type="button" class="dfw-btn dfw-btn-ghost" data-action="plan-composer-close">取消</button><button type="submit" class="dfw-btn dfw-btn-primary">${ic('check', '', 15)} ${editing ? '保存修改' : '加入待投递队列'}</button></div></div>
      </form>
    </div>
  </div>`;
}

function renderQueueView(app) {
  const q = ensureQueueUi(app);
  const { state, now } = app;
  const projects = activeProjectsSorted(state);
  const activeProjects = projects.filter((p) => p.status !== 'archived');
  const allPlans = [...(state.plans || [])];
  const pendingPlans = allPlans.filter(planIsPending);
  const submittedPlans = allPlans.filter((p) => !planIsPending(p));
  const totalCores = pendingPlans.reduce((n, p) => n + (Number(p.cores) || 0), 0);
  const totalMinutes = pendingPlans.reduce((n, p) => n + (Number(p.estMinutes) || 0), 0);
  const filter = q.projectFilter && q.projectFilter !== 'all' ? q.projectFilter : 'all';
  let scopedProjects = filter === 'all' ? projects : projects.filter((p) => p.id === filter);
  const running = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const byProject = new Map();
  const planSort = (a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
  for (const p of allPlans) {
    if (!byProject.has(p.projectId)) byProject.set(p.projectId, []);
    byProject.get(p.projectId).push(p);
  }
  for (const list of byProject.values()) list.sort(planSort);

  let lanesHtml = '';
  if (q.groupBy === 'topic') {
    const topicMap = new Map();
    for (const p of allPlans) {
      if (filter !== 'all' && p.projectId !== filter) continue;
      const key = p.topic ? String(p.topic) : '未标注课题';
      if (!topicMap.has(key)) topicMap.set(key, []);
      topicMap.get(key).push(p);
    }
    const topicGroups = Array.from(topicMap.entries()).sort((a, b) => String(a[0]).localeCompare(String(b[0]), 'zh-CN'));
    if (!topicGroups.length) {
      lanesHtml = emptyState({ icon: 'flask', title: '还没有按课题组织的计划', text: '切换到「按项目」创建计划，或直接新建一个带课题标签的待投递计划。', actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="plan-new">${ic('plus', '', 15)} 新建计划</button>` });
    } else {
      lanesHtml = `<div class="dfw-topic-lanes">${topicGroups.map(([topic, plans]) => {
        const projCount = new Set(plans.map((p) => p.projectId)).size;
        return `<section class="dfw-card dfw-topic-lane"><div class="dfw-topic-lane-head"><div><div class="dfw-eyebrow">TOPIC LANE</div><h3>${esc(topic)}</h3></div><div class="dfw-topic-lane-meta">${plans.length} 个计划 · ${projCount} 个项目 · ${plans.filter(planIsPending).reduce((n, p) => n + (Number(p.cores) || 0), 0)} 核待投</div></div><div class="dfw-topic-lane-body">${plans.map((p) => renderPlanCard(p, -1, plans, null, app, { allowReorder: false, showProject: true, archived: (state.projects || []).find((x) => x.id === p.projectId)?.status === 'archived' })).join('')}</div><div class="dfw-topic-lane-foot">${ic('info', '', 13)} 课题视图用于跨项目观察同类课题；顺序调整与核数规划请在「按项目」泳道中进行。</div></section>`;
      }).join('')}</div>`;
    }
  } else {
    if (!scopedProjects.length) {
      lanesHtml = emptyState({ icon: 'folder', title: '还没有项目泳道', text: '先创建项目，再把待投递计划按项目排进队列；每个项目可以有多个课题计划。', actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="nav" data-view="projects">${ic('folder', '', 15)} 去创建项目</button>` });
    } else {
      lanesHtml = `<div class="dfw-lanes">${scopedProjects.map((project) => {
        const plans = byProject.get(project.id) || [];
        const archived = project.status === 'archived';
        const pendingCores = plans.filter(planIsPending).reduce((n, p) => n + (Number(p.cores) || 0), 0);
        const activeJobCount = (state.tasks || []).filter((t) => t.projectId === project.id && t.lifecycle?.status === 'running').length;
        const pending = plans.filter(planIsPending).length;
        const planHtml = plans.length ? plans.map((p, i) => renderPlanCard(p, i, plans, project, app, { allowReorder: true, archived })).join('') : `<div class="dfw-lane-empty">${ic('inbox', '', 20)}<span>${archived ? '已归档项目，无待投递计划。' : '这个项目还没有排队计划。把下一步要投递的计算放进来，队列会告诉你它将在哪个窗口释放。'}</span></div>`;
        return `<section class="dfw-card dfw-lane ${archived ? 'is-archived' : ''}" style="--pc:${safeColor(project.color)}">
          <div class="dfw-lane-head"><div class="dfw-lane-titlewrap"><span class="dfw-lane-swatch"></span><div><div class="dfw-lane-name"><h3>${esc(project.name || project.shortName || project.id)}</h3>${archived ? badge('已归档', 'gray') : badge('进行中', 'blue')}<span class="dfw-lane-count">${pending} 待投递${submittedPlans.some((p) => p.projectId === project.id) ? ` · ${submittedPlans.filter((p) => p.projectId === project.id).length} 已投递` : ''}</span></div>${project.description ? `<p>${esc(project.description)}</p>` : `<p class="dfw-lane-nop">课题队列 · 按顺序等待下一个窗口</p>`}</div></div><div class="dfw-lane-stats"><span>${ic('activity', '', 13)} 运行 ${activeJobCount} · ${running.filter((t) => t.projectId === project.id).reduce((n, t) => n + (Number(t.job?.cores) || 0), 0)}c</span><span>${ic('rocket', '', 13)} 待投 ${pendingCores}c</span>${!archived ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="plan-new" data-project="${esc(project.id)}">${ic('plus', '', 14)} 添加计划</button>` : `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="project-restore-prepare" data-id="${esc(project.id)}">${ic('restore', '', 14)} 恢复项目</button>`}</div></div>
          <div class="dfw-lane-body">${planHtml}</div>
        </section>`;
      }).join('')}</div>`;
    }
  }

  return `<div class="dfw-view dfw-view-queue">
    ${pageHead({
      eyebrow: 'QUEUE / DISPATCH PLANNING',
      title: '投递队列',
      sub: '按项目或课题组织下一步要投递的计算。真实提交会先做只读预检，随后弹出具体命令供你确认；不会静默使用服务器配额。',
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="server">${ic('activity', '', 15)} 查看 HPC 使用</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="plan-new">${ic('plus', '', 15)} 新建计划</button>`,
    })}
    <div class="dfw-queue-summary">
      <div class="dfw-queue-summary-main"><div class="dfw-card-eyebrow">${ic('sliders', '', 13)} HPC QUOTA · ${esc(state.settings?.quotaCap || 280)}c BUDGET</div><div class="dfw-queue-summary-row"><div><strong>${running.length}</strong><span>运行中作业</span></div><div><strong>${pendingPlans.length}</strong><span>待投递计划</span></div><div><strong>${totalCores}c</strong><span>待投计划核数</span></div><div><strong>${totalMinutes ? fmtRemaining(totalMinutes * 60) : '—'}</strong><span>预估总耗时</span></div></div>${queueCapacityBar(state, running)}</div>
      ${(() => { const sim = simulateCapacityWindow(app, Number(app.ui.queue?.wantCores) || 28); return `<div class="dfw-queue-summary-window"><span class="dfw-card-eyebrow">NEXT WINDOW</span><strong>${sim.state === 'now' ? '现在' : sim.state === 'waiting' ? fmtWhen(sim.whenMs, now) : '—'}</strong><span>${Number(app.ui.queue?.wantCores) || 28} 核最早窗口 · ${sim.state === 'waiting' ? (CONF_LABEL[sim.confidence] || sim.confidence) : sim.state === 'now' ? '立即可投' : '待计算'}</span></div>`; })()}
    </div>
    <div class="dfw-queue-layout">
      <div class="dfw-queue-main">
        <div class="dfw-queue-toolbar">
          <div class="dfw-viewtoggle" role="tablist" aria-label="队列分组方式"><button type="button" role="tab" aria-selected="${q.groupBy === 'project'}" class="${q.groupBy === 'project' ? 'is-active' : ''}" data-action="queue-groupby" data-value="project">${ic('folder', '', 14)} 按项目</button><button type="button" role="tab" aria-selected="${q.groupBy === 'topic'}" class="${q.groupBy === 'topic' ? 'is-active' : ''}" data-action="queue-groupby" data-value="topic">${ic('flask', '', 14)} 按课题</button></div>
          <label class="dfw-inline-select"><span>只看项目</span>${selectHtml('queueProject', [{ value: 'all', label: '全部项目' }, ...activeProjects.map((p) => ({ value: p.id, label: p.name || p.shortName }))], filter, 'data-change="queue-project-filter" aria-label="按项目查看队列"')}</label>
        </div>
        ${lanesHtml}
      </div>
      <div class="dfw-queue-side">${renderCapacityCard(app)}<div class="dfw-card dfw-queue-tip"><div class="dfw-card-eyebrow">${ic('info', '', 13)} HOW IT WORKS</div><h4>编排规则</h4><ol><li><strong>项目泳道</strong>内用上下箭头调整先后；每个项目可以管理多条课题计划。</li><li>下一投递窗口优先取<strong>最靠前的待投递计划</strong>，按所需核数累加释放中的核。</li><li>「准备投递」先跑 <code>sbatch --test-only submit.slurm</code>，确认预检通过后才会允许确认实际提交。</li><li>作业一旦提交，等待一次同步后会自动进入任务台账并开始收敛预测。</li></ol></div></div>
    </div>
    ${renderPlanComposer(app)}
  </div>`;
}

/* ------------------------------------------------------ confirmation overlays */

function confirmPlanFor(app) {
  const c = app.ui.confirm || {};
  return (app.state.plans || []).find((p) => p.id === c.planId) || null;
}

function renderActionConfirm(app) {
  const c = app.ui.confirm;
  if (!c) return '';
  const { now } = app;
  let icon = 'alert';
  let tone = 'blue';
  let title = '请确认操作';
  let eyebrow = 'CONFIRM ACTION';
  let body = '';
  let command = '';
  let confirmLabel = '确认';
  let canConfirm = true;
  let primaryTone = 'primary';
  let formHtml = '';
  if (c.type === 'submit-plan') {
    icon = 'rocket'; tone = 'blue'; eyebrow = 'REMOTE WRITE · SBATCH';
    title = '确认投递到 HPC';
    const plan = confirmPlanFor(app);
    if (!plan) { body = `<div class="dfw-form-error">${ic('alert', '', 15)} 找不到这个计划，可能已被删除。</div>`; canConfirm = false; confirmLabel = '无法投递'; }
    else {
      command = `cd ${plan.workdir} && sbatch submit.slurm`;
      canConfirm = c.previewStatus === 'ok' && !c.busy;
      confirmLabel = c.busy ? '正在投递…' : '确认投递 · 创建 Slurm 作业';
      primaryTone = 'primary';
      body = `<p>你正在把计划 <strong>${esc(plan.title)}</strong>（${esc(plan.cores)} 核，归属 ${esc((app.state.projects || []).find((p) => p.id === plan.projectId)?.name || '—')}）提交到 HPC。这会真实占用 Slurm 配额并开始或排队计算。</p>
      <div class="dfw-confirm-planchip">${projectChip((app.state.projects || []).find((p) => p.id === plan.projectId))}<span>${esc(plan.title)}</span><em>${esc(plan.cores)}c</em></div>`;
    }
  } else if (c.type === 'cancel-job') {
    icon = 'stop'; tone = 'red'; eyebrow = 'REMOTE WRITE · SCANCEL';
    title = '确认取消作业';
    const task = (app.state.tasks || []).find((t) => String(t.id) === String(c.jobId));
    command = `scancel ${c.jobId}`;
    canConfirm = !c.busy;
    confirmLabel = c.busy ? '正在发送 scancel…' : `确认取消 #${c.jobId}`;
    primaryTone = 'danger';
    body = `<p>这会真实终止 HPC 上正在运行（或排队）的作业 <strong>#${esc(c.jobId)}</strong>${task ? ` · ${esc(task.job?.name || '')}` : ''}。正在写的输出会中断，当前阶段可能留下不完整文件，已完成的上一阶段数据通常保留在磁盘。</p><div class="dfw-warningbox">${ic('alert', '', 16)}<span>取消不可撤销。若只是想暂停观察，请不要提交；若确认要释放 ${esc(task?.job?.cores || '该')} 核配额，请在下方确认命令。</span></div>`;
  } else if (c.type === 'mark-submitted') {
    icon = 'check'; tone = 'teal'; eyebrow = 'LOCAL RECORD';
    title = '记录为已投递'; confirmLabel = c.busy ? '正在记录…' : '保存投递记录'; canConfirm = !c.busy;
    const plan = confirmPlanFor(app);
    body = `<p>若作业已经通过其他方式提交，可在这里手动记录，便于队列与台账对齐。这<strong>不会</strong>向服务器发送任何命令。</p>${plan ? `<div class="dfw-confirm-planchip">${projectChip((app.state.projects || []).find((p) => p.id === plan.projectId))}<span>${esc(plan.title)}</span><em>${esc(plan.cores)}c</em></div>` : ''}<div class="dfw-form-grid"><label class="dfw-field"><span>Slurm job ID</span><input class="dfw-input" name="slurmJobId" form="dfw-mark-form" value="${esc(c.slurmJobId || '')}" placeholder="例如 641139" maxlength="40" /></label><label class="dfw-field"><span>投递消息 / 备注</span><input class="dfw-input" name="message" form="dfw-mark-form" value="${esc(c.message || '')}" placeholder="可选：提交输出摘要" maxlength="400" /></label></div>`;
    formHtml = `<form id="dfw-mark-form" data-form="mark-submitted"><input type="hidden" name="planId" value="${esc(c.planId || '')}" /></form>`;
  } else if (c.type === 'delete-plan') {
    icon = 'trash'; tone = 'red'; title = '删除待投递计划'; eyebrow = 'LOCAL CHANGE'; primaryTone = 'danger';
    const p = confirmPlanFor(app);
    confirmLabel = '确认删除计划';
    body = `<p>从队列中删除计划 <strong>${esc(p?.title || '—')}</strong>。这只影响工作台中的编排记录，不会操作服务器、作业或已有输出。${p && !planIsPending(p) ? '该计划已标记为投递；删除投递记录不会取消 Slurm 作业。' : ''}</p>`;
  } else if (c.type === 'archive-project') {
    icon = 'archive'; tone = 'amber'; title = '归档项目'; eyebrow = 'LOCAL ARCHIVE'; primaryTone = 'primary';
    const p = (app.state.projects || []).find((x) => x.id === c.projectId);
    confirmLabel = '归档项目'; canConfirm = !c.busy;
    body = `<p>把项目 <strong>${esc(p?.name || '—')}</strong> 移入归档。归档不会删除任何任务、结论或文件；只会在项目列表和队列中折叠，恢复后可继续使用。</p><p class="dfw-muted">仍有运行中或排队任务的作业不能被归档；需要先等作业结束或通过「取消作业」处理。</p>`;
  } else if (c.type === 'restore-project') {
    icon = 'restore'; tone = 'teal'; title = '恢复项目'; eyebrow = 'LOCAL RESTORE'; confirmLabel = '恢复项目'; canConfirm = !c.busy;
    const p = (app.state.projects || []).find((x) => x.id === c.projectId);
    body = `<p>把项目 <strong>${esc(p?.name || '—')}</strong> 恢复为进行中，重新出现在项目与队列视图中。</p>`;
  } else if (c.type === 'delete-conclusion') {
    icon = 'trash'; tone = 'red'; title = '删除结论'; eyebrow = 'LOCAL CHANGE'; primaryTone = 'danger'; confirmLabel = '确认删除结论'; canConfirm = !c.busy;
    body = `<p>永久删除结论 <strong>${esc((app.state.conclusions || []).find((x) => x.id === c.conclusionId)?.title || '—')}</strong>。这不会删除任何任务或原始文件；如果只是想收起来，建议改用「归档」。</p>`;
  } else if (c.type === 'delete-memo') {
    icon = 'trash'; tone = 'red'; title = '删除备忘'; eyebrow = 'LOCAL CHANGE'; primaryTone = 'danger'; confirmLabel = '确认删除备忘'; canConfirm = !c.busy;
    body = `<p>永久删除备忘 <strong>${esc((app.state.memos || []).find((x) => x.id === c.memoId)?.title || '—')}</strong>，不会影响任何任务或服务器文件。</p>`;
  } else if (c.type === 'submit-conclusion') {
    icon = 'quote'; tone = 'blue'; title = '写入结论台账'; eyebrow = 'LOCAL WRITE'; confirmLabel = '保存结论'; canConfirm = !c.busy;
    body = `<p>将以下内容保存到结论台账，便于后续追溯与 Agent 引用：</p><div class="dfw-confirm-quote"><strong>${esc(c.title || '')}</strong><p>${esc(c.summary || '')}</p></div>`;
  } else {
    icon = 'alert'; tone = c.tone || 'amber'; title = c.title || '请确认';
    body = `<p>${esc(c.message || '')}</p>`;
    confirmLabel = c.confirmLabel || '确认';
    command = c.command || '';
    canConfirm = c.canConfirm !== false && !c.busy;
  }
  const warningTone = tone === 'red' ? 'is-danger' : tone === 'amber' ? 'is-warning' : 'is-blue';
  return `<div class="dfw-overlay dfw-overlay-confirm" role="alertdialog" aria-modal="true" aria-label="${esc(title)}">
    <button type="button" class="dfw-overlay-scrim" data-action="confirm-close" aria-label="关闭确认框"></button>
    <div class="dfw-overlay-panel dfw-confirm-panel ${warningTone}">
      <div class="dfw-confirm-head"><span class="dfw-confirm-icon dfw-tone-${esc(tone)}">${ic(icon, '', 24)}</span><div><div class="dfw-eyebrow">${esc(eyebrow)}</div><h2>${esc(title)}</h2></div><button type="button" class="dfw-iconbtn" data-action="confirm-close" aria-label="关闭">${ic('close', '', 18)}</button></div>
      <div class="dfw-confirm-body">${body}
        ${command ? `<div class="dfw-commandbox"><div class="dfw-commandbox-label">${ic('server', '', 13)} 将要执行的命令 <span>HPC · 通过本地配置的 SSH</span></div><pre class="dfw-command">${esc(command)}</pre><button type="button" class="dfw-copybtn" data-action="copy-text" data-text="${esc(command)}">${ic('copy', '', 14)} 复制命令</button></div>` : ''}
        ${c.type === 'submit-plan' ? `<div class="dfw-previewbox"><div class="dfw-previewhead"><span class="dfw-previewtitle">${ic('shield', '', 14)} 只读预检 <code>sbatch --test-only</code></span>${c.previewStatus === 'loading' ? `<span class="dfw-preview-state is-loading">${ic('refresh', '', 13)} 运行中…</span>` : c.previewStatus === 'ok' ? `<span class="dfw-preview-state is-ok">${ic('check', '', 13)} 预检通过，尚未创建作业</span>` : c.previewStatus === 'fail' ? `<span class="dfw-preview-state is-fail">${ic('alert', '', 13)} 预检未通过</span>` : c.previewStatus === 'error' ? `<span class="dfw-preview-state is-fail">${ic('alert', '', 13)} 预检请求失败</span>` : ''}</div>${c.previewStatus === 'loading' ? `<div class="dfw-preview-wait">正在请求 HPC 执行 <code>sbatch --test-only submit.slurm</code>，不会创建作业…</div>` : c.previewOutput ? `<pre class="dfw-terminal">${esc(c.previewOutput)}</pre>` : c.previewError ? `<div class="dfw-form-error">${ic('alert', '', 15)} ${esc(c.previewError)}</div>` : ''}${c.previewStatus === 'fail' || c.previewStatus === 'error' ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="confirm-preview-retry">${ic('refresh', '', 14)} 重新预检</button>` : ''}</div>` : ''}
        ${c.type === 'submit-plan' && planPendingNote(app, c.planId)}
        ${formHtml}
        ${c.error ? `<div class="dfw-form-error" role="alert">${ic('alert', '', 15)} ${esc(c.error)}</div>` : ''}
        ${c.resultOutput ? `<pre class="dfw-terminal">${esc(c.resultOutput)}</pre>` : ''}
      </div>
      <div class="dfw-confirm-foot"><div class="dfw-confirm-foot-note">${tone === 'red' ? `${ic('alert', '', 13)} 此操作会影响真实作业或永久删除数据，请确认命令和对象。` : `${ic('shield', '', 13)} 只有在你点击确认后才会继续。`}</div><div class="dfw-form-actions"><button type="button" class="dfw-btn dfw-btn-ghost" data-action="confirm-close" ${c.busy ? 'disabled' : ''}>取消</button>${c.type === 'mark-submitted' ? '' : `<button type="button" class="dfw-btn ${primaryTone === 'danger' ? 'dfw-btn-danger' : 'dfw-btn-primary'}" data-action="confirm-execute" ${canConfirm ? '' : 'disabled'}>${c.busy ? `${ic('refresh', '', 15)} ` : ''}${esc(confirmLabel)}</button>`}${c.type === 'mark-submitted' ? `<button type="submit" form="dfw-mark-form" class="dfw-btn dfw-btn-primary" ${canConfirm ? '' : 'disabled'}>${esc(confirmLabel)}</button>` : ''}</div></div>
    </div>
  </div>`;
}

function planPendingNote(app, planId) {
  const p = (app.state.plans || []).find((x) => x.id === planId);
  if (p && !planIsPending(p)) return `<div class="dfw-warningbox">${ic('alert', '', 16)}<span>这个计划已经标记为已投递，不能再次提交。请先重新打开；或回到队列刷新。</span></div>`;
  return '';
}
