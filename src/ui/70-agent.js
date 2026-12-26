/* =========================================================================
 * Agent — in-page DSH analysis threads, reading and human-reviewed apply
 * ========================================================================= */

function agentUiDefaults() {
  return {
    open: false,
    context: { type: 'general', id: '' },
    threadId: null,
    sessionId: '',
    input: '',
    busy: false,
    handoffBusy: false,
    live: '',
    error: '',
    applyText: '',
    applyTarget: 'new',
    applyError: '',
    unavailable: '',
    /* v2: view + model selection state (80-app reads/writes the same object) */
    maximized: false,
    model: null,
    modelBusy: false,
    modelError: '',
    modelNotice: '',
    modelFailed: null,
    models: { status: 'idle', groups: [], failures: [], default: null, error: '', loadedAt: 0 },
    _paintedOpen: false,
    _modelSeq: 0,
  };
}

function ensureAgentUi(app) {
  if (!app.ui.agent) app.ui.agent = agentUiDefaults();
  const ag = app.ui.agent;
  const defaults = agentUiDefaults();
  for (const key of Object.keys(defaults)) {
    if (ag[key] === undefined) ag[key] = defaults[key];
  }
  if (!ag.models || typeof ag.models !== 'object') ag.models = defaults.models;
  return ag;
}

function agentTime(value) {
  if (!value) return 0;
  const ms = typeof value === 'number' ? value : Date.parse(value);
  return Number.isFinite(ms) ? ms : 0;
}

function agentContextInfo(app, context) {
  const { state } = app;
  const type = ['task', 'conclusion', 'memo'].includes(context?.type) ? context.type : 'general';
  const id = String(context?.id || '');
  if (type === 'task') {
    const task = (state.tasks || []).find((t) => t.id === id);
    const name = task?.job?.name || `作业 ${id || '—'}`;
    return {
      type, id, icon: 'activity', kicker: 'TASK FOCUS',
      label: `任务 · ${name}`, title: task ? `${name} · ${id}` : `任务 ${id || '—'}`,
      intro: '我会结合这个作业的 OUTCAR / OSZICAR 派生统计、阶段、ECT 预测与关联结论，帮你判断当前收敛状态、风险与下一步。',
      placeholder: '问问这个作业的收敛状态、风险或下一步建议…',
    };
  }
  if (type === 'conclusion') {
    const c = (state.conclusions || []).find((x) => x.id === id);
    return {
      type, id, icon: 'quote', kicker: 'CONCLUSION REVIEW',
      label: c ? `结论 · ${shortText(c.title || c.id, 28)}` : `结论 ${id || '—'}`,
      title: c ? `${c.title || c.id}` : (id ? `结论 ${id}` : '结论审阅'),
      intro: '我会把这条结论与它的证据作业、预测状态放在一起审视。Agent 只会提出建议；是否保存由你在结论详情里决定。',
      placeholder: '问问这条结论是否站得住、还缺哪些证据…',
    };
  }
  if (type === 'memo') {
    const memo = (state.memos || []).find((x) => x.id === id);
    return {
      type, id, icon: 'note', kicker: 'MEMO THINKING',
      label: memo ? `备忘 · ${shortText(memo.title || memo.id, 26)}` : `备忘 ${id || '—'}`,
      title: memo ? memo.title || '备忘梳理' : '备忘梳理',
      intro: '我会帮你把这条备忘放到当前项目与计算进展里梳理：先做什么、哪些可以等、有什么风险。',
      placeholder: '问问这条备忘如何拆解或排优先级…',
    };
  }
  return {
    type: 'general', id: '', icon: 'sparkles', kicker: 'WORKBENCH ANALYSIS',
    label: '综合运行分析', title: '综合运行分析',
    intro: '我会基于已同步的 HPC 台账、队列、预测窗口与结论/备忘，帮助你梳理当前研究推进的优先级和风险。',
    placeholder: '问一个关于当前计算、收敛或下一步的问题…',
  };
}

function agentThreadsFor(app, context) {
  const type = context?.type || 'general';
  const id = String(context?.id || '');
  return [...(app.state.threads || [])]
    .filter((t) => (t.contextType || 'general') === type && (type === 'general' || String(t.contextId || '') === id))
    .sort((a, b) => agentTime(b.updatedAt || b.createdAt) - agentTime(a.updatedAt || a.createdAt));
}

function agentSuggestions(context) {
  const type = context?.type || 'general';
  if (type === 'task') return [
    '分析这个作业当前的力收敛、能量收敛和主要风险',
    '这个 ETA 的置信度如何？哪些信息会让它失准？',
    '结合现有证据，下一步最值得做什么或验证什么？',
  ];
  if (type === 'conclusion') return [
    '基于当前证据审视这条结论，指出需要补充或修正的地方',
    '把这条结论改写成更严谨的摘要，并建议合适的置信度',
    '还缺少哪些计算或验证才能提高这条结论的置信度？',
  ];
  if (type === 'memo') return [
    '结合当前项目状态，帮我判断这条备忘的优先级',
    '把这条备忘拆成几个具体、可执行的下一步',
  ];
  return [
    '总结当前正在运行的项目和主要风险',
    '下一次 28 核投递窗口大概什么时候？依据是什么？',
    '哪些作业的收敛趋势不适合外推？应该重点看什么？',
  ];
}

function agentWelcomeFacts(app, context) {
  const { state, now } = app;
  const server = state.server || {};
  const usage = server.usage || {};
  const running = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const facts = [];
  if (context.type === 'task') {
    const t = (state.tasks || []).find((x) => x.id === context.id);
    if (t) {
      const ph = phaseInfo(t, now);
      const pi = predictionInfo(t);
      const a = t.analysis || {};
      const isStatic = a.kind === 'static';
      facts.push(`当前 ${ph.label || '运行中'} · ${calcKindLabel(t)}`);
      if (isStatic) facts.push(`静态 SCF ${a.scfSteps || 0}${a.scfStepLimit ? ` / ${a.scfStepLimit}` : ''} 步`);
      else {
        const target = targetForceOf(t);
        facts.push(`maxF ${fmtForce(a.maxF)}${target !== null ? ` / 目标 ${fmtForce(target)} eV/Å` : ''}`);
        facts.push(pi.key === 'estimated' ? `ETA ${fmtWhen(pi.etaMs, now)} · ${pi.label}` : predictLabelShort(pi));
      }
      facts.push(`${t.job?.cores || '—'} c · ${t.job?.partition || '—'} · ${shortText(t.job?.nodes || '—', 22)}`);
    } else {
      facts.push('未找到这个任务，将按当前台账分析');
    }
  } else if (context.type === 'conclusion') {
    const c = (state.conclusions || []).find((x) => x.id === context.id);
    if (c) {
      const meta = dfwConfidenceMeta(c.confidence);
      facts.push(`${meta.label}置信`);
      facts.push(`${(c.evidenceJobIds || []).length} 个证据作业`);
      facts.push(c.status === 'archived' ? '已归档' : '活跃结论');
    } else {
      facts.push('未找到这条结论，将按当前台账分析');
    }
  } else if (context.type === 'memo') {
    const m = (state.memos || []).find((x) => x.id === context.id);
    if (m) facts.push(m.done ? '已完成' : '未完成');
    facts.push(`${(m?.tags || []).length} 个标签`);
  } else {
    facts.push(`运行中 ${running.length} 个作业 / ${new Set(running.map((t) => t.projectId)).size} 个项目`);
    facts.push(`预算 ${usage.cpusUsed ?? '—'} / ${usage.quotaCap || state.settings?.quotaCap || 280} c`);
    facts.push(`下一窗口 ${server.nextWindow?.whenMs ? fmtWhen(server.nextWindow.whenMs, now) : '待估算'}`);
    facts.push(`最近同步 ${server.lastSyncAt ? fmtRelative(agentTime(server.lastSyncAt), now) : '尚无'}`);
  }
  return facts.filter(Boolean);
}

function agentInline(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return out;
}

