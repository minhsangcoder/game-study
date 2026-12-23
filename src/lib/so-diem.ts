// Sổ điểm của máy chủ (`scores/{uid}`): bảng xếp hạng chỉ nhận đúng số trong sổ này.
// Máy chủ Firestore tự kiểm tra từng lần ghi theo giờ của nó, công thức ở firestore.rules. Đổi số hay công thức ở đây thì sửa cả bên đó.
// Mỗi ngày trần XP tăng DAY_XP và trần lửa tăng 1; học nhiều hơn trần thì phần dư tự vào sổ ở các ngày sau.

export const DAY_XP = 600, START_XP = 2000, START_FIRE = 7, MAX_GAP = 14;

export interface Points { xp: number; fire: number; until: number }
/** `day`: ngày theo lịch của người học (số ngày từ 1/1/1970). `topXp`, `topFire`: trần của ngày đó. */
export interface Score extends Points { day: number; topXp: number; topFire: number }

export const today = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

/** Dòng sổ mới từ điểm trên máy. Trả về đúng `old` nếu không có gì đổi. */
export function nextScore(old: Score | null, p: Points, now = today()): Score {
  const day = Math.max(now, old?.day ?? 0), gap = old ? day - old.day : 0;
  const topXp = !old ? START_XP : gap === 0 ? old.topXp : old.xp + DAY_XP * Math.min(gap, MAX_GAP);
  const topFire = !old ? START_FIRE : gap === 0 ? old.topFire : gap > MAX_GAP ? MAX_GAP : old.fire + gap;
  const xp = Math.min(p.xp, topXp), fire = Math.min(p.fire, topFire);
  if (old && old.xp === xp && old.fire === fire && old.until === p.until) return old;
  return { xp, fire, until: p.until, day, topXp, topFire };
}
