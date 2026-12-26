/* =========================================================================
 * Tasks — ledger, quick compare selection, detail & compare overlay
 * ========================================================================= */

function ensureTaskUi(app) {
  if (!app.ui.tasks) {
    app.ui.tasks = { filter: 'all', project: 'all', query: '', sort: 'eta', selected: [], detailId: null, compareOpen: false };
  }
  if (!Array.isArray(app.ui.tasks.selected)) app.ui.tasks.selected = [];
  return app.ui.tasks;
}

/* Task archive helpers. Mirrors the domain predicate (`task.archivedAt`):
 * archived tasks stay inspectable but leave the active ledger, the compare
 * selection and risk / running statistics. Only stopped jobs may be archived. */
function taskArchived(task) {
  return Boolean(task && task.archivedAt);
}

function taskArchiveEligible(task) {
  const status = task?.lifecycle?.status;
  return status === 'ended' || status === 'missing';
}

function taskArchivedAtMs(task) {
  const t = Date.parse(task?.archivedAt || '');
  return Number.isFinite(t) ? t : 0;
}

function taskSearchBlob(task, project) {
  return [
    task.id, task.job?.name, task.job?.wave, task.job?.stage, task.job?.topic, task.topic,
    task.job?.projectDir, project?.name, project?.shortName, task.archiveNote, ...(task.tags || []),
  ].filter(Boolean).join(' ').toLowerCase();
}

function sortTasksForLedger(tasks, mode = 'eta') {
  const rank = (t) => (t.lifecycle?.status === 'running' ? 0 : t.lifecycle?.status === 'pending' ? 1 : 2);
  return [...tasks].sort((a, b) => {
    const d = rank(a) - rank(b);
    if (d) return d;
    if (mode === 'name') return String(a.job?.name || a.id).localeCompare(String(b.job?.name || b.id));
    if (mode === 'force') return (Number(b.analysis?.maxF) || -1) - (Number(a.analysis?.maxF) || -1);
    const ea = Number(a.prediction?.status === 'estimated' ? a.prediction?.etaMs : NaN);
    const eb = Number(b.prediction?.status === 'estimated' ? b.prediction?.etaMs : NaN);
    const fa = Number.isFinite(ea) ? ea : Infinity;
    const fb = Number.isFinite(eb) ? eb : Infinity;
    if (fa !== fb) return fa - fb;
    return String(b.id).localeCompare(String(a.id));
  });
}

function progressCell(task, now) {
  const a = task.analysis || {};
  const p = task.prediction || {};
  if (a.kind === 'static') {
    const lim = Number(a.scfStepLimit || task.job?.incar?.nelm || 0);
    const steps = Number(a.scfSteps || 0);
    const pct = lim ? Math.min(100, Math.round((steps / lim) * 100)) : 0;
    return `<div class="dfw-mini-progress"><div class="dfw-mini-progress-top"><span>SCF <strong>${esc(steps)}</strong>${lim ? ` / ${esc(lim)}` : ''}</span><em>${lim ? `${pct}%` : '—'}</em></div><div class="dfw-mini-bar"><i style="width:${pct}%"></i></div><span class="dfw-mini-progress-note">${a.scfConverged ? '电子步已收敛' : '电子步迭代中'} · 静态任务</span></div>`;
  }
  const target = targetForceOf(task);
  const maxF = Number(a.maxF);
  let pct = 0;
  let label = '—';
  if (target && Number.isFinite(maxF) && maxF > 0) {
    pct = Math.min(100, Math.max(0, (target / maxF) * 100));
    label = maxF <= target ? '已达阈值' : `距 gate ${(maxF / target).toFixed(1)}×`;
  }
  return `<div class="dfw-mini-progress"><div class="dfw-mini-progress-top"><span>maxF <strong>${esc(fmtForce(maxF))}</strong></span><em>${target ? `目标 ${esc(target)}` : '无 gate'}</em></div><div class="dfw-mini-bar ${maxF <= target ? 'is-reached' : ''}"><i style="width:${pct.toFixed(1)}%"></i></div><span class="dfw-mini-progress-note">${esc(label)} · 离子步 ${esc(a.ionicSteps || 0)}</span></div>`;
}

function taskPredictionCell(task, now) {
  const info = predictionInfo(task);
  const p = task.prediction || {};
  if (info.key === 'estimated') {
    return `<div class="dfw-eta-cell"><span class="dfw-eta-time">${esc(fmtWhen(info.etaMs, now))}</span><span class="dfw-eta-sub">${esc(fmtRemaining(info.remaining))} 后 · ${esc(CONF_LABEL[p.confidence] || '中置信')}</span></div>`;
  }
  if (info.key === 'static_scf') {
    return `<div class="dfw-eta-cell"><span class="dfw-eta-time dfw-eta-time-sm">${esc(info.detail || '静态 SCF')}</span><span class="dfw-eta-sub">不外推离子 ETA</span></div>`;
  }
  return `<div class="dfw-eta-cell"><span class="dfw-eta-time dfw-eta-time-sm dfw-tone-text-${esc(info.tone)}">${esc(predictLabelShort(info))}</span><span class="dfw-eta-sub">${esc(info.note || '等待更多观测步')}</span></div>`;
}