function agentRichText(text) {
  const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
  let html = '';
  let inCode = false;
  let code = [];
  let list = null;
  const closeList = () => { if (list) { html += `</${list}>`; list = null; } };
  const openList = (type) => { if (list !== type) { closeList(); html += `<${type}>`; list = type; } };
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      if (inCode) {
        html += `<pre class="dfw-agent-code"><code>${esc(code.join('\n'))}</code></pre>`;
        code = [];
        inCode = false;
      } else {
        closeList();
        inCode = true;
      }
      continue;
    }
    if (inCode) { code.push(line); continue; }
    if (!line.trim()) { closeList(); continue; }
    let m;
    if ((m = /^(#{1,4})\s+(.*)$/.exec(line))) {
      closeList();
      html += `<div class="dfw-agent-mdh">${agentInline(m[2])}</div>`;
    } else if ((m = /^\s*[-*•]\s+(.*)$/.exec(line))) {
      openList('ul');
      html += `<li>${agentInline(m[1])}</li>`;
    } else if ((m = /^\s*(\d+)[.、)]\s+(.*)$/.exec(line))) {
      openList('ol');
      html += `<li>${agentInline(m[2])}</li>`;
    } else if ((m = /^\s*>\s?(.*)$/.exec(line))) {
      closeList();
      html += `<blockquote>${agentInline(m[1])}</blockquote>`;
    } else if (/^\s*\|/.test(line)) {
      closeList();
      html += `<div class="dfw-agent-mdtable">${esc(line)}</div>`;
    } else {
      closeList();
      html += `<p>${agentInline(line)}</p>`;
    }
  }
  if (inCode && code.length) html += `<pre class="dfw-agent-code"><code>${esc(code.join('\n'))}</code></pre>`;
  closeList();
  return html || '<p class="dfw-muted-text">（空回复）</p>';
}

function agentMessageHtml(m, app) {
  const role = m.role === 'assistant' ? 'assistant' : m.role === 'system' ? 'system' : 'user';
  const time = m.createdAt ? fmtWhen(agentTime(m.createdAt), app.now) : '';
  let content;
  if (role === 'assistant') {
    if (!String(m.content || '').trim() && m.error) {
      content = `<div class="dfw-agent-msg-error">${ic('alert', '', 14)} ${esc(m.error)}</div>`;
    } else {
      content = `<div class="dfw-agent-md">${agentRichText(m.content)}</div>${m.error ? `<div class="dfw-agent-msg-error">${ic('alert', '', 13)} ${esc(m.error)}</div>` : ''}`;
    }
  } else {
    content = `<div class="dfw-agent-plain">${esc(m.content || '')}</div>${m.error ? `<div class="dfw-agent-msg-error">${ic('alert', '', 13)} ${esc(m.error)}</div>` : ''}`;
  }
  const meta = role === 'assistant'
    ? `<span class="dfw-agent-avatar assistant" aria-hidden="true">${ic('sparkles', '', 13)}</span><span class="dfw-agent-author">Agent</span>`
    : role === 'system'
      ? `<span class="dfw-agent-avatar system" aria-hidden="true">${ic('info', '', 12)}</span><span class="dfw-agent-author">工作台</span>`
      : `<span class="dfw-agent-author">你</span>`;
  return `<div class="dfw-agent-msg is-${role} ${m.pending ? 'is-pending' : ''}" data-message-id="${esc(m.id || '')}">
    <div class="dfw-agent-msg-meta">${meta}${time ? `<time>${esc(time)}</time>` : ''}</div>
    <div class="dfw-agent-bubble">${content}</div>
  </div>`;
}

/* ------------------------------------------------------- agent v2: icons + live patch */

function agentMaximizeIcon(maximized) {
  const paths = maximized
    ? '<path d="M9 4H4v5"/><path d="M15 4h5v5"/><path d="M9 20H4v-5"/><path d="M15 20h5v-5"/>'
    : '<path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/>';
  return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
}

function agentLiveInnerHtml(ag) {
  const text = String(ag.live || '');
  if (text.trim()) {
    // While deltas arrive, show the raw text stream. Rendering markdown on every
    // partial chunk can briefly change already-visible characters (e.g. an
    // unclosed emphasis marker), which reads as a tiny shrink/flicker. The final
    // rich-markdown rendering is applied in place when the turn is committed.
    return `<div class="dfw-agent-streamtext" style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(text)}</div><span class="dfw-agent-caret" aria-hidden="true"></span>`;
  }
  return `<div class="dfw-agent-thinking" role="status"><span class="dfw-agent-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>正在读取页面快照并分析…</span></div>`;
}

/**
 * Streaming-only patch used by 80-app's onDelta: replace just the live reply body.
 * It never re-renders the drawer, so the composer (draft / caret / focus), model
 * selects, scroll position and the entrance animation are left untouched.
 */
function dfwPaintAgentLive(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open || !ag.busy) return;
  const layer = app.host && app.host.querySelector ? app.host.querySelector('#dfw-agent-layer') : null;
  if (!layer) return;
  const body = layer.querySelector('[data-ui="agent-live-body"]');
  if (!body) return;
  const html = agentLiveInnerHtml(ag);
  if (body.__dfwHtml === html) return;
  const scroller = layer.querySelector('.dfw-agent-body');
  const nearBottom = !scroller || (scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 32);
  body.innerHTML = html;
  body.__dfwHtml = html;
  if (scroller && nearBottom) scroller.scrollTop = scroller.scrollHeight;
  const status = layer.querySelector('[data-agent-live-status]');
  if (status && status.textContent !== '正在生成…') status.textContent = '正在生成…';
}

/* ------------------------------------------------------- agent v2: model controls */

function normalizeModelSelection(sel) {
  if (!sel || typeof sel !== 'object') return null;
  const provider = sel.provider !== undefined && sel.provider !== null ? String(sel.provider) : '';
  const model = sel.model !== undefined && sel.model !== null ? String(sel.model) : '';
  if (!provider || !model) return null;
  const out = { provider, model };
  if (sel.reasoningEffort !== undefined && sel.reasoningEffort !== null && sel.reasoningEffort !== '') {
    out.reasoningEffort = String(sel.reasoningEffort);
  }
  return out;
}

function agentModelKey(provider, modelId) {
  return `${encodeURIComponent(String(provider))}/${encodeURIComponent(String(modelId))}`;
}

function agentSameSelection(a, b) {
  const x = normalizeModelSelection(a);
  const y = normalizeModelSelection(b);
  if (!x || !y) return false;
  return x.provider === y.provider && x.model === y.model && String(x.reasoningEffort || '') === String(y.reasoningEffort || '');
}

function agentModelCurrent(ag) {
  const groups = Array.isArray(ag.models?.groups) ? ag.models.groups : [];
  const explicit = normalizeModelSelection(ag.model);
  const fallback = normalizeModelSelection(ag.models?.default);
  const sel = explicit || fallback;
  if (!sel) return { sel: null, group: null, model: null, explicit: Boolean(explicit) };
  const group = groups.find((g) => g.id === sel.provider) || null;
  const model = group ? (group.models || []).find((m) => m.id === sel.model) || null : null;
  return { sel, group, model, explicit: Boolean(explicit) };
}

function agentModelCtlHtml(app, ag) {
  const models = ag.models || {};
  const groups = Array.isArray(models.groups) ? models.groups : [];
  const loading = models.status === 'loading' || models.status === 'idle';
  const failed = models.status === 'error';
  const current = agentModelCurrent(ag);
  const disabled = Boolean(ag.busy || ag.modelBusy);
  let modelSel = '';
  let effortSel = '';
  if (!groups.length && loading) {
    modelSel = `<select class="dfw-agent-modelsel" name="agentModel" aria-label="模型" disabled><option value="">加载模型…</option></select>`;
  } else if (!groups.length) {
    modelSel = `<select class="dfw-agent-modelsel" name="agentModel" aria-label="模型" disabled><option value="">模型不可用</option></select>`;
  } else {
    const selectedKey = current.group && current.model ? agentModelKey(current.group.id, current.model.id) : '';
    let options = selectedKey ? '' : `<option value="" selected>选择模型</option>`;
    for (const g of groups) {
      const inner = (g.models || []).map((m) => {
        const key = agentModelKey(g.id, m.id);
        return `<option value="${esc(key)}"${key === selectedKey ? ' selected' : ''}>${esc(m.name || m.id)}</option>`;
      }).join('');
      options += `<optgroup label="${esc(g.name || g.id)}">${inner}</optgroup>`;
    }
    modelSel = `<select class="dfw-agent-modelsel" name="agentModel" data-change="agent-model" aria-label="模型（作用于当前 DSH 会话）" title="切换当前 DSH 会话使用的模型" ${disabled ? 'disabled' : ''}>${options}</select>`;
    if (current.model && current.model.reasoning && Array.isArray(current.model.reasoning.efforts) && current.model.reasoning.efforts.length) {
      const efforts = current.model.reasoning.efforts;
      const def = current.model.reasoning.defaultEffort || '';
      const defName = def ? ((efforts.find((e) => String(e.id) === String(def)) || {}).name || def) : '';
      const value = current.sel.reasoningEffort || def || '';
      const opts = [`<option value=""${!value ? ' selected' : ''}>默认${defName ? `（${esc(defName)}）` : ''}</option>`];
      for (const e of efforts) {
        const id = String(e.id);
        opts.push(`<option value="${esc(id)}"${id === String(value) ? ' selected' : ''}>${esc(e.name || id)}</option>`);
      }
      effortSel = `<select class="dfw-agent-effortsel" name="agentEffort" data-change="agent-effort" aria-label="推理强度（作用于当前 DSH 会话）" title="调整当前 DSH 会话的推理强度" ${disabled ? 'disabled' : ''}>${opts.join('')}</select>`;
    }
  }
  const note = ag.modelBusy
    ? `<span class="dfw-agent-modelnote" role="status">正在切换…</span>`
    : (ag.modelNotice ? `<span class="dfw-agent-modelnote" role="status">${esc(ag.modelNotice)}</span>` : '');
  const errorText = ag.modelError || (failed && models.error) || '';
  const retry = (ag.modelFailed || failed) ? `<button type="button" class="dfw-agent-linkbtn" data-action="agent-model-retry" ${ag.modelBusy ? 'disabled' : ''}>${ag.modelFailed && !failed ? '重试切换' : '重试'}</button>` : '';
  return `<div class="dfw-agent-modelrow">
      <span class="dfw-agent-modellabel">${ic('sliders', '', 13)} <span>模型</span></span>
      ${modelSel}${effortSel}${note}${retry}
    </div>${errorText ? `<div class="dfw-agent-modelerr" role="alert">${ic('alert', '', 12)} <span>${esc(errorText)}</span></div>` : ''}`;
}

