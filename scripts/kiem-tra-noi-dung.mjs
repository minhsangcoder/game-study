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
let units = 0, questions = 0, algos = 0, terms = 0, faqs = 0;
const noTerms = [];
const copy = v => structuredClone(v);

const checkText = (v, where, viOnly) => {
  if (typeof v === 'string') { if (!viOnly) errors.push(`${where}: thiếu bản tiếng Anh "${v.slice(0, 40)}"`); return; }
  if (!Array.isArray(v) || v.length !== 2 || v.some(x => typeof x !== 'string')) errors.push(`${where}: chữ phải là 'việt' hoặc ['việt', 'anh']`);
};

// Bài OOP: chạy code thật, so những dòng in ra, rồi cài dấu vào từng dòng để xem các bước có đi đúng thứ tự code chạy không.
const chayInRa = (algo, w) => {
  const chay = lines => {
    const out = [], vet = [];
    new Function('console', '__l', lines.join('\n'))({ log: (...a) => out.push(a.map(String).join(' ')) }, i => { vet.push(i); });
    return { out, vet };
  };
  const { steps, kq } = algo.run(), real = chay(algo.code).out;
  if (JSON.stringify(kq) !== JSON.stringify(real)) errors.push(`${w}: hình in ${JSON.stringify(kq)}, code in ${JSON.stringify(real)}`);
  if (steps.length < 4) errors.push(`${w}: chỉ có ${steps.length} bước`);
  let code = [...algo.code]; const theo = new Set();
  for (const i of new Set(steps.map(s => s.line))) {
    for (const thu of [/^\s*for .*\{$/.test(code[i]) ? `${code[i]} __l(${i});` : code[i], `__l(${i}); ${code[i]}`, code[i].replace(/\) \{/, `) { __l(${i});`), code[i].replace(/\{/, `{ __l(${i});`), code[i].replace(/= (.+);$/, `= (__l(${i}), $1);`)]) {
      if (thu === code[i]) continue;
      const moi = code.with(i, thu);
      try { if (JSON.stringify(chay(moi).out) !== JSON.stringify(real)) continue; } catch { continue; }
      code = moi; theo.add(i); break;
    }
  }
  const { vet } = chay(code); let p = 0;
  for (const s of steps) {
    if (!theo.has(s.line)) { errors.push(`${w}: không theo dõi được dòng ${s.line + 1} "${algo.code[s.line].trim()}"`); continue; }
    while (p < vet.length && vet[p] !== s.line) p++;
    if (p++ >= vet.length) { errors.push(`${w}: bước "${s.note.slice(0, 50)}" sáng dòng ${s.line + 1}, nhưng lúc đó code không chạy qua dòng này`); break; }
  }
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
    if (u.tu && u.tu.length < 3) errors.push(`${at}: thuật ngữ cần từ 3 mục trở lên`);
    for (const x of u.tu ?? []) for (const k of ['t', 'n', 'dung', 'vd', 'loi']) { terms += k === 't'; checkText(x[k], `${at} thuật ngữ "${[x.t].flat()[0]}" (${k})`, c.viOnly); }
    for (const x of u.tu ?? []) for (const s of x.src) if (!c.sources[s]) errors.push(`${at} thuật ngữ "${[x.t].flat()[0]}": nguồn "${s}" chưa có trong sources`);
    if (!u.tu) noTerms.push(at);
    u.ex.forEach((e, i) => {
      const w = `${at} câu ${i + 1}`, n = (e.t === 'order' ? e.items : e.o).length;
      checkText(e.q, w, c.viOnly); checkText(e.e, w, c.viOnly);
      if (n < 2 || n > 9) errors.push(`${w}: cần 2 đến 9 lựa chọn`);
      if (e.t !== 'order' && new Set(e.o.map(o => [o].flat()[0])).size !== n) errors.push(`${w}: có hai lựa chọn giống nhau`);
      if (e.t !== 'order' && !(e.a >= 0 && e.a < n)) errors.push(`${w}: vị trí đáp án a = ${e.a} không có`);
      if (e.t === 'fill' && e.doc.l.filter(l => [l].flat()[0].includes('___')).length !== 1) errors.push(`${w}: khung phải có đúng một dòng chứa ___`);
    });
    const flat = l => l.flatMap(b => (b.k === 'dap' || b.k === 'them' ? [b, ...flat(b.b)] : [b]));
    if (u.lecture.some(b => b.k === 'them') !== !!u.nho?.length) errors.push(`${at}: có khối "them" thì phải có "nho" (tóm tắt), và ngược lại`);
    for (const x of u.nho ?? []) checkText(x, `${at} nho`, c.viOnly);
    for (const x of u.hoiDap ?? []) { faqs++; checkText(x.q, `${at} hỏi đáp`, c.viOnly); if (!x.b.length || x.b.some(b => b.k === 'h' || b.k === 'them')) errors.push(`${at} hỏi đáp "${[x.q].flat()[0]}": cần có câu trả lời, không dùng khối h và them`); }
    flat([...u.lecture, ...(u.hoiDap ?? []).flatMap(x => x.b)]).forEach((b, i) => {
      const w = `${at} khối ${i + 1} (${b.k})`;
      if (b.k === 'hoi' && !(b.a >= 0 && b.a < b.o.length)) errors.push(`${w}: vị trí đáp án không có`);
      if (b.k === 'bang' && b.rows.some(r => r.length !== b.head.length)) errors.push(`${w}: có hàng khác số cột`);
      if (b.k === 'ma' && !b.l.length) errors.push(`${w}: đoạn mã trống`);
      if (b.k === 'chay') {
        // Chạy code hiện trên trang rồi so với kết quả của phần hình, để hình và code không lệch nhau.
        if (b.algo.inRa) { chayInRa(b.algo, w); algos++; return; }
        const { algo } = b, f = new Function(`${algo.code.join('\n')}\nreturn ${algo.fn}`)(); algos++;
        for (const d of algo.data) {
          const { steps, kq } = algo.run(...copy(d.args)), real = algo.goi ? algo.goi(f, ...copy(d.args)) : f(...copy(d.args));
          if (JSON.stringify(kq) !== JSON.stringify(real)) errors.push(`${w}, dữ liệu "${d.t}": hình ra ${JSON.stringify(kq)}, code ra ${JSON.stringify(real)}`);
          if (steps.length < 2 || steps.length > 90) errors.push(`${w}, dữ liệu "${d.t}": có ${steps.length} bước, nên từ 2 đến 90`);
          for (const s of steps) if (!algo.code[s.line]?.trim() || !s.note) errors.push(`${w}: bước trỏ vào dòng ${s.line + 1} không có code hoặc thiếu lời`);
        }
      }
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
console.log(`Nội dung ổn: ${units} bài, ${questions} câu bài tập, ${terms} thuật ngữ, ${faqs} câu hỏi thường gặp, ${algos} đoạn code chạy đúng, ${TEMPLATES.length} mẫu tài liệu.`);
if (noTerms.length) console.log(`${noTerms.length} bài chưa có thuật ngữ: ${noTerms.join(', ')}`);
