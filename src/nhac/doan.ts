// Đổi đoạn nghe và lưới trống trong bài học thành một đoạn phối để dùng chung máy phát. Thuần tính toán, npm run check gọi thử từng đoạn.
import type { Clip, DrumRows } from '../content/types.ts';
import { LANES, type Chord, type Note, type Part, type Song, type Track } from './bai.ts';
import { BAI_MAU } from './bai-mau.ts';
import { HIT } from './dung.ts';
import { parseChord } from './hop-am.ts';

/** Đọc vòng hợp âm "C G/B Am F" (mỗi từ một ô nhịp, "C~G" là hai hợp âm một ô) thành 2 ô mỗi nhịp, lặp cho đủ `bars`. */
export function readProg(text: string, minor: boolean, bars?: number): (Chord | null)[] {
  const one = text.trim().split(/\s+/).flatMap(w => { const [a, b] = w.split('~'), k = minor ? 9 : 0; return [parseChord(a, k), b ? parseChord(b, k) : null]; });
  return Array.from({ length: (bars ?? one.length / 2) * 2 }, (_, i) => one[i % one.length]);
}
const newTrack = (id: string, kind: Track['kind'], inst: string, play: string, mix: Partial<Track> = {}): Track => ({ id, kind, inst, play, vol: 60, pan: 0, rev: 15, echo: 0, tone: 100, duck: 0, ...mix });
const wrap = (id: string, part: Omit<Part, 'id' | 'kind'>, rest: Pick<Song, 'bpm' | 'swing' | 'minor' | 'spb' | 'vinyl' | 'tracks'>): Song =>
  ({ v: 1, id, name: id, key: rest.minor ? 9 : 0, parts: [{ id: 'doan', kind: 'verse', ...part }], ...rest });

export function clipSong(id: string, c: Clip): Song {
  const minor = !!c.minor, bars = c.bars ?? c.prog.split(/\s+/).length, tracks = c.voices.map(([kind, inst, play, mix], i) => newTrack('t' + i, kind, inst, play, mix));
  return wrap(id, { bars, lv: c.lv ?? 2, chords: readProg(c.prog, minor, bars), tr: Object.fromEntries(tracks.map(t => [t.id, { on: true, seed: 0 }])) },
    { bpm: c.bpm, swing: c.swing ?? 0, minor, spb: c.spb ?? 16, vinyl: c.vinyl ?? 0, tracks });
}

/** Các hàng của lưới thành nốt trống. Số 2, 3, 4 là rền mấy tiếng trong một ô. */
export function gridNotes(rows: DrumRows): Note[] {
  return rows.flatMap(([lane, line]) => [...line].flatMap((ch, t): Note[] => {
    const n = +ch || 1, v = HIT[ch]; return v ? Array.from({ length: n }, (_, k) => [t + k / n, 1, LANES.indexOf(lane), n > 1 ? v * (0.8 + 0.3 * k / n) : v]) : [];
  })).sort((a, b) => a[0] - b[0]);
}
export function gridSong(id: string, g: { bpm: number; kit: string; swing?: number }, rows: DrumRows): Song {
  const bars = rows[0][1].length / 16;
  return wrap(id, { bars, lv: 2, chords: readProg('C', false, bars), tr: { t0: { on: true, seed: 0, notes: gridNotes(rows) } } },
    { bpm: g.bpm, swing: g.swing ?? 0, minor: false, spb: 16, vinyl: 0, tracks: [newTrack('t0', 'drum', g.kit, 'pop', { vol: 72, rev: 6 })] });
}

/** Bản phối mẫu cho khối bảng nốt, cắt lấy `bars` ô nhịp đầu nếu có. */
export function sampleSong(id: string, bars?: number): Song {
  const s = BAI_MAU[id]; if (!s) throw new Error('Không có bản phối mẫu ' + id);
  if (!bars) return s;
  const p = s.parts[0], end = bars * s.spb, tr = Object.fromEntries(Object.entries(p.tr).map(([k, l]) => [k, { ...l, notes: l.notes?.filter(n => n[0] < end) }]));
  return { ...s, parts: [{ ...p, bars, chords: p.chords.slice(0, bars * 2), tr }] };
}
