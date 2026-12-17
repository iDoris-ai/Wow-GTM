import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { computeStepStatus } from './status.mjs';

const { steps } = JSON.parse(await readFile(new URL('../gtm/roles.json', import.meta.url), 'utf8'));
const leads = (...stages) => stages.map((stage, i) => ({ id: String(i), stage, emails: [] }));
const s = (input) => computeStepStatus({ steps, ...input });

test('空数据：三段全部 todo', () => {
  assert.deepEqual(s({}), { message: 'todo', deliver: 'todo', feedback: 'todo' });
});

test('message：看 icp.md / offer.md / site/index.html', () => {
  assert.equal(s({ files: { siteIndex: true } }).message, 'todo');
  assert.equal(s({ files: { icp: true } }).message, 'doing');
  assert.equal(s({ files: { offer: true } }).message, 'doing');
  assert.equal(s({ files: { icp: true, offer: true } }).message, 'doing');
  assert.equal(s({ files: { icp: true, offer: true, siteIndex: true } }).message, 'done');
});

test('deliver：无线索 todo / 有 new 或 drafted doing / 都发出 done', () => {
  assert.equal(s({ leads: [] }).deliver, 'todo');
  assert.equal(s({ leads: leads('new', 'sent') }).deliver, 'doing');
  assert.equal(s({ leads: leads('drafted') }).deliver, 'doing');
  assert.equal(s({ leads: [{ id: 'x' }] }).deliver, 'doing'); // 没写 stage 当 new
  assert.equal(s({ leads: leads('sent', 'replied', 'dropped') }).deliver, 'done');
});

test('feedback：无回应 todo / 有回应 doing / 全部 closed 或 dropped done', () => {
  assert.equal(s({ leads: leads('new', 'sent') }).feedback, 'todo');
  assert.equal(s({ leads: leads('sent', 'replied') }).feedback, 'doing');
  assert.equal(s({ leads: leads('closed', 'interested') }).feedback, 'doing');
  assert.equal(s({ leads: leads('closed', 'dropped') }).feedback, 'done');
});