function dfwPaintAgentModel(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open) return;
  const box = app.host && app.host.querySelector ? app.host.querySelector('[data-agent-modelctl]') : null;
  if (!box) return;
  const doc = box.ownerDocument || (typeof document !== 'undefined' ? document : null);
  const active = doc && doc.activeElement && box.contains(doc.activeElement) ? doc.activeElement : null;
  const activeName = active && /^agent(Model|Effort)$/.test(active.name || '') ? active.name : '';
  box.innerHTML = agentModelCtlHtml(app, ag);
  if (activeName) {
    const next = box.querySelector(`select[name="${activeName}"]`);
    if (next && !next.disabled) {
      try { next.focus({ preventScroll: true }); } catch (_) { try { next.focus(); } catch (_) { /* ignore */ } }
    }
  }
}

async function agentApplyModel(app, thread, selection, beforeModel) {
  const ag = ensureAgentUi(app);
  const runtime = app.agentRuntime;
  const seq = (ag._modelSeq = (ag._modelSeq || 0) + 1);
  ag.model = selection;
  ag.modelError = '';
  ag.modelNotice = '';
  ag.modelFailed = null;
  if (!thread || !thread.sessionId) {
    ag.modelNotice = '首条消息发送时应用';
    dfwPaintAgentModel(app);
    return;
  }
  if (!runtime || typeof runtime.selectModel !== 'function') {
    ag.model = beforeModel || null;
    ag.modelError = 'Agent 运行时尚未就绪，暂时无法切换模型';
    ag.modelFailed = selection;
    dfwPaintAgentModel(app);
    return;
  }
  ag.modelBusy = true;
  dfwPaintAgentModel(app);
  let res;
  try { res = await runtime.selectModel(thread, selection); } catch (e) { res = { ok: false, error: String(e?.message || e) }; }
  if (seq !== ag._modelSeq || !ag.open) { ag.modelBusy = false; return; }
  ag.modelBusy = false;
  if (res && res.ok) {
    const applied = normalizeModelSelection(res.selected);
    ag.model = applied || selection;
    ag.modelFailed = null;
    ag.modelError = '';
    ag.modelNotice = res.deferred ? '首条消息发送时应用' : '';
  } else {
    ag.model = beforeModel || null;
    ag.modelFailed = selection;
    ag.modelError = `模型切换失败：${(res && res.error) || 'DSH 未接受该选择'}`;
  }
  dfwPaintAgentModel(app);
}

/** change handler for the composer's model / reasoning selects (data-change agent-model / agent-effort) */
function dfwAgentChangeModel(app, el) {
  const ag = ensureAgentUi(app);
  if (!el || ag.busy || ag.modelBusy) { dfwPaintAgentModel(app); return; }
  const current = agentModelCurrent(ag);
  let next = null;
  if (el.name === 'agentModel') {
    const value = String(el.value || '');
    const cut = value.indexOf('/');
    if (cut > 0) {
      try {
        const provider = decodeURIComponent(value.slice(0, cut));
        const modelId = decodeURIComponent(value.slice(cut + 1));
        const group = (ag.models?.groups || []).find((g) => g.id === provider);
        const model = group ? (group.models || []).find((m) => m.id === modelId) : null;
        if (group && model) {
          next = { provider: group.id, model: model.id };
          const def = model.reasoning && model.reasoning.defaultEffort;
          if (def !== undefined && def !== null && def !== '') next.reasoningEffort = String(def);
        }
      } catch (_) { next = null; }
    }
  } else if (el.name === 'agentEffort') {
    if (current.sel && current.model) {
      next = { provider: current.sel.provider, model: current.sel.model };
      const effort = String(el.value || '');
      if (effort) next.reasoningEffort = effort;
    }
  }
  if (!next) { dfwPaintAgentModel(app); return; }
  if (agentSameSelection(next, current.sel)) { dfwPaintAgentModel(app); return; }
  const beforeModel = ag.model ? { ...ag.model } : null;
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  agentApplyModel(app, thread, next, beforeModel);
}

/** reset local model choice and pull the catalog + this thread's saved selection */
async function dfwAgentSyncModel(app, opts = {}) {
  const ag = ensureAgentUi(app);
  if (!ag.open) return;
  const seq = (ag._modelSeq = (ag._modelSeq || 0) + 1);
  const runtime = app.agentRuntime;
  if (!runtime || typeof runtime.loadModels !== 'function') {
    ag.models = { status: 'error', groups: [], failures: [], default: null, error: 'Agent 运行时尚未就绪，无法读取模型目录', loadedAt: 0 };
    dfwPaintAgentModel(app);
    return;
  }
  const models = ag.models || {};
  const needsLoad = Boolean(opts.force) || models.status === 'idle' || models.status === 'loading' || (models.status === 'error' && !(models.groups || []).length);
  if (needsLoad) {
    ag.models = { ...models, status: 'loading', error: '' };
    dfwPaintAgentModel(app);
    let loaded;
    try { loaded = await runtime.loadModels(Boolean(opts.force)); } catch (e) { loaded = { ok: false, error: String(e?.message || e) }; }
    if (seq !== ag._modelSeq || !ag.open) return;
    if (loaded && loaded.ok) {
      ag.models = { status: 'ready', groups: loaded.groups || [], failures: loaded.failures || [], default: loaded.default || null, error: '', loadedAt: Date.now() };
      ag.modelError = '';
    } else {
      ag.models = { ...ag.models, status: 'error', error: (loaded && loaded.error) || '读取模型目录失败' };
      dfwPaintAgentModel(app);
      return;
    }
    dfwPaintAgentModel(app);
  }
  if (typeof runtime.readThreadModel !== 'function') return;
  const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
  let peek = null;
  try { peek = await runtime.readThreadModel(thread); } catch (_) { peek = null; }
  if (seq !== ag._modelSeq || !ag.open) return;
  if (peek && peek.ok) {
    ag.model = peek.selection ? normalizeModelSelection(peek.selection) : null;
    ag.modelFailed = null;
    dfwPaintAgentModel(app);
  }
}

function agentResetModelState(app) {
  const ag = ensureAgentUi(app);
  ag.model = null;
  ag.modelError = '';
  ag.modelNotice = '';
  ag.modelFailed = null;
  ag.modelBusy = false;
  ag._modelSeq = (ag._modelSeq || 0) + 1;
  dfwPaintAgentModel(app);
}

/** call when the drawer opens (after the first paint) */
function dfwAgentOnOpen(app) {
  agentResetModelState(app);
  dfwAgentSyncModel(app);
}

/** call after switching / creating / deleting a thread */
function dfwAgentThreadChanged(app) {
  agentResetModelState(app);
  dfwAgentSyncModel(app);
}

async function dfwAgentRetryModel(app) {
  const ag = ensureAgentUi(app);
  if (ag.modelBusy || ag.busy) return;
  if (ag.modelFailed) {
    const thread = ag.threadId ? ((app.state.threads || []).find((t) => t.id === ag.threadId) || null) : null;
    const wanted = ag.modelFailed;
    const beforeModel = ag.model ? { ...ag.model } : null;
    await agentApplyModel(app, thread, wanted, beforeModel);
    return;
  }
  await dfwAgentSyncModel(app, { force: true });
}

/* ------------------------------------------------------- agent v2: maximize overlay */

