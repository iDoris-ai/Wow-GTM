import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createStore } from './store.mjs';

async function tmp() {
  return mkdtemp(path.join(tmpdir(), 'gtm-store-'));
}

test('init 建 data 目录和产出子目录', async () => {
  const dir = path.join(await tmp(), 'data');
  const store = createStore(dir);
  await store.init();
  for (const sub of ['outbox', 'inbox', 'posters', 'xhs', 'site']) {
    assert.ok((await stat(path.join(dir, sub))).isDirectory());
  }
});

test('文件不存在返回空数组', async () => {
  const store = createStore(await tmp());
  assert.deepEqual(await store.read('leads.json'), []);
});

test('原子写：写完只剩目标文件，没有临时文件残留', async () => {
  const dir = await tmp();
  const store = createStore(dir);
  await store.write('leads.json', [{ id: 'a' }]);
  assert.deepEqual(await readdir(dir), ['leads.json']);
  assert.deepEqual(JSON.parse(await readFile(path.join(dir, 'leads.json'), 'utf8')), [{ id: 'a' }]);
});

test('并发 update 串行执行，不丢写', async () => {
  const store = createStore(await tmp());
  await Promise.all(Array.from({ length: 20 }, (_, i) => store.update('runs.json', (l) => [...l, i])));
  const list = await store.read('runs.json');
  assert.equal(list.length, 20);
});

test('坏 JSON 抛错而不是当成空数组', async () => {
  const dir = await tmp();
  await writeFile(path.join(dir, 'leads.json'), '{oops');
  await assert.rejects(createStore(dir).read('leads.json'), /不是合法 JSON/);
});

test('非法文件名被拒', async () => {
  const store = createStore(await tmp());
  await assert.rejects(store.read('../x.json'));
});

test('resolveInside 拒绝越界路径，接受 data/ 前缀', async () => {
  const dir = await tmp();
  const store = createStore(dir);
  assert.equal(store.resolveInside('data/outbox/a.md'), path.join(dir, 'outbox', 'a.md'));
  assert.equal(store.resolveInside('outbox/a.md'), path.join(dir, 'outbox', 'a.md'));
  assert.equal(store.resolveInside('../etc/passwd'), null);
  assert.equal(store.resolveInside('data/../../x'), null);
  assert.equal(store.resolveInside('/etc/passwd'), null);
});
