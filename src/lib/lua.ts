// Giữ lửa: số ngày học liên tiếp, tính hoàn toàn từ danh sách ngày đã học nên gộp hai máy không bao giờ lệch.
// Cứ 7 ngày lửa được một lá chắn (giữ tối đa 2). Lỡ một ngày thì tự dùng một lá chắn, hết lá chắn thì lửa tắt.

export const SHIELD_EVERY = 7, SHIELD_MAX = 2;
export const MILESTONES = [3, 7, 14, 30, 50, 100, 200, 365];

export const fmtDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** Ngày theo giờ máy của người học, lùi `back` ngày. */
export function dayKey(back = 0): string { const d = new Date(); return fmtDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() - back)); }
const serial = (k: string) => { const [y, m, d] = k.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const fromSerial = (n: number) => new Date(n * 864e5).toISOString().slice(0, 10);

export interface Fire {
  n: number;               // số ngày lửa hiện tại, 0 là đã tắt
  best: number;            // kỷ lục
  shields: number;
  today: boolean;          // hôm nay đã học
  saved: Set<string>;      // ngày nghỉ được lá chắn che
  lost: number;            // lửa vừa tắt ở mức nào (0 nếu chưa tắt)
}

export function fire(days: readonly string[], now = dayKey()): Fire {
  const end = serial(now), saved = new Set<string>();
  let n = 0, best = 0, shields = 0, prev = 0, lost = 0;
  /** Bù các ngày nghỉ nằm giữa prev và next. Thiếu lá chắn thì lửa tắt. */
  const gap = (next: number) => {
    const miss = next - prev - 1;
    if (!n || miss <= 0) return;
    if (miss > shields) { lost = n; n = 0; shields = 0; return; }
    shields -= miss;
    for (let d = prev + 1; d < next; d++) saved.add(fromSerial(d));
  };
  for (const s of [...new Set(days)].map(serial).filter(s => s <= end).sort((a, b) => a - b)) {
    gap(s);
    n++; lost = 0; prev = s; best = Math.max(best, n);
    if (n % SHIELD_EVERY === 0) shields = Math.min(SHIELD_MAX, shields + 1);
  }
  gap(end);
  return { n, best, shields, today: prev === end && n > 0, saved, lost };
}

/** Lúc lửa sẽ tắt nếu không học thêm (ms): hết ngày kế tiếp, cộng thêm một ngày cho mỗi lá chắn. */
export function fireEnds(days: readonly string[], now = dayKey()): number {
  const last = [...days].filter(d => d <= now).sort().pop();
  if (!last) return 0;
  const [y, m, d] = last.split('-').map(Number);
  return new Date(y, m - 1, d + fire(days, last).shields + 2).getTime();
}
