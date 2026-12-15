// 执行器：用 child_process.spawn（数组参数，不经过 shell）调用 `claude -p ... --output-format json`。
// 同一时间最多 maxConcurrent 个子进程，其余排队。动作运行记录写 data/runs.json；对话不记 runs。
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { REPO_ROOT } from './store.mjs';

const MAX_OUTPUT_CHARS = 100_000;
const MAX_STDOUT_BYTES = 5 * 1024 * 1024;
const RUN_TIMEOUT_MS = 30 * 60 * 1000;
const KEEP_RUNS = 500;
export const SESSION_ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// 无人值守权限：acceptEdits 让仓库内的文件读写不再询问；--permission-prompts none 让任何
// 还需要询问的操作直接被拒绝而不是挂住；allowedTools 只放行下面列出的工具。
// 不用 bypassPermissions / --dangerously-skip-permissions。
const BASE_TOOLS = [
  'Read', 'Glob', 'Grep', 'Write', 'Edit',
  'WebSearch', 'WebFetch', 'Skill',
  'Bash(node scripts/notify-telegram.mjs *)',
];
// 发信动作（needsApproval）额外需要 send-as-jason skill 里的 python3 脚本。
const SEND_TOOLS = [...BASE_TOOLS, 'Bash(python3 *)'];

export function buildArgs({ prompt, sessionId, canSend = false }) {
  const args = ['-p', prompt, '--output-format', 'json', '--permission-mode', 'acceptEdits', '--permission-prompts', 'none'];
  if (sessionId) {
    if (!SESSION_ID_RE.test(sessionId)) throw new Error('sessionId 格式不对');
    args.push('--resume', sessionId);
  }
  // --allowedTools 是可变参数，放最后，避免吞掉别的参数。
  args.push('--allowedTools', (canSend ? SEND_TOOLS : BASE_TOOLS).join(','));
  return args;
}

export function actionPrompt({ skill, action, input }) {
  const text = input && String(input).trim() ? String(input).trim() : '（无）';
  return `先读 skills/${skill}/SKILL.md，使用 skills/${skill}/SKILL.md 里的说明，执行动作 ${action}。输入：${text}`;
}

export function chatPrompt({ role, message, resumed }) {
  if (resumed) return `创始人说：${message}`;
  const skills = [...new Set((role.actions ?? []).map((a) => a.skill).filter(Boolean))];
  const files = skills.map((s) => `skills/${s}/SKILL.md`).join('、');
  return (
    `你是 GTM 工作组里的 ${role.name}（${role.title}）。先读 ${files || 'gtm/roles.json'} 了解你的职责和数据约定，` +
    `然后用中文简短回答创始人。对话里不要发邮件或执行对外动作，需要的话告诉他在面板上点哪个动作。\n创始人说：${message}`
  );
}

function truncate(s) {
  return s.length > MAX_OUTPUT_CHARS ? s.slice(0, MAX_OUTPUT_CHARS) + '\n…（输出已截断）' : s;
}

// 解析 claude --output-format json 的结果。
export function parseClaudeOutput(stdout) {
  const text = stdout.trim();
  try {
    const obj = JSON.parse(text);
    const result = typeof obj.result === 'string' ? obj.result : text;
    return { ok: !obj.is_error && obj.subtype !== 'error', result, sessionId: obj.session_id ?? null };
  } catch {
    return { ok: true, result: text, sessionId: null };
  }
}

