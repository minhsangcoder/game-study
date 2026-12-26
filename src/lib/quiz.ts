// Chuẩn bị câu hỏi: gắn mã câu, xáo đáp án, chọn câu cho lượt ôn tập.
import { loadUnit, type UnitRef } from '../content';
import type { Exercise } from '../content/types';

export interface Question { id: string; ex: Exercise; order: number[] }  // order: thứ tự hiện đáp án

export function shuffle<T>(a: readonly T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

export function toQuestion(id: string, ex: Exercise): Question {
  const idx = (ex.t === 'order' ? ex.items : ex.t === 'dan' ? [] : ex.o).map((_, i) => i);
  let order = shuffle(idx);
  // Câu sắp xếp mà xáo ra đúng thứ tự thì lộ đáp án: xoay đi một nhịp.
  if (ex.t === 'order' && order.every((v, i) => v === i)) order = [...idx.slice(1), idx[0]];
  return { id, ex, order };
}

export const unitQuestions = (key: string, ex: Exercise[]) => ex.map((e, i) => toQuestion(`${key}#${i}`, e));

/** Lượt ôn: câu hay sai trước, thiếu thì lấy ngẫu nhiên từ các bài đã học. */
export async function reviewQuestions(refs: UnitRef[], wrong: Record<string, number>, n = 10): Promise<Question[]> {
  const all = (await Promise.all(refs.map(async r => unitQuestions(r.key, (await loadUnit(r)).ex)))).flat();
  const bad = shuffle(all.filter(q => wrong[q.id])), rest = shuffle(all.filter(q => !wrong[q.id]));
  return shuffle([...bad, ...rest].slice(0, n));
}
