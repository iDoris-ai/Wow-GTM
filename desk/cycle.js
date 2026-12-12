// Operates on a single product and cohort. Unknown observations never become zero.
function planLeads(raw, blocked, today) {
  const rows = [],
    seen = new Set(),
    refused = new Set(blocked);
  for (const line of raw.split('\n').filter((s) => s.trim())) {
    const parts = line.split('|').map((s) => s.trim());
    const [id, owner, date, task, state] = parts;
    if (parts.length !== 5 || !id || !['待办', '完成', '拒绝'].includes(state))
      throw Error('每条线索需五列，状态填待办、完成或拒绝。');
    if (seen.has(id)) throw Error('重复代号 ' + id + '，请合并后再复盘。');
    seen.add(id);
    if (state === '拒绝') refused.add(id);
    if (state !== '待办') continue;
    if (refused.has(id)) throw Error(id + ' 已拒绝联系，不能进入跟进队列。');
    const parsed = new Date(date + 'T00:00:00Z');
    if (!owner || !task || !Number.isFinite(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== date)
      throw Error('待办需要负责人、有效日期和下一步。');
    rows.push({ id, owner, date, task, overdue: date < today, line });
  }
  rows.sort((a, b) => a.date.localeCompare(b.date));
  return { rows, refused: [...refused] };
}

function cycle(plan, w, blocked, today) {
  const exists = (key) => Boolean(w[key]?.trim());
  const number = (key) => (exists(key) ? Number(w[key]) : null);
  const counts = plan.labels.map((_, i) => number('n' + i));
  const invalid = counts.some(
    (n, i) =>
      n !== null &&
      (!Number.isSafeInteger(n) || n < 0 || counts.slice(0, i).some((v) => v !== null && v < n))
  );
  const cap = number('cap'),
    spent = number('spent');
  const badMoney = [cap, spent].some(
    (v) => v !== null && (!Number.isFinite(v) || v < 0 || Math.abs(v * 100 - Math.round(v * 100)) > 1e-6)
  );
  let leads, error;
  try {
    leads = planLeads(w.leads || '', blocked, today);
  } catch (e) {
    error = e.message;
  }
  const hold = /小时.{0,6}支持|支持.{0,8}小时/.test(w.draft || '');
  const ready =
    ['batch', 'owner', 'draft', 'proof', 'cap', 'stop', 'bet', 'alternative'].every(exists) &&
    !badMoney &&
    !hold;
  const approved = Boolean(ready && w.review);
  const complete = counts.every((n) => n !== null);
  let action;
  if (error) action = error;
  else if (invalid) action = '请核实去重人数，后一阶段不能超过前一阶段。';
  else if (badMoney) action = '预算和实际支出须为非负金额，最多两位小数。';
  else if (hold) action = '支持时长有冲突，暂停相关承诺。';
  else if (spent !== null && cap !== null && spent > cap) action = '已超预算，暂停投入并由负责人复核。';
  else if (!ready) action = '补充实验编号、判断、替代方案、停止条件、预算上限、负责人、稿件和核对依据。';
  else if (!approved) action = '本轮仍是候选，请负责人确认选择与稿件。';
  else if (!exists('receipt')) action = '缺真实观察凭据，暂不归因。';
  else if (!complete || spent === null) action = '有未知项，先补齐同一批的观察与花费。';
  else if (!counts[0]) action = '没有有效触达，先检查渠道和招募条件。';
  else {
    const loss = counts.slice(1).map((v, i) => counts[i] - v);
    const j = loss.indexOf(Math.max(...loss));
    const cost = counts[2] ? (spent / counts[2]).toFixed(2) + ' THB' : '无完成者，无法计算';
    action = '核心行为 ' + counts[2] + '/' + counts[0] + '，每次核心行为现金成本 ' + cost + '。';
    action += loss[j]
      ? '优先查「' +
        plan.labels[j] +
        ' → ' +
        plan.labels[j + 1] +
        '」，相差 ' +
        loss[j] +
        ' 人。' +
        plan.fix[j]
      : '本批全部完成，再换一批独立验证。';
    action += ' 人数差仅是线索，先核实反馈和观察窗口。';
  }
  const archive = approved && !invalid && !error && ['receipt', 'decision', 'note'].every(exists);
  const queue = leads
    ? leads.rows.map((r) => (r.overdue ? '已逾期 · ' : '') + r.line).join('\n') || '没有待办'
    : error;
  const report = [
    '# ' + plan.id + ' · ' + (w.batch || '未编号'),
    plan.who,
    plan.fact,
    '## Ice · 待跟进',
    queue,
    '观察凭据 ' + (w.receipt || '缺失'),
    '匿名反馈 ' + (w.note || '未知'),
    '## Niran · 实验任务书',
    w.bet || plan.goal,
    '替代方案与依据 ' + (w.alternative || '待查'),
    '改变决定的条件 ' + (w.stop || '未设定'),
    '渠道与负责人 ' + w.owner,
    '核对依据 ' + (w.proof || '缺失'),
    '稿件审核 ' + (approved ? w.review : '待审'),
    w.draft,
    '## Mali · 决策记录',
    '预算上限 ' + (cap ?? '未知') + ' THB，实际 ' + (spent ?? '未知') + ' THB',
    ...plan.labels.map((label, j) => label + ' ' + (counts[j] ?? '未知')),
    action,
    '负责人决定 ' + (w.decision || '待定'),
    '以上均为待核材料。只比较一个替代方案，列一条反证，给下轮只改一项的建议。不得对外联系或花钱。',
  ].join('\n\n');
  return { action, queue, leads, ready, archive, report, approved };
}
if (typeof module !== 'undefined') module.exports = { cycle, planLeads };
