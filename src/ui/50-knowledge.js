/* =========================================================================
 * Knowledge — conclusions ledger and personal memos
 * ========================================================================= */

const DFW_CONF_META = {
  high: { label: '高置信', tone: 'green' },
  medium: { label: '中置信', tone: 'blue' },
  low: { label: '低置信', tone: 'amber' },
  pending: { label: '待验证', tone: 'gray' },
};

function ensureConclusionUi(app) {
  if (!app.ui.conclusions) {
    app.ui.conclusions = { query: '', status: 'active', project: 'all', detailId: null, error: '', deleteArmed: false };
  }
  const cu = app.ui.conclusions;
  if (!cu.status) cu.status = 'active';
  if (!cu.project) cu.project = 'all';
  return cu;
}

function ensureMemoUi(app) {
  if (!app.ui.memos) app.ui.memos = { query: '', filter: 'open', project: 'all', detailId: null, error: '', deleteArmed: false };
  const mu = app.ui.memos;
  if (!mu.filter) mu.filter = 'open';
  if (!mu.project) mu.project = 'all';
  return mu;
}

function dfwProjectFilterOptions(state, current) {
  const opts = [{ value: 'all', label: '全部项目' }];
  [...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).forEach((p) => {
    opts.push({ value: p.id, label: `${p.name || p.id}${p.status === 'archived' ? '（已归档）' : ''}` });
  });
  opts.push({ value: 'unassigned', label: '未归属项目' });
  return opts;
}

function dfwProjectMatches(projectId, filter) {
  if (!filter || filter === 'all') return true;
  if (filter === 'unassigned') return !projectId;
  return projectId === filter;
}

function dfwConfidenceMeta(confidence) {
  return DFW_CONF_META[confidence] || DFW_CONF_META.pending;
}

function dfwParseTime(value) {
  if (typeof value === 'number') return value;
  const t = Date.parse(value || '');
  return Number.isFinite(t) ? t : 0;
}

function dfwTagPills(tags, cls = '') {
  const arr = Array.isArray(tags) ? tags : [];
  if (!arr.length) return '';
  return arr.slice(0, 8).map((t) => `<span class="dfw-tag ${cls}">${esc(t)}</span>`).join('');
}

function dfwAgentPromptForConclusion(c) {
  const bits = [`请审阅结论 ${c.id}「${c.title}」。`];
  if (c.projectId) bits.push(`所属项目：${c.projectId}。`);
  if (c.summary) bits.push(`当前摘要：\n${c.summary}`);
  if (Array.isArray(c.evidenceJobIds) && c.evidenceJobIds.length) bits.push(`证据作业：${c.evidenceJobIds.join('、')}。`);
  bits.push('请基于当前上下文与证据，指出结论中需要核实或补强的部分，并给出一段可直接替换的更新版摘要。保留不确定性，不要编造未提供的数据。');
  return bits.join('\n');
}

/* -------------------------------------------------------------- conclusions */

function evidenceJobChips(c, app) {
  const ids = Array.isArray(c.evidenceJobIds) ? c.evidenceJobIds : [];
  if (!ids.length) return '<span class="dfw-muted-text">暂无挂接证据作业</span>';
  const tasks = app.state.tasks || [];
  return ids.map((id) => {
    const t = tasks.find((x) => x.id === id);
    if (!t) return `<span class="dfw-evidence-chip is-missing">${ic('atom', '', 12)} ${esc(id)}</span>`;
    const running = t.lifecycle?.status === 'running';
    return `<button type="button" class="dfw-evidence-chip ${running ? 'is-running' : ''}" data-action="task-open" data-id="${esc(t.id)}" title="查看证据作业 ${esc(t.job?.name || t.id)}">${ic('atom', '', 12)} <span>${esc(t.job?.name || t.id)}</span></button>`;
  }).join('');
}

function conclusionMatches(c, query, app) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return true;
  const taskNames = (c.evidenceJobIds || []).map((id) => {
    const t = (app.state.tasks || []).find((x) => x.id === id);
    return t ? `${t.id} ${t.job?.name || ''}` : id;
  }).join(' ');
  const hay = [c.id, c.title, c.summary, c.topic, c.projectId, ...(c.tags || []), taskNames].filter(Boolean).join(' ').toLowerCase();
  return q.split(/\s+/).every((word) => hay.includes(word));
}