function dfwAgentApplyMaximize(app) {
  const ag = ensureAgentUi(app);
  const layer = app.host && app.host.querySelector ? app.host.querySelector('#dfw-agent-layer') : null;
  if (!layer) return;
  const body = layer.querySelector('.dfw-agent-body');
  const atBottom = body ? (body.scrollHeight - body.scrollTop - body.clientHeight < 36) : false;
  const maximized = Boolean(ag.maximized);
  layer.classList.toggle('is-maximized', maximized);
  layer.dataset.agentView = maximized ? 'max' : 'drawer';
  const btn = layer.querySelector('[data-action="agent-maximize"]');
  if (btn) {
    const label = maximized ? '还原为侧边抽屉' : '放大 Agent 窗口';
    btn.innerHTML = agentMaximizeIcon(maximized);
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', `${label}（Esc 退出放大）`);
    btn.setAttribute('aria-pressed', maximized ? 'true' : 'false');
  }
  const drawer = layer.querySelector('.dfw-agent-drawer');
  if (drawer) drawer.setAttribute('aria-label', maximized ? 'Agent 分析（放大视图）' : 'Agent 分析面板');
  if (body && atBottom) {
    const fix = () => { try { body.scrollTop = body.scrollHeight; } catch (_) { /* ignore */ } };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(fix); else fix();
  }
}

/** toggle full-screen in-page overlay without repainting the drawer (keeps draft, focus, scroll) */
function dfwAgentToggleMaximize(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open) return false;
  ag.maximized = !ag.maximized;
  dfwAgentApplyMaximize(app);
  return true;
}

/** Esc from an enlarged drawer returns to the side drawer first; returns whether it handled Esc */
function dfwAgentExitMaximize(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open || !ag.maximized) return false;
  ag.maximized = false;
  dfwAgentApplyMaximize(app);
  return true;
}

function agentTargetOptions(app, context) {
  const selectedId = context?.type === 'conclusion' ? String(context.id || '') : '';
  const list = [...(app.state.conclusions || [])].sort((a, b) => {
    if ((a.status || 'active') !== (b.status || 'active')) return (a.status || 'active') === 'active' ? -1 : 1;
    return agentTime(b.updatedAt || b.createdAt) - agentTime(a.updatedAt || a.createdAt);
  });
  const options = [{ value: 'new', label: '＋ 新建结论' }];
  for (const c of list) {
    options.push({ value: c.id, label: `${c.id} · ${shortText(c.title || '未命名结论', 32)}${c.status === 'archived' ? '（已归档）' : ''}` });
  }
  return { options, selectedId };
}

function renderAgentApply(app, ag) {
  if (!String(ag.applyText || '').trim()) return '';
  const { options, selectedId } = agentTargetOptions(app, ag.context);
  let target = options.some((o) => o.value === ag.applyTarget) ? ag.applyTarget : (options.some((o) => o.value === selectedId) ? selectedId : 'new');
  const targetLabel = target === 'new' ? '将新建一条结论草稿' : `将打开 ${target} 的详情草稿`;
  return `<details class="dfw-agent-apply" open>
    <summary>${ic('quote', '', 14)} 将回复带入结论台账 <span>人工审阅后才会保存</span></summary>
    <div class="dfw-agent-apply-body">
      <p>Agent 只提出建议。下面是可编辑的草稿；点击后在「结论详情」中打开，<strong>保存前不会改动任何结论</strong>。</p>
      <div class="dfw-agent-apply-row">
        <label class="dfw-agent-apply-label">写入目标</label>
        ${selectHtml('agentApplyTarget', options, target, 'data-change="agent-apply-target" aria-label="Agent 回复写入目标"')}
      </div>
      <label class="dfw-agent-apply-label" for="dfw-agent-apply-text">建议的结论摘要 <span>可继续编辑</span></label>
      <textarea id="dfw-agent-apply-text" class="dfw-textarea dfw-agent-apply-text" data-ui="agent-apply-text" rows="6" placeholder="Agent 回复会出现在这里，你可以删去推理过程、只保留可背书的结论摘要…">${esc(ag.applyText)}</textarea>
      <div class="dfw-agent-apply-foot">
        <span class="dfw-agent-apply-hint">${esc(targetLabel)} · 之后仍需点击保存</span>
        <button type="button" class="dfw-btn dfw-btn-primary dfw-btn-sm" data-action="agent-apply">${ic('arrowUpRight', '', 14)} 带入结论详情审阅</button>
      </div>
      ${ag.applyError ? `<div class="dfw-agent-apply-error" role="alert">${ic('alert', '', 13)} ${esc(ag.applyError)}</div>` : ''}
    </div>
  </details>`;
}

