import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createApp } from './index.mjs';
import { createStore } from './store.mjs';
import { createRunner } from './runner.mjs';
import { FAKE_CLAUDE, tmpDataDir, request, post, waitFor } from './helpers.test-util.mjs';

let app, port, dataDir;

before(async () => {
  dataDir = await tmpDataDir();
  const store = createStore(dataDir);
  app = createApp({ dataDir, runner: createRunner({ store, bin: FAKE_CLAUDE }) });
  port = await app.listen(0);
});
after(() => app.close());

test('GET /api/state 返回三段结构', async () => {
  const r = await request(port, { path: '/api/state' });
  assert.equal(r.status, 200);
  assert.deepEqual(r.json.steps.map((s) => s.id), ['message', 'deliver', 'feedback']);
  assert.deepEqual(r.json.stepStatus, { message: 'todo', deliver: 'todo', feedback: 'todo' });
  assert.deepEqual(r.json.leads, []);
});

test('Host 头校验', async () => {
  assert.equal((await request(port, { path: '/api/state', headers: { host: 'evil.com' } })).status, 403);
  assert.equal((await request(port, { path: '/api/state', headers: { host: `evil.com:${port}` } })).status, 403);
  assert.equal((await request(port, { path: '/api/state', headers: { host: `localhost:${port}` } })).status, 200);
});

test('非 GET 校验 Origin 和 Content-Type', async () => {
  const body = { company: 'X' };
  assert.equal((await post(port, '/api/leads', body, { origin: 'http://evil.com' })).status, 403);
  assert.equal((await post(port, '/api/leads', body, { origin: '' })).status, 403);
  assert.equal((await post(port, '/api/leads', body, { origin: `http://127.0.0.1:${port + 1}` })).status, 403);
  assert.equal((await post(port, '/api/leads', body, { 'content-type': 'text/plain' })).status, 415);
  assert.equal((await post(port, '/api/leads', body, { 'content-type': 'application/x-www-form-urlencoded' })).status, 415);
  assert.equal((await request(port, { method: 'DELETE', path: '/api/leads', headers: { origin: `http://127.0.0.1:${port}` } })).status, 405);
});

test('路径穿越被拒', async () => {
  await writeFile(path.join(dataDir, 'leads.json'), '[]');
  await mkdir(path.join(dataDir, 'outbox'), { recursive: true });
  await writeFile(path.join(dataDir, 'outbox', 'a.md'), 'hello draft');
  const ok = await request(port, { path: '/files/outbox/a.md' });
  assert.equal(ok.status, 200);
  assert.equal(ok.text, 'hello draft');
  assert.match(ok.headers['content-security-policy'], /sandbox/);
  for (const p of [
    '/../server/index.mjs',
    '/%2e%2e/server/index.mjs',
    '/..%2f..%2fpackage.json',
    '/files/outbox/..%2f..%2fleads.json',
    '/files/outbox/%2e%2e/leads.json',
    '/files/leads.json',
    '/files/runs.json',
    '/files/..%2fpackage.json',
    '/index.html%00.js',
  ]) {
    const r = await request(port, { path: p });
    assert.notEqual(r.status, 200, p);
  }
  const panel = await request(port, { path: '/' });
  assert.equal(panel.status, 200);
  assert.match(panel.headers['content-type'], /text\/html/);
});

test('未知 role / action 被拒', async () => {
  assert.equal((await post(port, '/api/run', { role: 'nobody', action: 'icp' })).status, 400);
  assert.equal((await post(port, '/api/run', { role: 'mint', action: 'send' })).status, 400);
  assert.equal((await post(port, '/api/run', { role: 'mint', action: '__proto__' })).status, 400);
  assert.equal((await post(port, '/api/chat', { role: 'ice', message: 'hi' })).status, 400);
});

test('needsApproval 动作没有已批准项时被拒', async () => {
  const r = await post(port, '/api/run', { role: 'beam', action: 'send' });
  assert.equal(r.status, 409);
  await writeFile(path.join(dataDir, 'approvals.json'), JSON.stringify([{ id: 'p1', role: 'beam', action: 'send', status: 'pending' }]));
  assert.equal((await post(port, '/api/run', { role: 'beam', action: 'send' })).status, 409);
  // 别的动作的批准项不算
  await writeFile(path.join(dataDir, 'approvals.json'), JSON.stringify([{ id: 'p2', role: 'mali', action: 'reply', status: 'approved' }]));
  assert.equal((await post(port, '/api/run', { role: 'beam', action: 'send' })).status, 409);
});

