/* =========================================================================
 * Overview — the daily run report
 * ========================================================================= */

function overviewTabs(task) {
  if ((task.analysis || {}).kind === 'static') {
    return [
      { key: 'scf_energy', label: 'SCF 总能', icon: 'activity' },
      { key: 'scf_residual', label: 'SCF 残差', icon: 'trendDown' },
    ];
  }
  return [
    { key: 'force', label: '力收敛', icon: 'activity' },
    { key: 'energy', label: '总能 E₀', icon: 'trendDown' },
  ];
}

function renderTaskChart(task, tab, height = 238) {
  if (tab === 'energy') return energyChart(task, height);
  if (tab === 'scf_energy') return scfEnergyChart(task, height);
  if (tab === 'scf_residual') return scfResidualChart(task, height);
  return forceChart(task, height);
}

function featuredTask(app) {
  const tasks = app.state.tasks || [];
  const chosen = tasks.find((t) => t.id === app.ui.overviewTaskId);
  if (chosen) return chosen;
  return (
    tasks.find((t) => t.lifecycle?.status === 'running' && t.prediction?.status === 'estimated' && t.prediction?.confidence !== 'low') ||
    tasks.find((t) => t.lifecycle?.status === 'running' && t.prediction?.status === 'estimated') ||
    tasks.find((t) => t.lifecycle?.status === 'running') ||
    tasks[0] ||
    null
  );
}

function releaseTimeLabel(release, now) {
  if (!release) return '';
  if (release.source === 'prediction') return '力收敛预测';
  if (release.source === 'walltime') return '作业时限';
  if (release.source === 'plan') return '队列计划';
  return '估算';
}

function releaseSourceClass(release) {
  if (release.source === 'prediction') return 'prediction';
  if (release.source === 'walltime') return 'walltime';
  return 'plan';
}

/* Homepage memo preview — three most relevant notes, shown in the top-right rail. */
function renderOverviewMemoPreview(app) {
  const memos = app.state.memos || [];
  const projects = app.state.projects || [];
  const doneCount = memos.filter((m) => m.done).length;
  const openCount = memos.length - doneCount;
  const sorted = [...memos].sort((a, b) => {
    if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1;
    const ta = dfwParseTime(a.updatedAt || a.createdAt);
    const tb = dfwParseTime(b.updatedAt || b.createdAt);
    return tb - ta;
  });
  const recent = sorted.slice(0, 3);
  const rows = recent.map((m) => {
    const done = Boolean(m.done);
    const p = projects.find((x) => x.id === m.projectId);
    const ts = dfwParseTime(m.updatedAt || m.createdAt);
    return `<article class="dfw-ov-memo ${done ? 'is-done' : ''}">
      <button type="button" class="dfw-ov-memo-check ${done ? 'is-checked' : ''}" data-action="memo-toggle" data-id="${esc(m.id)}" aria-pressed="${done}" aria-label="${done ? '标记为未完成' : '标记为已完成'}：${esc(m.title)}" title="${done ? '标记为未完成' : '标记为已完成'}">${done ? ic('check', '', 13) : ''}</button>
      <button type="button" class="dfw-ov-memo-main" data-action="memo-detail-open" data-id="${esc(m.id)}" aria-label="打开备忘：${esc(m.title || '未命名备忘')}">
        <span class="dfw-ov-memo-title">${esc(m.title || '未命名备忘')}</span>
        ${m.body ? `<span class="dfw-ov-memo-excerpt">${esc(shortText(String(m.body).replace(/\s+/g, ' ').trim(), 76))}</span>` : ''}
        <span class="dfw-ov-memo-meta"><span class="dfw-ov-memo-proj">${p ? `<i style="background:${safeColor(p.color)}"></i>${esc(p.shortName || p.name)}` : '<i class="is-none"></i>未归属项目'}</span><span class="dfw-ov-memo-time">${ic('clock', '', 11)} ${done && m.doneAt ? `完成于 ${esc(fmtRelative(dfwParseTime(m.doneAt), app.now))}` : `${esc(fmtRelative(ts, app.now))}更新`}</span></span>
      </button>
    </article>`;
  }).join('');
  const body = recent.length
    ? `<div class="dfw-ov-memo-list">${rows}</div>`
    : `<div class="dfw-ov-memo-empty"><span class="dfw-ov-memo-empty-icon">${ic('note', '', 19)}</span><div><strong>还没有备忘</strong><span>把下一步要做的小事记在这里，它会留在首页右上角。</span></div></div>`;
  return `<section class="dfw-card dfw-ov-memo-card" aria-label="备忘预览">
    <div class="dfw-ov-memo-head">
      <div><div class="dfw-card-eyebrow">${ic('note', '', 14)} MEMO PAD</div><h2>备忘预览 <span class="dfw-ov-memo-count">${openCount ? `${openCount} 条待完成` : memos.length ? '全部完成' : '尚未记录'}</span></h2></div>
      <button type="button" class="dfw-ov-memo-add" data-action="memo-new" title="新建一条备忘">${ic('plus', '', 14)} 记一条</button>
    </div>
    ${body}
    <div class="dfw-ov-memo-foot"><span>${memos.length ? `${doneCount} 条已完成 · ${openCount} 条待完成` : '写小一点，记久一点'}</span><button type="button" class="dfw-textlink dfw-textlink-sm" data-action="nav" data-view="memos">全部备忘 ${ic('arrowRight', '', 13)}</button></div>
  </section>`;
}