function renderAgentDrawer(app) {
  const ag = ensureAgentUi(app);
  if (!ag.open) {
    ag._paintedOpen = false;
    ag.maximized = false;
    return '';
  }
  const entering = !ag._paintedOpen;
  ag._paintedOpen = true;
  const { state, now } = app;
  const info = agentContextInfo(app, ag.context);
  const threads = agentThreadsFor(app, ag.context);
  const thread = ag.threadId ? (state.threads || []).find((t) => t.id === ag.threadId) : null;
  const messages = thread?.messages || [];
  const busy = Boolean(ag.busy);
  const sessionId = thread?.sessionId || ag.sessionId || '';
  const available = Boolean(app.agentRuntime) && !ag.unavailable;
  const maximized = Boolean(ag.maximized);
  const threadOptions = [{ value: '__new__', label: '＋ 新对话（当前场景）' }, ...threads.map((t) => ({
    value: t.id,
    label: `${t.title || '分析对话'} · ${fmtWhen(agentTime(t.updatedAt || t.createdAt), now)}`,
  }))];
  const selectedThread = thread && threads.some((t) => t.id === thread.id) ? thread.id : '__new__';
  const input = ag.input || '';
  const suggestions = agentSuggestions(ag.context);
  const facts = agentWelcomeFacts(app, ag.context);
  const busyAvailable = available && !busy;
  const sendDisabled = busy || !available || !String(input).trim();
  const welcomeHeading = info.type === 'general' ? '今天想先梳理哪件事？' : info.type === 'task' ? '一起看看这个作业的状态' : info.type === 'conclusion' ? '把这条结论放回证据里' : '把这条备忘理一理';
  const liveHtml = agentLiveInnerHtml(ag);
  const maxLabel = maximized ? '还原为侧边抽屉' : '放大 Agent 窗口';
  const busyText = busy ? '正在生成' : '';
  return `<div class="dfw-agent-layer${entering ? ' is-entering' : ''}${maximized ? ' is-maximized' : ''}" id="dfw-agent-layer" data-agent-view="${maximized ? 'max' : 'drawer'}">
    <button type="button" class="dfw-agent-scrim" data-action="agent-close" aria-label="关闭 Agent 分析" tabindex="-1"></button>
    <aside class="dfw-agent-drawer" role="dialog" aria-modal="true" aria-label="${maximized ? 'Agent 分析（放大视图）' : 'Agent 分析面板'}" aria-labelledby="dfw-agent-title" tabindex="-1">
      <header class="dfw-agent-head">
        <div class="dfw-agent-headinner">
          <div class="dfw-agent-headmain">
            <span class="dfw-agent-mark" aria-hidden="true">${ic('sparkles', '', 17)}</span>
            <div class="dfw-agent-headtext">
              <h2 id="dfw-agent-title">Agent 分析</h2>
              <p class="dfw-agent-headsub" title="${esc(info.title)}">${ic(info.icon, '', 12)} <span>${esc(info.label)}</span></p>
            </div>
          </div>
          <div class="dfw-agent-headactions">
            ${busy ? `<span class="dfw-agent-busy-pill" role="status"><i class="dfw-agent-busydot" aria-hidden="true"></i> ${busyText}</span>` : ''}
            <button type="button" class="dfw-agent-iconbtn" data-action="agent-maximize" aria-label="${maxLabel}" aria-pressed="${maximized ? 'true' : 'false'}" title="${maxLabel}（Esc 退出放大）">${agentMaximizeIcon(maximized)}</button>
            <button type="button" class="dfw-agent-iconbtn dfw-agent-close" data-action="agent-close" aria-label="关闭 Agent 分析" title="关闭 Agent 分析（Esc）">${ic('close', '', 18)}</button>
          </div>
        </div>
      </header>
      <div class="dfw-agent-subbar">
        <div class="dfw-agent-subbarinner">
          <div class="dfw-agent-threadselwrap">
            <label class="dfw-agent-threadlabel" for="dfw-agent-thread">对话</label>
            <div class="dfw-agent-threadsel">${selectHtml('agentThread', threadOptions, selectedThread, 'id="dfw-agent-thread" data-change="agent-thread" aria-label="当前场景的历史对话"')}</div>
          </div>
          <div class="dfw-agent-threadactions">
            <button type="button" class="dfw-agent-ghostbtn" data-action="agent-new" ${busy ? 'disabled' : ''} title="开始新对话">${ic('plus', '', 14)} <span>新对话</span></button>
            ${thread ? `<button type="button" class="dfw-agent-ghostbtn dfw-agent-delete${ag.deleteArmed === thread.id ? ' is-armed' : ''}" data-action="agent-delete" ${busy ? 'disabled' : ''} title="删除当前对话的本地记录；已在主对话中打开的 DSH 会话不受影响">${ic('trash', '', 14)} <span>${ag.deleteArmed === thread.id ? '确认删除' : '删除'}</span></button>` : ''}
          </div>
        </div>
      </div>
      <div class="dfw-agent-modelbar">
        <div class="dfw-agent-modelctl" data-agent-modelctl role="group" aria-label="当前 DSH 会话的模型设置">${agentModelCtlHtml(app, ag)}</div>
      </div>
      <div class="dfw-agent-body" data-scroll-key="agent-body" role="region" aria-label="Agent 对话内容" tabindex="0">
        <div class="dfw-agent-thread">
          ${!messages.length && !busy ? `<div class="dfw-agent-welcome">
            <div class="dfw-agent-welcomeicon" aria-hidden="true">${ic(info.icon, '', 24)}</div>
            <h3>${esc(welcomeHeading)}</h3>
            <p>${esc(info.intro)}</p>
            <div class="dfw-agent-facts">${facts.map((f) => `<span>${esc(f)}</span>`).join('')}</div>
            <div class="dfw-agent-welcomehint">${ic('arrowDown', '', 13)} 用下面的建议问题开始，或直接输入你的问题</div>
          </div>` : ''}
          ${messages.map((m) => agentMessageHtml(m, app)).join('')}
          ${busy ? `<div class="dfw-agent-msg is-assistant is-live" data-agent-live data-message-id="__live__">
            <div class="dfw-agent-msg-meta"><span class="dfw-agent-avatar assistant" aria-hidden="true">${ic('sparkles', '', 13)}</span><span class="dfw-agent-author">Agent</span><time data-agent-live-status>正在生成…</time></div>
            <div class="dfw-agent-bubble"><div class="dfw-agent-livebody" data-ui="agent-live-body">${liveHtml}</div></div>
          </div>` : ''}
          ${ag.error ? `<div class="dfw-agent-error" role="alert">${ic('alert', '', 14)} <span>${esc(ag.error)}</span></div>` : ''}
          ${!busy ? renderAgentApply(app, ag) : ''}
        </div>
      </div>
      <footer class="dfw-agent-composer">
        <div class="dfw-agent-composerinner">
          ${busyAvailable ? `<div class="dfw-agent-suggestions" aria-label="建议问题">${suggestions.map((s) => `<button type="button" class="dfw-agent-sug" data-action="agent-suggest" data-text="${esc(s)}">${ic('sparkles', '', 11)} <span>${esc(s)}</span></button>`).join('')}</div>` : ''}
          ${!available ? `<div class="dfw-agent-unavailable">${ic('alert', '', 14)} <span>${esc(ag.unavailable || 'Agent 运行时尚未就绪。请刷新页面；或使用「在主对话继续」在 DSH 主对话中打开分析。')}</span></div>` : ''}
          <div class="dfw-agent-composerbox${busy ? ' is-busy' : ''}">
            <textarea class="dfw-agent-input" data-ui="agent-input" rows="2" placeholder="${esc(available ? info.placeholder : 'Agent 运行时就绪后可在这里提问…')}" aria-label="向 Agent 提问" ${available ? '' : 'disabled'}>${esc(input)}</textarea>
            <div class="dfw-agent-composerbar">
              <div class="dfw-agent-composeactions">
                ${sessionId ? `<button type="button" class="dfw-agent-ghostbtn dfw-agent-continue" data-action="agent-continue" title="把当前页面 Agent 对话交给当前主对话，并发送一条交接消息继续分析" ${(busy || ag.handoffBusy) ? 'disabled' : ''}>${ic('external', '', 13)} <span>${ag.handoffBusy ? '正在交给主对话…' : '在主对话继续'}</span></button>` : ''}
                ${busy ? `<button type="button" class="dfw-agent-iconbtn dfw-agent-stop" data-action="agent-stop" aria-label="停止生成" title="停止生成">${ic('stop', '', 15)}</button>` : `<button type="button" class="dfw-agent-iconbtn dfw-agent-send" data-action="agent-send" aria-label="发送消息" title="发送（Ctrl + Enter）" ${sendDisabled ? 'disabled' : ''}>${ic('arrowUp', '', 16)}</button>`}
              </div>
            </div>
          </div>
          <div class="dfw-agent-composerfoot">
            <span class="dfw-agent-keyhint">${busy ? `${ic('info', '', 12)} 正在生成，可点停止取消本轮` : 'Enter 换行 · Ctrl + Enter 发送'}</span>
            <span class="dfw-agent-readonly">${ic('shield', '', 12)} <span>只读分析；不会自动改台账、写结论或提交/取消服务器作业</span></span>
          </div>
        </div>
      </footer>
    </aside>
  </div>`;
}

/* ---------------------------------------------------------------------- prompt */

function agentPromptTaskLine(app, t) {
  const j = t.job || {};
  const a = t.analysis || {};
  const p = t.prediction || {};
  const ph = phaseInfo(t, app.now);
  const pi = predictionInfo(t);
  const target = targetForceOf(t);
  const staticTask = a.kind === 'static' || j.calcKind === 'static';
  const project = (app.state.projects || []).find((x) => x.id === t.projectId)?.name || t.projectId || '未归属';
  const parts = [
    `[${t.id}] ${j.name || '未命名作业'}（项目：${project}）`,
    `状态 ${t.lifecycle?.status || '—'} / ${ph.label || '—'}`,
    `阶段 ${j.stage || '—'} · ${j.partition || '—'} ${j.cores || '—'}c · ${j.nodes || '—'}`,
  ];
  if (staticTask) {
    parts.push(`静态 SCF ${a.scfSteps || 0}${a.scfStepLimit ? `/${a.scfStepLimit}` : ''} 步（SCF 收敛=${a.scfConverged ? '是' : '否'}），无离子步 ETA`);
  } else {
    parts.push(`maxF ${fmtForce(a.maxF)} eV/Å${target !== null ? `（阈值 ${fmtForce(target)}）` : ''} · 离子步 ${a.ionicSteps || 0}${a.scfStepLimit ? ` · 当前 SCF ${a.scfSteps || 0}/${a.scfStepLimit}` : ''}${a.scfConverged ? '（SCF 收敛）' : ''} · maxF 达标=${a.forceReached === true ? '是' : '否'} · OUTCAR 收敛=${a.outcarConverged ? '是' : '否'}`);
    parts.push(pi.key === 'estimated' ? `ETA ${fmtWhen(pi.etaMs, app.now)}（${fmtRelative(pi.etaMs, app.now)}，${pi.label}，置信 ${p.confidence || '—'}，约 ${p.stepsRemaining ?? '?'} 步）` : `ETA：${predictLabelShort(pi)}${p.note ? `（${p.note}）` : ''}`);
  }
  if (j.startAtMs) parts.push(`开始 ${fmtDateTime(j.startAtMs)}`);
  if (j.endAtMs) parts.push(`时限上界 ${fmtDateTime(j.endAtMs)}（${fmtRelative(j.endAtMs, app.now)}）`);
  return `- ${parts.join('；')}`;
}

function agentPromptTaskDetail(app, t) {
  const j = t.job || {};
  const a = t.analysis || {};
  const p = t.prediction || {};
  const incar = j.incar || {};
  const lines = [agentPromptTaskLine(app, t)];
  lines.push(`  - 体系：${(j.elements || []).join('') || '—'}${j.natoms ? `，共 ${j.natoms} 原子（自由 ${j.freeAtoms ?? '?'} / 固定 ${j.fixedAtoms ?? '?'}）` : ''}；K 点 ${j.kpoints || '—'}；ENCUT ${incar.encut ?? '—'} eV；EDIFF ${incar.ediff ?? '—'}；EDIFFG ${incar.ediffg ?? '—'}；NSW ${incar.nsw ?? '—'}；IBRION ${incar.ibrion ?? '—'}；NELM ${incar.nelm ?? '—'}；ISPIN ${incar.ispin ?? '—'}；LDAU ${incar.ldau ?? '—'}`);
  lines.push(`  - 原始收敛字段：outcarConverged=${a.outcarConverged}；scfConverged=${a.scfConverged}；forceReached=${a.forceReached}；phase=${a.phase || '—'}；SCF 步数=${a.scfSteps ?? '—'} / 上限 ${a.scfStepLimit ?? '—'}；lastScfDelta=${j.lastScfDelta ?? '—'}`);
  if (p && Object.keys(p).length) lines.push(`  - 预测对象：status=${p.status}；applicable=${p.applicable}；confidence=${p.confidence}；targetForce=${p.targetForce ?? '—'}；stepsRemaining=${p.stepsRemaining ?? '—'}；secondsPerStep=${p.secondsPerStep ?? '—'}；r2=${p.r2 ?? '—'}；usedPoints=${p.usedPoints ?? '—'}；note=${p.note || '—'}`);
  if ((j.ionicSteps || []).length) {
    lines.push(`  - 最近离子步（step: maxF / E0）：${j.ionicSteps.slice(-8).map((x) => `${x.step}: ${x.maxF} / ${x.e0 ?? '—'}`).join('；')}`);
  }
  if (Array.isArray(j.scfSteps) && j.scfSteps.length) {
    lines.push(`  - 最近 SCF（iter: E / dE）：${j.scfSteps.slice(-6).map((x) => `${x.iter}: ${x.e ?? '—'} / ${x.de ?? x.dE ?? '—'}`).join('；')}`);
  }
  if (j.issue) lines.push(`  - 采集标记：${j.issue}`);
  return lines.join('\n');
}

