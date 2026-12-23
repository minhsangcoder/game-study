// Đổi mẫu + nội dung thành tài liệu để xem trước và xuất, theo ngôn ngữ đang dùng.
import { useT } from '../../lib/text';
import type { Template } from '../../tool/mau';
import type { Info } from '../../tool/xep';
import type { OutDoc } from '../../tool/xuat';

export const NO_INFO: Info = { title: '', author: '', version: '', date: '' };

export function useMakeDoc() {
  const t = useT();
  /** bodies trống thì ghi gợi ý của mục, trừ khi skipEmpty. */
  return (tpl: Template, info: Info, bodies: string[], skipEmpty = false): OutDoc => ({
    kind: t(tpl.name), info,
    labels: { author: t(['Người viết', 'Author']), version: t(['Phiên bản', 'Version']), date: t(['Ngày', 'Date']) },
    parts: tpl.parts.map((p, i) => ({ h: t(p.h), body: bodies[i]?.trim() || (skipEmpty ? '' : `[${t(['Cần viết', 'To write'])}: ${t(p.hint)}]`) })).filter(p => p.body),
  });
}

export const sampleBodies = (tpl: Template) => tpl.parts.map(p => p.sample);
export const fileName = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'tai-lieu';
