// Tiến độ học: XP, bài đã xong, chuỗi ngày, câu hay sai. Lưu localStorage, có thể chép sang máy khác bằng mã.
import { useSyncExternalStore } from 'react';

// Giữ nguyên tên khóa và các trường của bản cũ (lang, xp, done, streak) để không mất tiến độ đã có.
const KEY = 'gdlearn-v1';
const MAX_DAYS = 400;

export interface UnitDone { notes?: boolean; best?: number; pass?: boolean }
export interface Progress {
  lang: 'vi' | 'en';
  xp: number;
  done: Record<string, UnitDone>;      // khóa bài -> đã đọc, điểm cao nhất, đã qua
  streak: { n: number; last: string };
  days: string[];                      // các ngày có học, YYYY-MM-DD
  wrong: Record<string, number>;       // "khóa bài#số câu" -> số lần còn phải ôn
  last?: string;                       // khóa bài mở gần nhất
}
const EMPTY: Progress = { lang: 'vi', xp: 0, done: {}, streak: { n: 0, last: '' }, days: [], wrong: {} };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : 0);

const fmt = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function daysOfStreak(n: number, last: string): string[] {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(last);
  if (!m) return [];
  return Array.from({ length: Math.min(n, MAX_DAYS) }, (_, i) => fmt(new Date(+m[1], +m[2] - 1, +m[3] - i))).reverse();
}

/** Đọc dữ liệu lạ (bản cũ, mã dán vào) thành Progress hợp lệ; trả null nếu không phải tiến độ học. */
export function parseProgress(raw: unknown): Progress | null {
  if (!isObj(raw) || !isObj(raw.done)) return null;
  const done: Progress['done'] = {};
  for (const [k, v] of Object.entries(raw.done)) if (isObj(v)) done[k] = { notes: !!v.notes, best: Math.min(100, num(v.best)), pass: !!v.pass };
  const wrong: Progress['wrong'] = {};
  if (isObj(raw.wrong)) for (const [k, v] of Object.entries(raw.wrong)) if (num(v)) wrong[k] = num(v);
  const st = isObj(raw.streak) ? raw.streak : {};
  const last = typeof st.last === 'string' ? st.last : '';
  // Bản cũ chưa lưu từng ngày: suy ra từ chuỗi ngày liên tiếp, tính lùi từ ngày học cuối.
  const days = Array.isArray(raw.days) ? raw.days.filter((d): d is string => typeof d === 'string') : daysOfStreak(num(st.n), last);
  return { lang: raw.lang === 'en' ? 'en' : 'vi', xp: num(raw.xp), done, streak: { n: num(st.n), last }, days, wrong, last: typeof raw.last === 'string' ? raw.last : undefined };
}

function read(): Progress {
  try { return parseProgress(JSON.parse(localStorage.getItem(KEY) ?? 'null')) ?? EMPTY; } catch { return EMPTY; }
}

let state = read();
const listeners = new Set<() => void>();
function set(next: Progress) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* bộ nhớ đầy hoặc bị chặn */ }
  listeners.forEach(f => f());
}
// Mở web ở hai tab: tab kia lưu thì tab này đọc lại, tránh ghi đè tiến độ của nhau.
window.addEventListener('storage', e => { if (e.key === KEY) { state = read(); listeners.forEach(f => f()); } });

const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
export const useProgress = () => useSyncExternalStore(subscribe, () => state);
export const getProgress = () => state;

/** Ngày theo giờ máy, lùi `back` ngày. */
export function dayKey(back = 0): string {
  const d = new Date(); d.setDate(d.getDate() - back);
  return fmt(d);
}
/** Chuỗi ngày hiện tại: đứt nếu cả hôm nay lẫn hôm qua đều chưa học. */
export const streakOf = (p: Progress) => (p.streak.last === dayKey() || p.streak.last === dayKey(1) ? p.streak.n : 0);

function touchDay(p: Progress): Progress {
  const t = dayKey();
  if (p.streak.last === t) return p;
  return { ...p, streak: { n: p.streak.last === dayKey(1) ? p.streak.n + 1 : 1, last: t }, days: [...p.days.filter(d => d !== t), t].slice(-MAX_DAYS) };
}

export const setLang = (lang: Progress['lang']) => set({ ...state, lang });
export const setLast = (key: string) => { if (state.last !== key) set({ ...state, last: key }); };

/** Đọc xong bài giảng: lần đầu được 5 XP. */
export function markRead(key: string) {
  const old = state.done[key] ?? {};
  set(touchDay({ ...state, xp: state.xp + (old.notes ? 0 : 5), done: { ...state.done, [key]: { ...old, notes: true } } }));
}

export interface QuizResult { total: number; missed: string[]; right: string[] }
/** Ghi kết quả một lượt bài tập. key null là lượt ôn tập. Trả về XP và % đúng ngay lần đầu. */
export function saveQuiz(key: string | null, r: QuizResult) {
  const acc = r.total ? Math.round((r.right.length / r.total) * 100) : 0;
  const xp = r.total * 2 + (acc === 100 ? 5 : 0);
  const wrong = { ...state.wrong };
  for (const id of r.missed) wrong[id] = 2;                 // sai: phải làm đúng 2 lượt mới hết nợ
  for (const id of r.right) if (wrong[id]) { if (wrong[id] > 1) wrong[id]--; else delete wrong[id]; }
  const done = { ...state.done };
  if (key) { const old = done[key] ?? {}; done[key] = { ...old, best: Math.max(old.best ?? 0, acc), pass: true }; }
  set(touchDay({ ...state, xp: state.xp + xp, wrong, done }));
  return { xp, acc };
}

export const resetProgress = () => set({ ...EMPTY, lang: state.lang });

/** Gộp hai bản tiến độ, luôn giữ phần cao hơn nên không bao giờ mất bài đã học. */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const done = { ...a.done };
  for (const [k, v] of Object.entries(b.done)) { const o = done[k] ?? {}; done[k] = { notes: !!(o.notes || v.notes), best: Math.max(o.best ?? 0, v.best ?? 0), pass: !!(o.pass || v.pass) }; }
  const newer = b.streak.last > a.streak.last || (b.streak.last === a.streak.last && b.streak.n > a.streak.n) ? b.streak : a.streak;
  return { ...a, xp: Math.max(a.xp, b.xp), done, streak: newer, days: [...new Set([...a.days, ...b.days])].sort().slice(-MAX_DAYS), wrong: { ...b.wrong, ...a.wrong }, last: a.last ?? b.last };
}

/** Mã chép sang máy khác (JSON dạng base64, chịu được dấu tiếng Việt). */
export const exportCode = () => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(state))));
export function importCode(code: string): boolean {
  try {
    const bytes = Uint8Array.from(atob(code.trim()), c => c.charCodeAt(0));
    const p = parseProgress(JSON.parse(new TextDecoder().decode(bytes)));
    if (!p) return false;
    set(mergeProgress(state, p));
    return true;
  } catch { return false; }
}
