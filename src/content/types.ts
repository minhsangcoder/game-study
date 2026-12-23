// Kiểu dữ liệu của nội dung học. Mọi môn đều viết theo các kiểu này, giao diện tự hiện đúng.

/** Chữ hiện trên trang: một chuỗi (chỉ tiếng Việt) hoặc cặp [tiếng Việt, tiếng Anh]. Viết **đậm** và `mã` được. */
export type Text = string | readonly [vi: string, en: string];

/** Màu nền của môn và chương, lấy từ bảng màu trong DESIGN.md. */
export type Tint = 'peach' | 'rose' | 'mint' | 'lavender' | 'sky' | 'yellow';

/** Các ô thử nghiệm tương tác có trong src/labs/. */
export type LabId = 'nhay' | 'do-kho' | 'gacha' | 'can-bang' | 'kinh-te' | 'http';

/** Khung tài liệu/mã: tên file và từng dòng. */
export interface Doc { n: string; l: Text[] }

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
  | { k: 'lab'; id: LabId }                                     // ô thử nghiệm tương tác
  | { k: 'mau'; id: string }                                    // tài liệu mẫu kèm công cụ format (id: tên file trong src/mau/)
  | { k: 'lam'; h: Text; steps: Text[] };                       // bài thực hành tự làm

export type Exercise =
  | { t: 'mc'; q: Text; o: Text[]; a: number; e: Text }            // chọn đáp án
  | { t: 'fill'; q: Text; doc: Doc; o: Text[]; a: number; e: Text } // điền chỗ trống: doc có một dòng chứa ___
  | { t: 'order'; q: Text; items: Text[]; e: Text };               // sắp xếp: items viết theo thứ tự đúng

/** Thẻ ghi nhớ: phần tóm tắt cuối bài. */
export interface Note { h: Text; tag: Text; p: Text; tip?: Text; ex?: Doc }

export interface Source { t: string; u?: string }

/** Nội dung một bài, nằm ở src/content/<mon>/bai/<ma-bai>.ts và chỉ tải khi mở bài đó. */
export interface Unit {
  intro: Text;
  src: string[];       // mã nguồn trong Course.sources
  lecture: Block[];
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
