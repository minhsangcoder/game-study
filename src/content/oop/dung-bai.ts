// Khung chung của các bài hướng đối tượng: cùng bố cục với môn Cấu trúc dữ liệu và giải thuật, thay hình thuật toán bằng các hộp lớp và đối tượng.
import type { Algo, Block, Exercise, Note, ObjectBox, ObjectView, Step, Term, Tone, Unit } from '../types';
import type { Ma } from '../thuat-toan/dung-bai';
export { chon, ma } from '../thuat-toan/dung-bai';

/** Một hộp: tên, lớp của nó, các trường. */
export const vat = (t: string, sub: string, rows: Record<string, string | number> = {}, o: { tone?: Tone; tro?: string[]; moi?: string[] } = {}): ObjectBox => ({ t, sub, rows: Object.entries(rows), ...o });

/** Một bước: nhãn dòng, lời giải thích, các hộp (bỏ trống là giữ hình bước trước), những dòng in ra ở bước này. */
type Buoc = [nhan: string, note: string, hinh?: ObjectBox[] | ObjectView | null, inRa?: string | string[]];

export const chay = (m: Ma, ds: Buoc[]): Algo['run'] => () => {
  const kq: string[] = [], n = ds.flatMap(b => b[3] ?? []).length, steps: Step[] = [];
  let hinh: ObjectView = { k: 'vat', o: [] };
  for (const [nhan, note, h, ra] of ds) {
    if (h) hinh = Array.isArray(h) ? { k: 'vat', o: h } : h;
    kq.push(...[ra ?? []].flat());
    steps.push({ line: m.dong(nhan), note, views: [hinh, { k: 'in', a: [...kq], n }], vars: {} });
  }
  return { steps, kq };
};
export const doc = (mui: string, o: ObjectBox[]): ObjectView => ({ k: 'vat', doc: mui, o });

interface Bai {
  intro: string;
  tu: Term[];                     // thuật ngữ, hiện trước bài
  vanDe: string[];                // tình huống dẫn vào bài
  file: string; ma: Ma; buoc: Buoc[];
  yTuong: string[];
  hoi: [q: string, dung: string, sai: string[], e: string];
  nen: string; khong: string;
  that: [string, string][];       // thứ có thật dùng ý này: ở đâu, dùng thế nào. Phải tra nguồn trước khi viết
  java: { n: string; l: string; p: string };  // cùng ví dụ viết bằng Java, và điểm khác JavaScript
  sau: Block[];                   // phần đào sâu
  phongVan: [string, string][];   // câu luyện phỏng vấn và cách trả lời
  loi: string[];
  lam: string[];
  dap: { h: string; l: string[] };
  nho: string[];
  notes: Note[]; ex: Exercise[]; src: string[];
}

export const baiOop = (b: Bai): Unit => ({
  intro: b.intro, src: b.src, tu: b.tu,
  lecture: [
    { k: 'h', t: 'Vấn đề' },
    ...b.vanDe.map((t): Block => ({ k: 'p', t })),
    { k: 'h', t: 'Xem code chạy' },
    { k: 'chay', algo: { file: b.file, fn: '', code: b.ma.code, inRa: true, data: [{ t: '', args: [] }], run: chay(b.ma, b.buoc) } },
    { k: 'h', t: 'Ý chính' },
    { k: 'list', num: true, items: b.yTuong },
    { k: 'h', t: 'Từng dòng làm gì' },
    b.ma.giaiThich,
    { k: 'ma', n: b.file, l: b.ma.code },
    { k: 'hoi', q: b.hoi[0], o: [b.hoi[1], ...b.hoi[2]], a: 0, e: b.hoi[3] },
    { k: 'h', t: 'Dùng khi nào' },
    { k: 'so', goodH: 'Hợp khi', badH: 'Không hợp khi', good: b.nen, bad: b.khong },
    { k: 'h', t: 'Gặp ở đâu ngoài đời' },
    { k: 'bang', head: ['Ở đâu', 'Dùng thế nào'], rows: b.that.map(r => [...r]) },
    { k: 'them', b: [
    { k: 'h', t: 'Viết bằng Java' },
    { k: 'p', t: b.java.p },
    { k: 'ma', n: b.java.n, l: b.java.l.trim().split('\n') },
    ...b.sau,
    { k: 'h', t: 'Luyện trả lời phỏng vấn' },
    { k: 'p', t: 'Tự nói thành lời trước, rồi mới mở câu trả lời gợi ý.' },
    ...b.phongVan.map(([h, t]): Block => ({ k: 'dap', h, b: [{ k: 'p', t }] })),
    { k: 'nho', kind: 'luu-y', t: `**Lỗi hay mắc:** ${b.loi.join(' ')}` },
    { k: 'lam', h: 'Tự tay làm', steps: b.lam },
    { k: 'dap', h: b.dap.h, b: [{ k: 'ma', l: b.dap.l }] },
    ] },
  ],
  nho: b.nho, notes: b.notes, ex: b.ex,
});
