// Đọc file người dùng chọn thành văn bản Markdown. Mọi thứ chạy trong trình duyệt, không gửi file đi đâu.
import { mdTable } from './md';

export const ACCEPT = '.docx,.pdf,.xlsx,.csv,.tsv,.txt,.md,.json,.html,.htm';
export type ReadError = 'big' | 'type' | 'empty' | 'broken';
export class FileError extends Error { code: ReadError; constructor(code: ReadError) { super(code); this.code = code; } }

const xml = (s: string) => new DOMParser().parseFromString(s, 'application/xml');
const kids = (e: Element, name: string) => [...e.children].filter(c => c.localName === name);
const deep = (e: Element | Document, name: string) => [...e.getElementsByTagNameNS('*', name)];
const attr = (e: Element | undefined, name: string) => (e ? [...e.attributes].find(a => a.localName === name)?.value ?? '' : '');

async function unzip(buf: ArrayBuffer) {
  const { unzipSync, strFromU8 } = await import('fflate');
  let total = 0;
  const z = unzipSync(new Uint8Array(buf), { filter: f => { if (!/\.(xml|rels)$/.test(f.name)) return false; total += f.originalSize; if (total > 80e6) throw new FileError('big'); return true; } });
  return (name: string) => (z[name] ? xml(strFromU8(z[name])) : null);
}

const MONO = /consolas|courier|menlo|monospace|mono$/i;

async function docx(buf: ArrayBuffer) {
  const get = await unzip(buf), doc = get('word/document.xml');
  if (!doc) throw new FileError('broken');
  // Tên kiểu tiêu đề khác nhau theo ngôn ngữ của Word, nên tra trong styles.xml
  const level = new Map<string, number>();
  for (const s of deep(get('word/styles.xml') ?? doc, 'style')) {
    const name = attr(kids(s, 'name')[0], 'val').toLowerCase(), m = /^(?:heading|tiêu đề|đầu đề) (\d)$/.exec(name), out = deep(s, 'outlineLvl')[0];
    if (name === 'title') level.set(attr(s, 'styleId'), 0); else if (/^toc/.test(name)) level.set(attr(s, 'styleId'), -1); else if (m) level.set(attr(s, 'styleId'), Number(m[1])); else if (out && Number(attr(out, 'val')) < 9) level.set(attr(s, 'styleId'), Number(attr(out, 'val')) + 1);
  }
  const num = get('word/numbering.xml'), ordered = new Set<string>(), styleNum = new Map<string, string>(), codeStyle = new Set<string>();
  for (const s of deep(get('word/styles.xml') ?? doc, 'style')) { const id = attr(deep(s, 'numId')[0], 'val'); if (attr(s, 'type') === 'paragraph' && /code|preformatted/i.test(attr(kids(s, 'name')[0], 'val'))) codeStyle.add(attr(s, 'styleId')); if (id) styleNum.set(attr(s, 'styleId'), id); }
  if (num) for (const n of deep(num, 'num')) {
    const abs = attr(kids(n, 'abstractNumId')[0], 'val'), a = deep(num, 'abstractNum').find(x => attr(x, 'abstractNumId') === abs);
    if (a && attr(deep(a, 'numFmt')[0], 'val') !== 'bullet') ordered.add(attr(n, 'numId'));
  }
  const para = (p: Element) => {
    let out = '';
    for (const r of deep(p, 'r')) {
      let s = '';
      for (const c of r.children) s += c.localName === 't' ? c.textContent : c.localName === 'tab' ? ' ' : c.localName === 'br' && attr(c, 'type') !== 'page' ? '\n' : '';
      const b = kids(r, 'rPr').flatMap(x => kids(x, 'b'))[0], bold = b && !/^(0|false)$/.test(attr(b, 'val'));
      const mono = kids(r, 'rPr').some(x => MONO.test(attr(kids(x, 'rFonts')[0], 'ascii')));
      out += mono && s.trim() && !s.includes('\n') ? `\`${s}\`` : bold && s.trim() ? `**${s.trim()}**${/\s$/.test(s) ? ' ' : ''}` : s;
    }
    return out.replace(/\*\*(\s*)\*\*/g, '$1').trim();
  };
  const lines: string[] = [];
  let inCode = false, step = 0;                                                                           // số thứ tự trong danh sách đánh số đang đọc
  const walk = (body: Element) => {
    for (const e of body.children) {
      if (e.localName === 'sdt') { kids(e, 'sdtContent').forEach(walk); continue; }
      if (e.localName === 'tbl') {
        const rows = kids(e, 'tr').map(tr => kids(tr, 'tc').map(tc => kids(tc, 'p').map(para).join(' ').trim()));
        if (rows.length) lines.push('', mdTable([rows[0].map(c => c.replace(/\*\*/g, '')), ...rows.slice(1)]), '');
        continue;
      }
      if (e.localName !== 'p') continue;
      let s = para(e); const pr = kids(e, 'pPr')[0], name = attr(pr && kids(pr, 'pStyle')[0], 'val'), lv = level.get(name);
      if (lv === -1) continue;
      if (codeStyle.has(name)) { s = (e.textContent ?? '').replace(/\u200b/g, ''); if (lines[lines.length - 1] === '```' && inCode) lines.pop(); else lines.push('', '```'); lines.push(s, '```'); inCode = true; continue; }
      inCode = false;
      if (!s) { lines.push(''); continue; }
      const id = (pr && attr(deep(pr, 'numId')[0], 'val')) || styleNum.get(name);
      if (lv !== undefined) lines.push('', `${'#'.repeat(Math.max(1, Math.min(6, lv)))} ${s.replace(/\*\*/g, '').replace(/\n/g, ' ')}`, '');
      else if (id && id !== '0') { lines.push(`${ordered.has(id) ? `${++step}.` : '-'} ${s.replace(/\n/g, ' ')}`); continue; }
      else lines.push(s, '');
      step = 0;
    }
  };
  const body = deep(doc, 'body')[0];
  if (!body) throw new FileError('broken');
  walk(body);
  return lines.join('\n');
}