function conclusionCard(c, app) {
  const archived = c.status === 'archived';
  const conf = dfwConfidenceMeta(c.confidence);
  const p = (app.state.projects || []).find((x) => x.id === c.projectId);
  const updated = dfwParseTime(c.updatedAt || c.createdAt);
  const threads = (app.state.threads || []).filter((t) => t.contextType === 'conclusion' && t.contextId === c.id).length;
  const summary = String(c.summary || '').trim();
  const projectBadge = p
    ? projectChip(p)
    : (c.projectId ? badge(c.projectId, 'gray') : badge('未归属项目', 'gray'));
  return `<article class="dfw-card dfw-conc-card ${archived ? 'is-archived' : ''}" style="--pc:${safeColor(p?.color || '#475569')}">
    <div class="dfw-conc-top">
      <div class="dfw-conc-badges">
        ${dotBadge(conf.label, conf.tone)}
        ${archived ? badge('已归档', 'gray') : ''}
        <span class="dfw-conc-id">${esc(c.id)}</span>
      </div>
      <button type="button" class="dfw-iconbtn dfw-conc-archivebtn" data-action="${archived ? 'conclusion-restore' : 'conclusion-archive'}" data-id="${esc(c.id)}" title="${archived ? '恢复到活跃结论' : '归档结论'}" aria-label="${archived ? '恢复结论' : '归档结论'}">${ic(archived ? 'restore' : 'archive', '', 15)}</button>
    </div>
    <button type="button" class="dfw-conc-titlebtn" data-action="conclusion-detail-open" data-id="${esc(c.id)}">
      <span class="dfw-conc-title">${esc(c.title || '未命名结论')}</span>
    </button>
    <p class="dfw-conc-summary">${summary ? esc(shortText(summary, 240)) : '<em>还没有摘要。打开详情，把结论、适用条件与不确定性写清楚。</em>'}</p>
    <div class="dfw-conc-meta">
      <span class="dfw-conc-meta-item">${projectBadge}</span>
      ${c.topic ? `<span class="dfw-topic-tag">${ic('flask', '', 12)} ${esc(c.topic)}</span>` : ''}
    </div>
    ${(c.tags || []).length ? `<div class="dfw-tagrow">${dfwTagPills(c.tags)}</div>` : ''}
    <div class="dfw-conc-evidence">
      <span class="dfw-conc-evlabel">${ic('atom', '', 13)} 证据作业</span>
      <div class="dfw-evidence-row">${evidenceJobChips(c, app)}</div>
    </div>
    <div class="dfw-conc-foot">
      <span class="dfw-conc-update">${ic('clock', '', 13)} ${updated ? esc(fmtWhen(updated, app.now)) + ' 更新' : '尚未更新'}${threads ? ` · ${ic('message', '', 12)} ${threads} 段对话` : ''}</span>
      <div class="dfw-conc-actions">
        <button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="conclusion-agent" data-id="${esc(c.id)}">${ic('sparkles', '', 14)} Agent 完善</button>
        <button type="button" class="dfw-btn ${archived ? 'dfw-btn-ghost' : 'dfw-btn-primary'} dfw-btn-sm" data-action="conclusion-detail-open" data-id="${esc(c.id)}">${ic('edit', '', 14)} ${archived ? '查看 / 恢复' : '打开详情'}</button>
      </div>
    </div>
  </article>`;
}

