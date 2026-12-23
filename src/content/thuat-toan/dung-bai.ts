// Khung chung của các bài thuật toán: đọc code có nhãn dòng, ghi từng bước chạy, và dựng bài học theo cùng một bố cục.
import type { Algo, ArrayView, Block, ChipView, Exercise, Note, Step, Term, Unit, View } from '../types';

/** Code của một thuật toán. Cuối dòng ghi @nhãn để bước chạy và câu hỏi trỏ vào dòng đó mà không phải đếm số dòng. */
export interface Ma {
  code: string[];
  dong: (nhan: string) => number;
  /** Câu điền phần còn thiếu: khoét `khoet` khỏi dòng có nhãn đó. Đáp án đúng luôn là chữ bị khoét. */
  dien: (nhan: string, khoet: string, sai: string[], e: string, q?: string) => Exercise;
  /** Câu hỏi dòng này làm gì: đáp án sai lấy từ ý nghĩa của các dòng `khac`. */
  hoiDong: (nhan: string, khac: string[], e: string) => Exercise;
  giaiThich: Block;
}

export function ma(file: string, src: string, nghia: Record<string, string>): Ma {
  const nhan = new Map<string, number>();
  const code = src.trim().split('\n').map((l, i) => {
    const m = /\s*@([a-z0-9]+)$/i.exec(l);
    if (m) nhan.set(m[1], i);
    return m ? l.slice(0, m.index) : l;
  });
  const dong = (n: string) => { const i = nhan.get(n); if (i === undefined) throw new Error(`${file}: không có nhãn dòng @${n}`); return i; };
  const y = (n: string) => { if (!nghia[n]) throw new Error(`${file}: chưa giải thích dòng @${n}`); return nghia[n]; };
  // Code dài thì chỉ hiện vài dòng quanh chỗ hỏi, cho vừa màn hình điện thoại.
  const quanh = (i: number) => (code.length <= 12 ? 0 : Math.max(0, Math.min(i - 5, code.length - 10)));
  const cat = (l: string[], i: number) => (code.length <= 12 ? l : l.slice(quanh(i), quanh(i) + 10));
  return {
    code, dong,
    dien: (n, khoet, sai, e, q = 'Điền phần code còn thiếu:') => {
      const i = dong(n);
      if (code[i].split(khoet).length !== 2) throw new Error(`${file}: "${khoet}" phải có đúng một lần ở dòng @${n}`);
      return { t: 'fill', q, doc: { n: file, l: cat(code.map((l, j) => (j === i ? l.replace(khoet, () => '___') : l)), i), from: quanh(i) + 1 }, o: [khoet, ...sai], a: 0, e };
    },
    hoiDong: (n, khac, e) => ({ t: 'mc', q: 'Dòng đang sáng có ý nghĩa gì?', doc: { n: file, l: cat(code, dong(n)), mark: dong(n) - quanh(dong(n)), from: quanh(dong(n)) + 1 }, o: [y(n), ...khac.map(y)], a: 0, e }),
    giaiThich: { k: 'dong', rows: Object.entries(nghia).map(([n, t]) => [code[dong(n)], t]) },
  };
}

/** Câu chọn đáp án, viết đáp án đúng trước. */
export const chon = (q: string, dung: string, sai: string[], e: string): Exercise => ({ t: 'mc', q, o: [dung, ...sai], a: 0, e });

/** Ghi lại từng bước chạy. */
export function ghi(c: Ma) {
  const steps: Step[] = [];
  return { steps, buoc: (nhan: string, note: string, views: View[], vars: Step['vars'] = {}) => { steps.push({ line: c.dong(nhan), note, views, vars }); } };
}
export const mang = (a: readonly (string | number)[], o: Omit<ArrayView, 'k' | 'a'> = {}): ArrayView => ({ k: 'mang', a: [...a], ...o });
export const hang = (t: string, a: readonly (string | number)[], tone?: ChipView['tone']): ChipView => ({ k: 'hang', t, a: [...a], tone });

interface Bai {
  tu: Term[];                     // thuật ngữ, hiện trước bài
  intro: string;
  baiToan: string[];              // đề bài
  vao: [vao: string, ra: string, vi: string][];
  algo: Omit<Algo, 'code' | 'file'>; file: string; ma: Ma;
  yTuong: string[];
  hoi: [q: string, dung: string, sai: string[], e: string];
  tocDo: [string, string, string][];   // trường hợp, thời gian hoặc bộ nhớ, vì sao
  nen: string; khong: string;
  apDung: string[];               // dùng ở đâu ngoài đời
  loi: string[];                  // lỗi hay mắc
  noi: string;                    // nói với người phỏng vấn thế nào
  baiLC: [string, string][];      // bài LeetCode cùng dạng: tên, khác ở đâu
  lam: string[];
  dap: { h: string; l: string[] };
  sau: Block[];                   // phần đào sâu: biến thể, so sánh, chứng minh
  nho: string[];                  // những điều cần nhớ nhất
  notes: Note[]; ex: Exercise[]; src?: string[];
}

export const baiThuatToan = (b: Bai): Unit => ({
  intro: b.intro,
  src: b.src ?? ['neetcode', 'visualgo', 'vnoi'],
  lecture: [
    { k: 'h', t: 'Bài toán' },
    ...b.baiToan.map((t): Block => ({ k: 'p', t })),
    { k: 'bang', head: ['Đầu vào', 'Kết quả', 'Vì sao'], rows: b.vao.map(r => [...r]) },
    { k: 'h', t: 'Xem thuật toán chạy' },
    { k: 'chay', algo: { ...b.algo, file: b.file, code: b.ma.code } },
    { k: 'h', t: 'Ý tưởng' },
    { k: 'list', num: true, items: b.yTuong },
    { k: 'h', t: 'Từng dòng làm gì' },
    b.ma.giaiThich,
    { k: 'ma', n: b.file, l: b.ma.code },
    { k: 'hoi', q: b.hoi[0], o: [b.hoi[1], ...b.hoi[2]], a: 0, e: b.hoi[3] },
    { k: 'h', t: 'Tốn bao nhiêu' },
    { k: 'bang', head: ['Tính gì', 'Độ phức tạp', 'Vì sao'], rows: b.tocDo.map(r => [...r]) },
    { k: 'h', t: 'Dùng khi nào' },
    { k: 'so', goodH: 'Hợp khi', badH: 'Không hợp khi', good: b.nen, bad: b.khong },
    { k: 'them', b: [
    { k: 'list', items: b.apDung },
    ...b.sau,
    { k: 'h', t: 'Khi phỏng vấn' },
    { k: 'vd', h: 'Có thể trình bày thế này', t: [b.noi] },
    { k: 'nho', kind: 'luu-y', t: `**Lỗi hay mắc:** ${b.loi.join(' ')}` },
    { k: 'bang', head: ['Bài LeetCode cùng dạng', 'Khác ở đâu'], rows: b.baiLC.map(r => [...r]) },
    { k: 'lam', h: 'Tự tay làm', steps: b.lam },
    { k: 'dap', h: b.dap.h, b: [{ k: 'ma', l: b.dap.l }] },
    ] },
  ],
  nho: b.nho,
  tu: b.tu,
  notes: b.notes,
  ex: b.ex,
});