async function xlsx(buf: ArrayBuffer) {
  const get = await unzip(buf), wb = get('xl/workbook.xml'), rels = get('xl/_rels/workbook.xml.rels');
  if (!wb || !rels) throw new FileError('broken');
  const shared = deep(get('xl/sharedStrings.xml') ?? xml('<a/>'), 'si').map(si => deep(si, 't').filter(t => t.parentElement?.localName !== 'rPh').map(t => t.textContent).join(''));
  const target = new Map(deep(rels, 'Relationship').map(r => [attr(r, 'Id'), attr(r, 'Target')]));
  const st = get('xl/styles.xml'), custom = new Map(st ? deep(st, 'numFmt').map(f => [attr(f, 'numFmtId'), attr(f, 'formatCode')]) : []);
  const xfs = st ? deep(st, 'cellXfs')[0] : undefined;
  const isDate = xfs ? [...xfs.children].map(x => { const id = attr(x, 'numFmtId'), n = Number(id); return (n >= 14 && n <= 17) || n === 22 || /[dy]/i.test((custom.get(id) ?? '').replace(/"[^"]*"|\[[^\]]*\]/g, '')); }) : [];
  const col = (r: string) => [...r.replace(/\d/g, '')].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;
  const out: string[] = [], sheets = deep(wb, 'sheet');
  for (const s of sheets) {
    const id = [...s.attributes].find(a => a.name.endsWith(':id'))?.value ?? '', to = (target.get(id) ?? '').replace(/^\//, ''), sheet = get(to.startsWith('xl/') ? to : `xl/${to}`);
    if (!sheet) continue;
    const rows = deep(sheet, 'row').map(r => {
      const cells: string[] = [];
      for (const c of kids(r, 'c')) {
        const v = kids(c, 'v')[0]?.textContent ?? '', type = attr(c, 't').replace(/^n$/, ''), i = Math.min(col(attr(c, 'r')) >= 0 ? col(attr(c, 'r')) : cells.length, 60);
        let s = type === 's' ? shared[Number(v)] ?? '' : type === 'inlineStr' ? deep(c, 't').map(t => t.textContent).join('') : type === 'b' ? (v === '1' ? 'TRUE' : 'FALSE') : v;
        if (!type && v && isDate[Number(attr(c, 's'))]) s = new Date(Math.round((Number(v) - 25569) * 864e5)).toISOString().slice(0, 10);
        else if (!type && /^-?\d+\.\d{8,}$/.test(v)) s = String(Number(Number(v).toPrecision(12)));
        cells[i] = s;
      }
      return Array.from(cells, x => x ?? '');
    }).filter(r => r.some(x => x.trim()));
    if (rows.length) out.push(`## ${attr(s, 'name')}`, '', mdTable(rows), '');
  }
  return out.join('\n');
}

export function parseCsv(s: string): string[][] {
  const first = s.split('\n')[0], sep = ['\t', ';', ','].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows: string[][] = [[]]; let cell = '', q = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"' && !cell) q = true;
    else if (c === sep) { rows[rows.length - 1].push(cell); cell = ''; }
    else if (c === '\n') { rows[rows.length - 1].push(cell); cell = ''; rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  rows[rows.length - 1].push(cell);
  return rows.filter(r => r.some(x => x.trim()));
}

export function jsonText(v: unknown): string {
  const flat = (x: unknown): string => (x === null || x === undefined ? '' : typeof x === 'object' ? JSON.stringify(x) : String(x));
  const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
  if (Array.isArray(v)) {
    if (v.length && v.every(isObj)) { const cols = [...new Set(v.flatMap(Object.keys))]; return mdTable([cols, ...v.map(o => cols.map(c => flat(o[c])))]); }
    return v.map(x => `- ${flat(x)}`).join('\n');
  }
  if (isObj(v)) return Object.entries(v).sort(([, a], [, b]) => Number(!!a && typeof a === 'object') - Number(!!b && typeof b === 'object')).map(([k, x]) => (x && typeof x === 'object' ? `## ${k}\n\n${jsonText(x)}` : `${k}: ${flat(x)}`)).join('\n\n');
  return flat(v);
}

function html(s: string) {
  const d = new DOMParser().parseFromString(s, 'text/html'), out: string[] = [];
  d.querySelectorAll('script, style, nav, noscript').forEach(e => e.remove());
  const txt = (e: Element) => (e.textContent ?? '').replace(/\s+/g, ' ').trim();
  const walk = (e: Element) => {
    for (const c of e.children) {
      const n = c.tagName;
      if (/^H[1-6]$/.test(n)) out.push('', `${'#'.repeat(Number(n[1]))} ${txt(c)}`, '');
      else if (n === 'TABLE') { const rows = [...c.querySelectorAll('tr')].map(r => [...r.children].map(txt)); if (rows.length) out.push('', mdTable(rows), ''); }
      else if (n === 'UL' || n === 'OL') out.push(...[...c.children].map(li => `${n === 'UL' ? '-' : '1.'} ${txt(li)}`), '');
      else if (n === 'PRE') out.push('```', c.textContent ?? '', '```');
      else if (n === 'P' || !c.children.length || [...c.childNodes].some(x => x.nodeType === 3 && x.textContent?.trim())) { if (txt(c)) out.push(txt(c), ''); }
      else walk(c);
    }
  };
  walk(d.body);
  return out.join('\n');
}

async function pdf(buf: ArrayBuffer) {
  const lib = await import('pdfjs-dist/legacy/build/pdf.mjs');
  lib.GlobalWorkerOptions.workerSrc = (await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')).default;
  const task = lib.getDocument({ data: buf }), doc = await task.promise, lines: { s: string; size: number; gap: number; full: boolean }[] = [];
  for (let n = 1; n <= Math.min(doc.numPages, 80); n++) {
    // Gom chữ cùng dòng rồi xếp theo vị trí ngang: PDF không bảo đảm thứ tự chữ trong dòng
    const rows: { y: number; size: number; at: { x: number; end: number; s: string }[] }[] = [];
    for (const it of (await (await doc.getPage(n)).getTextContent()).items) {
      if (!('str' in it) || !it.str.trim()) continue;
      const [, , , h, x, y] = it.transform as number[], fs = Math.abs(h) || it.height;
      let row = rows.slice(-3).find(r => Math.abs(r.y - y) <= Math.max(fs, r.size) * 0.4);
      if (!row) rows.push(row = { y, size: 0, at: [] });
      row.size = Math.max(row.size, fs); row.at.push({ x, end: x + it.width, s: it.str });
    }
    const right = Math.max(...rows.flatMap(r => r.at.map(w => w.end)));
    rows.forEach((r, i) => {
      let s = '', end = 0;
      for (const w of r.at.sort((a, b) => a.x - b.x)) { if (s && w.x - end > r.size * 0.15) s += ' '; s += w.s; end = w.end; }
      s = [...s.normalize('NFC')].filter(c => c >= ' ').join('').replace(/\s+/g, ' ').trim();
      if (s) lines.push({ s, size: r.size, full: end > right * 0.85, gap: i ? Math.abs(rows[i - 1].y - r.y) / r.size : 99 });
    });
  }
  await task.destroy();
  if (!lines.length) throw new FileError('empty');
  const sizes = lines.flatMap(l => Array<number>(l.s.length).fill(Math.round(l.size * 2) / 2)).sort((a, b) => a - b), base = sizes[sizes.length >> 1], big = Math.max(...sizes);
  let out = '', full = false;                                                             // full: dòng trước chạm lề phải, nên có thể còn viết tiếp
  for (const l of lines) {
    if (/^(?:trang\s*)?\d+(?:\s*\/\s*\d+)?$/i.test(l.s)) continue;                        // số trang
    if (l.size > base * 1.12 && l.s.length < 100) out += `\n\n${l.size > big * 0.95 ? '#' : '##'} ${l.s}\n\n`;
    else if (/^[•●▪◦‣\uf0b7\uf0a7-]\s*\S/.test(l.s)) out += `\n- ${l.s.replace(/^[•●▪◦‣\uf0b7\uf0a7-]\s*/, '')}`;
    else if (/^\d+[.)]\s/.test(l.s) || l.gap > 1.75 || /\n$/.test(out) || !full) out += `\n${l.gap > 1.75 ? '\n' : ''}${l.s}`;
    else out += `${out ? ' ' : ''}${l.s}`;                                                // dòng bị ngắt giữa câu: nối lại
    full = l.full;
  }
  return out;
}

export async function readFile(f: File): Promise<string> {
  if (f.size > 20e6) throw new FileError('big');
  const ext = f.name.toLowerCase().split('.').pop() ?? '';
  let s: string;
  try {
    if (ext === 'docx') s = await docx(await f.arrayBuffer());
    else if (ext === 'xlsx') s = await xlsx(await f.arrayBuffer());
    else if (ext === 'pdf') s = await pdf(await f.arrayBuffer());
    else if (ext === 'txt' || ext === 'md') s = await f.text();
    else if (ext === 'csv' || ext === 'tsv') { const rows = parseCsv((await f.text()).replace(/^\ufeff/, '')); s = rows.length ? `## ${f.name.replace(/\.\w+$/, '')}\n\n${mdTable(rows)}` : ''; }
    else if (ext === 'json') s = jsonText(JSON.parse(await f.text()));
    else if (ext === 'html' || ext === 'htm') s = html(await f.text());
    else throw new FileError('type');
  } catch (e) { throw e instanceof FileError ? e : new FileError('broken'); }
  if (!s.trim()) throw new FileError('empty');
  return s;
}