function renderConclusionsView(app) {
  const cu = ensureConclusionUi(app);
  const { state, now } = app;
  const all = [...(state.conclusions || [])];
  const activeCount = all.filter((c) => c.status !== 'archived').length;
  const archivedCount = all.length - activeCount;
  const counts = { active: activeCount, archived: archivedCount, all: all.length };
  const statusFiltered = all.filter((c) => cu.status === 'all' || (cu.status === 'active' ? c.status !== 'archived' : c.status === 'archived'));
  const filtered = statusFiltered
    .filter((c) => dfwProjectMatches(c.projectId, cu.project) && conclusionMatches(c, cu.query, app))
    .sort((a, b) => dfwParseTime(b.updatedAt || b.createdAt) - dfwParseTime(a.updatedAt || a.createdAt));
  const defaultStatus = cu.status === 'active' && !cu.query && cu.project === 'all';
  const tabs = [
    { key: 'active', label: '活跃结论', count: activeCount },
    { key: 'archived', label: '已归档', count: archivedCount },
    { key: 'all', label: '全部', count: all.length },
  ];
  const projectOptions = dfwProjectFilterOptions(state, cu.project);
  let listHtml = '';
  if (!all.length) {
    listHtml = `<div class="dfw-card">${emptyState({
      icon: 'quote', title: '还没有结论台账',
      text: '把一次分析的判断、证据作业和适用条件存成结论。之后可以在详情里继续修改，也可以让 Agent 给出一段更新版摘要。',
      actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="conclusion-new">${ic('plus', '', 15)} 新建第一条结论</button>`,
    })}</div>`;
  } else if (!filtered.length) {
    listHtml = `<div class="dfw-card">${emptyState({
      icon: 'search', title: '没有符合条件的结论',
      text: '换个关键词，或切换到其他状态 / 项目查看。已归档的结论可以随时恢复。',
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="conclusion-filter-reset">清除筛选</button>`,
    })}</div>`;
  } else {
    listHtml = `<div class="dfw-conc-grid">${filtered.map((c) => conclusionCard(c, app)).join('')}</div>`;
  }
  const summaryLine = cu.status === 'archived'
    ? `共 ${archivedCount} 条已归档结论，仍可检索与恢复。`
    : `共 ${activeCount} 条活跃结论；独立于项目归档，随时可以收起或恢复。`;
  return `<div class="dfw-view dfw-view-conclusions">
    ${pageHead({
      eyebrow: 'CONCLUSIONS / EVIDENCE LEDGER',
      title: '结论台账',
      sub: '把判断、证据作业与不确定性放在同一张卡片里。结论可在详情页持续修改，可独立归档；Agent 给出的更新可回填为新的摘要。',
      actions: `<button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="conclusion-new">${ic('plus', '', 15)} 新建结论</button>`,
    })}
    <div class="dfw-knowledge-stats">
      <div class="dfw-card dfw-kstat"><span class="dfw-kstat-icon dfw-tone-green">${ic('shield', '', 17)}</span><div><strong>${all.filter((c) => c.status !== 'archived' && c.confidence === 'high').length}</strong><span>高置信活跃结论</span></div></div>
      <div class="dfw-card dfw-kstat"><span class="dfw-kstat-icon dfw-tone-blue">${ic('quote', '', 17)}</span><div><strong>${activeCount}</strong><span>活跃结论总数</span></div></div>
      <div class="dfw-card dfw-kstat"><span class="dfw-kstat-icon dfw-tone-gray">${ic('archive', '', 17)}</span><div><strong>${archivedCount}</strong><span>独立归档</span></div></div>
      <div class="dfw-card dfw-kstat"><span class="dfw-kstat-icon dfw-tone-violet">${ic('message', '', 17)}</span><div><strong>${(state.threads || []).filter((t) => t.contextType === 'conclusion').length}</strong><span>结论对话线程</span></div></div>
    </div>
    <div class="dfw-card dfw-knowledge-toolbar">
      <div class="dfw-segment" role="tablist" aria-label="结论状态筛选">${tabs.map((t) => `<button type="button" role="tab" aria-selected="${cu.status === t.key}" class="dfw-segment-btn ${cu.status === t.key ? 'is-active' : ''}" data-action="conclusion-status" data-value="${t.key}">${esc(t.label)}<span>${t.count}</span></button>`).join('')}</div>
      <div class="dfw-knowledge-toolbar-right">
        <label class="dfw-searchbox">${ic('search', '', 15)}<input id="dfw-conclusion-search" type="search" placeholder="搜索结论、标签或证据作业…" value="${esc(cu.query)}" data-ui="conclusion-search" aria-label="搜索结论" autocomplete="off" spellcheck="false" /></label>
        ${selectHtml('conclusionProject', projectOptions, cu.project, 'data-change="conclusion-project" aria-label="按项目筛选结论"')}
      </div>
    </div>
    <div class="dfw-knowledge-summaryline"><span>${esc(summaryLine)}</span>${filtered.length !== all.length ? `<span>当前显示 <strong>${filtered.length}</strong> 条</span>` : ''}</div>
    ${listHtml}
    <div class="dfw-knowledge-footnote">${ic('shield', '', 14)} <span>归档结论不会参与活跃视图与待办提醒，但仍保留完整摘要、证据与对话引用。证据作业会随同步更新状态；结论本身只由你或经你确认的 Agent 写入。</span></div>
    ${renderConclusionDetailOverlay(app)}
  </div>`;
}

function renderConclusionDetailOverlay(app) {
  const cu = ensureConclusionUi(app);
  if (!cu.detailId) return '';
  const isNew = cu.detailId === 'new';
  const { state, now } = app;
  const existing = isNew ? null : (state.conclusions || []).find((c) => c.id === cu.detailId);
  if (!isNew && !existing) return '';
  const baseConclusion = existing || {
    id: '', title: '', summary: '', projectId: '', topic: '', tags: [], confidence: 'pending', status: 'active', evidenceJobIds: [],
  };
  // A reply brought over from the Agent drawer is a draft only: it is merged
  // for this view and never persisted until the human presses Save.
  const agentDraft = cu.pendingDraft && String(cu.pendingDraft.id) === String(cu.detailId) ? (cu.pendingDraft.patch || null) : null;
  const c = agentDraft ? { ...baseConclusion, ...agentDraft } : baseConclusion;
  const isArchived = c.status === 'archived';
  const projectOptions = [{ value: '', label: '未归属项目' }, ...[...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).map((p) => ({ value: p.id, label: `${p.name}${p.status === 'archived' ? '（已归档）' : ''}` }))];
  const confidenceOptions = [
    { value: 'high', label: '高置信 — 证据充分，可据此决策' },
    { value: 'medium', label: '中置信 — 方向明确，仍有关键验证' },
    { value: 'low', label: '低置信 — 仅为初步线索' },
    { value: 'pending', label: '待验证 — 等待新证据或复核' },
  ];
  const tasks = [...(state.tasks || [])].sort((a, b) => {
    const rank = { running: 0, pending: 1, ended: 2 };
    return (rank[a.lifecycle?.status] ?? 3) - (rank[b.lifecycle?.status] ?? 3) || String(a.job?.name || '').localeCompare(String(b.job?.name || ''));
  });
  const selectedEvidence = new Set(c.evidenceJobIds || []);
  const evidenceHtml = tasks.length ? tasks.map((t) => {
    const running = t.lifecycle?.status === 'running';
    return `<label class="dfw-evidence-option ${running ? 'is-running' : ''}">
      <input type="checkbox" name="evidenceJobIds" value="${esc(t.id)}" ${selectedEvidence.has(t.id) ? 'checked' : ''} />
      <span class="dfw-evidence-option-dot"></span>
      <span class="dfw-evidence-option-name">${esc(t.job?.name || t.id)}</span>
      <span class="dfw-evidence-option-meta">${esc(t.id)}${running ? ' · 运行中' : t.lifecycle?.status === 'ended' ? ' · 已结束' : ''}</span>
    </label>`;
  }).join('') : `<div class="dfw-form-hint">当前还没有任务，可先保存结论，之后挂接证据。</div>`;
  const updated = existing ? fmtDateTime(dfwParseTime(existing.updatedAt || existing.createdAt)) : '';
  return `<div class="dfw-overlay dfw-overlay-composer dfw-knowledge-overlay" role="dialog" aria-modal="true" aria-label="${isNew ? '新建结论' : '结论详情'}">
    <button type="button" class="dfw-overlay-scrim" data-action="conclusion-detail-close" aria-label="关闭结论详情"></button>
    <div class="dfw-overlay-panel dfw-knowledge-panel">
      <div class="dfw-overlay-top">
        <button type="button" class="dfw-back" data-action="conclusion-detail-close">${ic('arrowLeft', '', 16)} 返回结论台账</button>
        <div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">${isNew ? 'NEW CONCLUSION' : `CONCLUSION · ${esc(c.id)}`}</span><button type="button" class="dfw-iconbtn" data-action="conclusion-detail-close" aria-label="关闭结论详情">${ic('close', '', 18)}</button></div>
      </div>
      <form class="dfw-form dfw-knowledge-form" id="dfw-conclusion-form" data-form="conclusion" autocomplete="off">
        <input type="hidden" name="id" value="${esc(existing?.id || '')}" />
        <div class="dfw-knowledge-head">
          <div class="dfw-eyebrow">${isNew ? 'WRITE IT DOWN' : 'EDIT &amp; EVIDENCE'}</div>
          <div class="dfw-knowledge-headrow">
            <h2>${isNew ? '新建结论' : '结论详情'}</h2>
            <div class="dfw-knowledge-headbadges">${existing ? dotBadge(dfwConfidenceMeta(c.confidence).label, dfwConfidenceMeta(c.confidence).tone) : badge('草稿', 'gray')}${existing ? (isArchived ? badge('已归档', 'gray') : badge('活跃', 'blue')) : ''}</div>
          </div>
          <p>${isNew ? '先写下你当前愿意背书的判断，再挂上证据作业；之后可以在详情里继续修正。' : `最后更新：${esc(updated || '—')}${isArchived && c.archivedAt ? ` · 归档于 ${esc(fmtDateTime(dfwParseTime(c.archivedAt)))}` : ''}`}</p>
        </div>
        ${cu.error ? `<div class="dfw-form-error" role="alert">${ic('alert', '', 15)} ${esc(cu.error)}</div>` : ''}
        ${agentDraft ? `<div class="dfw-agent-draftnote" role="status">${ic('sparkles', '', 15)} <span><strong>来自 Agent 的草稿已带入。</strong> 还没有写入结论台账——请先审阅、修改，再点击「${isNew ? '保存结论' : '保存修改'}」；点取消不会保存。</span></div>` : ''}
        <label class="dfw-field dfw-field-title"><span>结论标题 <em>必填 · 最多 120 字</em></span><input class="dfw-input dfw-title-input" name="title" data-ui="conclusion-title" value="${esc(c.title)}" maxlength="120" placeholder="一句话说清判断，例如：该位点更有利于目标中间体生成" required /></label>
        <div class="dfw-form-grid">
          <label class="dfw-field"><span>所属项目</span>${selectHtml('projectId', projectOptions, c.projectId || '', '')}</label>
          <label class="dfw-field"><span>课题 / 主题</span><input class="dfw-input" name="topic" value="${esc(c.topic || '')}" maxlength="80" placeholder="例如：C–C 偶联 · 界面水" /></label>
          <label class="dfw-field"><span>置信度</span>${selectHtml('confidence', confidenceOptions, c.confidence || 'pending', '')}</label>
          <label class="dfw-field"><span>标签 <em>逗号分隔</em></span><input class="dfw-input" name="tags" value="${esc((c.tags || []).join(', '))}" placeholder="例如：C2, 界面水, 待复核" /></label>
        </div>
        <label class="dfw-field dfw-field-wide"><span>结论摘要与适用条件 <em>判断、证据、边界与不确定性</em></span><textarea class="dfw-textarea dfw-knowledge-textarea" name="summary" data-ui="conclusion-summary" rows="10" placeholder="写下你愿意背书的版本：观察到什么、由哪些计算支撑、在什么条件下成立、哪里还不确定、下一步怎么验证…">${esc(c.summary || '')}</textarea></label>
        <div class="dfw-field dfw-field-wide">
          <div class="dfw-fieldlabel"><span>证据作业 <em>可多选 · 点按名称可之后在任务台账查看详情</em></span></div>
          <div class="dfw-evidence-picker" role="group" aria-label="选择证据作业">${evidenceHtml}</div>
        </div>
        ${cu.deleteArmed && existing ? `<div class="dfw-confirmbar" role="alert">
          <div class="dfw-confirmbar-text">${ic('alert', '', 16)} <span>确认永久删除结论 <strong>${esc(existing.id)}</strong>？摘要与证据关联会一起移除，关联的 Agent 对话线程仍保留。</span></div>
          <div class="dfw-confirmbar-actions"><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="conclusion-delete-cancel">先保留</button><button type="button" class="dfw-btn dfw-btn-danger dfw-btn-sm" data-action="conclusion-delete-confirm" data-id="${esc(existing.id)}">${ic('trash', '', 14)} 永久删除</button></div>
        </div>` : ''}
        <div class="dfw-form-foot dfw-knowledge-foot">
          <div class="dfw-knowledge-foot-left">
            ${existing ? (isArchived
              ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="conclusion-restore" data-id="${esc(existing.id)}">${ic('restore', '', 14)} 恢复为活跃结论</button>`
              : `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="conclusion-archive" data-id="${esc(existing.id)}">${ic('archive', '', 14)} 归档结论</button>`) : ''}
            ${existing ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="conclusion-delete-ask" data-id="${esc(existing.id)}">${ic('trash', '', 14)} 删除</button>` : ''}
          </div>
          <div class="dfw-form-actions">
            ${existing ? `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="conclusion-agent" data-id="${esc(existing.id)}" title="先保存当前编辑，再打开 Agent 对话">${ic('sparkles', '', 15)} 让 Agent 完善</button>` : ''}
            <button type="button" class="dfw-btn dfw-btn-ghost" data-action="conclusion-detail-close">取消</button>
            <button type="submit" class="dfw-btn dfw-btn-primary">${ic('check', '', 15)} ${isNew ? '保存结论' : '保存修改'}</button>
          </div>
        </div>
        ${isNew ? `<div class="dfw-form-hint dfw-knowledge-hint">${ic('info', '', 14)} <span>保存后可在详情中直接让 Agent 审阅；它的回复不会自动覆盖当前摘要，需要你在对话抽屉里点选「带入结论详情审阅」并人工保存。</span></div>` : ''}
      </form>
    </div>
  </div>`;
}

