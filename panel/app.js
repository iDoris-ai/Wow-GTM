// GTM 工作组面板。原生 JS，无构建。所有数据一律用 textContent 写入，不拼 HTML。

const STATUS_TEXT = { todo: '未开始', doing: '进行中', done: '完成' };
const RUN_TEXT = { queued: '排队中', running: '运行中', ok: '完成', error: '出错' };
const STAGES = [
  ['new', '新'], ['drafted', '已起草'], ['sent', '已发送'], ['replied', '已回复'],
  ['interested', '有兴趣'], ['closed', '成交'], ['dropped', '放弃'],
];
const BLOCKERS = [
  ['', '—'], ['no-reply', '没回音'], ['unclear', '没看懂'], ['no-need', '不需要'],
  ['price-timing', '价格或时机'], ['interested', '有兴趣'],
];
const STEP_OUTPUTS = {
  message: [['icp.md', '客户画像'], ['offer.md', '报价单'], ['site/index.html', '官网'], ['site/about.html', '自我介绍页']],
};

let state = null;
const ui = {
  openInputs: new Set(), // "role.action" 已展开输入框
  inputs: {}, // "role.action" → 输入草稿
  expanded: new Set(), // 展开的审批项 id
  drafts: {}, // 审批项 id → 编辑中的正文
  openRun: null,
  chat: { role: null, sessions: {}, logs: {}, busy: false },
};
const sigs = {};

// ---------- 小工具 ----------
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k === 'value' || typeof v === 'boolean') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

