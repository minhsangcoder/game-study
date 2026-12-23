// Xếp nội dung vào đúng mục của mẫu: tìm tiêu đề trong văn bản, so với từ khóa của từng mục.
// Đoạn không nhận ra được giữ riêng ở `rest`, không bao giờ bỏ mất chữ của người dùng.
import { plain } from '../lib/text';
import type { Template } from './mau';

export interface Info { title: string; author: string; version: string; date: string }
export interface Loose { h: string; body: string; guess: number }
export interface Sorted { info: Info; parts: string[]; rest: Loose[] }

const norm = (s: string) => ` ${plain(s).replace(/[^a-z0-9]+/g, ' ').trim()} `;
const META: [keyof Info, RegExp][] = [
  ['title', /^(?:ten (?:game|du an|tai lieu)|tieu de|title|project)$/], ['author', /^(?:tac gia|nguoi viet|nguoi soan|author)$/],
  ['version', /^(?:phien ban(?: tai lieu)?|version)$/], ['date', /^(?:ngay|ngay viet|cap nhat|date|updated)$/],
];
const clean = (s: string) => s.replace(/\*\*/g, '').replace(/^#+\s*/, '').replace(/^(?:(?:phần|chương|mục)\s+)?(?:\d+(?:\.\d+)*|[IVX]+)\s*[.):–-]\s*/i, '').replace(/[:：]\s*$/, '').trim();

/** Chỗ bắt đầu và độ dài từ khóa khớp tốt nhất. Khớp trọn tiêu đề được cộng điểm. */
function match(t: Template, head: string) {
  const h = norm(head); let best = -1, top = 0;
  t.parts.forEach((p, i) => {
    for (const k of [...(typeof p.h === 'string' ? [p.h] : p.h), ...p.keys]) {
      const n = norm(k), score = n.trim() && h.includes(n) ? n.length + (h === n ? 100 : 0) : 0;
      if (score > top) { top = score; best = i; }
    }
  });
  return best;
}
/** Từ khóa chiếm ít nhất nửa dòng: dòng đó là tiêu đề, không phải một câu có nhắc tới từ khóa. */
const mostly = (t: Template, i: number, head: string) => { const p = t.parts[i], h = norm(head); return [...(typeof p.h === 'string' ? [p.h] : p.h), ...p.keys].some(k => h.includes(norm(k)) && norm(k).length >= h.length / 2); };
function guess(t: Template, body: string) {
  const b = norm(body); let best = -1, top = 0;
  t.parts.forEach((p, i) => { const n = [...(typeof p.h === 'string' ? [p.h] : p.h), ...p.keys].filter(k => b.includes(norm(k))).length; if (n > top) { top = n; best = i; } });
  return best;
}

export function sortText(t: Template, src: string): Sorted {
  const info: Info = { title: '', author: '', version: '', date: '' };
  const lines = src.replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ').split('\n');
  const chunks: { h: string; lv: number; part: number; body: string[] }[] = [];
  let cur = { h: '', lv: 9, part: -1, body: [] as string[] }, code = false;
  chunks.push(cur);
  const structured = (src.match(/^#{1,6}\s+\S/gm)?.length ?? 0) > 1;       // có tiêu đề thật thì không đoán tiêu đề từ dòng thường
  let strong = false;                                                     // mục đang mở bằng tiêu đề đánh số hoặc viết hoa
  const open = (h: string, lv: number, part: number) => { cur = { h, lv, part, body: [] }; chunks.push(cur); };

  lines.forEach((raw, i) => {
    const l = raw.trim();
    if (l.startsWith('```')) code = !code;
    if (chunks.length === 1 && l && (typeof t.name === 'string' ? [t.name] : t.name).includes(l)) return;   // dòng tên loại tài liệu do công cụ này xuất ra
    if (code || !l || l.startsWith('|') || l.startsWith('```')) { cur.body.push(raw); return; }
    const kv = /^(?:[-*•]\s+)?\**([^:：|]{2,50}?)\**\s*[:：]\**\s*(.*)$/.exec(l);
    if (kv && !l.startsWith('#')) {
      const key = plain(clean(kv[1])).trim(), m = kv[2] ? META.find(([k, re]) => re.test(key) && !info[k]) : undefined;
      if (m && i < 40) { info[m[0]] = kv[2].replace(/\*\*/g, '').trim(); return; }
    }
    const md = /^(#{1,6})\s+(.+)$/.exec(l);
    if (md) {
      const h = clean(md[2]), lv = md[1].length, part = match(t, h);
      if (!info.title && lv === 1 && chunks.length === 1 && !cur.body.some(x => x.trim()) && part < 0) { info.title = h; return; }
      const parent = [...chunks].reverse().find(c => c.h && c.lv < lv && c.part >= 0);
      if (part < 0 && parent && cur.part === parent.part) { cur.body.push(`### ${h}`); return; }   // mục con: ở lại trong mục cha
      open(h, lv, part); return;
    }
    if (structured && cur.h) { cur.body.push(raw); return; }
    if (kv && kv[2]) { const part = norm(kv[1]).split(' ').length <= 9 ? match(t, kv[1]) : -1; if (part >= 0 && part !== cur.part && mostly(t, part, kv[1])) { open(clean(kv[1]), 2, part); cur.body.push(kv[2]); return; } }
    // Văn bản thường: dòng ngắn, đứng riêng, trông giống tiêu đề và khớp một mục của mẫu
    const bare = clean(l), short = bare.length <= 60 && !/[.!?;,]$/.test(bare), item = /^[-*•]\s/.test(l);
    if (!item && short) {
      const numbered = /^(?:(?:phần|chương|mục)\s+)?(?:\d+(?:\.\d+)*|[IVX]+)\s*[.):–-]\s+/i.test(l), caps = bare === bare.toUpperCase() && /\p{L}{3}/u.test(bare), colon = /[:：]\s*$/.test(l), bold = /^\*\*[^*]+\*\*:?$/.test(l);
      const alone = !lines[i - 1]?.trim() && bare.split(/\s+/).length <= 8, part = match(t, bare);
      if (!info.title && chunks.length === 1 && !cur.body.some(x => x.trim()) && part < 0) { info.title = bare; return; }
      if (part < 0 && !caps && !numbered && strong && cur.part >= 0 && (bold || (colon && alone))) { cur.body.push(`### ${bare}`); return; }
      if (part >= 0 ? numbered || caps || colon || bold || (alone && mostly(t, part, bare)) : caps || (colon && alone) || (bold && alone)) { open(bare, 2, part); strong = numbered || caps; return; }
    }
    cur.body.push(raw);
  });

  const parts = t.parts.map(() => ''), rest: Loose[] = [];
  for (const c of chunks) {
    const body = c.body.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    if (c.part >= 0 && (body || mostly(t, c.part, c.h))) { if (body) parts[c.part] += (parts[c.part] ? '\n\n' : '') + body; }
    else if (body || c.h) rest.push({ h: c.h, body, guess: guess(t, `${c.h} ${body}`) });
  }
  return { info, parts, rest };
}