/* -------------------------------------------------------------------- memos */

function memoMatches(m, query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return true;
  const hay = [m.id, m.title, m.body, ...(m.tags || [])].filter(Boolean).join(' ').toLowerCase();
  return q.split(/\s+/).every((word) => hay.includes(word));
}

function memoCard(m, app) {
  const done = Boolean(m.done);
  const p = (app.state.projects || []).find((x) => x.id === m.projectId);
  const ts = dfwParseTime(m.updatedAt || m.createdAt);
  const body = String(m.body || '').trim();
  return `<article class="dfw-memo-item ${done ? 'is-done' : ''}" style="--pc:${safeColor(p?.color || '#64748b')}">
    <button type="button" class="dfw-memo-check ${done ? 'is-checked' : ''}" data-action="memo-toggle" data-id="${esc(m.id)}" aria-pressed="${done}" aria-label="${done ? '标记为未完成' : '标记为已完成'}：${esc(m.title)}" title="${done ? '标记为未完成' : '标记为已完成'}">${done ? ic('check', '', 15) : ''}</button>
    <button type="button" class="dfw-memo-mainbtn" data-action="memo-detail-open" data-id="${esc(m.id)}" aria-label="打开备忘：${esc(m.title)}">
      <span class="dfw-memo-title">${esc(m.title || '未命名备忘')}</span>
      ${body ? `<span class="dfw-memo-preview">${esc(shortText(body, 150))}</span>` : ''}
      <span class="dfw-memo-meta">${p ? projectChip(p) : (m.projectId ? badge(m.projectId, 'gray') : '')}${dfwTagPills(m.tags)}<span class="dfw-memo-time">${ic('clock', '', 12)} ${done && m.doneAt ? `完成于 ${esc(fmtWhen(dfwParseTime(m.doneAt), app.now))}` : `${esc(fmtWhen(ts, app.now))} 更新`}</span></span>
    </button>
    <button type="button" class="dfw-iconbtn dfw-memo-editbtn" data-action="memo-detail-open" data-id="${esc(m.id)}" title="打开并编辑备忘" aria-label="编辑备忘 ${esc(m.title)}">${ic('edit', '', 16)}</button>
  </article>`;
}