test('审批流转：pending → approved（改正文写回草稿）→ 不能再改；跑 send 后标 done', async () => {
  await writeFile(path.join(dataDir, 'outbox', 'L1.md'), '原稿');
  await writeFile(
    path.join(dataDir, 'approvals.json'),
    JSON.stringify([
      { id: 'a1', role: 'beam', action: 'send', title: '发邮件给 A', body: '摘要', payload: { file: 'data/outbox/L1.md' }, status: 'pending' },
      { id: 'a2', role: 'mali', action: 'reply', title: '回复 B', body: '回复', payload: {}, status: 'pending' },
      { id: 'a3', role: 'beam', action: 'send', title: '越界', body: '', payload: { file: '../../etc/x' }, status: 'pending' },
    ]),
  );
  const st = await request(port, { path: '/api/state' });
  assert.equal(st.json.approvals.find((a) => a.id === 'a1').fileBody, '原稿');

  assert.equal((await post(port, '/api/approvals/a1', { decision: 'maybe' })).status, 400);
  assert.equal((await post(port, '/api/approvals/nope', { decision: 'approved' })).status, 404);
  assert.equal((await post(port, '/api/approvals/a3', { decision: 'approved', body: 'x' })).status, 400);

  const r = await post(port, '/api/approvals/a1', { decision: 'approved', body: '改过的正文' });
  assert.equal(r.status, 200);
  assert.equal(r.json.status, 'approved');
  assert.ok(r.json.decidedAt);
  assert.equal(await readFile(path.join(dataDir, 'outbox', 'L1.md'), 'utf8'), '改过的正文');
  assert.equal((await post(port, '/api/approvals/a1', { decision: 'rejected' })).status, 409);

  const rej = await post(port, '/api/approvals/a2', { decision: 'rejected' });
  assert.equal(rej.json.status, 'rejected');

  const run = await post(port, '/api/run', { role: 'beam', action: 'send' });
  assert.equal(run.status, 202);
  const done = await waitFor(async () => {
    const x = await request(port, { path: `/api/runs/${run.json.id}` });
    return x.json.status === 'ok' ? x.json : null;
  });
  assert.match(done.output, /python3/); // 发信动作才放行 python3
  await waitFor(async () => {
    const list = JSON.parse(await readFile(path.join(dataDir, 'approvals.json'), 'utf8'));
    return list.find((a) => a.id === 'a1').status === 'done';
  });
  const list = JSON.parse(await readFile(path.join(dataDir, 'approvals.json'), 'utf8'));
  assert.equal(list.find((a) => a.id === 'a2').status, 'rejected');
});

test('POST /api/run 用 action.skill 拼提示词并写 runs.json', async () => {
  const r = await post(port, '/api/run', { role: 'beam', action: 'find', input: 'acme.com' });
  assert.equal(r.status, 202);
  const done = await waitFor(async () => {
    const x = await request(port, { path: `/api/runs/${r.json.id}` });
    return x.json.status === 'ok' ? x.json : null;
  });
  assert.match(done.output, /skills\/gtm-leads\/SKILL\.md/);
  assert.match(done.output, /acme\.com/);
  const runs = JSON.parse(await readFile(path.join(dataDir, 'runs.json'), 'utf8'));
  assert.ok(runs.some((x) => x.id === r.json.id && x.status === 'ok'));
  assert.equal((await request(port, { path: '/api/runs/nope' })).status, 404);
});

test('POST /api/leads 新增与编辑，含 channel / quote / blocker', async () => {
  const r = await post(port, '/api/leads', {
    company: 'Acme',
    url: 'https://acme.com',
    emails: [{ address: 'hi@acme.com', sourceUrl: 'https://acme.com/contact' }],
    channel: '邮件',
  });
  assert.equal(r.status, 200);
  assert.equal(r.json.stage, 'new');
  assert.equal(r.json.blocker, '');
  const e = await post(port, '/api/leads', { id: r.json.id, stage: 'replied', quote: '再说吧', blocker: 'price-timing' });
  assert.equal(e.json.stage, 'replied');
  assert.equal(e.json.quote, '再说吧');
  assert.equal(e.json.blocker, 'price-timing');
  assert.equal(e.json.company, 'Acme');
  assert.equal((await post(port, '/api/leads', { id: r.json.id, blocker: 'whatever' })).status, 400);
  assert.equal((await post(port, '/api/leads', { id: r.json.id, stage: 'won' })).status, 400);
  assert.equal((await post(port, '/api/leads', { company: 'B', url: 'javascript:alert(1)' })).status, 400);
  assert.equal((await post(port, '/api/leads', { company: 'B', emails: [{ address: 'x', sourceUrl: '' }] })).status, 400);
  assert.equal((await post(port, '/api/leads', { url: 'https://x.com' })).status, 400);
  assert.equal((await post(port, '/api/leads', { id: 'nope', stage: 'new' })).status, 404);
  const st = await request(port, { path: '/api/state' });
  assert.equal(st.json.stepStatus.deliver, 'done');
  assert.equal(st.json.stepStatus.feedback, 'doing');
});

test('POST /api/chat 返回 reply 和 sessionId，可续接', async () => {
  const r = await post(port, '/api/chat', { role: 'mali', message: '谁该跟进？' });
  assert.equal(r.status, 200);
  assert.match(r.json.reply, /gtm-inbox/);
  assert.ok(r.json.sessionId);
  const r2 = await post(port, '/api/chat', { role: 'mali', message: '好', sessionId: r.json.sessionId });
  assert.match(r2.json.reply, /--resume/);
  assert.equal((await post(port, '/api/chat', { role: 'mali', message: 'x', sessionId: '--dangerously-skip-permissions' })).status, 400);
});

test('坏 JSON 请求体 400', async () => {
  assert.equal((await post(port, '/api/leads', '{bad')).status, 400);
});
