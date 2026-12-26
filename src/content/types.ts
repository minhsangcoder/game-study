// Kiểu dữ liệu của nội dung học. Mọi môn đều viết theo các kiểu này, giao diện tự hiện đúng.

import type { Kind, LaneId, Level, Track } from '../nhac/bai';

/** Chữ hiện trên trang: một chuỗi (chỉ tiếng Việt) hoặc cặp [tiếng Việt, tiếng Anh]. Viết **đậm** và `mã` được. */
export type Text = string | readonly [vi: string, en: string];

/** Màu nền của môn và chương, lấy từ bảng màu trong DESIGN.md. */
export type Tint = 'peach' | 'rose' | 'mint' | 'lavender' | 'sky' | 'yellow';

/** Các ô thử nghiệm tương tác có trong src/labs/. */
export type LabId = 'nhay' | 'do-kho' | 'gacha' | 'can-bang' | 'kinh-te' | 'http' | 'tan-so' | 'nhip-do' | 'vong-quang-5' | 'luyen-tai';

/** Khung tài liệu/mã: tên file và từng dòng. */
export interface Doc { n: string; l: Text[]; mark?: number; from?: number }  // mark: dòng được tô sáng (từ 0), from: số của dòng đầu (mặc định 1)

// --- Thuật toán chạy từng bước (src/content/thuat-toan/dung-bai.ts dựng, features/bai-hoc/AlgoPlayer.tsx hiện) ---
/** xet: đang xét, chon: đang giữ, xong: đã chốt, bo: đã loại, sai: không hợp lệ, tuong: tường. */
export type Tone = 'xet' | 'chon' | 'xong' | 'bo' | 'sai' | 'tuong';
export interface ArrayView { k: 'mang'; t?: string; a: (string | number)[]; ids?: number[]; tone?: Record<number, Tone>; ptr?: Record<string, number>; cot?: boolean }  // ids: để phần tử trượt khi đổi chỗ, cot: vẽ cột cao thấp
export interface GridView { k: 'luoi'; a: (string | number)[][]; tone: (Tone | undefined)[][] }
export interface GraphView { k: 'do-thi'; h: number; r?: number; nodes: { id: string; x: number; y: number; t: string | number; sub?: string; tone?: Tone }[]; edges: { a: string; b: string; t?: string | number; tone?: Tone; mui?: boolean }[] }  // khung rộng 360
export interface ChipView { k: 'hang'; t: string; a: (string | number)[]; tone?: Record<number, Tone> }
/** Các hộp lớp và đối tượng (môn oop). doc: xếp dọc, chữ này nằm trên mũi tên nối hộp dưới lên hộp trên. */
export interface ObjectView { k: 'vat'; doc?: string; o: ObjectBox[] }
export interface ObjectBox { t: string; sub?: string; rows: [ten: string, gt: string | number][]; moi?: string[]; tone?: Tone; tro?: string[] }  // moi: dòng vừa đổi, tro: biến đang trỏ tới
/** Những dòng console.log đã in ra, n: tổng số dòng để chừa sẵn chỗ. */
export interface LogView { k: 'in'; a: string[]; n: number }
export type View = ArrayView | GridView | GraphView | ChipView | ObjectView | LogView;
/** Một bước: dòng code đang sáng, lời giải thích, hình và các biến lúc đó. */
export interface Step { line: number; note: string; views: View[]; vars: Record<string, string | number> }
export interface Algo {
  file: string; fn: string; code: string[];
  data: { t: string; args: unknown[] }[];                       // các bộ dữ liệu để chạy thử
  run: (...args: never[]) => { steps: Step[]; kq: unknown };    // kq phải bằng kết quả chạy code thật, npm run check sẽ so
  goi?: (f: never, ...args: never[]) => unknown;                // cách gọi code thật khi tham số không phải dữ liệu thường
  inRa?: boolean;                                               // code không có hàm chính, kết quả là những dòng console.log in ra (kq: string[])
}