function renderTaskRow(task, app, selectedSet) {
  const { state, now } = app;
  const project = taskProject(state, task);
  const life = lifecycleMeta(task);
  const info = predictionInfo(task);
  const archived = taskArchived(task);
  const eligible = taskArchiveEligible(task);
  const selected = !archived && selectedSet.has(task.id);
  const tags = (task.tags || []).slice(0, 2).map((t) => `<span class="dfw-hashtag">#${esc(t)}</span>`).join('');
  const stage = task.job?.stage || task.topic || task.job?.topic || '';
  const archiveNote = archived && task.archiveNote ? `<span class="dfw-task-archnote" title="归档备注">${ic('note', '', 12)} ${esc(task.archiveNote)}</span>` : '';
  const rowAction = archived
    ? `<button type="button" class="dfw-row-act dfw-row-restore" data-action="task-restore" data-id="${esc(task.id)}" title="恢复任务到进行中列表" aria-label="恢复任务 ${esc(task.job?.name || task.id)}">${ic('restore', '', 14)}</button>`
    : eligible
      ? `<button type="button" class="dfw-row-act dfw-row-archive" data-action="task-archive" data-id="${esc(task.id)}" title="归档这个已结束的任务" aria-label="归档任务 ${esc(task.job?.name || task.id)}">${ic('archive', '', 14)}</button>`
      : '';
  return `<div class="dfw-task-row ${selected ? 'is-selected' : ''} ${archived ? 'is-archived' : ''} ${task.lifecycle?.status === 'running' ? 'is-running' : 'is-muted'}" data-task-id="${esc(task.id)}" data-archived="${archived ? '1' : '0'}">
    ${archived
      ? `<span class="dfw-check dfw-check-archived" aria-label="已归档任务不参与对比" title="已归档任务不参与对比">${ic('archive', '', 14)}</span>`
      : `<button type="button" class="dfw-check ${selected ? 'is-checked' : ''}" data-action="task-select" data-id="${esc(task.id)}" aria-pressed="${selected}" aria-label="${selected ? '将任务移出对比台' : '将任务加入对比台'} ${esc(task.job?.name || task.id)}" title="${selected ? '移出对比台' : '加入对比台'}">${selected ? ic('check', '', 15) : ''}</button>`}
    <button type="button" class="dfw-task-main" data-action="${archived ? 'task-open' : 'task-select'}" data-id="${esc(task.id)}" title="${archived ? '查看归档任务详情' : `${selected ? '移出对比台' : '加入对比台'}；右侧箭头查看详情`}">
      <span class="dfw-task-title-line"><span class="dfw-task-name">${esc(task.job?.name || task.id)}</span><span class="dfw-task-id">#${esc(task.id)}</span>${archived ? `<span class="dfw-arch-pill">${ic('archive', '', 11)} 已归档</span>` : ''}</span>
      <span class="dfw-task-subline">${projectChip(project)}${stage ? `<span class="dfw-task-stage">${esc(stage)}</span>` : ''}${tags}${archiveNote}</span>
    </button>
    <div class="dfw-task-status"><span class="dfw-dotbadge dfw-tone-${esc(life.tone)}"><i></i>${esc(life.label)}</span><span class="dfw-task-pred"><i class="dfw-pred-dot dfw-tone-bg-${esc(info.tone)}"></i>${esc(info.label)}${info.key === 'estimated' && task.prediction?.confidence ? ` · ${esc(CONF_LABEL[task.prediction.confidence] || '')}` : ''}</span></div>
    <div class="dfw-task-progress">${progressCell(task, now)}</div>
    <div class="dfw-task-eta">${taskPredictionCell(task, now)}</div>
    <div class="dfw-row-actions">${rowAction}<button type="button" class="dfw-row-open" data-action="task-open" data-id="${esc(task.id)}" aria-label="查看 ${esc(task.job?.name || task.id)} 详情">${ic('arrowRight', '', 16)}</button></div>
  </div>`;
}

function compareBarHtml(app, selectedTasks) {
  if (!selectedTasks.length) return '';
  const { state, now } = app;
  const chips = selectedTasks.map((t) => {
    const p = taskProject(state, t);
    return `<span class="dfw-selected-chip" style="--pc:${safeColor(p?.color)}">${projectChip(p)}<em>${esc(t.job?.name || t.id)}</em><button type="button" data-action="task-select" data-id="${esc(t.id)}" aria-label="移出对比">${ic('close', '', 13)}</button></span>`;
  }).join('');
  return `<div class="dfw-comparebar">
    <div class="dfw-comparebar-left"><span class="dfw-comparebar-icon">${ic('layers', '', 17)}</span><span class="dfw-comparebar-count">对比台已选 <strong>${selectedTasks.length}</strong> 项</span><div class="dfw-comparebar-chips">${chips}</div></div>
    <div class="dfw-comparebar-right"><button type="button" class="dfw-btn dfw-btn-quiet dfw-btn-sm" data-action="task-clear-selection">清空</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="task-compare-open">${ic('layers', '', 15)} 打开对比台 ${ic('arrowRight', '', 14)}</button></div>
  </div>`;
}

