// Âm thanh dùng chung: tiếng đàn (piano thật, chưa tải xong thì tiếng tổng hợp).
import type { Seq } from '../content/types';
import { playPiano } from './piano';

export const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const SOL = ['Đô', 'Đô#', 'Rê', 'Rê#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
export const pc = (m: number) => ((m % 12) + 12) % 12;
export const noteName = (m: number) => NAMES[pc(m)] + (Math.floor(m / 12) - 1);
export const solName = (m: number) => SOL[pc(m)];
export const isBlack = (m: number) => [1, 3, 6, 8, 10].includes(pc(m));
export const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

let ctx: AudioContext | null = null;
let wave: PeriodicWave | null = null;
export function audioCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** Đường âm riêng, ngắt được để dừng các nốt đã hẹn giờ. */
export function newBus(): GainNode {
  const c = audioCtx(), g = c.createGain(); g.connect(c.destination); return g;
}

/** Phát một nốt đàn (số MIDI, 60 = Đô giữa C4). when: giây trễ so với bây giờ. */
export function playNote(m: number, when = 0, dur = 1.6, dest?: AudioNode, vol = 0.4) {
  const c = audioCtx(), t = c.currentTime + when;
  if (playPiano(c, m, t, dur, vol, dest ?? c.destination)) return;
  if (!wave) {
    const amp = [0, 1, 0.55, 0.32, 0.22, 0.13, 0.08, 0.05, 0.03];
    wave = c.createPeriodicWave(new Float32Array(amp.length), new Float32Array(amp));
  }
  const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
  o.setPeriodicWave(wave); o.frequency.value = hz(m);
  f.type = 'lowpass';
  f.frequency.setValueAtTime(hz(m) * 8, t); f.frequency.exponentialRampToValueAtTime(hz(m) * 2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(vol * 0.28, t + Math.min(0.35, dur * 0.5)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f); f.connect(g); g.connect(dest ?? c.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

/** Mỗi lúc chỉ một thứ kêu: ai bắt đầu phát thì đưa hàm tắt của mình vào đây, thứ đang phát trước đó sẽ bị tắt. */
let quiet: (() => void) | null = null;
export function takeOver(stop: () => void) { if (quiet !== stop) quiet?.(); quiet = stop; }

let seqBus: GainNode | null = null;
function stopSeq() { if (!seqBus) return; const b = seqBus; seqBus = null; b.gain.setTargetAtTime(0, audioCtx().currentTime, 0.02); setTimeout(() => b.disconnect(), 200); }
/** Phát nhiều nốt: mỗi phần tử là một nốt hoặc một hợp âm (mảng nốt), cách nhau gap giây. Bấm nghe đoạn khác thì đoạn cũ tắt. */
export function playSeq(seq: Seq, gap = 0.55) {
  stopSeq(); takeOver(stopSeq); const out = seqBus = newBus();
  seq.forEach((x, i) => (Array.isArray(x) ? x : [x]).forEach(m => playNote(m, i * gap, Array.isArray(x) ? 2 : 1.2, out, Array.isArray(x) ? 0.26 : 0.4)));
}