// --- Nhạc (môn nhac-ly, lam-beat). Nốt ghi bằng số MIDI: 60 là Đô giữa C4, mảng con là các nốt kêu cùng lúc ---
export type Seq = (number | number[])[];
/** sol: khóa Sol, fa: khóa Fa, alto và tenor: khóa Đô dòng 3 và dòng 4. */
export type Clef = 'sol' | 'fa' | 'alto' | 'tenor';
/** Một đoạn bản nhạc. Cách viết chuỗi `v` xem ở src/nhac/khuong/parse.ts. */
export interface ScoreSpec {
  v: string;
  clef?: Clef;        // mặc định khóa Sol
  time?: string;      // số chỉ nhịp, ví dụ '3/4'
  key?: number;       // hóa biểu: số dấu thăng (dương) hoặc giáng (âm)
  bpm?: number;       // số nốt đen mỗi phút khi nghe, mặc định 90
  click?: boolean;    // gõ nhịp kèm lúc nghe
  heads?: boolean;    // chỉ vẽ đầu nốt, không đuôi (bài chưa học trường độ)
  names?: boolean;    // ghi tên nốt bên dưới
}
/** Lưới trống: mỗi hàng một tiếng, mỗi ký tự một bước 1/16. X mạnh, x vừa, o nhẹ, - rất nhẹ, 2 3 4 rền mấy tiếng, . nghỉ. */
export type DrumRows = [LaneId, string][];
/** Nhạc cụ trong đoạn phối: [loại, mã nhạc cụ, mã kiểu chơi, chỉnh tiếng]. Mã nhạc cụ ở src/nhac/nhac-cu.ts, mã kiểu chơi ở src/nhac/kieu.ts. */
export type Voice = [Kind, string, string, Partial<Track>?];
/** Đoạn phối ngắn. prog: vòng hợp âm viết ở Đô trưởng hoặc La thứ, mỗi từ một ô nhịp, 'C~G' là hai hợp âm một ô. */
export interface Clip { t: string; bpm: number; prog: string; minor?: boolean; bars?: number; lv?: Level; swing?: number; spb?: 16 | 12; vinyl?: number; voices: Voice[] }

/** Một khối trong bài giảng. */
export type Block =
  | { k: 'h'; t: Text }                                         // tiêu đề phần, tự vào mục lục
  | { k: 'p'; t: Text }                                         // đoạn văn
  | { k: 'list'; items: Text[]; num?: boolean }                 // danh sách, num: đánh số
  | { k: 'vd'; h: Text; t: Text[] }                             // ví dụ, phân tích một trường hợp
  | { k: 'so'; bad: Text; good: Text; badH?: Text; goodH?: Text } // so sánh nên / không nên
  | { k: 'bang'; head: Text[]; rows: Text[][]; play?: Seq[] }   // bảng, play[i]: tiếng của dòng i (có thì mỗi dòng có nút nghe)
  | { k: 'doc'; doc: Doc }                                      // khung tài liệu, đoạn mã, công thức
  | { k: 'ma'; n?: string; l: string[] }                        // đoạn mã nhiều dòng: giữ thụt lề, cuộn ngang, có nút chép
  | { k: 'dap'; h: Text; b: Block[] }                           // đáp án hoặc gợi ý, bấm mới mở
  | { k: 'nho'; t: Text; kind?: 'meo' | 'luu-y' }               // mẹo (mặc định) hoặc lưu ý
  | { k: 'hoi'; q: Text; o: Text[]; a: number; e: Text }        // câu hỏi nhanh giữa bài (a: vị trí đáp án đúng)
  | { k: 'chay'; algo: Algo }                                   // thuật toán chạy từng bước cùng code
  | { k: 'dong'; rows: [code: string, y: Text][] }              // giải thích từng dòng code
  | { k: 'them'; b: Block[] }                                    // phần chỉ hiện khi chọn “Tất cả kiến thức”
  | { k: 'nghe'; items: { t: Text; seq: Seq; gap?: number }[]; note?: Text }                  // các nút bấm để nghe
  | { k: 'dan'; from: number; to: number; hl?: number[]; note?: Text }                       // bàn phím đàn, hl: phím tô sáng
  | { k: 'khuong'; items: { t?: Text; s: ScoreSpec }[]; note?: Text }                        // bản nhạc có nút nghe, nốt sáng theo tiếng
  | { k: 'nhip'; meters: string[]; note?: Text }                                             // nghe phách mạnh nhẹ (mã ở src/nhac/khuong/meters.ts)
  | { k: 'doc-not'; clefs: Clef[]; note?: Text }                                             // luyện đọc nốt ngẫu nhiên
  | { k: 'trong'; bpm: number; kit: string; swing?: number; rows: DrumRows; note?: Text }     // lưới trống bấm sửa được
  | { k: 'phoi'; items: Clip[]; note?: Text }                                                // các đoạn phối ngắn để nghe so sánh
  | { k: 'cuon'; song: string; kind: Kind; bars?: number; note?: Text }                      // bảng nốt của một nhạc cụ (mã ở src/nhac/bai-mau.ts)
  | { k: 'lab'; id: LabId }                                     // ô thử nghiệm tương tác
  | { k: 'mau'; id: string }                                    // tài liệu mẫu kèm công cụ format (id: tên file trong src/mau/)
  | { k: 'lam'; h: Text; steps: Text[] };                       // bài thực hành tự làm

