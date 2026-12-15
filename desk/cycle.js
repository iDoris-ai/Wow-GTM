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

const companyFields = {
  company: '企业名称',
  address: '公开地址或服务区域',
  business: '主营业务及产品特色',
  audience: '目标客户与使用场景',
  brand: 'CI/VI、标志和配色',
  tone: '语气和禁用承诺',
  sources: '核准的公开资料及必读内容',
  approver: '企业资料核准人',
  validUntil: '复核截止日',
};

function checkCompany(org, today) {
  const missing = Object.keys(companyFields).filter((key) => !org[key]?.trim());
  if (missing.length) return '请补齐' + missing.map((k) => companyFields[k]).join('、') + '。';
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(org.validUntil) ||
    !Number.isFinite(Date.parse(org.validUntil)) ||
    new Date(org.validUntil).toISOString().slice(0, 10) !== org.validUntil ||
    org.validUntil < today
  )
    return '企业资料到期或日期无效，请核实后更新。';
  if (!org.version) return '请核准企业资料。';
  return '';
}

const routes = {
  demand: 'S1 · Niran 回访目标客户，复核痛点和现有替代方案。',
  channel: 'S2 · Beam 只换渠道或主张中的一项，Mali 复核预算。',
  delivery: 'S3 · Mint 与 Ice 调整素材或首次操作指引，再观察同一动作。',
  repeat: 'S5 · Mali 核对跨批次复用、实收和交付余量，再提交扩量建议，等待负责人批准。',
  unknown: 'S4 · Pim 补充反证，先排除观察窗口和样本偏差。',
};
function cycle(plan, w, blocked, today, org = {}) {
  const knowledgeError = checkCompany(org, today);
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
  const hold = /小时.{0,6}支持|支持.{0,8}小时/.test([w.draft, w.poster].join('\n'));
  const ready =
    !knowledgeError &&
    ['batch', 'owner', 'draft', 'proof', 'cap', 'stop', 'bet', 'alternative'].every(exists) &&
    !badMoney &&
    !hold;
  const approved = Boolean(ready && w.review);
  const complete = counts.every((n) => n !== null);
  let action;
  if (knowledgeError) action = knowledgeError;
  else if (error) action = error;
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
  let stage;
  if (knowledgeError || hold) stage = 'S0 · Mali 核准企业事实与承诺边界。';
  else if (badMoney || (spent !== null && cap !== null && spent > cap))
    stage = '暂停 · Mali 请负责人复核投入。';
  else if (!exists('bet') || !exists('alternative')) stage = 'S1 · Niran 用访谈和替代方案核实需求。';
  else if (!approved) stage = 'S2 · Beam 与 Mali 确定渠道、素材、预算与停止条件，交负责人签核。';
  else if (!exists('receipt')) stage = 'S3 · Mint 备稿，负责人触达，Ice 记录回执与试用。';
  else if (invalid || error || !complete || spent === null || !exists('note'))
    stage = 'S4 · Pim 核实同批人数、支出与反馈。';
  else if (!counts[0]) stage = routes.channel;
  else if (w.signal === 'repeat' && !counts[3]) stage = 'S4 · Pim 复核复用证据，本轮末步无人完成。';
  else stage = Object.hasOwn(routes, w.signal) ? routes[w.signal] : routes.unknown;
  const report = [
    '# ' + plan.id + ' · ' + (w.batch || '未编号'),
    '## 六人共用的企业资料 · ' + (org.version || '未核准'),
    knowledgeError ||
      Object.entries(companyFields)
        .map(([key, label]) => label + ' · ' + org[key])
        .join('\n'),
    ...(w.handoff ? ['上轮交接', w.handoff] : []),
    '产品范围',
    plan.who,
    plan.fact,
    '## Ice · 待跟进',
    queue,
    '观察凭据 ' + (w.receipt || '缺失'),
    '匿名反馈 ' + (w.note || '未知'),
    '## Niran · 需求与替代方案',
    w.bet || plan.goal,
    '替代方案与依据 ' + (w.alternative || '待查'),
    '改变决定的条件 ' + (w.stop || '未设定'),
    '## Beam · 渠道与排期',
    '演示步骤 · ' + (plan.demo || '待定'),
    '渠道与负责人 ' + w.owner,
    '核对依据 ' + (w.proof || '缺失'),
    '稿件审核 ' + (approved ? w.review : '待审'),
    w.draft,
    '## Mint · 海报任务',
    w.poster || '本轮未指定',
    '原图不随交接单导出。',
    '## Pim · 反馈分析',
    '口径 · ' + (plan.criteria || '待核实'),
    '反馈分类 · ' +
      ({ demand: '需求', channel: '渠道或主张', delivery: '首次使用', repeat: '复用线索' }[w.signal] ||
        '待核实'),
    '预算上限 ' + (cap ?? '未知') + ' THB，实际 ' + (spent ?? '未知') + ' THB',
    ...plan.labels.map((label, j) => label + ' ' + (counts[j] ?? '未知')),
    action,
    '## Mali · 决策与交接',
    stage,
    '负责人决定 ' + (w.decision || '待定'),
    '以上均为待核材料。只比较一个替代方案，列一条反证，给下轮只改一项的建议。不得对外联系或花钱。',
  ].join('\n\n');
  return { stage, knowledgeError, action, queue, leads, ready, archive, report, approved };
}
if (typeof module !== 'undefined') module.exports = { cycle, planLeads, companyFields };
