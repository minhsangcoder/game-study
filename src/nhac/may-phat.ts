// Máy phát của bài học: mỗi lúc chỉ nghe một đoạn, lặp tới khi bấm dừng. Cứ 25 ms nhìn trước một chút rồi hẹn giờ các nốt sắp tới, nên sửa lúc đang nghe là nghe thấy ngay.
import { useSyncExternalStore } from 'react';
import { audioCtx, takeOver } from './am-thanh.ts';
import { partSteps, stepSec, swung, type Song } from './bai.ts';
import { Mixer } from './ban-tron.ts';
import { notesOf } from './dung.ts';
import { isReady, loadSong } from './tieng.ts';

interface State { id: string | null; wait: boolean; err: string; bad: string | null } // bad: đoạn bị lỗi khi tải tiếng

let state: State = { id: null, wait: false, err: '', bad: null }, song: Song | null = null, mix: Mixer | null = null;
let playing = false, t0 = 0, next = 0, rate = 0.125, timer = 0, frame = 0;
const subs = new Set<() => void>(), frames = new Set<() => void>();
const set = (c: Partial<State>) => { state = { ...state, ...c }; subs.forEach(f => f()); frames.forEach(f => f()); };

/** Bàn mix nối ra loa, có chặn đỉnh để không vỡ tiếng. */
function mixer() {
  if (mix) return mix;
  const c = audioCtx(), lim = c.createDynamicsCompressor();
  lim.threshold.value = -3; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12; lim.knee.value = 2; lim.connect(c.destination);
  return mix = new Mixer(c, lim);
}
function tick() {
  const s = song!, p = s.parts[0], c = audioCtx(), n = partSteps(s, p), until = (c.currentTime + (document.hidden ? 1.6 : 0.14) - t0) / rate;
  while (next < until) {
    const base = Math.floor(next / n) * n, a = next - base, b = Math.min(until, base + n) - base;
    for (const t of s.tracks) for (const x of notesOf(s, p, t)) { if (x[0] >= b) break; if (x[0] >= a) mixer().play(s, t, x, Math.max(c.currentTime, t0 + (base + swung(x[0], s)) * rate), x[1] * rate); }
    next = base + b;
  }
}
function start(s: Song) {
  const m = mixer(); m.set(s); rate = stepSec(s); next = 0; t0 = audioCtx().currentTime + 0.08; playing = true;
  if (s.vinyl) m.startVinyl(t0);
  tick(); timer = window.setInterval(tick, 25);
  const loop = () => { if (!playing) return; frames.forEach(f => f()); frame = requestAnimationFrame(loop); }; loop();
}

export function stopSong() {
  if (playing) { playing = false; clearInterval(timer); cancelAnimationFrame(frame); mix?.hush(); }
  if (state.id) set({ id: null, wait: false });
}
/** Bấm nút nghe: đang nghe đúng đoạn này thì dừng. Mã đoạn là s.id. */
export async function toggleSong(s: Song) {
  const was = state.id; stopSong(); if (was === s.id) return;
  takeOver(stopSong); audioCtx(); song = s; set({ id: s.id, wait: !isReady(s), err: '', bad: null });
  try { await loadSong(s); } catch (e) { if (state.id === s.id) set({ id: null, wait: false, err: (e as Error).message || String(e), bad: s.id }); return; }
  if (state.id !== s.id) return; // trong lúc tải đã bấm đoạn khác
  start(song); set({ wait: false });
}
/** Sửa đoạn đang nghe mà không ngắt tiếng. */
export function updateSong(s: Song) { if (state.id !== s.id) return; song = s; void loadSong(s); if (playing) mixer().set(s); }

const step = (id: string) => (state.id === id && playing && song ? Math.floor(Math.max(0, (audioCtx().currentTime - t0) / rate) % partSteps(song, song.parts[0])) : -1);
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; }, subFrame = (f: () => void) => { frames.add(f); return () => { frames.delete(f); }; };
export const useSong = () => useSyncExternalStore(sub, () => state);
/** Bước đang phát của đoạn `id`, -1 nếu không phát. */
export const useStep = (id: string) => useSyncExternalStore(subFrame, () => step(id));