function agentPromptContext(app, info) {
  const { state } = app;
  const server = state.server || {};
  const usage = server.usage || {};
  const ns = usage.nodeSummary || {};
  const running = (state.tasks || []).filter((t) => t.lifecycle?.status === 'running');
  const projects = state.projects || [];
  const projectName = (id) => projects.find((p) => p.id === id)?.name || id || '未归属';
  const lines = [];
  lines.push('【页面上下文】');
  lines.push(`- 当前页面时间：${fmtDateTime(app.now)}。服务器最近成功同步：${server.lastSyncAt ? `${fmtDateTime(agentTime(server.lastSyncAt))}（${fmtRelative(agentTime(server.lastSyncAt), app.now)}）` : '尚无'}；SSH ${server.connected ? '已连接' : '未确认'}；${server.lastError ? `最近错误：${server.lastError}` : '无同步错误'}。`);
  lines.push(`- 服务器：${server.host || 'HPC'}（别名 ${server.alias || '—'}）；预算占用 ${usage.cpusUsed ?? '—'} / ${usage.quotaCap || state.settings?.quotaCap || 280} c；运行 ${usage.runningJobs ?? running.length} 个作业；空闲 ${usage.freeCpus ?? '—'} c；物理空闲 CPU ${ns.cpusIdle ?? usage.clusterIdleCpus ?? '—'} c（节点 ${ns.nodesIdle ?? '—'} 空闲 / ${ns.nodesTotal ?? '—'} 总计 / ${ns.nodesDown ?? '—'} 离线）。`);
  lines.push(`- 项目：${projects.map((p) => `${p.id}=${p.name}${p.status === 'archived' ? '（已归档）' : ''}`).join('；') || '无'}。`);
  if (server.nextWindow?.whenMs) {
    const nw = server.nextWindow;
    lines.push(`- 下次投递窗口：${nw.label || ''} ${fmtDateTime(nw.whenMs)}（${fmtRelative(nw.whenMs, app.now)}），置信 ${nw.confidence || '—'}，触发来源 ${(nw.sourceJobNames || []).join('、') || '—'}；${nw.note || ''}`);
  } else lines.push('- 下次投递窗口：暂无估算。');
  const releases = [...(server.nextWindows?.releases || [])].sort((a, b) => a.atMs - b.atMs);
  if (releases.length) {
    lines.push(`- 可能的释放顺序（按时间）：${releases.slice(0, 10).map((r) => `${r.name || r.jobId} ${r.cores}c @ ${fmtWhen(r.atMs, app.now)}（${r.source === 'walltime' ? '时限上界' : '预测'}，${r.confidence}）`).join('；')}。`);
  }
  lines.push('');
  lines.push('【正在运行的作业（服务器运行项目台账）】');
  if (running.length) {
    for (const t of running) lines.push(agentPromptTaskLine(app, t));
  } else lines.push('- 当前没有运行中的作业。');
  const pendingTasks = (state.tasks || []).filter((t) => t.lifecycle?.status === 'pending');
  if (pendingTasks.length) lines.push(`- 另有 ${pendingTasks.length} 个 PENDING 任务：${pendingTasks.map((t) => `${t.id} ${t.job?.name || ''}`).join('；')}`);
  const pendingPlans = (state.plans || []).filter((p) => (p.status || 'pending') === 'pending');
  lines.push('');
  lines.push('【待投递队列（人工计划，尚未提交）】');
  if (pendingPlans.length) {
    for (const p of pendingPlans) lines.push(`- ${p.id}「${p.title || '未命名'}」· 项目 ${projectName(p.projectId)} · ${p.cores || 28}c${p.binpack ? ' · 可并排投递' : ''} · 考虑窗口 ${p.windowCores || '—'}c · 备注 ${shortText(p.notes || '—', 120)}`);
  } else lines.push('- 当前队列为空。');
  const activeConclusions = (state.conclusions || []).filter((c) => c.status === 'active');
  const recentConclusions = [...activeConclusions].sort((a, b) => agentTime(b.updatedAt || b.createdAt) - agentTime(a.updatedAt || a.createdAt));
  lines.push('');
  lines.push('【结论台账（活跃）】');
  if (recentConclusions.length) {
    for (const c of recentConclusions.slice(0, 10)) lines.push(`- ${c.id}「${c.title}」· ${dfwConfidenceMeta(c.confidence).label}置信 · 项目 ${projectName(c.projectId)} · 证据作业 ${(c.evidenceJobIds || []).join('、') || '无'} · 摘要 ${shortText(c.summary || '', 420)}`);
  } else lines.push('- 目前尚无结论。');
  const openMemos = (state.memos || []).filter((m) => !m.done);
  lines.push('');
  lines.push('【未完成备忘】');
  if (openMemos.length) {
    for (const m of openMemos.slice(0, 10)) lines.push(`- ${m.id}「${m.title}」· 项目 ${projectName(m.projectId)} · ${shortText(m.body || '', 160)}`);
  } else lines.push('- 当前没有未完成备忘。');
  lines.push('');
  lines.push('【调度状态快照（服务器 ACCELERATION_STATE.json，可能滞后于 squeue）】');
  const snap = server.stateSnapshot || {};
  lines.push(`- phase=${snap.phase || '—'}；workflow=${snap.workflow || '—'}；updatedAt=${snap.updatedAt || '—'}`);
  if ((server.priorityOrder || []).length) lines.push(`- 优先级：${server.priorityOrder.map((p) => `P${p.priority ?? '?'} ${p.action || ''}`).join('；')}`);
  if (server.nextRequiredAction) lines.push(`- 旧调度提示原文（仅供理解批次意图，不是实时队列）：${shortText(server.nextRequiredAction, 900)}`);
  lines.push('');
  lines.push('【当前分析焦点】');
  if (info.type === 'task') {
    const t = (state.tasks || []).find((x) => x.id === info.id);
    if (t) {
      lines.push(agentPromptTaskDetail(app, t));
      const links = (state.conclusions || []).filter((c) => (c.evidenceJobIds || []).includes(t.id));
      lines.push(links.length ? `  - 已关联结论：${links.map((c) => `${c.id}「${c.title}」(${dfwConfidenceMeta(c.confidence).label})`).join('；')}` : '  - 目前没有结论引用这个作业作为证据。');
      const plans = pendingPlans.filter((p) => p.projectId === t.projectId);
      if (plans.length) lines.push(`  - 同项目待投递计划：${plans.map((p) => `${p.id} ${p.title} ${p.cores}c`).join('；')}`);
    } else lines.push(`- 未找到任务 ${info.id}，可能已被移除或尚未同步。`);
  } else if (info.type === 'conclusion') {
    const c = (state.conclusions || []).find((x) => x.id === info.id);
    if (c) {
      lines.push(`- ${c.id}「${c.title}」状态=${c.status}；置信度=${c.confidence}（${dfwConfidenceMeta(c.confidence).label}）；项目=${projectName(c.projectId)}；课题=${c.topic || '—'}；标签=${(c.tags || []).join('、') || '无'}；证据作业=${(c.evidenceJobIds || []).join('、') || '无'}；最后更新=${c.updatedAt || '—'}`);
      lines.push(`- 结论摘要原文：\n${c.summary || '（空）'}`);
      for (const eid of c.evidenceJobIds || []) {
        const t = (state.tasks || []).find((x) => x.id === eid);
        if (t) lines.push(agentPromptTaskDetail(app, t));
        else lines.push(`- 证据作业 ${eid} 当前不在任务台账中（可能已清除或未同步）。`);
      }
    } else lines.push(`- 未找到结论 ${info.id}。`);
  } else if (info.type === 'memo') {
    const m = (state.memos || []).find((x) => x.id === info.id);
    if (m) lines.push(`- ${m.id}「${m.title}」状态=${m.done ? '已完成' : '未完成'}；项目=${projectName(m.projectId)}；标签=${(m.tags || []).join('、') || '无'}；创建=${m.createdAt || '—'}；更新=${m.updatedAt || '—'}\n- 正文：\n${m.body || '（空）'}`);
    else lines.push(`- 未找到备忘 ${info.id}。`);
  } else {
    lines.push('- 综合分析：没有单一焦点记录；优先围绕正在运行的项目、收敛风险、投递窗口以及活跃结论/未完成备忘给出判断。');
  }
  return lines.join('\n');
}