function renderRiskRow(risk) {
  return `<button type="button" class="dfw-risk-row" data-action="task-open" data-id="${esc(risk.taskId)}" aria-label="查看任务 #${esc(risk.taskId)} ${esc(risk.name)} 的详情" title="查看任务 #${esc(risk.taskId)} 的详情">
    <span class="dfw-risk-icon dfw-tone-${risk.severity}">${ic(risk.icon, '', 17)}</span>
    <span class="dfw-risk-copy">
      <span class="dfw-risk-title">${esc(risk.title)}</span>
      <span class="dfw-risk-job">${esc(risk.name)} <em>#${esc(risk.taskId)}</em></span>
      <span class="dfw-risk-text">${esc(risk.text)}</span>
    </span>
    <span class="dfw-risk-go">${ic('arrowRight', '', 15)}</span>
  </button>`;
}

function renderReleaseTrack(state, now) {
  const releases = state.server?.nextWindows?.releases || [];
  if (!releases.length) {
    return `<div class="dfw-release-empty">${ic('clock', '', 18)} 当前没有可估算的释放节点。新作业开始运行后，这里会自动出现时间线。</div>`;
  }
  return `<div class="dfw-release-track" role="list">${releases.map((r, i) => `
    <button type="button" class="dfw-release ${i === 0 ? 'is-next' : ''}" role="listitem" data-action="task-open" data-id="${esc(r.jobId)}" title="查看 ${esc(r.name)}">
      <div class="dfw-release-head"><span class="dfw-release-time">${esc(fmtWhen(r.atMs, now))}</span><span class="dfw-release-rel">${esc(fmtRelative(r.atMs, now))}</span></div>
      <div class="dfw-release-rail"><i class="dfw-release-node ${releaseSourceClass(r)}"></i><span></span></div>
      <div class="dfw-release-name">${esc(shortText(r.name, 24))}</div>
      <div class="dfw-release-meta"><span class="dfw-release-cores">${esc(r.cores)} c</span><span class="dfw-release-src ${releaseSourceClass(r)}">${esc(releaseTimeLabel(r))}</span></div>
      <div class="dfw-release-id">#${esc(r.jobId)}${r.confidence && r.source === 'prediction' ? ` · ${esc(CONF_LABEL[r.confidence] || r.confidence)}` : ''}</div>
    </button>`).join('')}</div>`;
}