function renderMemoAside(app, all, doneCount, openCount, projectFiltered) {
  const { state } = app;
  const percent = all.length ? Math.round((doneCount / all.length) * 100) : 0;
  const projects = [...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  const rows = projects.map((p) => {
    const items = all.filter((m) => m.projectId === p.id);
    if (!items.length) return '';
    const open = items.filter((m) => !m.done).length;
    return `<div class="dfw-memo-prow"><span class="dfw-memo-pname">${projectChip(p)}</span><span class="dfw-memo-pcount"><strong>${open}</strong> 未完成 / ${items.length}</span></div>`;
  }).join('');
  const unassigned = all.filter((m) => !m.projectId).length;
  return `<aside class="dfw-memo-aside">
    <div class="dfw-card dfw-memo-progress">
      <div class="dfw-card-eyebrow">${ic('activity', '', 13)} RHYTHM</div>
      <h3>完成节奏</h3>
      <div class="dfw-memo-big"><strong>${doneCount}</strong><span>/ ${all.length} 条已勾选</span></div>
      <div class="dfw-memo-probar" aria-label="备忘完成比例 ${percent}%"><span style="width:${percent}%"></span></div>
      <div class="dfw-memo-prolegend"><span><i class="open"></i>未完成 ${openCount}</span><span><i class="done"></i>已完成 ${doneCount}</span></div>
      <p class="dfw-memo-prohint">${openCount ? '先挑一件 10 分钟内能推进的小事完成，再回到计算。' : '清单已经清空。可以写下一条真正需要记住的事。'}</p>
    </div>
    <div class="dfw-card dfw-memo-byproject">
      <div class="dfw-card-eyebrow">${ic('layers', '', 13)} BY PROJECT</div>
      <h3>按项目分布</h3>
      ${rows || unassigned ? `<div class="dfw-memo-prows">${rows}${unassigned ? `<div class="dfw-memo-prow"><span class="dfw-memo-pname">${badge('未归属项目', 'gray')}</span><span class="dfw-memo-pcount"><strong>${all.filter((m) => !m.projectId && !m.done).length}</strong> 未完成 / ${unassigned}</span></div>` : ''}</div>` : `<p class="dfw-memo-prohint">还没有挂到项目下的备忘。</p>`}
      ${projectFiltered ? `<div class="dfw-memo-filterhint">${ic('filter', '', 12)} 当前列表仅看所选项目</div>` : ''}
    </div>
    <div class="dfw-card dfw-memo-tip">
      <div class="dfw-memo-tip-icon">${ic('note', '', 18)}</div>
      <div><strong>写小一点，记久一点。</strong><span>每条备忘只放一件可执行的事；需要长分析的内容放进结论台账，再在这里留一个动作。</span></div>
    </div>
  </aside>`;
}

function renderMemosView(app) {
  const mu = ensureMemoUi(app);
  const { state } = app;
  const all = [...(state.memos || [])];
  const doneCount = all.filter((m) => m.done).length;
  const openCount = all.length - doneCount;
  const counts = { open: openCount, done: doneCount, all: all.length };
  const tabs = [
    { key: 'open', label: '待完成', count: openCount },
    { key: 'done', label: '已完成', count: doneCount },
    { key: 'all', label: '全部', count: all.length },
  ];
  const filtered = all
    .filter((m) => (mu.filter === 'open' ? !m.done : mu.filter === 'done' ? m.done : true))
    .filter((m) => dfwProjectMatches(m.projectId, mu.project) && memoMatches(m, mu.query))
    .sort((a, b) => {
      if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1;
      if (a.done && b.done) return dfwParseTime(b.doneAt || b.updatedAt) - dfwParseTime(a.doneAt || a.updatedAt);
      return dfwParseTime(b.updatedAt || b.createdAt) - dfwParseTime(a.updatedAt || a.createdAt);
    });
  const projectOptions = dfwProjectFilterOptions(state, mu.project);
  let listHtml = '';
  if (!all.length) {
    listHtml = `<div class="dfw-card">${emptyState({
      icon: 'note', title: '还没有个人备忘',
      text: '记下稍后要做的一件小事。列表里可以直接勾选完成，打开详情可以继续修改标题、正文与归属项目。',
      actions: `<button type="button" class="dfw-btn dfw-btn-primary" data-action="memo-new">${ic('plus', '', 15)} 新建第一条备忘</button>`,
    })}</div>`;
  } else if (!filtered.length) {
    listHtml = `<div class="dfw-card">${emptyState({
      icon: 'search', title: '没有符合条件的备忘',
      text: '换一个筛选或搜索词。已完成的备忘仍保留在「已完成」与「全部」里。',
      actions: `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="memo-filter-reset">清除筛选</button>`,
    })}</div>`;
  } else {
    listHtml = `<div class="dfw-memo-list">${filtered.map((m) => memoCard(m, app)).join('')}</div>`;
  }
  return `<div class="dfw-view dfw-view-memos">
    ${pageHead({
      eyebrow: 'PERSONAL MEMOS / SMALL STEPS',
      title: '个人备忘',
      sub: '把想法先落成一条轻量待办：在列表外直接勾选完成，在详情里编辑正文、标签与所属项目。未完成项会留在首页提醒。',
      actions: `<button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="memo-new">${ic('plus', '', 15)} 新建备忘</button>`,
    })}
    <div class="dfw-memo-headline">
      <div class="dfw-memo-headline-left"><span class="dfw-memo-headline-dot"></span><span>${openCount ? `还有 <strong>${openCount}</strong> 件事在等你` : '这一批已经完成，可以写下一条新的'}</span></div>
      <div class="dfw-memo-headline-right">${ic('clock', '', 13)} ${esc(fmtDateLabel(app.now))}</div>
    </div>
    <div class="dfw-memo-grid">
      <div class="dfw-memo-main">
        <div class="dfw-card dfw-memo-toolbar">
          <div class="dfw-segment" role="tablist" aria-label="备忘状态筛选">${tabs.map((t) => `<button type="button" role="tab" aria-selected="${mu.filter === t.key}" class="dfw-segment-btn ${mu.filter === t.key ? 'is-active' : ''}" data-action="memo-filter" data-value="${t.key}">${esc(t.label)}<span>${t.count}</span></button>`).join('')}</div>
          <div class="dfw-memo-toolbar-right">
            <label class="dfw-searchbox">${ic('search', '', 15)}<input id="dfw-memo-search" type="search" placeholder="搜索备忘标题、正文或标签…" value="${esc(mu.query)}" data-ui="memo-search" aria-label="搜索备忘" autocomplete="off" spellcheck="false" /></label>
            ${selectHtml('memoProject', projectOptions, mu.project, 'data-change="memo-project" aria-label="按项目筛选备忘"')}
          </div>
        </div>
        ${listHtml}
        <div class="dfw-memo-footnote">${ic('info', '', 14)} <span>列表里的方框只切换完成状态，不改正文；点标题或正文区域进入详情修改。勾选完成会记录完成时间。</span></div>
      </div>
      ${renderMemoAside(app, all, doneCount, openCount, mu.project !== 'all')}
    </div>
    ${renderMemoDetailOverlay(app)}
  </div>`;
}

function renderMemoDetailOverlay(app) {
  const mu = ensureMemoUi(app);
  if (!mu.detailId) return '';
  const isNew = mu.detailId === 'new';
  const { state } = app;
  const existing = isNew ? null : (state.memos || []).find((m) => m.id === mu.detailId);
  if (!isNew && !existing) return '';
  const baseMemo = existing || { id: '', title: '', body: '', tags: [], projectId: '', done: false, createdAt: null, updatedAt: null, doneAt: null };
  const memoDraft = mu.pendingDraft && String(mu.pendingDraft.id) === String(mu.detailId) ? mu.pendingDraft.patch : null;
  const m = memoDraft ? { ...baseMemo, ...memoDraft } : baseMemo;
  const projectOptions = [{ value: '', label: '未归属项目' }, ...[...(state.projects || [])].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).map((p) => ({ value: p.id, label: `${p.name}${p.status === 'archived' ? '（已归档）' : ''}` }))];
  return `<div class="dfw-overlay dfw-overlay-composer dfw-knowledge-overlay" role="dialog" aria-modal="true" aria-label="${isNew ? '新建备忘' : '备忘详情'}">
    <button type="button" class="dfw-overlay-scrim" data-action="memo-detail-close" aria-label="关闭备忘详情"></button>
    <div class="dfw-overlay-panel dfw-knowledge-panel dfw-memo-panel">
      <div class="dfw-overlay-top">
        <button type="button" class="dfw-back" data-action="memo-detail-close">${ic('arrowLeft', '', 16)} 返回个人备忘</button>
        <div class="dfw-overlay-top-right"><span class="dfw-overlay-kicker">${isNew ? 'NEW MEMO' : `MEMO · ${esc(m.id)}`}</span><button type="button" class="dfw-iconbtn" data-action="memo-detail-close" aria-label="关闭备忘详情">${ic('close', '', 18)}</button></div>
      </div>
      <form class="dfw-form dfw-knowledge-form" id="dfw-memo-form" data-form="memo" autocomplete="off">
        <input type="hidden" name="id" value="${esc(existing?.id || '')}" />
        <div class="dfw-knowledge-head">
          <div class="dfw-eyebrow">${isNew ? 'CAPTURE THE NEXT STEP' : 'EDIT &amp; CHECK OFF'}</div>
          <div class="dfw-knowledge-headrow"><h2>${isNew ? '新建备忘' : esc(m.title || '未命名备忘')}</h2><div class="dfw-knowledge-headbadges">${existing ? (m.done ? badge('已完成', 'green') : badge('待完成', 'amber')) : badge('草稿', 'gray')}</div></div>
          <p>${isNew ? '写得具体一点：下一步动作、触发时机或要记住的边界。' : `创建于 ${esc(fmtDateTime(dfwParseTime(m.createdAt)))} · 更新于 ${esc(fmtDateTime(dfwParseTime(m.updatedAt)))}${m.doneAt ? ` · 完成于 ${esc(fmtDateTime(dfwParseTime(m.doneAt)))}` : ''}`}</p>
        </div>
        ${mu.error ? `<div class="dfw-form-error" role="alert">${ic('alert', '', 15)} ${esc(mu.error)}</div>` : ''}
        <label class="dfw-field dfw-field-title"><span>备忘标题 <em>必填 · 最多 120 字</em></span><input class="dfw-input dfw-title-input" name="title" value="${esc(m.title)}" maxlength="120" placeholder="例如：核对关键结构的 Bader 电荷" required /></label>
        <div class="dfw-form-grid">
          <label class="dfw-field"><span>所属项目</span>${selectHtml('projectId', projectOptions, m.projectId || '', '')}</label>
          <label class="dfw-field"><span>标签 <em>逗号分隔</em></span><input class="dfw-input" name="tags" value="${esc((m.tags || []).join(', '))}" placeholder="例如：计算, 复核, 本周" /></label>
        </div>
        <label class="dfw-field dfw-field-wide"><span>备忘正文 <em>操作步骤、上下文或提醒</em></span><textarea class="dfw-textarea dfw-knowledge-textarea" name="body" rows="9" placeholder="下一步做什么、在哪里做、做到什么程度算完成…">${esc(m.body || '')}</textarea></label>
        ${existing ? `<label class="dfw-memo-donefield"><input type="checkbox" name="done" ${m.done ? 'checked' : ''} /><span class="dfw-memo-donemark">${ic('check', '', 13)}</span><span><strong>已完成</strong><em>勾选后会记录完成时间，并把这条备忘从待完成列表收起。</em></span></label>` : ''}
        ${mu.deleteArmed && existing ? `<div class="dfw-confirmbar" role="alert">
          <div class="dfw-confirmbar-text">${ic('alert', '', 16)} <span>确认永久删除备忘 <strong>${esc(existing.id)}</strong>？删除后无法恢复。</span></div>
          <div class="dfw-confirmbar-actions"><button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="memo-delete-cancel">先保留</button><button type="button" class="dfw-btn dfw-btn-danger dfw-btn-sm" data-action="memo-delete-confirm" data-id="${esc(existing.id)}">${ic('trash', '', 14)} 永久删除</button></div>
        </div>` : ''}
        <div class="dfw-form-foot dfw-knowledge-foot">
          <div class="dfw-knowledge-foot-left">${existing ? `<button type="button" class="dfw-btn dfw-btn-ghost dfw-btn-sm" data-action="memo-delete-ask" data-id="${esc(existing.id)}">${ic('trash', '', 14)} 删除</button>` : ''}</div>
          <div class="dfw-form-actions">
            ${existing ? `<button type="button" class="dfw-btn dfw-btn-ghost" data-action="memo-agent" data-id="${esc(existing.id)}" title="先保存当前编辑，再打开 Agent 对话">${ic('sparkles', '', 15)} 让 Agent 梳理</button>` : ''}
            <button type="button" class="dfw-btn dfw-btn-ghost" data-action="memo-detail-close">取消</button>
            <button type="submit" class="dfw-btn dfw-btn-primary">${ic('check', '', 15)} ${isNew ? '保存备忘' : '保存修改'}</button>
          </div>
        </div>
      </form>
    </div>
  </div>`;
}
