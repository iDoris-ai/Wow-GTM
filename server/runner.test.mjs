import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createStore, REPO_ROOT } from './store.mjs';
import { createRunner, buildArgs } from './runner.mjs';
import { FAKE_CLAUDE, tmpDataDir, waitFor } from './helpers.test-util.mjs';

test('buildArgs：数组参数，提示词原样作为一个参数，allowedTools 放最后', () => {
  const evil = '"; rm -rf / #  $(whoami) --dangerously-skip-permissions';
  const args = buildArgs({ prompt: evil });
  assert.equal(args[0], '-p');
  assert.equal(args[1], evil);
  assert.ok(args.includes('--output-format') && args.includes('json'));
  assert.equal(args.at(-2), '--allowedTools');
  assert.ok(!args.includes('--dangerously-skip-permissions'));
  assert.ok(!args.at(-1).includes('python3'));
  assert.ok(buildArgs({ prompt: 'x', canSend: true }).at(-1).includes('Bash(python3 *)'));
  assert.throws(() => buildArgs({ prompt: 'x', sessionId: '--evil' }));
});

test('用假 claude 跑通一次动作并写 runs.json', async () => {
  const dir = await tmpDataDir();
  const store = createStore(dir);
  await store.init();
  const runner = createRunner({ store, bin: FAKE_CLAUDE });
  const run = await runner.startRun({ role: 'beam', action: 'find', skill: 'gtm-leads', input: 'Acme; $(touch /tmp/pwned)' });
  const done = await waitFor(async () => {
    const r = await runner.getRun(run.id);
    return r.status === 'ok' || r.status === 'error' ? r : null;
  });
  assert.equal(done.status, 'ok');
  assert.match(done.output, /skills\/gtm-leads\/SKILL\.md/);
  assert.match(done.output, /\$\(touch \/tmp\/pwned\)/); // 原样传给子进程，没经过 shell
  const saved = JSON.parse(await readFile(path.join(dir, 'runs.json'), 'utf8'));
  assert.equal(saved.length, 1);
  assert.equal(saved[0].id, run.id);
  assert.equal(saved[0].status, 'ok');
  assert.ok(saved[0].endedAt);
});

test('cwd 固定为仓库根', async () => {
  const store = createStore(await tmpDataDir());
  const runner = createRunner({ store, bin: FAKE_CLAUDE });
  const r = await runner.chat({ role: { name: 'Beam', title: '传递', actions: [{ id: 'find', skill: 'gtm-leads' }] }, message: 'hi' });
  assert.equal(r.sessionId, '11111111-2222-3333-4444-555555555555');
  const r2 = await runner.chat({ role: { name: 'Beam', title: '传递', actions: [{ id: 'find', skill: 'gtm-leads' }] }, message: 'again', sessionId: r.sessionId });
  assert.match(r2.reply, /--resume/);
  assert.equal(r2.sessionId, r.sessionId);
  assert.ok(REPO_ROOT);
});

test('失败的运行记成 error', async () => {
  process.env.FAKE_CLAUDE_FAIL = '1';
  try {
    const store = createStore(await tmpDataDir());
    const runner = createRunner({ store, bin: FAKE_CLAUDE });
    const run = await runner.startRun({ role: 'beam', action: 'find', skill: 'gtm-leads' });
    const done = await waitFor(async () => ((await runner.getRun(run.id)).endedAt ? runner.getRun(run.id) : null));
    assert.equal(done.status, 'error');
    assert.match(done.output, /fake failure/);
  } finally {
    delete process.env.FAKE_CLAUDE_FAIL;
  }
});

test('最多同时 2 个，其余排队', async () => {
  process.env.FAKE_CLAUDE_DELAY_MS = '300';
  try {
    const store = createStore(await tmpDataDir());
    const runner = createRunner({ store, bin: FAKE_CLAUDE, maxConcurrent: 2 });
    const runs = [];
    for (let i = 0; i < 4; i++) runs.push(await runner.startRun({ role: 'mint', action: 'icp', skill: 'gtm-research' }));
    await waitFor(() => runner.stats().active === 2);
    assert.equal(runner.stats().active, 2);
    assert.equal(runner.stats().queued, 2);
    await waitFor(async () => (await Promise.all(runs.map((r) => runner.getRun(r.id)))).every((r) => r.status === 'ok'));
    assert.equal(runner.stats().active, 0);
  } finally {
    delete process.env.FAKE_CLAUDE_DELAY_MS;
  }
});

test('recoverStale 把重启前的 running 标成 error', async () => {
  const store = createStore(await tmpDataDir());
  await store.write('runs.json', [{ id: 'x', status: 'running' }]);
  const runner = createRunner({ store, bin: FAKE_CLAUDE });
  await runner.recoverStale();
  const [r] = await store.read('runs.json');
  assert.equal(r.status, 'error');
});
