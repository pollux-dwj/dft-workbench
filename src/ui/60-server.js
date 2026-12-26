/* =========================================================================
 * Server — HPC / Slurm read-only sync, usage and running-project ledger
 * ========================================================================= */

function ensureServerUi(app) {
  if (!app.ui.server) app.ui.server = { showAllReleases: false };
  return app.ui.server;
}

function srvConfidence(c) {
  if (c === 'walltime' || c === 'estimate') return { label: '时限上界', tone: 'gray' };
  return { label: CONF_LABEL[c] || '低置信', tone: CONF_TONE[c] || 'gray' };
}

function srvTime(value) {
  if (!value) return 0;
  const t = typeof value === 'number' ? value : Date.parse(value);
  return Number.isFinite(t) ? t : 0;
}

function srvProjectPartitionState(part) {
  const st = part?.available || 'unknown';
  if (st === 'up') return { label: '在线', tone: 'green' };
  if (st === 'down') return { label: '离线', tone: 'red' };
  return { label: st, tone: 'gray' };
}

function serverPartitionRow(part) {
  const total = Number(part.cpusTotal) || 0;
  const alloc = Number(part.cpusAlloc) || 0;
  const idle = Number(part.cpusIdle) || 0;
  const other = Number(part.cpusOther) || 0;
  const accountCpus = Number(part.cpus) || 0;
  const pct = (n) => total ? Math.max(0, Math.min(100, (n / total) * 100)) : 0;
  const state = srvProjectPartitionState(part);
  const isBatch = part.name === 'batch';
  return `<div class="dfw-part-row ${isBatch ? 'is-aggregate' : ''}">
    <div class="dfw-part-top">
      <div class="dfw-part-name"><span class="dfw-part-dot ${state.tone}"></span><strong>${esc(part.name || '未命名')}</strong>${isBatch ? badge('聚合分区 · 不重复计入', 'gray') : ''}${badge(state.label, state.tone)}</div>
      <div class="dfw-part-main"><strong>${accountCpus}</strong> c <span>本账号</span>${Number(part.runningJobs) ? ` · ${Number(part.runningJobs)} 个作业` : ''}${Number(part.pendingJobs) ? ` · ${Number(part.pendingJobs)} 排队` : ''}</div>
    </div>
    <div class="dfw-part-bar" title="集群已分配 ${alloc} c · 空闲 ${idle} c · 其他 ${other} c / 总 ${total} c"><span class="alloc" style="width:${pct(alloc)}%"></span><span class="idle" style="width:${pct(idle)}%"></span><span class="other" style="width:${pct(other)}%"></span></div>
    <div class="dfw-part-foot"><span>总 ${total} c · 节点 ${Number(part.nodes) || 0}</span><span><i class="alloc"></i>已分配 ${alloc}</span><span><i class="idle"></i>空闲 ${idle}</span>${other ? `<span><i class="other"></i>其他 ${other}</span>` : ''}</div>
  </div>`;
}

function renderServerPartitions(usage) {
  const order = ['high', 'middle', 'low', 'batch'];
  const parts = Object.values(usage?.byPartition || {}).sort((a, b) => {
    const ia = order.indexOf(a.name); const ib = order.indexOf(b.name);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || String(a.name).localeCompare(String(b.name));
  });
  const main = parts.filter((p) => p.name !== 'batch');
  const batch = parts.find((p) => p.name === 'batch');
  if (!parts.length) return `<p class="dfw-muted-text">还没有分区使用数据。点「更新 SSH 服务器」从 HPC 拉取。</p>`;
  return `<div class="dfw-part-list">${main.map(serverPartitionRow).join('')}</div>
    ${batch ? `<div class="dfw-part-batch">${serverPartitionRow(batch)}</div>` : ''}
    <div class="dfw-part-legend"><span><i class="alloc"></i>集群已分配（含本账号与小计）</span><span><i class="idle"></i>空闲</span><span><i class="other"></i>不可用 / 其他</span><span>各分区分别统计；batch 为跨分区汇总，不重复累加。</span></div>`;
}

