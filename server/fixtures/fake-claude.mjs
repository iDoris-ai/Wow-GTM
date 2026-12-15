#!/usr/bin/env node
// 测试用假 claude：把收到的参数原样回显成 claude --output-format json 的格式。
// FAKE_CLAUDE_FAIL=1 时以非零码退出；FAKE_CLAUDE_DELAY_MS 控制耗时。
const args = process.argv.slice(2);
const delay = Number(process.env.FAKE_CLAUDE_DELAY_MS || 0);
await new Promise((r) => setTimeout(r, delay));
if (process.env.FAKE_CLAUDE_FAIL === '1') {
  process.stderr.write('fake failure\n');
  process.exit(1);
}
const resumeIdx = args.indexOf('--resume');
const sessionId = resumeIdx >= 0 ? args[resumeIdx + 1] : '11111111-2222-3333-4444-555555555555';
process.stdout.write(
  JSON.stringify({ type: 'result', subtype: 'success', is_error: false, result: `FAKE ${JSON.stringify(args)}`, session_id: sessionId, cwd: process.cwd() }),
);
