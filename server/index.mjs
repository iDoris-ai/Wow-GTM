// GTM 工作组本地服务：只监听 127.0.0.1，零依赖。
// 用法：node server/index.mjs（端口 GTM_PORT，默认 8731；数据目录 GTM_DATA_DIR，默认 ./data）
import http from 'node:http';
import { readFile, writeFile, realpath, stat } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createStore, REPO_ROOT, OUTPUT_DIRS } from './store.mjs';
import { createRunner, SESSION_ID_RE } from './runner.mjs';
import { computeStepStatus } from './status.mjs';

const PANEL_DIR = path.join(REPO_ROOT, 'panel');
const ROLES_FILE = path.join(REPO_ROOT, 'gtm', 'roles.json');
const MAX_BODY = 1024 * 1024;
const MAX_TEXT = 20_000;
export const STAGES = ['new', 'drafted', 'sent', 'replied', 'interested', 'closed', 'dropped'];
export const BLOCKERS = ['', 'no-reply', 'unclear', 'no-need', 'price-timing', 'interested'];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function sendJson(res, status, body) {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(text);
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new HttpError(413, '请求体过大');
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString('utf8');
  if (text.trim() === '') return {};
  try {
    const obj = JSON.parse(text);
    if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('需要 JSON 对象');
    return obj;
  } catch (err) {
    throw new HttpError(400, `请求体不是合法 JSON：${err.message}`);
  }
}

function str(v, field, { required = false, max = MAX_TEXT } = {}) {
  if (v == null || v === '') {
    if (required) throw new HttpError(400, `缺少 ${field}`);
    return '';
  }
  if (typeof v !== 'string') throw new HttpError(400, `${field} 必须是字符串`);
  if (v.length > max) throw new HttpError(400, `${field} 太长`);
  return v;
}

function httpUrl(v, field) {
  const s = str(v, field, { max: 2000 }).trim();
  if (!s) return '';
  let u;
  try {
    u = new URL(s);
  } catch {
    throw new HttpError(400, `${field} 不是合法网址`);
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new HttpError(400, `${field} 只能是 http/https 网址`);
  return u.href;
}

function normalizeEmails(v) {
  if (v == null) return [];
  if (!Array.isArray(v)) throw new HttpError(400, 'emails 必须是数组');
  if (v.length > 50) throw new HttpError(400, 'emails 太多');
  return v.map((e, i) => {
    const obj = typeof e === 'string' ? { address: e } : e;
    if (!obj || typeof obj !== 'object') throw new HttpError(400, `emails[${i}] 格式不对`);
    const address = str(obj.address, `emails[${i}].address`, { required: true, max: 320 }).trim();
    if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(address)) throw new HttpError(400, `邮箱格式不对：${address}`);
    return { address, sourceUrl: httpUrl(obj.sourceUrl, `emails[${i}].sourceUrl`) };
  });
}

// 在 base 目录内解析 URL 路径；越界、不存在、不是文件都返回 null。会跟随符号链接后再检查一次。
async function resolveStatic(baseDir, urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  if (decoded.includes('\0') || decoded.includes('\\')) return null;
  const base = await realpath(baseDir).catch(() => null);
  if (!base) return null;
  const abs = path.resolve(base, '.' + path.posix.normalize('/' + decoded));
  if (abs !== base && !abs.startsWith(base + path.sep)) return null;
  try {
    const real = await realpath(abs);
    if (real !== base && !real.startsWith(base + path.sep)) return null;
    const st = await stat(real);
    if (st.isDirectory()) {
      const index = path.join(real, 'index.html');
      const st2 = await stat(index).catch(() => null);
      return st2?.isFile() ? index : null;
    }
    return st.isFile() ? real : null;
  } catch {
    return null;
  }
}

async function serveFile(res, file, extraHeaders = {}) {
  const body = await readFile(file);
  res.writeHead(200, {
    'Content-Type': MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  });
  res.end(body);
}

export async function loadRoles(file = ROLES_FILE) {
  return JSON.parse(await readFile(file, 'utf8'));
}