/** Phần nghe nhìn kèm câu hỏi nhạc: nút nghe và khuông nhạc (trả lời xong mới bấm nghe được khuông). */
interface Sound { play?: Seq; gap?: number; score?: ScoreSpec }
export type Exercise =
  | ({ t: 'mc'; q: Text; doc?: Doc; o: Text[]; a: number; e: Text } & Sound) // chọn đáp án, doc: đoạn mã đang hỏi
  | ({ t: 'dan'; q: Text; from: number; to: number; a: number[]; e: Text } & Sound) // bấm phím đàn, a: các tên nốt đúng (0 là Đô … 11 là Si, quãng tám nào cũng được)
  | { t: 'fill'; q: Text; doc: Doc; o: Text[]; a: number; e: Text } // điền chỗ trống: doc có một dòng chứa ___
  | { t: 'order'; q: Text; items: Text[]; e: Text };               // sắp xếp: items viết theo thứ tự đúng

/** Thẻ ghi nhớ: phần tóm tắt cuối bài. */
export interface Note { h: Text; tag: Text; p: Text; tip?: Text; ex?: Doc }

/** Thuật ngữ của bài: hiện ngay trước bài giảng, bấm vào để xem cách dùng, ví dụ thật và lỗi hay gặp. */
export interface Term {
  t: Text;     // tên: 'Tên Việt (English)' hoặc ['Tên Việt (English)', 'English']
  n: Text;     // nghĩa, một hai câu
  dung: Text;  // dùng khi nào, dùng thế nào
  vd: Text;    // ví dụ có thật
  loi: Text;   // lỗi hay gặp
  src: string[];  // nguồn của nghĩa và ví dụ (mã trong Course.sources). Để trống thì trang ghi rõ là chưa có nguồn
}

/** Câu hỏi thường gặp của bài, hiện sau bài giảng. Câu người học đã hỏi thật thì thêm vào đây. Không dùng khối 'h' và 'them' bên trong. */
export interface Faq { q: Text; b: Block[] }

export interface Source { t: string; u?: string }

/** Nội dung một bài, nằm ở src/content/<mon>/bai/<ma-bai>.ts và chỉ tải khi mở bài đó. */
export interface Unit {
  intro: Text;
  src: string[];       // mã nguồn trong Course.sources
  tu?: Term[];         // thuật ngữ trong bài, từ 3 mục trở lên
  lecture: Block[];
  nho?: Text[];        // những điều cần nhớ nhất, hiện cuối bài khi chọn “Tất cả kiến thức”
  hoiDap?: Faq[];
  notes: Note[];
  ex: Exercise[];
}

export interface UnitMeta { id: string; title: Text; sub: Text }
export interface Chapter { title: Text; tint: Tint; units: UnitMeta[] }

/** Một môn học, nằm ở src/content/<mon>/index.ts. */
export interface Course {
  id: string;                       // trùng tên thư mục
  order: number;                    // thứ tự trên trang chủ
  title: Text;
  short: Text;                      // một câu giới thiệu
  tint: Tint;
  icon: 'gamepad' | 'server' | 'book' | 'code' | 'palette' | 'chart' | 'globe' | 'music' | 'drum';
  viOnly?: boolean;                 // nội dung chỉ có tiếng Việt
  legacyKeys?: boolean;             // chỉ môn Game Design: tiến độ lưu theo mã bài trần như bản cũ
  chapters: Chapter[];
  sources: Record<string, Source>;
}
