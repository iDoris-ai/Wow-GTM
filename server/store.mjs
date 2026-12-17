// data/ 下 JSON 文件的读写。原子写：先写临时文件再 rename。
// 同一进程内对同一文件的「读-改-写」用 promise 链串行，避免互相覆盖。
import { mkdir, readFile, writeFile, rename, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OUTPUT_DIRS = ['outbox', 'inbox', 'posters', 'xhs', 'site'];

export function defaultDataDir() {
  return path.resolve(process.env.GTM_DATA_DIR || path.join(REPO_ROOT, 'data'));
}

export function createStore(dataDir = defaultDataDir()) {
  const dir = path.resolve(dataDir);
  const chains = new Map();

  function fileOf(name) {
    if (!/^[a-z][a-z0-9_-]*\.json$/.test(name)) throw new Error(`非法数据文件名: ${name}`);
    return path.join(dir, name);
  }

  async function init() {
    await mkdir(dir, { recursive: true });
    for (const sub of OUTPUT_DIRS) await mkdir(path.join(dir, sub), { recursive: true });
  }

  // 文件不存在返回 fallback（默认空数组）；内容坏了直接抛错，不能当空数组再写回去把数据冲掉。
  async function read(name, fallback = []) {
    let text;
    try {
      text = await readFile(fileOf(name), 'utf8');
    } catch (err) {
      if (err.code === 'ENOENT') return structuredClone(fallback);
      throw err;
    }
    if (text.trim() === '') return structuredClone(fallback);
    try {
      return JSON.parse(text);
    } catch (err) {
      throw new Error(`${name} 不是合法 JSON：${err.message}`);
    }
  }

  async function write(name, value) {
    const file = fileOf(name);
    await mkdir(dir, { recursive: true });
    const tmp = `${file}.${process.pid}.${randomBytes(6).toString('hex')}.tmp`;
    try {
      await writeFile(tmp, JSON.stringify(value, null, 2) + '\n', 'utf8');
      await rename(tmp, file);
    } catch (err) {
      await rm(tmp, { force: true });
      throw err;
    }
  }

  // fn(current) 返回新值；返回 undefined 表示不写。整个过程对同名文件串行。
  function update(name, fn, fallback = []) {
    const prev = chains.get(name) ?? Promise.resolve();
    const next = prev.catch(() => {}).then(async () => {
      const current = await read(name, fallback);
      const result = await fn(current);
      if (result !== undefined) await write(name, result);
      return result === undefined ? current : result;
    });
    chains.set(name, next);
    return next;
  }

  // data/ 内某个相对路径是否是已存在的文件。
  async function exists(rel) {
    const abs = resolveInside(rel);
    if (!abs) return false;
    try {
      return (await stat(abs)).isFile();
    } catch {
      return false;
    }
  }

  // 把 data/ 内的相对路径（可带或不带开头的 "data/"）解析成绝对路径；越界返回 null。
  function resolveInside(rel) {
    if (typeof rel !== 'string' || rel === '' || rel.includes('\0')) return null;
    const cleaned = rel.replace(/^\.?\/?data\//, '');
    if (path.isAbsolute(cleaned)) return null;
    const abs = path.resolve(dir, cleaned);
    if (!abs.startsWith(dir + path.sep)) return null;
    return abs;
  }

  return { dir, init, read, write, update, exists, resolveInside };
}