function buildAgentPrompt(app, context, userText) {
  const info = agentContextInfo(app, context);
  const focus = context?.type === 'conclusion' ? '请特别评估当前结论的证据充分性、表述严谨性和置信度；如合适，给出可以直接替换原摘要的版本（保留适用条件与不确定性）。' : context?.type === 'task' ? '请特别区分观测到的收敛量、启发式 ETA 与 Slurm 时限上界；不要仅凭 ETA 断言一定会完成。' : context?.type === 'memo' ? '请把建议落到当前项目与计算进展上，避免空泛。' : '';
  return `你是「轻量 DFT 研究台」页面内的分析助手。你现在在一个独立的 DSH 会话里，由用户在页面抽屉中提问。请只进行基于以下台账的分析与写作，不要调用工具、不要读写文件或服务器、不要声称执行了任何命令。

【严格边界】
- 你看到的是页面最近一次同步的快照，不是实时 Slurm。不要编造未提供的数值、作业状态、结构或文献事实；信息不足时明确说明你还需要什么数据。
- OUTCAR/OSZICAR 直接观测值、ETA 启发式预测、Slurm 时限上界是不同证据级别；静态 SCF 不做离子步 ETA 外推。请明确区分。
- 你只能提出分析和建议，不能声称已提交/取消作业、已修改结论、备忘或任何台账。若写出 sbatch/scancel 命令，必须标注「建议命令，尚未执行，需用户确认」。
- 结论的修改必须由用户在本页「结论详情」中人工审阅并保存；不要假装已经保存。

【回答方式】
- 用中文回答。先给结论，再给关键证据与风险，最后给下一步可执行建议。不要复述整份上下文，只引用与问题相关的数字。
- 可以为“带入结论台账”给出可直接阅读的摘要段落；不要输出 JSON，不要用角色扮演或假装收到系统消息。
${focus ? `- ${focus}\n` : ''}
${agentPromptContext(app, info)}

【用户问题】
${userText}`;
}

/* ---------------------------------------------------------------------- runtime */

function normalizeModelCatalog(value) {
  const v = value && typeof value === 'object' ? value : {};
  const groups = [];
  for (const g of (Array.isArray(v.groups) ? v.groups : [])) {
    if (!g || typeof g !== 'object') continue;
    const models = [];
    for (const m of (Array.isArray(g.models) ? g.models : [])) {
      if (!m || typeof m !== 'object' || m.id === undefined || m.id === null || m.id === '') continue;
      const rawEfforts = m.reasoning && Array.isArray(m.reasoning.efforts) ? m.reasoning.efforts : [];
      const efforts = [];
      for (const e of rawEfforts) {
        if (!e || e.id === undefined || e.id === null || e.id === '') continue;
        efforts.push({ id: String(e.id), name: String(e.name || e.id) });
      }
      const reasoning = efforts.length ? {
        efforts,
        ...(m.reasoning.defaultEffort !== undefined && m.reasoning.defaultEffort !== null && m.reasoning.defaultEffort !== ''
          ? { defaultEffort: String(m.reasoning.defaultEffort) } : {}),
      } : null;
      models.push({ id: String(m.id), name: String(m.name || m.id), reasoning });
    }
    if (models.length) groups.push({ id: String(g.id !== undefined && g.id !== null ? g.id : ''), name: String(g.name || g.label || g.id || ''), models });
  }
  const d = normalizeModelSelection(v.default);
  const failures = Array.isArray(v.failures) ? v.failures.map((f) => ({
    label: String(f?.name || f?.provider || f?.id || '模型来源'),
    message: String(f?.message || f?.error || '加载失败'),
  })) : [];
  return { groups, default: d, failures };
}

function readBindingSelection(binding) {
  try {
    const face = binding && binding.session && binding.session.projections
      ? binding.session.projections.faceOf('modelSelection') : null;
    const snap = face && typeof face.getSnapshot === 'function' ? face.getSnapshot() : null;
    const next = snap && typeof snap === 'object' ? (snap.next || (snap.value && snap.value.next)) : null;
    return normalizeModelSelection(next);
  } catch (_) {
    return null;
  }
}

