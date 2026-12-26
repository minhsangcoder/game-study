// Vẽ bảng nốt (cuộn nốt hoặc lưới trống) lên canvas. Hàm thuần: nhận canvas, đoạn phối và các nốt. Màu lấy từ index.css để theo nền sáng, tối.
import { LANE_NAME, LANES, partSteps, type Note, type Song } from './bai.ts';
import { chordSpans } from './dung.ts';
import { chordName, mod, namesIn, tones } from './hop-am.ts';

export const GUT = 78; // cột tên bên trái
const TOP = 22;        // hàng số ô nhịp và hợp âm phía trên
/** rows: các hàng từ trên xuống (số tiếng trống hoặc cao độ), rowH và cell là cỡ một ô. */
export interface Board { rows: number[]; rowH: number; cell: number; drum: boolean }

export function boardOf(drum: boolean, notes: Note[], cell: number): Board {
  const ms = notes.map(n => n[2]);
  if (drum) return { rows: [...new Set([0, 1, 4, ...ms])].sort((a, b) => a - b), rowH: 30, cell, drum };
  const lo = Math.min(...ms) - 2, hi = Math.max(...ms) + 2;
  return { rows: Array.from({ length: hi - lo + 1 }, (_, i) => hi - i), rowH: 16, cell, drum };
}
export const boardHeight = (b: Board) => TOP + b.rows.length * b.rowH;

/** head: bước đang phát, -1 là không phát. */
export function drawBoard(cv: HTMLCanvasElement, s: Song, b: Board, notes: Note[], head: number) {
  const W = cv.clientWidth, H = cv.clientHeight, dpr = devicePixelRatio || 1, g = cv.getContext('2d')!, look = getComputedStyle(cv), color = (k: string) => look.getPropertyValue(k).trim();
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.textBaseline = 'middle';
  const p = s.parts[0], X = (t: number) => GUT + t * b.cell, n = partSteps(s, p), beat = s.spb / 4, y = (i: number) => TOP + i * b.rowH, spans = chordSpans(s, p), scale = s.minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11];
  b.rows.forEach((r, i) => { g.fillStyle = color((b.drum ? i % 2 : !scale.includes(mod(r - s.key))) ? '--roll-b' : '--roll-a'); g.fillRect(GUT, y(i), W, b.rowH - 1); });
  if (!b.drum) { g.fillStyle = color('--roll-chord'); for (const [a, e, c] of spans) { const pcs = tones(c, s.key); b.rows.forEach((r, i) => { if (pcs.includes(mod(r))) g.fillRect(X(a), y(i), (e - a) * b.cell, b.rowH - 1); }); } }
  for (let t = 0; t <= n; t++) { g.fillStyle = color(t % beat === 0 ? '--roll-bar' : '--roll-line'); g.globalAlpha = t % s.spb === 0 ? 1 : t % beat === 0 ? 0.55 : 1; g.fillRect(X(t), t % s.spb === 0 ? 0 : TOP, 1, H); }
  for (const x of notes) {
    const i = b.rows.indexOf(x[2]), w = Math.max(5, (b.drum ? 1 : x[1]) * b.cell - 2), on = head >= Math.floor(x[0]) && head < x[0] + Math.max(0.8, x[1]);
    g.fillStyle = color(on ? '--fire' : '--primary'); g.globalAlpha = on ? 1 : 0.4 + 0.6 * x[3];
    g.beginPath(); g.roundRect(X(x[0]) + 1, y(i) + (b.drum ? 4 : 1), w, b.rowH - (b.drum ? 9 : 3), 4); g.fill();
  }
  g.globalAlpha = 1;
  if (head >= 0) { g.fillStyle = color('--fire'); g.fillRect(X(head), 0, 2, H); }
  g.font = `600 11px ${look.fontFamily}`;
  for (let q = 0; q < p.bars; q++) { g.fillStyle = color('--muted'); g.fillText(String(q + 1), X(q * s.spb) + 5, TOP / 2); }
  g.fillStyle = color('--ink'); for (const [a, , c] of spans) g.fillText(chordName(c, s.key, s.minor), X(a) + 22, TOP / 2);
  b.rows.forEach((r, i) => {
    if (!b.drum && !scale.includes(mod(r - s.key))) return;
    g.fillStyle = color(!b.drum && mod(r - s.key) === 0 ? '--ink' : '--muted');
    g.fillText(b.drum ? LANE_NAME[LANES[r]] : namesIn(s.key, s.minor)[mod(r)] + (Math.floor(r / 12) - 1), 6, y(i) + b.rowH / 2, GUT - 10);
  });
}
