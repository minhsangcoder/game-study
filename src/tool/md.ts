// Bộ chữ chung của công cụ format: đọc Markdown đơn giản thành các khối để xem trước và xuất Word.
export type MdBlock =
  | { k: 'h'; t: string }
  | { k: 'p'; t: string }
  | { k: 'ul' | 'ol'; items: string[] }
  | { k: 'table'; rows: string[][] }
  | { k: 'code'; t: string };

const UL = /^\s*[-*•–]\s+(?=\S)/, OL = /^\s*\d+[.)]\s+(?=\S)/;
const isRow = (l: string) => /^\s*\|.*\|\s*$/.test(l);
export const splitRow = (l: string) => l.trim().slice(1, -1).split(/(?<!\\)\|/).map(x => x.trim().replace(/\\\|/g, '|'));
export const joinRow = (cells: string[]) => `| ${cells.map(c => c.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|').trim()).join(' | ')} |`;
export const mdTable = (rows: string[][]) => {
  const w = Math.max(...rows.map(r => r.length)), pad = (r: string[]) => [...r, ...Array<string>(w - r.length).fill('')];
  return [joinRow(pad(rows[0])), joinRow(Array<string>(w).fill('---')), ...rows.slice(1).map(r => joinRow(pad(r)))].join('\n');
};

export function parseMd(src: string): MdBlock[] {
  const out: MdBlock[] = [], lines = src.replace(/\r\n?/g, '\n').split('\n');
  for (let i = 0; i < lines.length;) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (/^\s*```/.test(l)) { const buf: string[] = []; for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++) buf.push(lines[i]); i++; out.push({ k: 'code', t: buf.join('\n') }); continue; }
    const h = /^#{1,6}\s+(.*)$/.exec(l);
    if (h) { out.push({ k: 'h', t: h[1].trim() }); i++; continue; }
    if (isRow(l)) { const rows: string[][] = []; for (; i < lines.length && isRow(lines[i]); i++) { const c = splitRow(lines[i]); if (!c.every(x => /^:?-{2,}:?$/.test(x))) rows.push(c); } if (rows.length) out.push({ k: 'table', rows }); continue; }
    const re = UL.test(l) ? UL : OL.test(l) ? OL : null;
    if (re) { const items: string[] = []; for (; i < lines.length && re.test(lines[i]); i++) items.push(lines[i].replace(re, '').replace(/^\[ \]\s*/, '☐ ').replace(/^\[[xX]\]\s*/, '☑ ')); out.push({ k: re === UL ? 'ul' : 'ol', items }); continue; }
    const buf: string[] = [];
    for (; i < lines.length && lines[i].trim() && !/^\s*```|^#{1,6}\s/.test(lines[i]) && !isRow(lines[i]) && !UL.test(lines[i]) && !OL.test(lines[i]); i++) buf.push(lines[i].trim());
    out.push({ k: 'p', t: buf.join('\n') });
  }
  return out;
}

export interface Run { t: string; b?: boolean; c?: boolean }
export const runs = (s: string): Run[] => s.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean).map(p => (/^\*\*[^*]+\*\*$/.test(p) ? { t: p.slice(2, -2), b: true } : /^`[^`]+`$/.test(p) ? { t: p.slice(1, -1), c: true } : { t: p }));