function safeHref(u) {
  try {
    const url = new URL(u);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

function fileHref(rel) {
  const clean = String(rel).replace(/^\.?\/?data\//, '');
  return '/files/' + clean.split('/').map(encodeURIComponent).join('/');
}

function fmtTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return isNaN(d) ? '' : d.toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function toast(msg, isError = false) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'toast' + (isError ? ' error' : '');
  el.hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (el.hidden = true), isError ? 6000 : 3000);
}

async function api(path, body) {
  const opts = body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
  const res = await fetch(path, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

// 只在数据变了且用户没在该区域输入时重画，避免打断编辑。
function renderSection(id, sig, fn) {
  const root = document.getElementById(id);
  if (sigs[id] === sig) return;
  if (root.contains(document.activeElement) && document.activeElement !== document.body &&
      /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
  sigs[id] = sig;
  fn(root);
}
function forceRender() {
  for (const k of Object.keys(sigs)) delete sigs[k];
  render();
}

// ---------- 渲染 ----------
function lastRun(roleId, actionId) {
  return state.runs.find((r) => r.role === roleId && (!actionId || r.action === actionId));
}

function renderStages(root) {
  root.replaceChildren(
    ...state.steps.map((step) => {
      const role = state.roles.find((r) => r.id === step.role);
      const status = state.stepStatus[step.id] ?? 'todo';
      const last = role && lastRun(role.id);
      const outputs = STEP_OUTPUTS[step.id] ?? [];
      return h('article', { class: `stage status-${status}` },
        h('header', {},
          h('div', { class: 'stage-title' },
            h('h2', {}, step.name),
            h('span', { class: `chip ${status}` }, STATUS_TEXT[status] ?? status)),
          h('p', { class: 'desc' }, step.desc ?? ''),
          role && h('p', { class: 'owner' }, '负责：', h('b', {}, role.name), ` · ${role.title}`),
          last && h('p', { class: 'last-run' }, '最近一次：', `${actionLabel(last.role, last.action)} `,
            h('span', { class: `run-status ${last.status}` }, RUN_TEXT[last.status] ?? last.status), ` ${fmtTime(last.endedAt || last.startedAt)}`)),
        role && h('div', { class: 'actions' }, ...role.actions.map((a) => renderAction(role, a))),
        outputs.length > 0 && h('p', { class: 'outputs' }, '产出：', ...outputs.map(([p, label]) =>
          h('a', { href: fileHref(p), target: '_blank', rel: 'noopener' }, label))),
        role && h('button', { type: 'button', class: 'chat-btn', onclick: () => openChat(role.id) }, `和 ${role.name} 聊`));
    }));
}

function actionLabel(roleId, actionId) {
  const role = state?.roles.find((r) => r.id === roleId);
  return role?.actions.find((a) => a.id === actionId)?.label ?? `${roleId}.${actionId}`;
}

function renderAction(role, action) {
  const key = `${role.id}.${action.id}`;
  const last = lastRun(role.id, action.id);
  const busy = last && (last.status === 'running' || last.status === 'queued');
  let approvedCount = 0;
  if (action.needsApproval) {
    approvedCount = state.approvals.filter((x) => x.role === role.id && x.action === action.id && x.status === 'approved').length;
  }
  const disabled = busy || (action.needsApproval && approvedCount === 0);
  const label = action.needsApproval ? `${action.label}（已批准 ${approvedCount}）` : action.label;
  const statusDot = last ? h('span', { class: `dot ${last.status}`, title: `${RUN_TEXT[last.status] ?? last.status} ${fmtTime(last.endedAt || last.startedAt)}` }) : null;

  if (!action.input) {
    return h('div', { class: 'action' },
      h('button', { type: 'button', disabled, onclick: () => runAction(role.id, action.id, '') }, statusDot, label));
  }
  const open = ui.openInputs.has(key);
  return h('div', { class: 'action' },
    h('button', { type: 'button', class: open ? 'open' : '', onclick: () => {
      open ? ui.openInputs.delete(key) : ui.openInputs.add(key);
      forceRender();
    } }, statusDot, label, open ? ' ▴' : ' ▾'),
    open && h('form', { class: 'action-input', onsubmit: (e) => {
      e.preventDefault();
      const v = ui.inputs[key] ?? '';
      if (!v.trim()) return toast('先填输入', true);
      runAction(role.id, action.id, v).then((ok) => {
        if (ok) {
          ui.inputs[key] = '';
          ui.openInputs.delete(key);
          forceRender();
        }
      });
    } },
      h('textarea', { rows: 3, placeholder: action.input, value: ui.inputs[key] ?? '', oninput: (e) => (ui.inputs[key] = e.target.value) }),
      h('button', { type: 'submit', disabled: busy }, '开始')));
}

function renderApprovals(root) {
  const pending = state.approvals.filter((a) => a.status === 'pending');
  document.getElementById('pending-count').textContent = pending.length;
  document.getElementById('approvals-count').textContent = pending.length;
  document.getElementById('pending-badge').classList.toggle('has', pending.length > 0);
  if (pending.length === 0) {
    root.replaceChildren(h('p', { class: 'empty' }, '没有待批准的项。'));
    return;
  }
  root.replaceChildren(...pending.map((a) => {
    const original = a.fileBody ?? a.body ?? '';
    const open = ui.expanded.has(a.id);
    const p = a.payload ?? {};
    return h('div', { class: 'approval' + (open ? ' open' : '') },
      h('button', { type: 'button', class: 'approval-head', onclick: () => {
        open ? ui.expanded.delete(a.id) : ui.expanded.add(a.id);
        forceRender();
      } },
        h('span', { class: 'tag' }, actionLabel(a.role, a.action)),
        h('span', { class: 'title' }, a.title || '(无标题)'),
        h('span', { class: 'meta' }, [p.to && `给 ${p.to}`, fmtTime(a.createdAt)].filter(Boolean).join(' · ')),
        h('span', { class: 'caret' }, open ? '▴' : '▾')),
      open && h('div', { class: 'approval-body' },
        p.subject && h('p', {}, '主题：', h('b', {}, p.subject)),
        a.fileBody != null && a.body && h('p', { class: 'hint' }, '摘要：', a.body),
        h('textarea', { rows: 12, value: ui.drafts[a.id] ?? original, oninput: (e) => (ui.drafts[a.id] = e.target.value) }),
        h('div', { class: 'row' },
          p.file && h('a', { href: fileHref(p.file), target: '_blank', rel: 'noopener' }, '打开草稿文件'),
          h('span', { class: 'spacer' }),
          h('button', { type: 'button', class: 'danger', onclick: () => decide(a.id, 'rejected') }, '拒绝'),
          h('button', { type: 'button', class: 'primary', onclick: () => {
            const edited = ui.drafts[a.id];
            decide(a.id, 'approved', edited !== undefined && edited !== original ? edited : undefined);
          } }, ui.drafts[a.id] !== undefined && ui.drafts[a.id] !== original ? '保存修改并批准' : '批准'))));
  }));
}

function renderLeads(root) {
  document.getElementById('leads-count').textContent = state.leads.length;
  const counts = Object.fromEntries(BLOCKERS.map(([k]) => [k, 0]));
  for (const l of state.leads) counts[l.blocker ?? ''] = (counts[l.blocker ?? ''] ?? 0) + 1;
  document.getElementById('blocker-counts').replaceChildren(
    ...BLOCKERS.filter(([k]) => k).map(([k, label]) => h('span', { class: `blocker-count b-${k}` }, label, h('b', {}, counts[k] ?? 0))),
    h('span', { class: 'blocker-count' }, '未标注', h('b', {}, counts[''] ?? 0)));

  if (state.leads.length === 0) {
    root.replaceChildren(h('tr', {}, h('td', { colspan: 7, class: 'empty' }, '还没有客户。让 Beam 找邮箱，或在下面手动新增。')));
    return;
  }
  const select = (lead, field, options) => h('select', { onchange: (e) => saveLead(lead.id, { [field]: e.target.value }) },
    ...options.map(([v, label]) => h('option', { value: v, selected: (lead[field] ?? (field === 'stage' ? 'new' : '')) === v }, label)));
  const text = (lead, field, placeholder) => h('input', { value: lead[field] ?? '', placeholder,
    onchange: (e) => saveLead(lead.id, { [field]: e.target.value }) });

  root.replaceChildren(...state.leads.map((l) => {
    const site = safeHref(l.url);
    return h('tr', {},
      h('td', {}, h('div', { class: 'company' }, l.company), site && h('a', { href: site, target: '_blank', rel: 'noopener noreferrer', class: 'sub' }, new URL(site).host)),
      h('td', {}, (l.emails ?? []).length === 0 ? h('span', { class: 'muted' }, '未找到') :
        (l.emails ?? []).map((e) => {
          const src = safeHref(e.sourceUrl);
          return h('div', { class: 'email' }, e.address, src && h('a', { href: src, target: '_blank', rel: 'noopener noreferrer', class: 'src', title: src }, '来源'));
        })),
      h('td', {}, text(l, 'channel', '渠道')),
      h('td', {}, select(l, 'stage', STAGES)),
      h('td', {}, select(l, 'blocker', BLOCKERS)),
      h('td', {}, text(l, 'quote', '对方原话')),
      h('td', {}, text(l, 'note', '备注')));
  }));
}

function renderRuns(root) {
  if (state.runs.length === 0) {
    root.replaceChildren(h('p', { class: 'empty' }, '还没有运行过。'));
    return;
  }
  root.replaceChildren(h('ul', { class: 'runs' }, ...state.runs.map((r) => {
    const open = ui.openRun === r.id;
    const role = state.roles.find((x) => x.id === r.role);
    return h('li', { class: open ? 'open' : '' },
      h('button', { type: 'button', class: 'run-head', onclick: () => {
        ui.openRun = open ? null : r.id;
        forceRender();
      } },
        h('span', { class: `run-status ${r.status}` }, RUN_TEXT[r.status] ?? r.status),
        h('span', {}, `${role?.name ?? r.role} · ${actionLabel(r.role, r.action)}`),
        r.input && h('span', { class: 'muted ellipsis' }, r.input),
        h('span', { class: 'spacer' }),
        h('span', { class: 'muted' }, fmtTime(r.startedAt))),
      open && h('pre', { class: 'output' }, r.output || (r.status === 'ok' ? '(无输出)' : '…')));
  })));
}

function render() {
  if (!state) return;
  renderSection('stages', JSON.stringify([state.steps, state.roles, state.stepStatus, state.runs.map((r) => [r.id, r.status]),
    state.approvals.map((a) => [a.id, a.status]), [...ui.openInputs]]), renderStages);
  renderSection('approvals-list', JSON.stringify([state.approvals, [...ui.expanded], state.roles]), renderApprovals);
  renderSection('leads-body', JSON.stringify(state.leads), renderLeads);
  renderSection('runs-list', JSON.stringify([state.runs, ui.openRun]), renderRuns);
}

// ---------- 动作 ----------
async function refresh() {
  try {
    state = await api('/api/state');
    document.getElementById('conn').textContent = `已更新 ${new Date().toLocaleTimeString('zh-CN')}`;
    document.getElementById('conn').classList.remove('bad');
    render();
  } catch (err) {
    document.getElementById('conn').textContent = `连不上服务：${err.message}`;
    document.getElementById('conn').classList.add('bad');
  }
}

async function runAction(role, action, input) {
  try {
    await api('/api/run', { role, action, input });
    toast(`已开始：${actionLabel(role, action)}`);
    await refresh();
    return true;
  } catch (err) {
    toast(err.message, true);
    return false;
  }
}

async function decide(id, decision, body) {
  if (decision === 'rejected' && !confirm('确定拒绝这一项？')) return;
  try {
    await api(`/api/approvals/${encodeURIComponent(id)}`, body === undefined ? { decision } : { decision, body });
    delete ui.drafts[id];
    ui.expanded.delete(id);
    toast(decision === 'approved' ? '已批准' : '已拒绝');
    await refresh();
    forceRender();
  } catch (err) {
    toast(err.message, true);
  }
}

async function saveLead(id, patch) {
  try {
    await api('/api/leads', { id, ...patch });
    toast('已保存');
    await refresh();
  } catch (err) {
    toast(err.message, true);
    forceRender();
  }
}

document.getElementById('lead-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const emails = String(f.get('emails') || '').split('\n').map((s) => s.trim()).filter(Boolean).map((line) => {
    const [address, sourceUrl = ''] = line.split(/\s+/);
    return { address, sourceUrl };
  });
  try {
    await api('/api/leads', { company: f.get('company'), url: f.get('url'), emails, channel: f.get('channel'), note: f.get('note') });
    e.target.reset();
    toast('已新增');
    await refresh();
  } catch (err) {
    toast(err.message, true);
  }
});

// ---------- 对话抽屉 ----------
const drawer = document.getElementById('drawer');
const chatForm = document.getElementById('chat-form');

function openChat(roleId) {
  const role = state.roles.find((r) => r.id === roleId);
  ui.chat.role = roleId;
  document.getElementById('drawer-title').textContent = `和 ${role.name}（${role.title}）聊`;
  drawer.hidden = false;
  renderChat();
  chatForm.message.focus();
}

function renderChat() {
  const log = ui.chat.logs[ui.chat.role] ?? [];
  const box = document.getElementById('drawer-messages');
  box.replaceChildren(
    ...(log.length === 0 ? [h('p', { class: 'empty' }, '问问 TA 现在做到哪了、下一步做什么。对话不会直接发邮件。')] : []),
    ...log.map((m) => h('div', { class: `msg ${m.from}` }, m.text)),
    ui.chat.busy ? h('div', { class: 'msg them pending' }, '思考中…（可能要一两分钟）') : null);
  box.scrollTop = box.scrollHeight;
  document.getElementById('chat-send').disabled = ui.chat.busy;
}

document.getElementById('drawer-close').addEventListener('click', () => (drawer.hidden = true));
document.getElementById('drawer-new').addEventListener('click', () => {
  delete ui.chat.sessions[ui.chat.role];
  ui.chat.logs[ui.chat.role] = [];
  renderChat();
});
chatForm.message.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) chatForm.requestSubmit();
});
chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const message = chatForm.message.value.trim();
  if (!message || ui.chat.busy) return;
  const role = ui.chat.role;
  (ui.chat.logs[role] ??= []).push({ from: 'me', text: message });
  chatForm.message.value = '';
  ui.chat.busy = true;
  renderChat();
  try {
    const r = await api('/api/chat', { role, message, sessionId: ui.chat.sessions[role] });
    if (r.sessionId) ui.chat.sessions[role] = r.sessionId;
    ui.chat.logs[role].push({ from: 'them', text: r.reply });
  } catch (err) {
    ui.chat.logs[role].push({ from: 'error', text: err.message });
  } finally {
    ui.chat.busy = false;
    if (ui.chat.role === role) renderChat();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !drawer.hidden) drawer.hidden = true;
});

refresh();
setInterval(refresh, 3000);
