const $ = (id) => document.getElementById(id);
const key = 'wow-gtm.desk.v1';
const checked = ['owner', 'batch', 'draft', 'bet', 'stop', 'cap', 'proof', 'alternative'];
const inputs = [...checked, 'receipt', 'note', 'decision', 'leads', 'spent', 'n0', 'n1', 'n2', 'n3'];
let store = {},
  plan,
  result,
  writable = true;
try {
  store = JSON.parse(localStorage.getItem(key) || '{}');
} catch {
  writable = false;
}
const entry = () => store[plan.id];
const work = () => entry().work;
function save() {
  try {
    if (!writable) throw Error();
    localStorage.setItem(key, JSON.stringify(store));
    $('saved').textContent = '已保存到此浏览器';
    return true;
  } catch {
    $('saved').textContent = '未能保存，请导出记录';
    return false;
  }
}
function refresh() {
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Bangkok' }).format(new Date());
  result = cycle(plan, work(), entry().blocked, today);
  $('approve').disabled = !result.ready;
  $('status').textContent = result.approved ? '已审 · 未自动发送' : '候选 · 待审';
  $('action').textContent = result.action;
  $('brief').textContent = result.report;
  $('queue').textContent = result.queue;
  $('next').disabled = !result.archive;
  $('historyTitle').textContent = '往期记录 · ' + entry().history.length;
  $('history').textContent = entry().history.join('\n\n---\n\n');
}
function select(p) {
  plan = p;
  store[p.id] ??= {
    work: { draft: p.draft, owner: p.owner, bet: p.goal, cap: '0' },
    history: [],
    blocked: [],
  };
  $('tabs').replaceChildren(
    ...plans.map((item) => {
      const b = document.createElement('button');
      b.textContent = item.name;
      b.onclick = () => select(item);
      if (item === p) b.className = 'active';
      return b;
    })
  );
  $('sample').hidden = p.id !== 'BOT';
  for (const k of ['goal', 'who', 'demo', 'fact', 'criteria']) $(k).textContent = p[k];
  $('counts').innerHTML = p.labels
    .map(
      (label, j) =>
        '<label>' +
        label +
        '<input type="number" min="0" step="1" placeholder="未知" id="n' +
        j +
        '"></label>'
    )
    .join('');
  for (const id of inputs) {
    $(id).value = work()[id] ?? '';
    $(id).oninput = () => {
      work()[id] = $(id).value;
      if (checked.includes(id)) work().review = '';
      save();
      refresh();
    };
  }
  refresh();
}
$('approve').onclick = () => {
  work().review = new Date().toISOString();
  save();
  refresh();
};
$('next').onclick = () => {
  refresh();
  if (!result.archive) return;
  const previous = entry();
  const w = work();
  store[plan.id] = {
    history: [result.report, ...previous.history],
    blocked: result.leads.refused,
    work: {
      owner: w.owner,
      draft: w.draft,
      bet: w.decision,
      cap: '0',
      leads: result.leads.rows.map((r) => r.line).join('\n'),
    },
  };
  if (!save()) store[plan.id] = previous;
  select(plan);
};
$('download').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([result.report], { type: 'text/markdown' }));
  a.download = plan.id + '-handoff.md';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
select(plans[0]);