function renderNextWindows(server, usage, now) {
  const windows = [...(server?.nextWindows?.windows || [])];
  const primary = server?.nextWindow || null;
  const releases = [...(server?.nextWindows?.releases || [])].sort((a, b) => a.atMs - b.atMs);
  const conf = primary ? srvConfidence(primary.confidence) : null;
  const primaryHtml = primary && primary.whenMs
    ? `<div class="dfw-nextwin">
        <div class="dfw-nextwin-top"><span class="dfw-eyebrow">${esc(primary.label || '下一窗口')}</span>${conf ? badge(conf.label, conf.tone) : ''}</div>
        <div class="dfw-nextwin-time">${esc(fmtWhen(primary.whenMs, now))}<span>${esc(fmtRelative(primary.whenMs, now))}</span></div>
        <div class="dfw-nextwin-meta">${ic('sliders', '', 14)} ${Number(primary.cores) || 28} 核 · ${esc((primary.sourceJobNames || []).join('、') || primary.sourceJobIds?.[0] || '待释放资源')}</div>
        <p class="dfw-nextwin-note">${esc(primary.note || '按当前占用与释放预测估算')}</p>
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="queue">${ic('queue', '', 14)} 去投递队列排程 ${ic('arrowRight', '', 13)}</button>
      </div>`
    : `<div class="dfw-nextwin is-empty"><div class="dfw-nextwin-top"><span class="dfw-eyebrow">NEXT SLOT</span>${badge('等待数据', 'gray')}</div><p class="dfw-nextwin-note">暂时没有可用的投递窗口估算。可以先更新 SSH 快照，或到投递队列查看容量计算器。</p><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="queue">${ic('queue', '', 14)} 去投递队列</button></div>`;
  const windowsHtml = windows.length
    ? `<div class="dfw-winlist">${windows.map((w) => {
        const c = srvConfidence(w.confidence);
        return `<div class="dfw-winrow"><div><strong>${esc(w.label || `${w.cores} 核窗口`)}</strong><span>${esc(fmtWhen(w.whenMs, now))} · ${esc((w.sourceJobNames || []).join('、') || '—')}</span></div><div class="dfw-winrow-right">${badge(c.label, c.tone)}</div></div>`;
      }).join('')}</div>`
    : '';
  const shown = releases.slice(0, 5);
  const rest = releases.length - shown.length;
  const releaseHtml = releases.length
    ? `<div class="dfw-release-head"><span>接下来可能的释放</span><span>${releases.length} 项 · 预测或时限上界</span></div>
      <div class="dfw-releaselist">${shown.map((r) => {
        const c = srvConfidence(r.confidence);
        return `<div class="dfw-releaserow"><span class="dfw-releasetime">${esc(fmtWhen(r.atMs, now))}</span><span class="dfw-releasename"><strong>${esc(r.name || r.jobId)}</strong><em>${esc(r.cores)}c · ${r.source === 'walltime' ? '按作业时限上界' : '按收敛趋势预测'}</em></span>${badge(c.label, c.tone)}</div>`;
      }).join('')}</div>${rest > 0 ? `<div class="dfw-release-more">还有 ${rest} 个较晚释放的作业未展开。</div>` : ''}
      <div class="dfw-release-warn">${ic('info', '', 13)} 预测是启发式参考；Slurm 实际结束时间以作业完成为准，不应用于自动提交或自动取消。</div>`
    : '';
  return `${primaryHtml}${windowsHtml}${releaseHtml}`;
}