function createDftAgentRuntime(getCtx) {
  let current = null;
  let busy = false;
  let active = null;
  let modelCache = { at: 0, value: null };
  let modelInflight = null;

  function resolveServices() {
    const ctx = typeof getCtx === 'function' ? getCtx() : getCtx;
    if (!ctx) throw new Error('当前页面没有拿到 DSH 客户端上下文');
    const sessions = ctx.sessions || ctx.get?.('sessions');
    const remote = ctx.remote || ctx.get?.('remote');
    const remoteSession = remote?.session || ctx.get?.('remote.session') || ctx.get?.('remote')?.session;
    const remoteModels = remote?.models || ctx.get?.('remote.models') || ctx.get?.('remote')?.models;
    return { sessions, remote, remoteSession, remoteModels };
  }

  /**
   * Load the host's model catalog (`ctx.remote.models.catalog()`).
   * Returns the normalized groups/default/failures; failures are reported, never hidden.
   * Requires the page template to inject `remote.models` (plus remote.session).
   */
  async function loadModels(force) {
    const { remoteModels } = resolveServices();
    if (!remoteModels || typeof remoteModels.catalog !== 'function') {
      return { ok: false, error: 'DSH 模型目录服务不可用（模板需要注入 remote.models）' };
    }
    if (!force && modelCache.value && Date.now() - modelCache.at < 60000) return { ok: true, ...modelCache.value };
    if (!force && modelInflight) return modelInflight;
    const run = (async () => {
      let res;
      try { res = await remoteModels.catalog(); } catch (e) { return { ok: false, error: String(e?.message || e) }; }
      if (!res || res.ok !== true) return { ok: false, error: res?.error?.message || 'DSH 没有返回模型目录' };
      const value = normalizeModelCatalog(res.value);
      modelCache = { at: Date.now(), value };
      return { ok: true, ...value };
    })();
    if (force) return run;
    modelInflight = run;
    try { return await run; } finally { if (modelInflight === run) modelInflight = null; }
  }

  /**
   * Read the durable `modelSelection` projection of an existing thread's session
   * (without creating a session, and without disturbing `current`).
   */
  async function readThreadModel(thread) {
    try {
      if (!thread) return { ok: true, selection: null };
      if (current && current.threadId === thread.id && current.binding) {
        return { ok: true, selection: readBindingSelection(current.binding) };
      }
      if (!thread.sessionId) return { ok: true, selection: null };
      const { sessions } = resolveServices();
      if (!sessions || typeof sessions.retain !== 'function') return { ok: false, error: 'DSH sessions 服务不可用' };
      let ref = null;
      try {
        ref = sessions.retain(thread.sessionId, { source: 'dftBenchPage' });
        const binding = await ref.ready;
        return { ok: true, selection: readBindingSelection(binding) };
      } finally {
        try { ref?.release?.(); } catch (_) { /* ignore */ }
      }
    } catch (e) {
      return { ok: false, error: String(e?.message || e) };
    }
  }

  async function applySelection(cur, selection) {
    const { remoteSession } = resolveServices();
    if (!remoteSession || typeof remoteSession.selectModel !== 'function') {
      return { ok: false, error: 'DSH remote.session.selectModel 不可用' };
    }
    const args = { sessionId: cur.sid, provider: selection.provider, model: selection.model };
    if (selection.reasoningEffort !== undefined) args.reasoningEffort = selection.reasoningEffort;
    let res;
    try { res = await remoteSession.selectModel(args); } catch (e) { return { ok: false, error: String(e?.message || e) }; }
    if (!res || res.ok !== true) return { ok: false, error: res?.error?.message || 'DSH 拒绝了模型切换' };
    const selected = normalizeModelSelection(res.value && res.value.selected);
    return { ok: true, selected: selected || selection };
  }

  /**
   * Change the model / reasoning effort of the thread's DSH session now.
   * A thread that has not created its DSH session yet defers the choice to `ask`.
   */
  async function selectModel(thread, selection) {
    const wanted = normalizeModelSelection(selection);
    if (!wanted) return { ok: false, error: '无效的模型选择' };
    if (!thread || !thread.sessionId) return { ok: true, deferred: true, selected: wanted };
    try {
      const cur = await ensure(thread);
      const effective = readBindingSelection(cur.binding);
      if (effective && agentSameSelection(wanted, effective)) return { ok: true, selected: effective };
      return await applySelection(cur, wanted);
    } catch (e) {
      return { ok: false, error: String(e?.message || e) };
    }
  }

  async function ensure(thread, onSession) {
    const { sessions } = resolveServices();
    if (!sessions || typeof sessions.create !== 'function') throw new Error('DSH sessions 服务不可用');
    const threadId = thread?.id || '__adhoc__';
    if (current && current.threadId === threadId && current.binding) return current;
    if (current) {
      try { current.ref?.release?.(); } catch (_) { /* ignore */ }
      current = null;
    }
    let sid = thread?.sessionId || null;
    if (!sid) {
      sid = await sessions.create({});
      if (typeof onSession === 'function') {
        try { await onSession(sid); } catch (_) { /* the chat can still continue; persistence retried next turn */ }
      }
    }
    const ref = sessions.retain(sid, { source: 'dftBenchPage' });
    try {
      const binding = await ref.ready;
      current = { threadId, sid, ref, binding };
      return current;
    } catch (e) {
      try { ref.release?.(); } catch (_) { /* ignore */ }
      throw e;
    }
  }

  async function ask(thread, prompt, opts = {}) {
    if (busy) return { ok: false, error: '上一轮分析还在进行中，请稍候或先停止。', text: '', sessionId: current?.sid || null };
    busy = true;
    let ac = null;
    let binding = null;
    let sid = null;
    try {
      const { remoteSession } = resolveServices();
      if (!remoteSession || typeof remoteSession.follow !== 'function') throw new Error('DSH remote.session 服务不可用');
      const cur = await ensure(thread, opts.onSession);
      binding = cur.binding;
      sid = cur.sid;
      const session = binding.session;
      if (!session || typeof session.prompt !== 'function') throw new Error('DSH session 不能发送消息');
      ac = new AbortController();
      active = { session, ac, cancelRequested: false };
      let baseline = -1;
      let turn;
      let finalText = '';
      let liveText = '';
      let reason;
      let snapResolved = false;
      let snapResolve;
      const snapPromise = new Promise((resolve) => { snapResolve = resolve; });
      const resolveSnap = () => { if (!snapResolved) { snapResolved = true; snapResolve(); } };
      const loop = (async () => {
        try {
          for await (const frame of remoteSession.follow({
            address: { kind: 'session', sessionId: sid }, activate: true, assistantStream: true,
          }, ac.signal)) {
            if (frame.type === 'snapshot') {
              baseline = Number.isFinite(frame.cursor) ? frame.cursor : -1;
              resolveSnap();
              continue;
            }
            if (frame.type === 'assistant-stream') {
              const f = frame.frame || {};
              const ch = f.chunk;
              if (f.type === 'start') liveText = '';
              else if (f.type === 'chunk' && ch && ch.type === 'text-delta' && typeof ch.text === 'string') {
                liveText += ch.text;
                try { opts.onDelta?.(liveText); } catch (_) { /* UI only */ }
              }
              continue;
            }
            if (frame.type !== 'event') continue;
            const ev = frame.event || {};
            if (Number.isFinite(ev.seq) && ev.seq <= baseline) continue;
            if (ev.type === 'turn/start') {
              turn = ev.data?.turn;
              // Do not clear liveText here. The stream may deliver its first
              // text delta BEFORE the turn/start event (the QA mock does this,
              // and real transports do not guarantee event/delta ordering).
              // Wiping it made the live bubble briefly shrink from chunk 1 back
              // to chunk 2 only. A new `ask()` starts with liveText = '' already.
            } else if (ev.type === 'assistant/message') {
              const evTurn = ev.data?.turn;
              if (turn === undefined || evTurn === turn) {
                const blocks = ev.data?.message?.content || [];
                const t = Array.isArray(blocks) ? blocks.filter((b) => b && b.type === 'text').map((b) => b.text || '').join('') : '';
                if (t.trim()) finalText = t;
              }
            } else if (ev.type === 'turn/end') {
              const evTurn = ev.data?.turn;
              if (turn === undefined || evTurn === undefined || evTurn === turn) {
                reason = ev.data?.reason || { kind: 'unknown' };
                return;
              }
            }
          }
          if (!reason) reason = { kind: 'stream-ended' };
        } catch (e) {
          if (!reason) reason = (e?.name === 'AbortError') ? { kind: 'stream-aborted' } : { kind: 'transport-error', error: e };
        } finally {
          resolveSnap();
          try { ac.abort(); } catch (_) { /* ignore */ }
        }
      })();
      await Promise.race([snapPromise, new Promise((_, reject) => setTimeout(() => reject(new Error('等待 DSH 会话事件流超时，请稍后重试')), 15000))]);
      if (opts.signal?.aborted || active?.cancelRequested) {
        try { ac.abort(); } catch (_) { /* ignore */ }
        await loop.catch(() => {});
        return { ok: false, aborted: true, error: '已取消', text: finalText || liveText || '', sessionId: sid };
      }
      /* Apply the composer's chosen model before the first prompt so a new session
         (and a resumed one whose choice was not yet applied) uses exactly what the user picked. */
      if (opts.model) {
        const wanted = normalizeModelSelection(opts.model);
        if (wanted) {
          const effective = readBindingSelection(binding);
          if (!(effective && agentSameSelection(wanted, effective))) {
            const applied = await applySelection(cur, wanted);
            if (!applied.ok) {
              try { ac.abort(); } catch (_) { /* ignore */ }
              await loop.catch(() => {});
              return { ok: false, error: `模型切换失败：${applied.error || 'DSH 未接受该选择'}`, text: '', sessionId: sid };
            }
          }
        }
      }
      let res;
      try {
        res = await session.prompt([{ type: 'text', text: prompt }], 'queue');
      } catch (e) {
        try { ac.abort(); } catch (_) { /* ignore */ }
        await loop.catch(() => {});
        return { ok: false, error: String(e?.message || e), text: '', sessionId: sid };
      }
      if (!res || res.ok !== true) {
        try { ac.abort(); } catch (_) { /* ignore */ }
        await loop.catch(() => {});
        return { ok: false, error: res?.error?.message || 'DSH 未接受这条消息', text: '', sessionId: sid };
      }
      await loop;
      const text = finalText || liveText || '';
      if (text) { try { opts.onDelta?.(text); } catch (_) { /* ignore */ } }
      const kind = reason?.kind;
      if (kind === 'completed') return { ok: true, text, sessionId: sid };
      if (kind === 'aborted' || kind === 'cancelled') return { ok: false, aborted: true, text, error: '已取消本轮分析', sessionId: sid };
      if (kind === 'error') return { ok: false, text, error: reason.error?.message || 'Agent 运行失败', sessionId: sid };
      if (kind === 'blocked') return { ok: false, text, error: '请求被安全策略阻止', sessionId: sid };
      if (kind === 'max-tokens') return { ok: false, text, error: '回复达到最大 token 限制', sessionId: sid };
      if (kind === 'interrupted') return { ok: false, text, error: 'Agent 运行被中断', sessionId: sid };
      if (kind === 'stream-ended' || kind === 'stream-aborted') return { ok: false, text, error: text ? '事件流提前结束，回复可能不完整' : '事件流提前结束，请检查会话或重试', sessionId: sid };
      if (kind === 'transport-error') return { ok: false, text, error: reason.error?.message || '与 DSH 的事件流连接中断', sessionId: sid };
      return { ok: false, text, error: 'Agent 未正常结束，请重试', sessionId: sid };
    } catch (e) {
      if (ac) { try { ac.abort(); } catch (_) { /* ignore */ } }
      return { ok: false, error: String(e?.message || e), text: '', sessionId: sid };
    } finally {
      busy = false;
      active = null;
    }
  }

  function abort() {
    if (!active || active.cancelRequested) return;
    active.cancelRequested = true;
    try { active.session.cancel().catch(() => {}); } catch (_) { /* ignore */ }
  }

  function dispose() {
    if (active) {
      active.cancelRequested = true;
      try { active.session.cancel().catch(() => {}); } catch (_) { /* ignore */ }
      try { active.ac?.abort(); } catch (_) { /* ignore */ }
      active = null;
    }
    if (current) {
      try { current.ref?.release?.(); } catch (_) { /* ignore */ }
      current = null;
    }
    busy = false;
  }

  return { ask, abort, dispose, ensure, loadModels, readThreadModel, selectModel, get busy() { return busy; }, get sessionId() { return current?.sid || null; } };
}