function renderTasksView(app) {
  const tu = ensureTaskUi(app);
  const { state, now } = app;
  const tasks = state.tasks || [];
  const projects = state.projects || [];
  const riskSet = new Set(collectRisks(state, now).map((r) => r.taskId));
  const selectedSet = new Set(tu.selected);
  const selectedTasks = tu.selected.map((id) => tasks.find((t) => t.id === id)).filter((t) => t && !taskArchived(t));
  const activeTasks = tasks.filter((t) => !taskArchived(t));
  const archivedCount = tasks.length - activeTasks.length;
  const counts = {
    all: activeTasks.length,
    running: activeTasks.filter((t) => t.lifecycle?.status === 'running').length,
    attention: activeTasks.filter((t) => riskSet.has(t.id)).length,
    ended: activeTasks.filter((t) => ['ended', 'missing'].includes(t.lifecycle?.status)).length,
    archived: archivedCount,
  };
  const filterTabs = [
    { key: 'all', label: '全部', count: counts.all },
    { key: 'running', label: '运行中', count: counts.running },
    { key: 'attention', label: '需关注', count: counts.attention },
    { key: 'ended', label: '已结束', count: counts.ended },
    { key: 'archived', label: '已归档', count: counts.archived },
  ];
  const projectOptions = [{ value: 'all', label: `全部项目（${projects.length}）` }, ...projects.map((p) => ({ value: p.id, label: p.name || p.shortName || p.id }))];
  const query = String(tu.query || '').trim().toLowerCase();
  let filtered = tasks.filter((t) => {
    const archived = taskArchived(t);
    if (tu.filter === 'archived') {
      if (!archived) return false;
    } else {
      if (archived) return false;
      if (tu.filter === 'running' && t.lifecycle?.status !== 'running') return false;
      if (tu.filter === 'ended' && !['ended', 'missing'].includes(t.lifecycle?.status)) return false;
      if (tu.filter === 'attention' && !riskSet.has(t.id)) return false;
    }
    if (tu.project && tu.project !== 'all' && t.projectId !== tu.project) return false;
    if (query && !taskSearchBlob(t, taskProject(state, t)).includes(query)) return false;
    return true;
  });
  const sortMode = tu.sort || 'eta';
  filtered = sortTasksForLedger(filtered, sortMode);
  const running = activeTasks.filter((t) => t.lifecycle?.status === 'running');
  const totalCores = running.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
  const filterActive = tu.filter !== 'all' || tu.project !== 'all' || !!query;

  let listHtml;
  if (!tasks.length) {
    listHtml = emptyState({ icon: 'inbox', title: '还没有实时作业', text: '连接 HPC 并同步一次，Slurm 队列与 OUTCAR 统计就会出现在这里。', actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="sync">${ic('refresh', '', 15)} 立即同步 HPC</button>` });
  } else if (!filtered.length) {
    listHtml = emptyState({ icon: 'search', title: '没有符合条件的任务', text: '换个关键词，或清除筛选查看全部作业。', actions: `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="task-filter-reset">清除筛选</button>` });
  } else {
    listHtml = `<div class="dfw-task-table">
      <div class="dfw-task-thead" aria-hidden="true"><span>对比</span><span>任务 / 项目 / 阶段</span><span>状态</span><span>收敛进度</span><span>预计释放 / 预测</span><span></span></div>
      <div class="dfw-task-tbody">${filtered.map((t) => renderTaskRow(t, app, selectedSet)).join('')}</div>
    </div>`;
  }

  const detailTask = tu.detailId ? tasks.find((t) => t.id === tu.detailId) : null;
  return `<div class="dfw-view dfw-view-tasks">
    ${pageHead({
      eyebrow: 'TASKS / LEDGER',
      title: '任务台账',
      sub: `${running.length} 个运行中 · 共占用 ${totalCores} 核 · ${projects.length} 个项目。点左侧方框快速加入 / 退出对比；点任务行进入详情，查看力收敛与能量收敛。`,
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="server">${ic('server', '', 15)} 查看 HPC 占用</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm ${app.syncing ? 'is-loading' : ''}" data-action="sync" ${app.syncing ? 'disabled' : ''}>${ic('refresh', '', 15)} ${app.syncing ? '同步中…' : '同步队列'}</button>`,
    })}
    ${compareBarHtml(app, selectedTasks)}
    <div class="dfw-card dfw-task-card">
      <div class="dfw-task-toolbar">
        <div class="dfw-segment" role="tablist" aria-label="任务筛选">${filterTabs.map((t) => `<button type="button" role="tab" aria-selected="${tu.filter === t.key}" class="dfw-segment-btn ${tu.filter === t.key ? 'is-active' : ''}" data-action="task-filter" data-value="${t.key}">${esc(t.label)}<span>${esc(t.count)}</span></button>`).join('')}</div>
        <div class="dfw-task-toolbar-right">
    <label class="dfw-searchbox">${ic('search', '', 15)}<input type="search" placeholder="搜索任务、阶段或标签…" value="${esc(tu.query || '')}" data-input="task-search" data-ui="task-search" aria-label="搜索任务" autocomplete="off" spellcheck="false" /></label>
          ${selectHtml('taskProject', projectOptions, tu.project || 'all', 'data-change="task-project" aria-label="按项目筛选"')}
          <button type="button" class="dfw-iconbtn dfw-iconbtn-bordered" data-action="task-sort-toggle" title="切换排序：预计释放时间 → 任务名称 → 当前 maxF">${ic('sort', '', 15)}</button>
        </div>
      </div>
      <div class="dfw-task-resultline"><span>显示 <strong>${filtered.length}</strong> / ${activeTasks.length} 条</span><span class="dfw-task-resultdot">·</span><span>${tu.filter === 'attention' ? '按风险等级整理' : tu.filter === 'archived' ? '已归档任务不计入运行统计与风险提醒' : sortMode === 'name' ? '运行中优先，再按任务名称 A→Z' : sortMode === 'force' ? '运行中优先，再按当前 maxF 从高到低' : '运行中优先，再按预计释放时间排序'}</span>${filterActive ? `<button type="button" class="dfw-textlink dfw-textlink-sm" data-action="task-filter-reset" title="清除项目、关键词与状态筛选">清除筛选</button>` : ''}<button type="button" class="dfw-textlink dfw-textlink-sm" data-action="metrics-help-open" title="查看指标计算说明">${ic('info', '', 13)} 指标如何计算</button></div>
      ${listHtml}
      <div class="dfw-task-footnote">${ic('shield', '', 13)} <span>运行状态与 OUTCAR 统计来自只读同步；ETA 为启发式趋势估计，不应替代作业结束后的完整收敛检查。点按任务行可查看原始指标与 INCAR 参数。</span></div>
    </div>
    ${tu.compareOpen ? renderCompareOverlay(app, selectedTasks) : ''}
    ${detailTask ? renderTaskDetailOverlay(app, detailTask) : ''}
  </div>`;
}

function detailCheckRow(ok, title, text, extra = '') {
  return `<div class="dfw-checkrow ${ok ? 'is-ok' : 'is-off'}"><span class="dfw-checkrow-icon">${ic(ok ? 'check' : 'minus', '', 14)}</span><span><strong>${esc(title)}</strong><em>${esc(text)}</em></span>${extra}</div>`;
}

function detailFact(label, value, mono = false) {
  return `<div class="dfw-fact"><dt>${esc(label)}</dt><dd class="${mono ? 'is-mono' : ''}">${value}</dd></div>`;
}

function renderTaskDetailOverlay(app, task) {
  const { state, now } = app;
  const tu = ensureTaskUi(app);
  const project = taskProject(state, task);
  const j = task.job || {};
  const a = task.analysis || {};
  const incar = j.incar || {};
  const life = lifecycleMeta(task);
  const info = predictionInfo(task);
  const isStatic = a.kind === 'static';
  const target = targetForceOf(task);
  const selected = tu.selected.includes(task.id);
  const p = task.prediction || {};
  const verdicts = predictionVerdicts(task);
  const tags = (task.tags || []).map((t) => `<span class="dfw-hashtag">#${esc(t)}</span>`).join('');
  const latestScf = (j.scfSteps || []).slice(-1)[0] || {};
  const energyLabel = isStatic ? 'SCF 总能量' : '总能 E₀';
  const primaryChart = isStatic ? scfEnergyChart(task, 268) : forceChart(task, 268);
  const secondaryChart = isStatic ? scfResidualChart(task, 268) : energyChart(task, 268);
  const targetText = isStatic ? '静态 SCF 不使用 EDIFFG 作为力阈值' : target ? `${target} eV/Å` : '未设置有效 EDIFFG';
  const forceValue = isStatic ? `${esc(a.scfSteps || 0)}${a.scfStepLimit ? ` / ${esc(a.scfStepLimit)}` : ''}` : esc(fmtForce(a.maxF));
  const heroStats = isStatic ? [
    { label: 'SCF 电子步', value: forceValue, sub: a.scfConverged ? '电子步已收敛' : '电子步进行中', tone: a.scfConverged ? 'green' : 'teal' },
    { label: '最后一步 |ΔE|', value: fmtSci(latestScf.dE ?? latestScf.de), sub: `EDIFF ${fmtSci(incar.ediff)}`, tone: 'ink' },
    { label: '最后总能 E', value: fmtSci(j.lastE ?? latestScf.e), sub: 'eV', tone: 'ink' },
    { label: '电子步上限', value: incar.nelm || a.scfStepLimit || '—', sub: 'NELM', tone: 'ink' },
  ] : [
    { label: '当前 maxF', value: fmtForce(a.maxF), sub: 'eV/Å · 仅自由原子', tone: target && a.maxF <= target ? 'green' : 'blue' },
    { label: '目标 gate', value: target || '—', sub: 'eV/Å · 来自 EDIFFG', tone: 'ink' },
    { label: '最新 E₀', value: a.lastE0 ?? '—', sub: 'eV · 最后离子步', tone: 'ink' },
    { label: '离子步 / 总步', value: `${a.ionicSteps ?? 0}${incar.nsw ? ` / ${incar.nsw}` : ''}`, sub: a.outcarConverged ? 'OUTCAR 已收敛' : 'OUTCAR 尚未标记收敛', tone: a.outcarConverged ? 'green' : 'ink' },
  ];

  let verdictCard = '';
  if (isStatic) {
    verdictCard = `<div class="dfw-verdict-list">
      ${detailCheckRow(!!a.scfConverged, '电子步 SCF 收敛', a.scfConverged ? '已看到 SCF 收敛标记（aborting loop because EDIFF is reached）' : '尚未看到 SCF 收敛标记；继续迭代中')}
      ${detailCheckRow(a.scfSteps >= 0, 'SCF 电子步进度', `${a.scfSteps || 0}${a.scfStepLimit ? ` / ${a.scfStepLimit}` : ''} 步${j.lastScfIter ? `，最后迭代 ${j.lastScfIter}` : ''}`)}
      ${detailCheckRow(true, '力收敛不适用', 'NSW=0 / IBRION=-1 的静态任务没有离子步，也不使用 maxF 判断是否收敛')}
      ${detailCheckRow(!!a.outcarConverged, 'OUTCAR 收敛标记', a.outcarConverged ? '已检测到收敛或任务完成相关标记' : '尚未检测到最终收敛标记')}
    </div>
    <div class="dfw-verdict-note">${ic('info', '', 14)} <span>静态 SCF 通常按 EDIFF 判断电子步收敛；如果 SCF 达到 NELM 上限，这里不会显示为已收敛。预测器对静态任务只展示 SCF 进度，不给出离子步 ETA。</span></div>`;
  } else {
    verdictCard = `<div class="dfw-verdict-list">
      ${detailCheckRow(!!a.forceReached, '力阈值判据', target ? (a.forceReached ? `maxF ${fmtForce(a.maxF)} ≤ ${target} eV/Å` : `maxF ${fmtForce(a.maxF)} > ${target} eV/Å，尚未低于 gate`) : 'INCAR 未给出有效的负 EDIFFG，无法按力阈值判定')}
      ${detailCheckRow(!!a.outcarConverged, 'OUTCAR 收敛标记', a.outcarConverged ? '已看到 reached required accuracy 或对应收敛标记' : '尚未看到 reached required accuracy，即使 maxF 已低也不直接视为最终收敛')}
      ${detailCheckRow(!!a.scfConverged || !!a.forceReached, '最近电子步状态', a.scfConverged ? '最近一次 SCF 已收敛（OUTCAR/OSZICAR 有标志）' : '尚未确认最近一次 SCF 收敛')}
      ${detailCheckRow(!!a.ionicSteps, '趋势数据量', `${a.ionicSteps || 0} 个离子步${p.usedPoints ? `，预测使用最近 ${p.usedPoints} 个有效点` : ''}`)}
    </div>
    <div class="dfw-verdict-note">${ic('info', '', 14)} <span>预测器以自由原子 maxF 的 log 线性趋势外推，至少需要 3 个有效离子步；它只能帮助排程，最终是否收敛以 OUTCAR 的收敛标记与完整力阈值为准。</span></div>`;
  }

  const predictionCard = (() => {
    const rows = [];
    if (info.key === 'estimated') {
      rows.push(detailFact('预计还需', `${p.stepsRemaining ?? '—'} 步 · ${fmtRemaining(p.remainingSeconds)}`, false));
      rows.push(detailFact('预计到达时间', fmtWhen(p.etaMs, now), false));
      rows.push(detailFact('单步耗时', p.secondsPerStep ? fmtDuration(p.secondsPerStep) : '—', false));
      rows.push(detailFact('趋势拟合', `最近 ${p.usedPoints ?? '—'} 步 log(maxF) 线性拟合 · R² ${fmtNum(p.r2, 3)}`, false));
      rows.push(detailFact('判断依据', p.note || 'log(maxF) 最近呈下降趋势，允许启发式外推。', false));
      return `<div class="dfw-predict-box dfw-predict-estimated"><div class="dfw-predict-head"><span class="dfw-predict-icon">${ic('sparkles', '', 18)}</span><div><strong>预计收敛窗口：${esc(fmtWhen(p.etaMs, now))} 左右</strong><span>${esc(fmtRemaining(p.remainingSeconds))} 后 · ${esc(CONF_LABEL[p.confidence] || '启发式')} · 仅用于投递排程</span></div>${confidenceBadge(p.confidence)}</div><dl class="dfw-factgrid">${rows.join('')}</dl></div>`;
    }
    const note = info.note || p.note || '';
    rows.push(detailFact('预测状态', info.label, false));
    if (p.usedPoints != null) rows.push(detailFact('已用观测点', `${p.usedPoints} 个`, false));
    if (note) rows.push(detailFact('说明', note, false));
    if (info.key === 'not_decreasing') rows.push(detailFact('建议', '先检查力序列是否反弹、步长是否合适或结构是否进入平台；预测器不会在此状态下硬给时间。'));
    return `<div class="dfw-predict-box"><div class="dfw-predict-head"><span class="dfw-predict-icon">${ic('info', '', 18)}</span><div><strong>${esc(info.label)}</strong><span>${esc(describePredictionKey(info.key))}</span></div>${badge(info.label, info.tone)}</div><dl class="dfw-factgrid">${rows.join('')}</dl></div>`;
  })();

  const incarGrid = [
    ['ENCUT', incar.encut ? `${incar.encut} eV` : '—'], ['EDIFF', incar.ediff ?? '—'], ['EDIFFG', incar.ediffg ?? '—'],
    ['NSW', incar.nsw ?? '—'], ['IBRION', incar.ibrion ?? '—'], ['NELM', incar.nelm ?? '—'],
    ['ISPIN', incar.ispin ?? '—'], ['IVDW', incar.ivdw ?? '—'], ['KPOINTS', j.kpoints || '—'],
  ].map(([k, v]) => `<div class="dfw-incar-cell"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('');
  const stages = (task.job?.stages || []).slice(-6).reverse().map((s) => `<button type="button" class="dfw-stage-chip" data-action="task-stage-copy" data-text="${esc(s.path || '')}" title="${esc(s.path || '')}">${esc(s.name || s.stage || s)}</button>`).join('');

  return `<div class="dfw-overlay dfw-overlay-task" role="dialog" aria-modal="true" aria-label="作业详情 ${esc(j.name || task.id)}">
    <button type="button" class="dfw-overlay-scrim" data-action="task-detail-close" aria-label="关闭详情"></button>
    <div class="dfw-overlay-panel dfw-taskdetail">
      <div class="dfw-overlay-top">
        <button type="button" class="dfw-back" data-action="task-detail-close">${ic('arrowLeft', '', 16)} 返回任务台账</button>
        <div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">JOB DETAIL</span><button type="button" class="dfw-iconbtn" data-action="task-detail-close" aria-label="关闭详情">${ic('close', '', 18)}</button></div>
      </div>
      <div class="dfw-detail-head">
        <div class="dfw-detail-titlewrap">
          <div class="dfw-detail-meta-line">${projectChip(project)}<span class="dfw-task-id">#${esc(task.id)}</span>${lifecycleMeta(task) ? `<span class="dfw-dotbadge dfw-tone-${esc(life.tone)}"><i></i>${esc(life.label)}</span>` : ''}${tags}</div>
          <h2>${esc(j.name || task.id)}</h2>
          <p>${esc(j.topic || task.topic || '')}${j.wave ? ` · 波次 ${esc(j.wave)}` : ''}${j.projectDir ? ` · 项目目录 ${esc(j.projectDir)}` : ''}</p>
        </div>
        <div class="dfw-detail-actions">
          <button type="button" class="dfw-btn dfw-btn-sm ${selected ? 'dfw-btn-primary' : 'dfw-btn-ghost'}" data-action="task-select" data-id="${esc(task.id)}">${ic(selected ? 'check' : 'layers', '', 14)} ${selected ? '已加入对比 · 移出' : '加入对比台'}</button>
          ${['running', 'pending'].includes(task.lifecycle?.status) ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm dfw-btn-danger" data-action="job-cancel-prepare" data-id="${esc(task.id)}">${ic('stop', '', 14)} 取消计算</button>` : ''}
          <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="agent-open" data-prompt="${esc(agentPromptForTask(task))}">${ic('sparkles', '', 14)} 让 Agent 分析</button>
          <button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="task-detail-close">${ic('close', '', 14)} 关闭</button>
        </div>
      </div>
      <div class="dfw-detail-stats">${heroStats.map((s) => `<div class="dfw-detail-stat dfw-detail-stat-${esc(s.tone)}"><span>${esc(s.label)}</span><strong>${esc(s.value)}</strong><em>${esc(s.sub)}</em></div>`).join('')}</div>
      <div class="dfw-detail-grid">
        <div class="dfw-detail-left">
          <div class="dfw-detail-chartrow">
            <section class="dfw-card dfw-detail-chart"><div class="dfw-detail-charthead"><div><span class="dfw-card-eyebrow">${ic('activity', '', 13)} ${isStatic ? 'SCF TRACE' : 'FORCE CONVERGENCE'}</span><h3>${isStatic ? 'SCF 总能收敛' : '力收敛'}</h3></div><span class="dfw-chart-unit">${isStatic ? 'eV' : 'maxF · eV/Å'}</span></div><div class="dfw-chart-stage">${primaryChart}</div></section>
            <section class="dfw-card dfw-detail-chart"><div class="dfw-detail-charthead"><div><span class="dfw-card-eyebrow">${ic('trendDown', '', 13)} ${isStatic ? 'RESIDUAL TRACE' : 'ENERGY CONVERGENCE'}</span><h3>${isStatic ? 'SCF 残差 |ΔE|' : '能量收敛 E₀'}</h3></div><span class="dfw-chart-unit">${isStatic ? 'log scale' : 'eV'}</span></div><div class="dfw-chart-stage">${secondaryChart}</div></section>
          </div>
          <section class="dfw-card dfw-verdict-card"><div class="dfw-card-eyebrow">${ic('target', '', 13)} CONVERGENCE VERDICT</div><h3>${isStatic ? '电子步收敛判据' : '力与能量收敛判据'}</h3>${verdictCard}</section>
        </div>
        <aside class="dfw-detail-right">
          <section class="dfw-card dfw-predict-card"><div class="dfw-card-eyebrow">${ic('sparkles', '', 13)} PREDICTION</div><h3>${isStatic ? 'SCF 进度预测' : '收敛时间预测'}</h3>${predictionCard}</section>
          <section class="dfw-card dfw-info-card"><div class="dfw-card-eyebrow">${ic('sliders', '', 13)} INCAR SNAPSHOT</div><h3>计算参数</h3><div class="dfw-incar-grid">${incarGrid}</div><div class="dfw-info-more"><span>结构：${esc(j.natoms ?? '—')} 原子${j.fixedAtomCount != null ? ` · 固定 ${esc(j.fixedAtomCount)} / 自由 ${esc(j.freeAtomCount ?? '—')}` : ''}</span>${j.rotation != null ? `<span>旋转 ${esc(j.rotation)}°</span>` : ''}</div></section>
          <section class="dfw-card dfw-info-card"><div class="dfw-card-eyebrow">${ic('server', '', 13)} SLURM & FILES</div><h3>运行信息</h3><dl class="dfw-factgrid dfw-factgrid-one">
            ${detailFact('分区 / 节点', `${esc(j.partition || '—')}${j.nodes ? ` · ${esc(j.nodes)}` : ''}`)}
            ${detailFact('CPU 核数 / 任务', `${esc(j.cores ?? '—')}c${j.ntasks ? ` · ${esc(j.ntasks)} tasks` : ''}`)}
            ${detailFact('时间限制', j.timeLimitSeconds ? fmtDuration(j.timeLimitSeconds) : '—')}
            ${detailFact('已运行', j.elapsedSeconds != null ? fmtDuration(j.elapsedSeconds) : '—')}
            ${detailFact('开始时间', fmtWhen(j.startAtMs, now))}
            ${detailFact('预计时限结束', fmtWhen(j.endAtMs, now))}
            ${detailFact('工作目录', `<code class="dfw-code-inline">${esc(j.stageDir || j.workdir || '—')}</code>`, true)}
            ${detailFact('OUTCAR / OSZICAR', `${j.outcarBytes ? `${(j.outcarBytes / 1024).toFixed(0)} KB` : '—'} / ${j.oszicarBytes ? `${(j.oszicarBytes / 1024).toFixed(1)} KB` : '—'}`)}
          </dl>
            ${stages ? `<div class="dfw-stage-list"><span>阶段目录</span><div>${stages}</div></div>` : ''}
          </section>
        </aside>
      </div>
      <div class="dfw-detail-foot">${ic('shield', '', 13)} <span>此页仅展示只读快照和启发式分析。修改备注、归档或下发控制动作前，系统会明确显示将要写入或发送的内容。</span></div>
    </div>
  </div>`;
}

function describePredictionKey(key) {
  if (key === 'not_decreasing') return '最近 maxF 趋势不足以支持稳定外推';
  if (key === 'warming_up') return '有效离子步不足，暂不外推';
  if (key === 'reached') return '当前指标已达到目标阈值';
  if (key === 'closing') return '接近阈值，等待 OUTCAR 最终确认';
  if (key === 'static_scf') return '静态 SCF 任务，只展示电子步进度';
  if (key === 'no_target') return 'INCAR 未设置负的 EDIFFG，无法定义力目标';
  if (key === 'waiting_queue') return '作业仍在 Slurm 队列中等待启动';
  if (key === 'ended') return '作业已不在运行队列中';
  if (key === 'missing') return '未找到足够的最新输出数据';
  return '当前阶段无法给出可靠估计';
}

function predictionVerdicts(task) {
  const a = task.analysis || {};
  const target = targetForceOf(task);
  if (a.kind === 'static') {
    return { force: a.scfConverged, scf: !!a.scfConverged, final: !!a.outcarConverged };
  }
  return { force: !!a.forceReached, scf: !!a.scfConverged, final: !!a.outcarConverged, target };
}

function agentPromptForTask(task) {
  return `请分析任务 #${task.id} ${task.job?.name || ''} 的收敛状态。当前 maxF=${task.analysis?.maxF ?? '—'}，gate=${targetForceOf(task) ?? '—'}，预测状态=${task.prediction?.status || '—'}。请看趋势和风险，用简洁中文给出下一步建议。`;
}

/* -------------------------------------------------------------- compare view */

function compareColumn(task, app) {
  const { state, now } = app;
  const project = taskProject(state, task);
  const a = task.analysis || {};
  const p = task.prediction || {};
  const info = predictionInfo(task);
  const target = targetForceOf(task);
  const isStatic = a.kind === 'static';
  const chart = isStatic ? scfEnergyChart(task, 188) : forceChart(task, 188);
  const chartLabel = isStatic ? 'SCF 总能' : '力收敛 maxF';
  const rows = [
    ['项目', project?.name || '—'],
    ['计算类型', calcKindLabel(task)],
    ['阶段', task.job?.stage || '—'],
    ['当前 maxF', isStatic ? '不适用（静态）' : `${fmtForce(a.maxF)} eV/Å`],
    ['目标 gate', isStatic ? '—' : (target || '—')],
    ['离子步 / SCF 步', isStatic ? `SCF ${a.scfSteps || 0}${a.scfStepLimit ? ` / ${a.scfStepLimit}` : ''}` : `${a.ionicSteps || 0}${task.job?.incar?.nsw ? ` / ${task.job.incar.nsw}` : ''}`],
    ['最新 E₀ / E', isStatic ? fmtSci(task.job?.lastE) : (a.lastE0 ?? '—')],
    ['预计释放 / 预测', info.key === 'estimated' ? `${fmtWhen(p.etaMs, now)} · ${CONF_LABEL[p.confidence] || '中'}` : predictLabelShort(info)],
    ['ENCUT', task.job?.incar?.encut ? `${task.job.incar.encut} eV` : '—'],
    ['EDIFFG', task.job?.incar?.ediffg ?? '—'],
    ['CPU 核数', `${task.job?.cores ?? '—'} c`],
  ].map(([k, v]) => `<div class="dfw-compare-row"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('');
  return `<article class="dfw-card dfw-compare-col" data-compare-id="${esc(task.id)}">
    <div class="dfw-compare-colhead"><div>${projectChip(project)}<span class="dfw-task-id">#${esc(task.id)}</span></div><button type="button" class="dfw-iconbtn" data-action="task-select" data-id="${esc(task.id)}" title="移出对比" aria-label="移出对比 ${esc(task.job?.name || task.id)}">${ic('close', '', 15)}</button></div>
    <button type="button" class="dfw-compare-title" data-action="task-open" data-id="${esc(task.id)}"><span>${esc(task.job?.name || task.id)}</span>${ic('arrowUpRight', '', 15)}</button>
    <div class="dfw-compare-badges"><span class="dfw-dotbadge dfw-tone-${esc(lifecycleMeta(task).tone)}"><i></i>${esc(lifecycleMeta(task).label)}</span><span class="dfw-badge dfw-tone-${esc(info.tone)}">${esc(info.label)}</span></div>
    <div class="dfw-compare-chart"><div class="dfw-compare-chartlabel">${esc(chartLabel)}</div>${chart}</div>
    <div class="dfw-compare-rows">${rows}</div>
    <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm dfw-compare-detailbtn" data-action="task-open" data-id="${esc(task.id)}">查看完整详情 ${ic('arrowRight', '', 14)}</button>
  </article>`;
}

function renderCompareOverlay(app, selectedTasks) {
  const { state } = app;
  return `<div class="dfw-overlay dfw-overlay-compare" role="dialog" aria-modal="true" aria-label="对比台">
    <button type="button" class="dfw-overlay-scrim" data-action="task-compare-close" aria-label="关闭对比台"></button>
    <div class="dfw-overlay-panel dfw-compare-panel">
      <div class="dfw-overlay-top"><button type="button" class="dfw-back" data-action="task-compare-close">${ic('arrowLeft', '', 16)} 返回任务台账</button><div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">COMPARE DESK</span><button type="button" class="dfw-iconbtn" data-action="task-compare-close" aria-label="关闭对比台">${ic('close', '', 18)}</button></div></div>
      <div class="dfw-compare-head"><div><div class="dfw-eyebrow">COMPARE DESK</div><h2>对比台 <span class="dfw-title-count">${esc(selectedTasks.length)} 项</span></h2><p>把同一问题上的不同任务并排放在一起：力趋势、能量、阶段、预测与关键 INCAR 参数。由任务台账的复选框选择；所有图表按各自数据独立计算坐标轴。</p></div><div class="dfw-compare-head-actions"><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="task-clear-selection">${ic('trash', '', 14)} 清空选择</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="task-compare-close">完成对比</button></div></div>
      ${selectedTasks.length ? `<div class="dfw-compare-grid" style="--cols:${Math.min(3, selectedTasks.length)}">${selectedTasks.map((t) => compareColumn(t, app)).join('')}</div><div class="dfw-compare-foot">${ic('info', '', 14)} <span>图上的虚线是力阈值 / 能量参考；蓝线为最近一段观测轨迹。最多并排展示 3 列，选更多时会横向滚动。</span></div>` : emptyState({ icon: 'layers', title: '还没有选择要对比的任务', text: '回到任务台账，点按任意任务左侧的方框即可快速选中；选择会自动保留。', actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="task-compare-close">去任务台账选择</button>` })}
    </div>
  </div>`;
}