function srvJobRows(app) {
  const { state, now } = app;
  const running = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const groups = [];
  const projects = [...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  for (const p of projects) {
    const items = running.filter((t) => t.projectId === p.id).sort((a, b) => (Number(a.prediction?.etaMs) || 9e15) - (Number(b.prediction?.etaMs) || 9e15) || String(a.job?.name || '').localeCompare(String(b.job?.name || '')));
    if (items.length) groups.push({ project: p, items });
  }
  const known = new Set(projects.map((p) => p.id));
  const others = running.filter((t) => !known.has(t.projectId));
  if (others.length) groups.push({ project: null, items: others });
  return { running, groups };
}

function serverJobRow(task, app) {
  const { now } = app;
  const j = task.job || {};
  const a = task.analysis || {};
  const ph = phaseInfo(task, now);
  const pi = predictionInfo(task);
  const isStatic = a.kind === 'static' || j.calcKind === 'static' || j.calcKind === 'static_scf';
  const target = targetForceOf(task);
  const elapsed = j.startAtMs ? Math.max(0, (now - j.startAtMs) / 1000) : Number(j.elapsedSeconds) || 0;
  const remain = j.endAtMs ? Math.max(0, (j.endAtMs - now) / 1000) : null;
  const pconf = srvConfidence(task.prediction?.confidence);
  let convergence;
  if (isStatic) {
    const lim = a.scfStepLimit || j.incar?.nelm || 0;
    convergence = `<span class="dfw-srv-conv-main">${ic('activity', '', 13)} 静态 SCF · 第 ${esc(a.scfSteps || 0)}${lim ? ` / ${lim}` : ''} 步</span><span class="dfw-srv-conv-sub">${esc(pi.note || '不进行离子步 ETA 外推')}</span>`;
  } else {
    convergence = `<span class="dfw-srv-conv-main">maxF ${esc(fmtForce(a.maxF))}${target !== null ? ` <em>/ 目标 ${esc(fmtForce(target))} eV/Å</em>` : ''}</span>
      <span class="dfw-srv-conv-sub">${pi.key === 'estimated' ? `${ic('clock', '', 12)} ${esc(fmtWhen(pi.etaMs, now))} · ${esc(pi.label)}${pconf ? ` · ${esc(pconf.label)}` : ''}` : `${ic('info', '', 12)} ${esc(predictLabelShort(pi))}${pi.note ? ` · ${esc(shortText(pi.note, 46))}` : ''}`}</span>`;
  }
  return `<tr>
    <td class="dfw-srv-td-job"><button type="button" class="dfw-srv-joblink" data-action="task-open" data-id="${esc(task.id)}"><span class="dfw-srv-jobname">${esc(j.name || task.id)}</span><span class="dfw-srv-jobmeta"><span class="dfw-srv-jobid">${esc(task.id)}</span><span>${esc(shortText(j.stage || '—', 28))}</span></span></button></td>
    <td data-label="阶段">${badge(ph.label || '运行中', ph.tone || 'blue')}<span class="dfw-srv-tdcalc">${esc(calcKindLabel(task))}</span></td>
    <td data-label="资源"><span class="dfw-srv-tdstrong">${esc(j.cores || '—')} c</span><span class="dfw-srv-tdsub">${esc(j.partition || '—')} · ${esc(j.nodes || '—')}</span></td>
    <td data-label="时间"><span class="dfw-srv-tdstrong">已运行 ${esc(fmtDuration(elapsed))}</span><span class="dfw-srv-tdsub">${remain !== null ? `时限剩 ${esc(fmtRemaining(remain))}` : '时限未知'}</span></td>
    <td class="dfw-srv-td-conv" data-label="收敛 / 预测">${convergence}</td>
    <td class="dfw-srv-td-open"><button type="button" class="dfw-iconbtn" data-action="task-open" data-id="${esc(task.id)}" title="打开任务详情" aria-label="打开 ${esc(j.name || task.id)} 详情">${ic('arrowRight', '', 16)}</button></td>
  </tr>`;
}

function renderServerProjects(app) {
  const { running, groups } = srvJobRows(app);
  if (!running.length) {
    return `<div class="dfw-card">${emptyState({
      icon: 'server', title: '服务器当前没有运行中的作业',
      text: '同步后若队列为空，这里会保持安静。可以到任务台账查看历史作业。',
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="nav" data-view="tasks">${ic('list', '', 15)} 查看任务台账</button>`,
    })}</div>`;
  }
  return `<div class="dfw-card dfw-srv-projects">
    <div class="dfw-srv-sectionhead">
      <div><div class="dfw-card-eyebrow">${ic('server', '', 13)} RUNNING ON HPC</div><h3>服务器运行项目台账 <span class="dfw-title-count">${running.length} 个作业 / ${groups.length} 个项目</span></h3><p>按项目分组查看正在 HPC 上运行的作业。点作业名称进入单 job 详情；阶段、收敛与 ETA 来自最近一次只读同步。</p></div>
      <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="tasks">${ic('list', '', 14)} 全部任务 ${ic('arrowRight', '', 13)}</button>
    </div>
    ${groups.map((g) => {
      const cores = g.items.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0);
      const p = g.project;
      return `<section class="dfw-srv-lane">
        <div class="dfw-srv-lanehead">
          <div class="dfw-srv-lanetitle">${p ? projectChip(p) : badge('未归属项目', 'gray')}<span>${esc(p ? p.name : '未归属运行作业')}</span></div>
          <div class="dfw-srv-lanestat"><strong>${g.items.length}</strong> 个作业 · <strong>${cores}</strong> c</div>
        </div>
        <div class="dfw-srv-tablewrap">
          <table class="dfw-srv-table">
            <thead><tr><th>作业</th><th>运行阶段</th><th>资源</th><th>已运行 / 时限</th><th>力收敛 / ETA</th><th></th></tr></thead>
            <tbody>${g.items.map((t) => serverJobRow(t, app)).join('')}</tbody>
          </table>
        </div>
      </section>`;
    }).join('')}
    <div class="dfw-srv-footnote">${ic('shield', '', 13)} <span>当前视图仅列出 Slurm 状态为 RUNNING 的作业。预测窗口与 ETA 为启发式参考；静态 SCF、趋势不稳或数据不足时不会强行给出完成时间。所有耗时更新以最近一次同步时刻为基准。</span></div>
  </div>`;
}

function renderServerSnapshot(server) {
  const snap = server?.stateSnapshot || {};
  const priority = Array.isArray(server?.priorityOrder) ? server.priorityOrder : [];
  const nextAction = String(server?.nextRequiredAction || '').trim();
  return `<div class="dfw-card dfw-srv-panel dfw-srv-snapshot">
    <div class="dfw-card-eyebrow">${ic('flask', '', 13)} CLUSTER SNAPSHOT</div>
    <h3>调度状态快照</h3>
    <p class="dfw-srv-panelnote">来自服务器上的 ACCELERATION_STATE.json 与最近一次巡逻记录，用于理解当前批次优先级；它可能滞后于实时 Slurm 队列。</p>
    <div class="dfw-snap-grid">
      <div><span>工作流</span><strong>${esc(snap.workflow || '—')}</strong></div>
      <div><span>快照更新时间</span><strong>${esc(snap.updatedAt ? fmtDateTime(srvTime(snap.updatedAt)) : '—')}</strong></div>
      <div class="dfw-snap-wide"><span>当前阶段</span><strong class="dfw-snap-phase">${esc(snap.phase || '—')}</strong></div>
      <div class="dfw-snap-wide"><span>快照来源</span><strong class="dfw-mono">${esc(snap.source || '—')}</strong></div>
    </div>
    ${priority.length ? `<div class="dfw-srv-priority"><div class="dfw-srv-subhead">${ic('layers', '', 13)} 优先级顺序</div>${priority.map((p) => `<div class="dfw-priorityrow"><span class="dfw-prioritybadge">P${esc(p.priority ?? '—')}</span><div><strong>${esc(String(p.id || p.label || '').replace(/^P\d+_/, '').replace(/_/g, ' ') || '优先级')}</strong><span>${esc(p.action || '')}${Array.isArray(p.banned) && p.banned.length ? ` · 禁用：${esc(p.banned.join('、'))}` : ''}</span></div></div>`).join('')}</div>` : ''}
    ${nextAction ? `<details class="dfw-srv-actionnote" open><summary>${ic('info', '', 13)} 最新调度提示（原文）</summary><div class="dfw-srv-actiontext">${esc(nextAction)}</div></details>` : ''}
  </div>`;
}

function renderServerControls(app) {
  const { state, now } = app;
  const server = state.server || {};
  const settings = state.settings || {};
  const auto = settings.autoSync !== false;
  const interval = Number(settings.syncIntervalSec) || 180;
  const last = srvTime(server.lastSyncAt || server.lastAttemptAt);
  const intervalOptions = [60, 120, 180, 300, 600, 900].map((s) => ({ value: s, label: s < 60 ? `${s} 秒` : s % 60 === 0 ? `${s / 60} 分钟` : `${s} 秒` }));
  return `<div class="dfw-card dfw-srv-panel dfw-srv-controls">
    <div class="dfw-card-eyebrow">${ic('sliders', '', 13)} SYNC CONTROL</div>
    <h3>同步与刷新</h3>
    <p class="dfw-srv-panelnote">自动同步由本页面在开启期间调度：按设定间隔调用只读 SSH 采集，把最新队列、节点与 OUTCAR 统计写入本地台账。关闭页面或休眠时不会运行。</p>
    <div class="dfw-srv-settingrow">
      <div><strong>自动同步</strong><span>${auto ? `开启中 · 每 ${interval < 60 ? `${interval} 秒` : `${Math.round(interval / 60)} 分钟`} 一次` : '已关闭，只在你点「更新 SSH 服务器」时刷新'}</span></div>
      <button type="button" class="dfw-switch ${auto ? 'is-on' : ''}" role="switch" aria-checked="${auto}" aria-label="自动同步" data-action="server-autosync-toggle"><span></span></button>
    </div>
    <div class="dfw-srv-settingrow">
      <div><strong>同步间隔</strong><span>${auto ? '修改后从下一次计时开始生效' : '开启自动同步后按此间隔轮询'}</span></div>
      ${selectHtml('serverInterval', intervalOptions, interval, 'data-change="server-interval" aria-label="自动同步间隔"')}
    </div>
    <div class="dfw-srv-settingrow">
      <div><strong>数据新鲜度</strong><span>${last ? `最近成功同步：${esc(fmtDateTime(last))}（${esc(fmtRelative(last, now))}）` : '尚未成功同步'}</span></div>
      ${last ? badge(fmtRelative(last, now), (now - last) / 1000 <= Math.max(600, interval * 1.5) ? 'green' : 'amber') : badge('无数据', 'gray')}
    </div>
    <div class="dfw-srv-control-actions">
      <button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm ${app.syncing ? 'is-loading' : ''}" data-action="sync" ${app.syncing ? 'disabled' : ''}>${ic('refresh', '', 14)} ${app.syncing ? '正在更新 SSH…' : '更新 SSH 服务器'}</button>
      <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="queue">${ic('queue', '', 14)} 去投递队列</button>
    </div>
    <div class="dfw-srv-readonly">${ic('shield', '', 14)} <span>本页只读。提交 / 取消作业只会在队列或任务详情中发起，并且必须经过命令预览与二次确认；不会自动执行。</span></div>
  </div>`;
}

function renderServerView(app) {
  ensureServerUi(app);
  const { state, now } = app;
  const server = state.server || {};
  const usage = server.usage || {};
  const ns = usage.nodeSummary || {};
  const settings = state.settings || {};
  const quota = Number(usage.quotaCap || settings.quotaCap) || 280;
  const used = Number(usage.cpusUsed) || 0;
  const free = Number(usage.freeCpus ?? Math.max(0, quota - used)) || 0;
  const runningTasks = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const { groups } = srvJobRows(app);
  const last = srvTime(server.lastSyncAt || server.lastAttemptAt);
  const interval = Number(settings.syncIntervalSec) || 180;
  const stale = !last || (now - last) / 1000 > Math.max(600, interval * 1.5);
  const primary = server.nextWindow;
  const primaryConf = primary ? srvConfidence(primary.confidence) : null;
  const auto = settings.autoSync !== false;
  return `<div class="dfw-view dfw-view-server">
    ${pageHead({
      eyebrow: 'SERVER / HPC · SLURM',
      title: '服务器与同步',
      sub: '通过本机配置的 SSH 别名 只读采集 HPC 的 Slurm 队列、节点分配与 OUTCAR 收敛统计，更新服务器运行项目台账与下次投递窗口。',
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="nav" data-view="tasks">${ic('list', '', 15)} 任务台账</button><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm ${app.syncing ? 'is-loading' : ''}" data-action="sync" ${app.syncing ? 'disabled' : ''}>${ic('refresh', '', 15)} ${app.syncing ? '正在更新 SSH…' : '更新 SSH 服务器'}</button>`,
    })}
    ${server.lastError ? `<div class="dfw-srv-error" role="alert">${ic('alert', '', 17)}<div><strong>最近一次同步失败</strong><span>${esc(server.lastError)}</span></div><div class="dfw-srv-error-actions"><button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm ${app.syncing ? 'is-loading' : ''}" data-action="sync" ${app.syncing ? 'disabled' : ''}>${ic('refresh', '', 14)} 重试</button><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="server-clear-error">暂不显示</button></div></div>` : ''}
    <div class="dfw-card dfw-syncbar ${stale ? 'is-stale' : ''}">
      <div class="dfw-syncbar-left">
        <span class="dfw-syncbar-icon">${ic('server', '', 22)}</span>
        <div><div class="dfw-syncbar-title"><strong>${esc(server.host || 'HPC')}</strong><span class="dfw-syncbar-dot ${server.connected ? 'ok' : 'warn'}"></span><span>${server.connected ? 'SSH 已连接' : '尚未确认连接'}</span><span class="dfw-syncbar-sep">·</span><span class="dfw-mono">${esc(server.alias || '—')}</span>${stale ? badge('数据可能滞后', 'amber') : badge('数据已同步', 'green')}</div>
          <div class="dfw-syncbar-sub">最后成功同步 ${last ? esc(fmtDateTime(last)) : '—'}（${last ? esc(fmtRelative(last, now)) : '尚无记录'}） · ${auto ? `每 ${interval < 60 ? `${interval} 秒` : `${Math.round(interval / 60)} 分钟`} 自动同步` : '自动同步已关闭'} · 读取 ${runningTasks.length} 个运行作业</div>
        </div>
      </div>
      <div class="dfw-syncbar-right"><span class="dfw-live-pill"><i class="dfw-live-dot"></i> 只读 SSH</span><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm ${app.syncing ? 'is-loading' : ''}" data-action="sync" ${app.syncing ? 'disabled' : ''}>${ic('refresh', '', 14)} ${app.syncing ? '正在更新 SSH…' : '更新 SSH 服务器'}</button></div>
    </div>
    <div class="dfw-srv-metrics">
      <div class="dfw-card dfw-srv-metric">
        <div class="dfw-srv-metric-top"><span class="dfw-srv-metric-icon dfw-tone-blue">${ic('target', '', 18)}</span><span class="dfw-card-eyebrow">QUOTA USAGE</span></div>
        <div class="dfw-srv-big">${esc(used)}<span>/ ${esc(quota)} c</span></div>
        <div class="dfw-srv-metric-label">本账号预算占用</div>
        ${queueCapacityBar(state, runningTasks)}
        <div class="dfw-srv-metric-foot">空闲 ${esc(free)} c · 运行 ${esc(usage.runningJobs ?? runningTasks.length)} · 排队 ${esc(usage.pendingJobs ?? 0)}</div>
      </div>
      <div class="dfw-card dfw-srv-metric">
        <div class="dfw-srv-metric-top"><span class="dfw-srv-metric-icon dfw-tone-teal">${ic('server', '', 18)}</span><span class="dfw-card-eyebrow">CLUSTER POOL</span></div>
        <div class="dfw-srv-big">${esc(ns.cpusIdle ?? usage.clusterIdleCpus ?? '—')}<span> c 物理空闲</span></div>
        <div class="dfw-srv-metric-label">HPC 集群当前空闲 CPU</div>
        <div class="dfw-srv-meter"><span style="width:${Number(ns.cpusTotal) ? Math.min(100, (Number(ns.cpusIdle || 0) / Number(ns.cpusTotal)) * 100) : 0}%"></span></div>
        <div class="dfw-srv-metric-foot">${esc(ns.nodesIdle ?? '—')} 节点空闲 / ${esc(ns.nodesTotal ?? '—')} 总计 · ${esc(ns.nodesAlloc ?? '—')} 已分配${ns.nodesDown ? ` · ${esc(ns.nodesDown)} 离线` : ''}</div>
      </div>
      <div class="dfw-card dfw-srv-metric">
        <div class="dfw-srv-metric-top"><span class="dfw-srv-metric-icon dfw-tone-violet">${ic('activity', '', 18)}</span><span class="dfw-card-eyebrow">RUNNING JOBS</span></div>
        <div class="dfw-srv-big">${runningTasks.length}<span> 个作业</span></div>
        <div class="dfw-srv-metric-label">运行中的服务器项目</div>
        <div class="dfw-srv-projectdots">${groups.map((g) => `<span class="dfw-srv-projectdot" style="--pc:${safeColor(g.project?.color || '#64748b')}" title="${esc(g.project?.name || '未归属')} · ${g.items.length} 个"></span>`).join('')}${runningTasks.length ? '' : '<span class="dfw-muted-text">暂无</span>'}</div>
        <div class="dfw-srv-metric-foot">${groups.length} 个项目 · ${runningTasks.reduce((n, t) => n + (Number(t.job?.cores) || 0), 0)} c 已投 · ${runningTasks.filter((t) => t.prediction?.status === 'estimated').length} 个可估算 ETA</div>
      </div>
      <div class="dfw-card dfw-srv-metric">
        <div class="dfw-srv-metric-top"><span class="dfw-srv-metric-icon dfw-tone-amber">${ic('clock', '', 18)}</span><span class="dfw-card-eyebrow">NEXT DELIVERY SLOT</span></div>
        <div class="dfw-srv-big dfw-srv-big-time">${primary && primary.whenMs ? esc(fmtWhen(primary.whenMs, now)) : '—'}<span>${primary && primary.whenMs ? esc(fmtRelative(primary.whenMs, now)) : '暂无窗口'}</span></div>
        <div class="dfw-srv-metric-label">下次投递窗口预测 · ${esc(primary?.label || `${quota} 核额度`)}</div>
        <div class="dfw-srv-metric-foot">${primaryConf ? `${badge(primaryConf.label, primaryConf.tone)} ` : ''}${esc((primary?.sourceJobNames || []).join('、') || '等待释放信息')}</div>
        <button type="button" class="dfw-textlink dfw-textlink-sm dfw-srv-metric-link" data-action="nav" data-view="queue">${ic('queue', '', 13)} 打开投递队列计算器</button>
      </div>
    </div>
    <div class="dfw-srv-two">
      <div class="dfw-card dfw-srv-panel dfw-srv-partpanel">
        <div class="dfw-srv-panelhead"><div class="dfw-card-eyebrow">${ic('layers', '', 13)} PARTITIONS &amp; NODES</div><h3>分区与节点占用</h3><p>本账号在各分区的 squeue 占用，以及 sinfo 汇总的集群 CPU 状态。集群物理空闲不等于你可用的配额。</p></div>
        ${renderServerPartitions(usage)}
      </div>
      <div class="dfw-card dfw-srv-panel dfw-srv-windowpanel">
        <div class="dfw-srv-panelhead"><div class="dfw-card-eyebrow">${ic('clock', '', 13)} NEXT SLOT &amp; RELEASES</div><h3>下次投递窗口</h3><p>按当前 ${esc(quota)} 核预算、已占资源与各作业的预测 / 时限上界累加，给出最早可能释放的窗口。</p></div>
        ${renderNextWindows(server, usage, now)}
      </div>
    </div>
    ${renderServerProjects(app)}
    <div class="dfw-srv-two dfw-srv-two-bottom">
      ${renderServerSnapshot(server)}
      ${renderServerControls(app)}
    </div>
    <div class="dfw-srv-footnote dfw-srv-pagefoot">${ic('info', '', 13)} <span>下次投递窗口只是基于当前台账的容量估算，不是 Slurm 排队预测；新的作业完成、人工取消或队列变化都会让窗口前移或后移。同步只更新台账，不改动服务器文件。</span></div>
  </div>`;
}
