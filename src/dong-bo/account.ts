// Tài khoản và đồng bộ. Web vẫn chạy đủ khi chưa đăng nhập hoặc mất mạng: học trên máy trước, có mạng thì gộp lên.
// Mỗi máy nhớ `base`, bản tiến độ đã khớp ở lần đồng bộ trước, để biết từ đó đến giờ mỗi bên thêm gì (mergeSync).
import { useSyncExternalStore } from 'react';
import { fire, fireEnds } from '../lib/lua';
import { EMPTY, getProgress, mergeSync, onProgress, parseProgress, replaceProgress, resetProgress, sameProgress, type Progress } from '../lib/progress';
import { firebaseConfig } from './config';
import type { Points } from '../lib/so-diem';
import type { Rank, Saved } from './firebase';

export const ACCOUNT_ON = !!firebaseConfig;
const META = 'gdlearn-tai-khoan', STASH = 'gdlearn-cat-tam-';   // STASH + uid: tiến độ của người vừa đổi tài khoản trên máy này

interface Meta { uid: string; base: Progress | null; out?: boolean; sent?: { rev: string; data: Progress } }
export interface Account {
  status: 'off' | 'loading' | 'out' | 'in' | 'failed';       // off: chưa cần tải Firebase; failed: chưa tải được
  uid?: string; email?: string; password?: boolean;           // email chỉ hiện cho chính chủ; password: đăng nhập bằng mật khẩu
  sync: 'idle' | 'busy' | 'error'; at?: number;               // at: lần đồng bộ xong gần nhất
  rank?: Rank | null;                                         // null: không tham gia bảng xếp hạng
  held?: 'cap' | 'denied';                                    // cap: điểm trên máy cao hơn trần trong ngày; denied: máy chủ không nhận
}

let acc: Account = { status: ACCOUNT_ON ? 'loading' : 'off', sync: 'idle' };
const subs = new Set<() => void>();
const put = (x: Partial<Account>) => { acc = { ...acc, ...x }; subs.forEach(f => f()); };
export const useAccount = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f); }; }, () => acc);

function readJson(key: string): Record<string, unknown> | null { try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return null; } }
function getMeta(): Meta | null {
  const m = readJson(META);
  if (!m || typeof m.uid !== 'string') return null;
  const sent = m.sent as Meta['sent'], data = sent && parseProgress(sent.data);
  return { uid: m.uid, base: parseProgress(m.base), out: !!m.out, sent: sent && data ? { rev: String(sent.rev), data } : undefined };
}
const setMeta = (m: Meta | null) => { try { if (m) localStorage.setItem(META, JSON.stringify(m)); else localStorage.removeItem(META); } catch { /* bộ nhớ bị chặn */ } };

type Api = typeof import('./firebase');
let api: Promise<Api> | null = null;
/** Tải Firebase và theo dõi đăng nhập. Gọi nhiều lần vẫn chỉ tải một lần; tải hỏng thì lần sau thử lại. */
export function openAccount(): Promise<Api> {
  if (!api) {
    put({ status: 'loading' });
    api = import('./firebase').then(m => { m.watchUser(u => (u ? enter(u.uid, u.email ?? '', m.usesPassword(u)) : leave())); return m; });
    api.catch(() => { api = null; put({ status: 'failed' }); });
  }
  return api;
}

function enter(uid: string, email: string, password: boolean) {
  const old = getMeta();
  if (!old) setMeta({ uid, base: null });                    // lần đầu trên máy này: gộp phần đã học khi chưa đăng nhập
  else if (old.uid === uid) setMeta({ ...old, out: false });
  else {                                                     // người khác dùng chung máy: cất phần của người trước, không trộn
    try { localStorage.setItem(STASH + old.uid, JSON.stringify({ ...old, mine: getProgress() })); } catch { return void put({ status: 'in', uid, email, password, sync: 'error' }); }
    const back = readJson(STASH + uid);
    setMeta({ uid, base: parseProgress(back?.base) });
    quietly(() => replaceProgress(parseProgress(back?.mine) ?? { ...EMPTY, lang: getProgress().lang }));
    localStorage.removeItem(STASH + uid);
  }
  put({ status: 'in', uid, email, password, rank: undefined, held: undefined, sync: 'idle', at: undefined });
  void sync();
}
function leave() {
  const m = getMeta();
  if (m) setMeta({ ...m, out: true });
  put({ status: 'out', uid: undefined, email: undefined, password: undefined, rank: undefined, held: undefined, sync: 'idle', at: undefined });
}

let muted = false, timer = 0, running: Promise<boolean> | null = null, again = false;
function quietly(f: () => void) { muted = true; try { f(); } finally { muted = false; } }