export function createApp({ dataDir, rolesFile = ROLES_FILE, runner: injectedRunner, maxConcurrent = 2 } = {}) {
  const store = createStore(dataDir);
  const runner = injectedRunner ?? createRunner({ store, maxConcurrent });
  let port = 0;

  const allowedHosts = () => new Set([`127.0.0.1:${port}`, `localhost:${port}`]);
  const allowedOrigins = () => new Set([`http://127.0.0.1:${port}`, `http://localhost:${port}`]);

  function findAction(registry, roleId, actionId) {
    const role = registry.roles.find((r) => r.id === roleId);
    if (!role) throw new HttpError(400, `未知角色：${roleId}`);
    if (actionId === undefined) return { role };
    const action = role.actions.find((a) => a.id === actionId);
    if (!action) throw new HttpError(400, `角色 ${roleId} 没有动作：${actionId}`);
    return { role, action };
  }

  async function approvalsWithFiles(approvals) {
    return Promise.all(
      approvals.map(async (a) => {
        if (a.status !== 'pending' || !a.payload?.file) return a;
        const abs = store.resolveInside(a.payload.file);
        if (!abs) return a;
        const fileBody = await readFile(abs, 'utf8').catch(() => null);
        return fileBody == null ? a : { ...a, fileBody };
      }),
    );
  }

  async function getState() {
    const registry = await loadRoles(rolesFile);
    const [leads, approvals, runs, icp, offer, siteIndex] = await Promise.all([
      store.read('leads.json'),
      store.read('approvals.json'),
      store.read('runs.json'),
      store.exists('icp.md'),
      store.exists('offer.md'),
      store.exists('site/index.html'),
    ]);
    return {
      roles: registry.roles,
      steps: registry.steps,
      leads,
      approvals: await approvalsWithFiles(approvals),
      runs: runs.slice(-50).reverse(),
      stepStatus: computeStepStatus({ steps: registry.steps, leads, files: { icp, offer, siteIndex } }),
    };
  }

  async function postRun(body) {
    const registry = await loadRoles(rolesFile);
    const roleId = str(body.role, 'role', { required: true, max: 64 });
    const actionId = str(body.action, 'action', { required: true, max: 64 });
    const { role, action } = findAction(registry, roleId, actionId);
    if (!/^[a-z0-9-]+$/.test(action.skill ?? '')) throw new HttpError(500, `roles.json 里 ${roleId}.${actionId} 的 skill 不合法`);
    const input = str(body.input, 'input');
    let approvalIds = [];
    if (action.needsApproval) {
      const approvals = await store.read('approvals.json');
      approvalIds = approvals
        .filter((a) => a.role === role.id && a.action === action.id && a.status === 'approved')
        .map((a) => a.id);
      if (approvalIds.length === 0) throw new HttpError(409, `「${action.label}」需要先在面板批准至少一项`);
      if (runner.isBusy(role.id, action.id)) throw new HttpError(409, `「${action.label}」已经在跑，等它结束`);
    }
    const run = await runner.startRun({
      role: role.id,
      action: action.id,
      skill: action.skill,
      input,
      canSend: Boolean(action.needsApproval),
      // 发信成功后，把这次带出去的已批准项标成 done，防止下次重复发送。
      onFinish: action.needsApproval
        ? async (r) => {
            if (r.status !== 'ok') return;
            const now = new Date().toISOString();
            await store.update('approvals.json', (list) =>
              list.map((a) => (approvalIds.includes(a.id) && a.status === 'approved' ? { ...a, status: 'done', doneAt: now } : a)),
            );
          }
        : undefined,
    });
    return { id: run.id, status: run.status };
  }

  async function postApproval(id, body) {
    const decision = body.decision;
    if (decision !== 'approved' && decision !== 'rejected') throw new HttpError(400, 'decision 只能是 approved 或 rejected');
    const newBody = body.body === undefined ? undefined : str(body.body, 'body', { max: 200_000 });
    let result;
    await store.update('approvals.json', async (list) => {
      const idx = list.findIndex((a) => a.id === id);
      if (idx === -1) throw new HttpError(404, '找不到这条审批');
      const item = list[idx];
      if (item.status !== 'pending') throw new HttpError(409, `这条审批已经是 ${item.status}，不能再改`);
      const next = { ...item, status: decision, decidedAt: new Date().toISOString() };
      if (newBody !== undefined && decision === 'approved') {
        if (item.payload?.file) {
          const abs = store.resolveInside(item.payload.file);
          if (!abs) throw new HttpError(400, '审批项的草稿路径不在 data/ 内');
          await writeFile(abs, newBody, 'utf8');
        } else {
          next.body = newBody;
        }
        next.edited = true;
      }
      list[idx] = next;
      result = next;
      return list;
    });
    return result;
  }

  async function postLead(body) {
    const now = new Date().toISOString();
    const id = body.id == null ? null : str(body.id, 'id', { max: 100 });
    const patch = {};
    if (body.company !== undefined) patch.company = str(body.company, 'company', { max: 200 }).trim();
    if (body.url !== undefined) patch.url = httpUrl(body.url, 'url');
    if (body.emails !== undefined) patch.emails = normalizeEmails(body.emails);
    if (body.note !== undefined) patch.note = str(body.note, 'note', { max: 5000 });
    if (body.channel !== undefined) patch.channel = str(body.channel, 'channel', { max: 200 }).trim();
    if (body.quote !== undefined) patch.quote = str(body.quote, 'quote', { max: 5000 });
    if (body.blocker !== undefined) {
      const b = body.blocker ?? '';
      if (!BLOCKERS.includes(b)) throw new HttpError(400, `blocker 只能是 ${BLOCKERS.filter(Boolean).join('/')} 或空`);
      patch.blocker = b;
    }
    if (body.stage !== undefined) {
      if (!STAGES.includes(body.stage)) throw new HttpError(400, `stage 只能是 ${STAGES.join('/')}`);
      patch.stage = body.stage;
    }
    let lead;
    await store.update('leads.json', (list) => {
      if (id) {
        const idx = list.findIndex((l) => l.id === id);
        if (idx === -1) throw new HttpError(404, '找不到这条线索');
        list[idx] = lead = { ...list[idx], ...patch, updatedAt: now };
        return list;
      }
      if (!patch.company) throw new HttpError(400, '新线索要填公司名');
      lead = { id: randomUUID(), company: patch.company, url: patch.url ?? '', emails: patch.emails ?? [], note: patch.note ?? '', stage: patch.stage ?? 'new', channel: patch.channel ?? '', quote: patch.quote ?? '', blocker: patch.blocker ?? '', updatedAt: now };
      list.push(lead);
      return list;
    });
    return lead;
  }

  async function postChat(body) {
    const registry = await loadRoles(rolesFile);
    const { role } = findAction(registry, str(body.role, 'role', { required: true, max: 64 }));
    const message = str(body.message, 'message', { required: true }).trim();
    if (!message) throw new HttpError(400, '缺少 message');
    let sessionId = null;
    if (body.sessionId != null && body.sessionId !== '') {
      sessionId = str(body.sessionId, 'sessionId', { max: 64 });
      if (!SESSION_ID_RE.test(sessionId)) throw new HttpError(400, 'sessionId 格式不对');
    }
    try {
      return await runner.chat({ role, message, sessionId });
    } catch (err) {
      throw new HttpError(502, `对话失败：${err.message}`);
    }
  }

  async function handle(req, res) {
    const host = req.headers.host ?? '';
    if (!allowedHosts().has(host)) return sendJson(res, 403, { error: 'Host 不允许' });

    const url = new URL(req.url, `http://${host}`);
    const p = url.pathname;

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      if (req.method !== 'POST') return sendJson(res, 405, { error: '不支持的方法' });
      if (!allowedOrigins().has(req.headers.origin ?? '')) return sendJson(res, 403, { error: 'Origin 不允许' });
      const ct = (req.headers['content-type'] ?? '').split(';')[0].trim().toLowerCase();
      if (ct !== 'application/json') return sendJson(res, 415, { error: '需要 Content-Type: application/json' });
      const body = await readBody(req);
      if (p === '/api/run') return sendJson(res, 202, await postRun(body));
      if (p === '/api/leads') return sendJson(res, 200, await postLead(body));
      if (p === '/api/chat') return sendJson(res, 200, await postChat(body));
      const m = p.match(/^\/api\/approvals\/([^/]+)$/);
      if (m) return sendJson(res, 200, await postApproval(decodeURIComponent(m[1]), body));
      return sendJson(res, 404, { error: '没有这个接口' });
    }

    if (p === '/api/state') return sendJson(res, 200, await getState());
    const rm = p.match(/^\/api\/runs\/([^/]+)$/);
    if (rm) {
      const run = await runner.getRun(decodeURIComponent(rm[1]));
      return run ? sendJson(res, 200, run) : sendJson(res, 404, { error: '找不到这次运行' });
    }
    if (p.startsWith('/api/')) return sendJson(res, 404, { error: '没有这个接口' });

    if (p.startsWith('/files/')) {
      // 只提供产出目录（outbox/inbox/posters/xhs/site）和 data/ 根下的 .md（如 icp.md、offer.md），不提供 data/*.json。
      const rest = p.slice('/files/'.length);
      const top = rest.split('/')[0];
      let file = null;
      if (OUTPUT_DIRS.includes(top)) file = await resolveStatic(path.join(store.dir, top), rest.slice(top.length));
      else if (/^[A-Za-z0-9_-]+\.md$/.test(rest)) file = await resolveStatic(store.dir, '/' + rest);
      if (!file) return sendJson(res, 404, { error: '找不到文件' });
      // 产出的 HTML 可能夹带抓来的网页内容：用 CSP sandbox 让它成为不透明源，调不了本服务的接口。
      return serveFile(res, file, { 'Content-Security-Policy': 'sandbox allow-scripts allow-popups' });
    }

    const file = await resolveStatic(PANEL_DIR, p === '/' ? '/index.html' : p);
    if (!file) return sendJson(res, 404, { error: '找不到文件' });
    return serveFile(res, file, {
      'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; frame-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
    });
  }

  const server = http.createServer((req, res) => {
    handle(req, res).catch((err) => {
      const status = err instanceof HttpError ? err.status : 500;
      if (status === 500) console.error(err);
      if (!res.headersSent) sendJson(res, status, { error: err.message });
      else res.end();
    });
  });

  return {
    server,
    store,
    runner,
    async listen(listenPort = 8731) {
      await store.init();
      await runner.recoverStale?.();
      await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(listenPort, '127.0.0.1', resolve);
      });
      port = server.address().port;
      return port;
    },
    close: () => new Promise((resolve) => server.close(() => resolve())),
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const app = createApp();
  const port = await app.listen(Number(process.env.GTM_PORT || 8731));
  console.log(`GTM 面板：http://127.0.0.1:${port}/  （数据目录 ${app.store.dir}）`);
}
