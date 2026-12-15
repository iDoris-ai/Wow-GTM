const $ = (id) => document.getElementById(id);
const key = 'wow-gtm.desk.v1';
const checked = ['owner', 'batch', 'draft', 'bet', 'stop', 'cap', 'proof', 'alternative', 'poster'];
const inputs = [
  ...checked,
  'signal',
  'receipt',
  'note',
  'decision',
  'leads',
  'spent',
  'n0',
  'n1',
  'n2',
  'n3',
];
let store = {},
  plan,
  result,
  writable = true;
try {
  store = JSON.parse(localStorage.getItem(key) || '{}');
} catch {
  writable = false;
}
const org = (store.organization ??= {});
const todayInBangkok = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Bangkok' }).format(new Date());
function revokeReviews() {
  for (const product of plans) if (store[product.id]) store[product.id].work.review = '';
}
for (const [key, label] of Object.entries(companyFields)) {
  const field = document.createElement('label');
  field.textContent = label;
  const input = document.createElement(
    ['sources', 'brand', 'business', 'tone'].includes(key) ? 'textarea' : 'input'
  );
  if (key === 'validUntil') input.type = 'date';
  input.id = 'org-' + key;
  input.value = org[key] || '';
  input.oninput = () => {
    org[key] = input.value;
    delete org.version;
    revokeReviews();
    save();
    refresh();
  };
  field.append(input);
  $('companyInputs').append(field);
}
$('companyPanel').open = !org.version;
$('verify').onclick = () => {
  if (checkCompany({ ...org, version: true }, todayInBangkok())) return;
  org.version = new Date().toISOString();
  revokeReviews();
  save();
  refresh();
};
let photoUrl;
function clearPhoto() {
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = undefined;
  $('photo').value = '';
  $('art').hidden = true;
  $('art').removeAttribute('src');
}
$('photo').onchange = () => {
  const image = $('photo').files[0];
  clearPhoto();
  if (image && ['image/png', 'image/jpeg', 'image/webp'].includes(image.type)) {
    $('art').src = photoUrl = URL.createObjectURL(image);
    $('art').hidden = false;
  }
};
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
  const today = todayInBangkok();
  result = cycle(plan, work(), entry().blocked, today, org);
  $('stage').textContent = $('route').textContent = result.stage;
  $('handoff').textContent = work().handoff ? '上轮交接 · ' + work().handoff : '';
  $('handoff').hidden = !work().handoff;
  $('version').textContent = result.knowledgeError ? '待核准' : '已核准 · ' + org.version.slice(0, 10);
  $('companyStatus').textContent = result.knowledgeError || '已应用于全部产品';
  $('verify').disabled = Boolean(org.version || checkCompany({ ...org, version: true }, today));
  $('posterCompany').textContent = org.company || '企业名称待核准';
  $('headline').textContent = work().poster || '标题与行动要求';
  $('guidelines').textContent = [org.brand, org.tone].filter(Boolean).join(' · ') || '待提供品牌规则';
  $('mockup').style.backgroundColor = org.brand?.match(/#[0-9a-f]{6}\b/i)?.[0] || '';
  const rgb = getComputedStyle($('mockup')).backgroundColor.match(/\d+/g)?.map(Number);
  $('mockup').style.color =
    rgb && rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114 > 140000 ? '#101820' : 'white';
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
  clearPhoto();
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
  refresh();
  if (!result.ready) return;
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
      handoff: [w.batch, result.stage, w.note, '负责人决定 · ' + w.decision].join(' / '),
      bet: w.decision,
      cap: '0',
      leads: result.leads.rows.map((r) => r.line).join('\n'),
    },
  };
  if (!save()) store[plan.id] = previous;
  select(plan);
};
$('download').onclick = () => {
  refresh();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([result.report], { type: 'text/markdown' }));
  a.download = plan.id + '-handoff.md';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
window.addEventListener('focus', refresh);
select(plans[0]);
