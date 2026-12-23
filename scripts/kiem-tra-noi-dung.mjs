// Soát nội dung mọi môn: npm run check. Bắt lỗi hay gặp khi thêm bài: thiếu file, trùng mã, đáp án sai vị trí, thiếu nguồn.
import { readdirSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const root = resolve('src/content');
const errors = [];
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const load = async f => (await server.ssrLoadModule(pathToFileURL(f).pathname)).default;
const { TEMPLATES } = await server.ssrLoadModule(resolve('src/tool/mau.ts'));
let units = 0, questions = 0;

const checkText = (v, where, viOnly) => {
  if (typeof v === 'string') { if (!viOnly) errors.push(`${where}: thiếu bản tiếng Anh "${v.slice(0, 40)}"`); return; }
  if (!Array.isArray(v) || v.length !== 2 || v.some(x => typeof x !== 'string')) errors.push(`${where}: chữ phải là 'việt' hoặc ['việt', 'anh']`);
};

for (const dir of readdirSync(root, { withFileTypes: true }).filter(d => d.isDirectory())) {
  const c = await load(`${root}/${dir.name}/index.ts`);
  if (c.id !== dir.name) errors.push(`${dir.name}: id "${c.id}" phải trùng tên thư mục`);
  const ids = c.chapters.flatMap(ch => ch.units.map(u => u.id));
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) errors.push(`${c.id}: trùng mã bài "${id}"`);
  for (const f of readdirSync(`${root}/${dir.name}/bai`)) if (!ids.includes(f.replace(/\.ts$/, ''))) errors.push(`${c.id}: file bai/${f} chưa có trong index.ts`);
  for (const id of ids) {
    const file = `${root}/${dir.name}/bai/${id}.ts`, at = `${c.id}/${id}`;
    if (!existsSync(file)) { errors.push(`${at}: thiếu file bai/${id}.ts`); continue; }
    const u = await load(file); units++; questions += u.ex.length;
    for (const s of u.src) if (!c.sources[s]) errors.push(`${at}: nguồn "${s}" chưa có trong sources`);
    if (!u.lecture.length || !u.notes.length || !u.ex.length) errors.push(`${at}: cần có bài giảng, thẻ ghi nhớ và bài tập`);
    checkText(u.intro, at, c.viOnly);
    u.ex.forEach((e, i) => {
      const w = `${at} câu ${i + 1}`, n = (e.t === 'order' ? e.items : e.o).length;
      checkText(e.q, w, c.viOnly); checkText(e.e, w, c.viOnly);
      if (n < 2 || n > 9) errors.push(`${w}: cần 2 đến 9 lựa chọn`);
      if (e.t !== 'order' && !(e.a >= 0 && e.a < n)) errors.push(`${w}: vị trí đáp án a = ${e.a} không có`);
      if (e.t === 'fill' && e.doc.l.filter(l => [l].flat()[0].includes('___')).length !== 1) errors.push(`${w}: khung phải có đúng một dòng chứa ___`);
    });
    u.lecture.flatMap(b => (b.k === 'dap' ? [b, ...b.b] : [b])).forEach((b, i) => {
      const w = `${at} khối ${i + 1} (${b.k})`;
      if (b.k === 'hoi' && !(b.a >= 0 && b.a < b.o.length)) errors.push(`${w}: vị trí đáp án không có`);
      if (b.k === 'bang' && b.rows.some(r => r.length !== b.head.length)) errors.push(`${w}: có hàng khác số cột`);
      if (b.k === 'ma' && !b.l.length) errors.push(`${w}: đoạn mã trống`);
      if (b.k === 'mau' && !TEMPLATES.some(t => t.id === b.id)) errors.push(`${w}: không có mẫu src/mau/${b.id}.md`);
      if (b.k === 'dap') checkText(b.h, w, c.viOnly);
      if (b.k === 'p' || b.k === 'h') checkText(b.t, w, c.viOnly);
    });
  }
}
for (const t of TEMPLATES) {
  const w = `mau/${t.id}.md`;
  if (!t.title || !t.order || !existsSync(`${root}/${(t.lesson ?? '').replace('/', '/bai/')}.ts`)) errors.push(`${w}: phần đầu cần tieu-de, thu và bai trỏ tới bài có thật`);
  for (const x of [t.name, t.use, ...t.parts.flatMap(p => [p.h, p.hint])]) checkText(x, w, false);
  for (const p of t.parts) if (!p.sample || !p.keys.length) errors.push(`${w}: mục "${p.h}" thiếu bài mẫu hoặc từ khóa`);
}
const { PATHWAY } = await server.ssrLoadModule(`${root}/lo-trinh.ts`);
for (const k of PATHWAY.flatMap(s => s.keys)) if (!existsSync(`${root}/${k.replace('/', '/bai/')}.ts`)) errors.push(`lo-trinh: không có bài ${k}`);
await server.close();
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Nội dung ổn: ${units} bài, ${questions} câu bài tập, ${TEMPLATES.length} mẫu tài liệu.`);