function renderOverview(app) {
  const { state, now } = app;
  const tasks = (state.tasks || []).filter((t) => !t.archivedAt);
  const projects = state.projects || [];
  const running = tasks.filter((t) => t.lifecycle?.status === 'running');
  const usage = state.server?.usage || {};
  const usageForDonut = { quotaCap: usage.quotaCap || state.settings?.quotaCap || 280, cpusUsed: usage.cpusUsed ?? running.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0) };
  const usedCores = Number(usageForDonut.cpusUsed) || 0;
  const quota = Number(usageForDonut.quotaCap) || Number(state.settings?.quotaCap) || 280;
  const freeCores = Number.isFinite(Number(usage.freeCpus)) ? Number(usage.freeCpus) : Math.max(0, quota - usedCores);
  const nextWin = state.server?.nextWindow || state.server?.nextWindows?.primary || null;
  const releases = state.server?.nextWindows?.releases || [];
  const reliableRelease = releases.find((r) => r.source === 'prediction' && ['high', 'medium'].includes(r.confidence) && (!nextWin || r.jobId !== (nextWin.sourceJobIds || [])[0]));
  const conclusions = state.conclusions || [];
  const activeConclusions = conclusions.filter((c) => c.status !== 'archived');
  const archivedProjects = projects.filter((p) => p.status === 'archived');
  const risks = collectRisks({ ...state, tasks }, now);
  const runningProjects = new Set(running.map((t) => t.projectId));
  const featured = featuredTask(app);
  const tabs = featured ? overviewTabs(featured) : [];
  const activeTab = tabs.some((t) => t.key === app.ui.overviewChart) ? app.ui.overviewChart : (tabs[0]?.key || 'force');

  let headline;
  let heroSub;
  if (nextWin) {
    const cores = nextWin.cores || 28;
    headline = `${running.length} 个作业正在跑，下一个 <span class="dfw-hero-em">${cores} 核窗口</span> 约在 <em>${esc(fmtWhen(nextWin.whenMs, now))}</em>。`;
    if (nextWin.kind === 'plan') {
      heroSub = `队列计划「<strong>${esc(nextWin.planTitle || '未命名计划')}</strong>」随时可以投递；下一窗口由当前占用与作业预测共同估算。`;
    } else {
      const src = (nextWin.sourceJobNames || []).join(' / ') || (nextWin.sourceJobIds || []).join(' / ') || '释放估算';
      const conf = CONF_LABEL[nextWin.confidence] || '启发式估计';
      heroSub = `最早释放来自 <strong>${esc(src)}</strong>（${esc(conf)}，${esc(fmtRelative(nextWin.whenMs, now))}）。这只是投递排程参考，不替代 OUTCAR 的最终收敛判断。`;
      if (nextWin.confidence === 'low' && reliableRelease) {
        heroSub += ` 更稳的参考是 <strong>${esc(reliableRelease.name)}</strong> 在 ${esc(fmtWhen(reliableRelease.atMs, now))} 释放 ${esc(reliableRelease.cores)} 核（${esc(CONF_LABEL[reliableRelease.confidence] || reliableRelease.confidence)}）。`;
      }
    }
  } else if (running.length) {
    headline = `${running.length} 个作业正在跑，暂时还没有可靠的释放窗口。`;
    heroSub = '需要至少 3 个有效离子步才能给出趋势外推；也可以直接按 Slurm 时限安排投递。';
  } else {
    headline = '当前没有运行中的作业，下一项投递可以开始排程。';
    heroSub = '配额已空闲；先查看任务台账，或创建一条按项目组织的投递计划。';
  }

  const runningCoresByProject = new Map();
  running.forEach((t) => runningCoresByProject.set(t.projectId, (runningCoresByProject.get(t.projectId) || 0) + (Number(t.job?.cores) || 0)));
  const legend = projects.filter((p) => runningCoresByProject.get(p.id)).map((p) => `<span class="dfw-legend-item"><i style="background:${safeColor(p.color)}"></i><span>${esc(p.shortName || p.name)}</span><em>${runningCoresByProject.get(p.id)}c</em></span>`).join('');

  const kpiCards = [
    {
      key: 'jobs', icon: 'activity', label: '运行作业', value: running.length, unit: '个', foot: running.length ? `${runningProjects.size} 个项目 · ${running.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0)} 核占用` : '当前队列空闲', action: 'nav', target: 'tasks', tone: 'blue',
    },
    {
      key: 'quota', icon: 'sliders', label: '核配额', value: `${usedCores}`, unit: `/ ${quota} c`, foot: freeCores > 0 ? `空闲 ${freeCores} 核 · 可安排投递` : '已用满策略上限', action: 'nav', target: 'server', tone: freeCores > 0 ? 'teal' : 'amber',
    },
    {
      key: 'window', icon: 'rocket', label: '下一投递窗口', value: nextWin ? fmtWhen(nextWin.whenMs, now) : '—', unit: '', foot: nextWin ? `${nextWin.cores || 28} 核 · ${CONF_LABEL[nextWin.confidence] || nextWin.confidence || '估算'} · ${fmtRelative(nextWin.whenMs, now)}` : '等待释放数据', action: 'nav', target: 'queue', tone: 'teal',
    },
    {
      key: 'conclusions', icon: 'quote', label: '活跃结论', value: activeConclusions.length, unit: '条', foot: `归档 ${conclusions.length - activeConclusions.length} 条 · 项目归档 ${archivedProjects.length} 个`, action: 'nav', target: 'conclusions', tone: 'violet',
    },
  ];

  const memoPreviewHtml = renderOverviewMemoPreview(app);
  const kpiHtml = kpiCards.map((k) => `<button type="button" class="dfw-kpi dfw-kpi-${k.tone}" data-action="${k.action}" data-view="${k.target}">
    <span class="dfw-kpi-top"><span class="dfw-kpi-icon">${ic(k.icon, '', 18)}</span><span>${esc(k.label)}</span><span class="dfw-kpi-go">${ic('arrowUpRight', '', 15)}</span></span>
    <span class="dfw-kpi-value"><strong>${esc(k.value)}</strong>${k.unit ? `<span>${esc(k.unit)}</span>` : ''}</span>
    <span class="dfw-kpi-foot">${esc(k.foot)}</span>
  </button>`).join('');

  let chartBody = '';
  if (!featured) {
    chartBody = emptyState({ icon: 'activity', title: '还没有可观察的作业', text: '同步 HPC 的 Slurm 队列后，收敛趋势会出现在这里。', actions: `<button class="dfw-btn dfw-btn-primary" data-action="sync">${ic('refresh', '', 16)} 立即同步</button>` });
  } else {
    const info = predictionInfo(featured);
    const a = featured.analysis || {};
    const p = featured.prediction || {};
    const target = targetForceOf(featured);
    const isStatic = a.kind === 'static';
    const taskOptions = tasks.map((t) => ({ value: t.id, label: `${t.job?.name || t.id} · #${t.id}` }));
    const stats = isStatic
      ? `<span><em>最后 |ΔE|</em><strong>${esc(fmtSci((featured.job?.scfSteps || []).slice(-1)[0]?.dE ?? (featured.job?.scfSteps || []).slice(-1)[0]?.de))}</strong></span><span><em>EDIFF</em><strong>${esc(fmtSci(featured.job?.incar?.ediff))}</strong></span><span><em>SCF 步数</em><strong>${esc(a.scfSteps || 0)}${a.scfStepLimit ? ` / ${esc(a.scfStepLimit)}` : ''}</strong></span>`
      : `<span><em>当前 maxF</em><strong>${esc(fmtForce(a.maxF))} <i>eV/Å</i></strong></span><span><em>目标 gate</em><strong>${target ? esc(target) : '—'} <i>eV/Å</i></strong></span><span><em>离子步</em><strong>${esc(a.ionicSteps || 0)}</strong></span><span><em>单步耗时</em><strong>${p.secondsPerStep ? esc(fmtDuration(p.secondsPerStep)) : '—'}</strong></span>`;
    let note = '';
    if (info.key === 'estimated') {
      note = `<span class="dfw-note-mark dfw-tone-blue">${ic('sparkles', '', 14)} 启发式预测</span> 预计还需 <strong>${esc(p.stepsRemaining)}</strong> 步、约 <strong>${esc(fmtRemaining(p.remainingSeconds))}</strong>，置信${esc((CONF_LABEL[p.confidence] || '中').replace('置信', ''))}；趋势来自最近 ${esc(p.usedPoints)} 步 log(maxF) 线性拟合（R² ${esc(fmtNum(p.r2, 2))}）。`;
    } else if (info.key === 'not_decreasing') {
      note = `<span class="dfw-note-mark dfw-tone-red">${ic('alert', '', 14)} 暂不外推</span> 最近力序列未稳定下降，线性 ETA 已暂停；请结合下面这张图判断是反弹还是平台。`;
    } else if (info.key === 'static_scf') {
      note = `<span class="dfw-note-mark dfw-tone-teal">${ic('info', '', 14)} 静态 SCF</span> 当前已走 <strong>${esc(a.scfSteps || 0)}</strong> 个电子步${p.note ? `，${esc(p.note)}` : '。静态计算没有离子力收敛指标，也不做 ETA 外推。'}`;
    } else {
      note = esc(p.note || info.note || '当前阶段的趋势说明尚不完整。');
    }
    chartBody = `<div class="dfw-chart-head">
      <div><div class="dfw-card-eyebrow">${ic('activity', '', 14)} CONVERGENCE TRACE</div><h2>收敛进程 <span class="dfw-title-dot">·</span> ${esc(featured.job?.name || featured.id)}</h2></div>
      <div class="dfw-chart-tools">
        <label class="dfw-inline-select"><span>观察作业</span>${selectHtml('overviewTask', taskOptions, featured.id, 'data-change="overview-task" aria-label="选择要观察的作业"')}</label>
      </div>
    </div>
    <div class="dfw-chart-pills">
      <div class="dfw-chart-tabs" role="tablist">${tabs.map((t) => `<button type="button" role="tab" aria-selected="${t.key === activeTab}" class="dfw-chart-tab ${t.key === activeTab ? 'is-active' : ''}" data-action="overview-chart" data-value="${t.key}">${ic(t.icon, '', 14)} ${esc(t.label)}</button>`).join('')}</div>
      <div class="dfw-chart-status"><span class="dfw-run-dot"></span>${esc(phaseInfo(featured, now).label)} · #${esc(featured.id)}</div>
    </div>
    <div class="dfw-chart-stage ${activeTab === 'force' || activeTab === 'scf_residual' ? 'is-log' : ''}">${renderTaskChart(featured, activeTab, 238)}</div>
    <div class="dfw-chart-stats">${stats}</div>
    <div class="dfw-chart-note">${note}</div>`;
  }

  return `<div class="dfw-view dfw-view-overview">
    <section class="dfw-hero">
      <div class="dfw-hero-gridlines" aria-hidden="true"></div>
      <div class="dfw-hero-main">
        <div class="dfw-hero-top"><span class="dfw-live"><i></i> LIVE RUN REPORT</span><span class="dfw-hero-date">${esc(fmtDateLabel(now))}</span></div>
        <h1>${headline}</h1>
        <p class="dfw-hero-sub">${heroSub}</p>
        <div class="dfw-hero-actions">
          <button type="button" class="dfw-hero-btn" data-action="nav" data-view="queue">${ic('rocket', '', 16)} 查看投递队列 ${ic('arrowRight', '', 15)}</button>
          <button type="button" class="dfw-hero-ghost" data-action="agent-open" data-prompt="请基于当前 DFT 工作台快照，用三句话总结：1）最需要关注的作业；2）下一投递窗口；3）现在最值得做的一件事。">${ic('sparkles', '', 16)} 让 Agent 解读</button>
        </div>
        <div class="dfw-hero-foot"><span class="dfw-sync-state"><i class="${app.syncing ? 'is-spinning' : ''}"></i>${app.syncing ? '正在同步队列与 OUTCAR…' : `最近同步 ${esc(state.server?.lastSyncAt ? fmtWhen(Date.parse(state.server.lastSyncAt) || state.server.lastSyncAt, now) : '—')}`}</span><span class="dfw-hero-sep"></span><span>HPC · 当前账号</span><span class="dfw-hero-sep"></span><span>配额策略 ${esc(quota)} c</span></div>
      </div>
      <div class="dfw-hero-side">
        ${usageDonut(usageForDonut, running, projects)}
        <div class="dfw-donut-legend">${legend || '<span class="dfw-muted">暂无运行项目</span>'}</div>
        <div class="dfw-hero-sidefoot">${ic('shield', '', 13)} Slurm 实时占用 · 只读同步</div>
      </div>
    </section>

    <section class="dfw-kpis" aria-label="关键指标">${kpiHtml}</section>

    <div class="dfw-ov-grid">
      <div class="dfw-ov-maincol">
        <section class="dfw-card dfw-chart-card">${chartBody}</section>
        <section class="dfw-card dfw-timeline-card">
          <div class="dfw-timeline-head">
            <div><div class="dfw-card-eyebrow">${ic('clock', '', 14)} RELEASE HORIZON</div><h2>释放时间线</h2><p>按最早可释放时间排序；预测会随新的离子步更新。</p></div>
            <div class="dfw-legend"><span><i class="prediction"></i>力收敛预测</span><span><i class="walltime"></i>作业时限</span></div>
          </div>
          ${renderReleaseTrack({ ...state, tasks }, now)}
        </section>
      </div>
      <div class="dfw-ov-rail">
        ${memoPreviewHtml}
        <aside class="dfw-card dfw-attn-card">
          <div class="dfw-attn-head"><div><div class="dfw-card-eyebrow">${ic('target', '', 14)} WATCH LIST</div><h2>需要关注</h2></div>${risks.length ? `<span class="dfw-count-pill dfw-tone-${risks.some((r) => r.severity === 'high') ? 'red' : 'amber'}">${risks.length} 项</span>` : badge('平稳', 'green')}</div>
          <p class="dfw-attn-sub">按风险优先级整理，点击箭头直达对应任务详情；不替代对 OUTCAR 与电子步收敛的最终判断。</p>
          <div class="dfw-risk-list">${risks.length ? risks.slice(0, 6).map(renderRiskRow).join('') : `<div class="dfw-attn-empty">${ic('shield', '', 22)}<strong>目前没有需要特别盯防的作业</strong><span>预测仅是基于已观测步数的启发式估算，请保持关注。</span></div>`}</div>
          <button type="button" class="dfw-textlink" data-action="nav" data-view="tasks">查看全部任务 ${ic('arrowRight', '', 14)}</button>
        </aside>
      </div>
    </div>
  </div>`;
}