const pointsOf = (p: Progress): Points => ({ xp: Math.min(999_999, Math.round(p.xp)), fire: fire(p.days).n, until: fireEnds(p.days) });

/** Gộp với bản trên mạng. Trả về true nếu xong. `name`: đổi tên trên bảng xếp hạng, null là rời bảng. */
export function sync(name?: string | null): Promise<boolean> {
  if (running) { if (name === undefined) { again = true; return running; } return running.then(() => sync(name)); }
  running = locked(() => once(name)).finally(() => { running = null; if (again) { again = false; void sync(); } });
  return running;
}
const locked = <T,>(f: () => Promise<T>): Promise<T> => (navigator.locks ? navigator.locks.request('gdlearn-dong-bo', f) as Promise<T> : f());   // hai tab không đồng bộ cùng lúc

async function once(name?: string | null): Promise<boolean> {
  const uid = acc.uid, meta = getMeta();
  if (!uid || meta?.uid !== uid) return false;
  clearTimeout(timer);
  put({ sync: 'busy' });
  const mine = getProgress(), rev = crypto.randomUUID();
  let merged = mine;
  try {
    const m = await openAccount();
    await m.exchange(uid, (cloud: Saved | null) => {
      const theirs = cloud && parseProgress(JSON.parse(cloud.data));
      if (cloud && !theirs) throw new Error('bản trên mạng không đọc được');      // thà báo lỗi còn hơn ghi đè
      // Lần trước ghi được nhưng mất mạng trước khi nhận trả lời: bản đó chính là base mới.
      const base = cloud && meta.sent?.rev === cloud.rev ? meta.sent.data : meta.base;
      merged = theirs ? mergeSync(base, mine, theirs) : mine;
      const save = theirs && sameProgress(theirs, merged) ? undefined : { data: JSON.stringify(merged), rev };
      if (save) setMeta({ ...meta, sent: { rev, data: merged } });
      return save;
    });
    if (acc.uid !== uid) return false;                       // vừa đăng xuất hoặc đổi người trong lúc chờ
    const now = getProgress();                               // có thể vừa học thêm trong lúc chờ
    quietly(() => replaceProgress(now === mine ? merged : mergeSync(mine, now, merged)));
    setMeta({ uid, base: merged });
    // Tiến độ đã an toàn. Điểm xếp hạng ghi riêng, để máy chủ có từ chối điểm thì việc lưu bài học vẫn xong.
    const p = pointsOf(merged), rank = await m.saveRank(uid, p, name);
    if (acc.uid !== uid) return false;
    if (rank === 'denied') put({ sync: 'idle', at: Date.now(), held: 'denied', rank: acc.rank ?? null });
    else put({ sync: 'idle', at: Date.now(), rank, held: rank && (rank.xp < p.xp || rank.fire < p.fire) ? 'cap' : undefined });
    if (now !== mine) later();
    return rank !== 'denied' || name === undefined;
  } catch (e) {
    console.warn('Chưa đồng bộ được:', e);
    if (acc.uid === uid) { put({ sync: 'error' }); if (navigator.onLine) later(6e4); }
    return false;
  }
}
function later(ms = 2500) { clearTimeout(timer); timer = window.setTimeout(() => void sync(), ms); }

/** Đăng xuất: đẩy nốt phần chưa lưu lên trước. Tiến độ vẫn còn trên máy để học tiếp. */
export async function logout() { await Promise.race([sync(), new Promise(r => setTimeout(r, 6000))]); await (await openAccount()).logout(); }
/** Xóa tài khoản và dữ liệu trên mạng, giữ tiến độ ở máy này. */
export async function removeAccount(password?: string) { const m = await openAccount(); await m.removeAccount(password); setMeta(null); }
/** Xóa tiến độ. Đang đăng nhập thì xóa cả trên mạng; đã đăng xuất thì chỉ xóa ở máy, không đụng tới tài khoản. */
export function eraseProgress() {
  const m = getMeta();
  if (m?.out || acc.status === 'out') setMeta(null);
  resetProgress();
}

/** Gọi một lần lúc mở web. Người chưa từng đăng nhập thì không tải gì thêm. */
export function startAccount() {
  if (!ACCOUNT_ON) return;
  const m = getMeta();
  if (m && !m.out) void openAccount().catch(() => {}); else put({ status: 'out' });
  onProgress(() => { if (!muted && acc.status === 'in') later(); });
  window.addEventListener('online', () => { if (acc.status === 'in') void sync(); else if (acc.status === 'failed') void openAccount().catch(() => {}); });
  document.addEventListener('visibilitychange', () => {
    if (acc.status !== 'in') return;
    const changed = !sameProgress(getMeta()?.base ?? EMPTY, getProgress());
    if (document.hidden ? changed : Date.now() - (acc.at ?? 0) > 6e4) void sync();
  });
}
