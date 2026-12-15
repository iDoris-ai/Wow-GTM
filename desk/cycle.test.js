const { test } = require('node:test');
const assert = require('node:assert/strict');
const { cycle, planLeads } = require('./cycle');
const plan = {
  id: 'BOT',
  labels: ['见面', '访谈', '给资料', '约试点'],
  fix: ['查访谈', '查资料', '查试点'],
};
const base = {
  batch: 'A',
  bet: '假设',
  stop: '停止条件',
  owner: '负责人',
  alternative: '现状',
  cap: '500',
  spent: '150',
  proof: 'G1',
  draft: '样例',
  review: 'approved',
  receipt: 'R1',
  note: '反馈',
  decision: '下次',
  n0: '5',
  n1: '4',
  n2: '2',
  n3: '1',
};
const org = {
  company: '示例',
  address: '清迈',
  business: '培训',
  audience: '成人',
  brand: '#eeeeee',
  tone: '简明',
  sources: '公开课表',
  approver: '负责人',
  validUntil: '2027-01-01',
  version: 'v1',
};
const assess = (values, profile = org) => cycle(plan, { ...base, ...values }, [], '2026-12-12', profile);
test('M8 和 M7 按同一批次计算人数差与单位成本', () => {
  assert.match(assess({}).action, /2\/5.*75.00.*访谈 → 给资料/);
  assert.equal(assess({}).archive, true);
  assert.match(assess({ n0: '1' }).action, /不能超过/);
  assert.match(assess({ n2: '0', n3: '0' }).action, /无完成者/);
});
test('缺失、零、未审核、承诺冲突和超预算分开处理', () => {
  assert.match(assess({ spent: '' }).action, /未知/);
  assert.match(assess({ spent: '0' }).action, /0.00/);
  assert.match(assess({ spent: '501' }).action, /超预算/);
  assert.match(assess({ receipt: '' }).action, /缺真实/);
  assert.equal(assess({ review: '' }).archive, false);
  assert.equal(assess({ draft: '每月两小时技术支持' }).ready, false);
});
test('待办按日期排序，拒绝与完成都不入队', () => {
  const r = assess({ leads: 'A|V|2026-12-18|回访|待办\nB|V|2026-12-11|寄样|待办\nC||||拒绝\nD||||完成' });
  assert.deepEqual(
    r.leads.rows.map((r) => r.id),
    ['B', 'A']
  );
  assert.match(r.queue, /^已逾期/);
  assert.deepEqual(r.leads.refused, ['C']);
  assert.throws(() => planLeads('C|V|2026-12-28|跟进|待办', r.leads.refused, '2026-12-12'), /拒绝/);
  assert.equal(assess({ leads: 'A||||拒绝\nA||||完成' }).archive, false);
  assert.equal(assess({ leads: 'A|V|2026-02-30|回访|待办' }).archive, false);
});

test('所有岗位共用同一核准版本，缺项和过期时退回 S0', () => {
  for (const key of Object.keys(org)) {
    const r = assess({}, { ...org, [key]: '' });
    assert.equal(r.approved, false);
    assert.match(r.stage, /^S0/);
  }
  for (const validUntil of ['2026-12-11', '2027-02-30'])
    assert.equal(assess({}, { ...org, validUntil }).ready, false);
  const report = assess({}).report;
  for (const field of ['Ice', 'Mint', 'Beam', 'Pim', 'Mali', 'Niran', ...Object.values(org)])
    assert.ok(report.includes(field), field);
});
test('当前交接人随准备度和人工反馈变化', () => {
  for (const [w, prefix] of [
    [{ alternative: '' }, 'S1'],
    [{ review: '' }, 'S2'],
    [{ receipt: '' }, 'S3'],
    [{ n2: '', signal: 'repeat' }, 'S4'],
    [{ signal: 'demand' }, 'S1'],
    [{ signal: 'channel' }, 'S2'],
    [{ signal: 'delivery' }, 'S3'],
    [{ signal: 'repeat', n3: '0' }, 'S4'],
    [{ signal: 'repeat' }, 'S5'],
    [{ signal: 'repeat', spent: '501' }, '暂停'],
  ])
    assert.ok(assess(w).stage.startsWith(prefix), JSON.stringify(w));
});