export function createRunner({ store, repoRoot = REPO_ROOT, maxConcurrent = 2, bin, timeoutMs = RUN_TIMEOUT_MS } = {}) {
  const claudeBin = bin ?? process.env.GTM_CLAUDE_BIN ?? 'claude';
  let active = 0;
  const queue = [];
  const live = new Map(); // id → 运行记录（内存副本，供 GET /api/runs/:id）

  function pump() {
    while (active < maxConcurrent && queue.length > 0) {
      const job = queue.shift();
      active++;
      job.start().finally(() => {
        active--;
        pump();
      });
    }
  }

  function enqueue(start) {
    return new Promise((resolve, reject) => {
      queue.push({ start: () => start().then(resolve, reject) });
      pump();
    });
  }

  function exec(args) {
    return new Promise((resolve) => {
      let child;
      try {
        child = spawn(claudeBin, args, { cwd: repoRoot, shell: false, stdio: ['ignore', 'pipe', 'pipe'], env: process.env });
      } catch (err) {
        resolve({ code: -1, stdout: '', stderr: `无法启动 ${claudeBin}: ${err.message}` });
        return;
      }
      const out = [];
      let outBytes = 0;
      let stderr = '';
      child.stdout.on('data', (b) => {
        if (outBytes < MAX_STDOUT_BYTES) out.push(b);
        outBytes += b.length;
      });
      child.stderr.on('data', (b) => {
        stderr = (stderr + b.toString('utf8')).slice(-8000);
      });
      const timer = setTimeout(() => {
        stderr += `\n超时（${Math.round(timeoutMs / 1000)} 秒），已终止`;
        child.kill('SIGTERM');
      }, timeoutMs);
      child.on('error', (err) => {
        clearTimeout(timer);
        resolve({ code: -1, stdout: '', stderr: `无法启动 ${claudeBin}: ${err.message}` });
      });
      child.on('close', (code, signal) => {
        clearTimeout(timer);
        resolve({ code: code ?? (signal ? -1 : 0), stdout: Buffer.concat(out).toString('utf8'), stderr });
      });
    });
  }

  async function saveRun(run) {
    const { approvalIds, ...record } = run;
    await store.update('runs.json', (runs) => {
      const list = Array.isArray(runs) ? runs.filter((r) => r.id !== record.id) : [];
      list.push(record);
      return list.slice(-KEEP_RUNS);
    });
  }

  // 启动一次动作运行，立即返回运行记录；onFinish(run) 在结束后调用（例如把审批项标成 done）。
  async function startRun({ role, action, skill, input = '', canSend = false, onFinish }) {
    const run = {
      id: randomUUID(),
      role,
      action,
      input,
      status: 'queued',
      startedAt: new Date().toISOString(),
      endedAt: null,
      output: '',
    };
    live.set(run.id, run);
    await saveRun(run);
    enqueue(async () => {
      run.status = 'running';
      run.startedAt = new Date().toISOString();
      await saveRun(run);
      const { code, stdout, stderr } = await exec(buildArgs({ prompt: actionPrompt({ skill, action, input }), canSend }));
      const parsed = parseClaudeOutput(stdout);
      run.status = code === 0 && parsed.ok ? 'ok' : 'error';
      run.output = truncate(run.status === 'ok' ? parsed.result : [parsed.result, stderr.trim()].filter(Boolean).join('\n---\n') || `退出码 ${code}`);
      run.endedAt = new Date().toISOString();
      if (onFinish) {
        try {
          await onFinish(run);
        } catch (err) {
          run.output += `\n（收尾出错：${err.message}）`;
        }
      }
      await saveRun(run);
    }).catch(async (err) => {
      run.status = 'error';
      run.output = `运行失败：${err.message}`;
      run.endedAt = new Date().toISOString();
      await saveRun(run).catch(() => {});
    });
    return run;
  }

  async function chat({ role, message, sessionId }) {
    return enqueue(async () => {
      const prompt = chatPrompt({ role, message, resumed: Boolean(sessionId) });
      const { code, stdout, stderr } = await exec(buildArgs({ prompt, sessionId }));
      const parsed = parseClaudeOutput(stdout);
      if (code !== 0 || !parsed.ok) {
        throw new Error(truncate([parsed.result, stderr.trim()].filter(Boolean).join('\n') || `退出码 ${code}`));
      }
      return { reply: truncate(parsed.result), sessionId: parsed.sessionId ?? sessionId ?? null };
    });
  }

  async function getRun(id) {
    if (live.has(id)) return live.get(id);
    const runs = await store.read('runs.json');
    return runs.find((r) => r.id === id) ?? null;
  }

  // 服务重启后，上次没跑完的记录不会再有结果，标成 error。
  async function recoverStale() {
    await store.update('runs.json', (runs) => {
      if (!Array.isArray(runs)) return [];
      let changed = false;
      for (const r of runs) {
        if ((r.status === 'running' || r.status === 'queued') && !live.has(r.id)) {
          r.status = 'error';
          r.output = (r.output ? r.output + '\n' : '') + '服务重启，运行中断';
          r.endedAt = new Date().toISOString();
          changed = true;
        }
      }
      return changed ? runs : undefined;
    });
  }

  function isBusy(role, action) {
    for (const r of live.values()) {
      if (r.role === role && r.action === action && (r.status === 'queued' || r.status === 'running')) return true;
    }
    return false;
  }

  return { startRun, chat, getRun, recoverStale, isBusy, stats: () => ({ active, queued: queue.length }) };
}
