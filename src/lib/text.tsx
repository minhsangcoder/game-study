// Chữ hai thứ tiếng: chọn theo ngôn ngữ đang dùng, và hiện **đậm**, `mã` trong nội dung bài.
/* oxlint-disable react/only-export-components -- hàm xử lý chữ, không phải component */
import type { ReactNode } from 'react';
import type { Text } from '../content/types';
import { useProgress } from './progress';

export type Tr = (t: Text) => string;
const pick = (t: Text, en: boolean) => (typeof t === 'string' ? t : t[en ? 1 : 0]);

/** Hook lấy hàm đổi chữ: const t = useT(); t(['Xin chào', 'Hello']) */
export function useT(): Tr {
  const en = useProgress().lang === 'en';
  return t => pick(t, en);
}

export function rich(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((p, i) =>
    p.startsWith('**') ? <strong key={i}>{rich(p.slice(2, -2))}</strong> : p.startsWith('`') ? <code key={i}>{p.slice(1, -1)}</code> : p);
}

/** Bỏ dấu để tìm kiếm: "Đường cong" -> "duong cong". */
export const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
