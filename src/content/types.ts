// Kiểu dữ liệu của nội dung học. Mọi môn đều viết theo các kiểu này, giao diện tự hiện đúng.

/** Chữ hiện trên trang: một chuỗi (chỉ tiếng Việt) hoặc cặp [tiếng Việt, tiếng Anh]. Viết **đậm** và `mã` được. */
export type Text = string | readonly [vi: string, en: string];

/** Màu nền của môn và chương, lấy từ bảng màu trong DESIGN.md. */
export type Tint = 'peach' | 'rose' | 'mint' | 'lavender' | 'sky' | 'yellow';

/** Các ô thử nghiệm tương tác có trong src/labs/. */
export type LabId = 'nhay' | 'do-kho' | 'gacha' | 'can-bang' | 'kinh-te' | 'http';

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

/** Một khối trong bài giảng. */
export type Block =
  | { k: 'h'; t: Text }                                         // tiêu đề phần, tự vào mục lục
  | { k: 'p'; t: Text }                                         // đoạn văn
  | { k: 'list'; items: Text[]; num?: boolean }                 // danh sách, num: đánh số
  | { k: 'vd'; h: Text; t: Text[] }                             // ví dụ, phân tích một trường hợp
  | { k: 'so'; bad: Text; good: Text; badH?: Text; goodH?: Text } // so sánh nên / không nên
  | { k: 'bang'; head: Text[]; rows: Text[][] }                 // bảng
  | { k: 'doc'; doc: Doc }                                      // khung tài liệu, đoạn mã, công thức
  | { k: 'ma'; n?: string; l: string[] }                        // đoạn mã nhiều dòng: giữ thụt lề, cuộn ngang, có nút chép
  | { k: 'dap'; h: Text; b: Block[] }                           // đáp án hoặc gợi ý, bấm mới mở
  | { k: 'nho'; t: Text; kind?: 'meo' | 'luu-y' }               // mẹo (mặc định) hoặc lưu ý
  | { k: 'hoi'; q: Text; o: Text[]; a: number; e: Text }        // câu hỏi nhanh giữa bài (a: vị trí đáp án đúng)
  | { k: 'chay'; algo: Algo }                                   // thuật toán chạy từng bước cùng code
  | { k: 'dong'; rows: [code: string, y: Text][] }              // giải thích từng dòng code
  | { k: 'them'; b: Block[] }                                    // phần chỉ hiện khi chọn “Tất cả kiến thức”
  | { k: 'lab'; id: LabId }                                     // ô thử nghiệm tương tác
  | { k: 'mau'; id: string }                                    // tài liệu mẫu kèm công cụ format (id: tên file trong src/mau/)
  | { k: 'lam'; h: Text; steps: Text[] };                       // bài thực hành tự làm

export type Exercise =
  | { t: 'mc'; q: Text; doc?: Doc; o: Text[]; a: number; e: Text } // chọn đáp án, doc: đoạn mã đang hỏi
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
  icon: 'gamepad' | 'server' | 'book' | 'code' | 'palette' | 'chart' | 'globe';
  viOnly?: boolean;                 // nội dung chỉ có tiếng Việt
  legacyKeys?: boolean;             // chỉ môn Game Design: tiến độ lưu theo mã bài trần như bản cũ
  chapters: Chapter[];
  sources: Record<string, Source>;
}
