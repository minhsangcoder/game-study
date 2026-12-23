// HTML/CSS, JS/TS, Framework: nâng cao.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Trang chạy được là mới xong một nửa. Bài này là danh sách để đi từ “chạy được” tới “chạy tốt”: ai cũng dùng được, nhanh, và sửa về sau không khổ.',
  src: ['webdev', 'tshandbook'],
  lecture: [
    { k: 'h', t: 'HTML/CSS' },
    { k: 'list', items: [
      '**Semantic & a11y:** dùng `<button>` chứ không phải `<div onclick>`; ảnh có `alt`; form có `<label for>`; kiểm tra bằng Lighthouse và phím Tab.',
      '**Layout hiện đại:** Grid cho bố cục 2 chiều, Flex cho 1 chiều, `clamp()` cho cỡ chữ co giãn, container queries `@container` cho component tự thích ứng.',
      '**Design token:** đặt màu, khoảng cách vào biến CSS (web này cũng làm vậy). Đổi theme chỉ cần đổi biến.',
    ] },
    { k: 'h', t: 'JavaScript/TypeScript' },
    { k: 'list', items: [
      '**Event loop:** hiểu microtask (Promise) chạy trước macrotask (setTimeout). Đây là gốc của mọi lỗi "sao chạy sai thứ tự".',
      '**Async đúng cách:** `Promise.all` cho việc song song, `Promise.allSettled` khi không muốn một lỗi làm hỏng cả nhóm, `AbortController` để huỷ fetch.',
      '**TypeScript mạnh hơn:** union có phân biệt (`type KetQua = {ok:true,data:T} | {ok:false,loi:string}`), generic, `satisfies`, suy kiểu từ Zod `z.infer<typeof Schema>` để frontend và backend dùng chung kiểu.',
    ] },
    { k: 'ma', l: [
      'type TrangThai = "cho-duyet" | "da-duyet" | "tu-choi";',
      'function mauNhan(t: TrangThai) {',
      '  switch (t) {',
      '    case "cho-duyet": return "vàng";',
      '    case "da-duyet":  return "xanh";',
      '    case "tu-choi":   return "đỏ";',
      '    default: const _x: never = t; return _x;   // thêm trạng thái mới mà quên xử lý → lỗi lúc biên dịch',
      '  }',
      '}',
    ] },
    { k: 'h', t: 'Framework Frontend' },
    { k: 'list', items: [
      '**Quản lý dữ liệu server** bằng TanStack Query (cache, tự refetch, trạng thái loading/error) thay vì tự viết useEffect + useState.',
      '**Render ở đâu:** CSR, SSR, SSG, ISR, React Server Components. Web bán hàng cần SEO → SSR/SSG (Next.js, Astro). App nội bộ → CSR là đủ.',
      '**Hiệu năng:** đo Core Web Vitals (LCP, INP, CLS), tách bundle theo route (lazy import), ảnh dùng `loading="lazy"` và định dạng AVIF/WebP.',
    ] },
    { k: 'hoi', q: 'Trang giới thiệu sách của hiệu sách cần lên Google tìm kiếm. Nên render ở đâu?', o: ['SSR hoặc SSG, để máy chủ gửi sẵn nội dung', 'CSR, vì đơn giản nhất', 'Ở đâu cũng như nhau'], a: 0, e: 'Với CSR, bot nhận về một trang gần trống và phải chờ JavaScript. Web nội bộ cần đăng nhập thì CSR là đủ.' },
    { k: 'h', t: 'Framework Backend' },
    { k: 'list', items: [
      '**Kiến trúc lớp:** route (nhận request) → service (nghiệp vụ) → repository (truy cập DB). Nghiệp vụ không được biết đến `req`, `res`, nhờ vậy test dễ.',
      '**Cấu hình qua biến môi trường**, kiểm tra lúc khởi động (app chết ngay nếu thiếu `DATABASE_URL` thay vì chết lúc khách đang dùng).',
      '**Việc nặng chạy nền:** chuyển PDF, gửi email đưa vào hàng đợi (BullMQ, Celery), API trả 202 ngay.',
      '**Transaction** khi sửa nhiều bảng cùng lúc (chốt lương: cập nhật bảng lương + ghi lịch sử).',
    ] },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Vừa:** Chạy Lighthouse cho một web bạn đang làm, sửa đến khi Accessibility ≥ 95 và Performance ≥ 90.',
      '**Khó:** Tách backend của một web thành route/service/repository, chuyển việc xuất báo cáo PDF thành job nền với hàng đợi, frontend hỏi trạng thái job.',
    ] },
  ],
  notes: [
    { h: 'Bàn phím và nhãn', tag: 'A11y', p: 'Dùng `<button>` thật, ảnh có `alt`, ô nhập có `<label>`. Thử đi hết trang chỉ bằng phím Tab.' },
    { h: 'Promise chạy trước setTimeout', tag: 'Event loop', p: 'Microtask (Promise) được dọn hết rồi mới tới macrotask (setTimeout). Đây là câu trả lời cho nhiều lỗi “chạy sai thứ tự”.' },
    { h: 'Ba lớp backend', tag: 'Kiến trúc', p: 'Route nhận request, service xử lý nghiệp vụ, repository nói chuyện với database. Service không biết tới `req`, `res`.' },
    { h: 'Việc nặng ra sau', tag: 'Hàng đợi', p: 'Chuyển PDF, gửi email: cho vào hàng đợi, trả 202 ngay, rồi để giao diện hỏi trạng thái.' },
  ],
  ex: [
    { t: 'mc', q: 'Tải 5 ảnh cùng lúc, một ảnh lỗi vẫn muốn giữ 4 ảnh kia. Dùng gì?', o: ['Promise.allSettled', 'Promise.all', 'setTimeout', 'AbortController'], a: 0, e: 'Promise.all báo lỗi ngay khi có một cái hỏng. allSettled chờ hết và cho biết từng cái ra sao.' },
    { t: 'fill', q: 'Điền kiểu để TypeScript báo lỗi khi bạn quên xử lý một trạng thái:', doc: { n: 'nhan.ts', l: ['default: const _x: ___ = t; return _x;'] }, o: ['never', 'any', 'string', 'unknown'], a: 0, e: 'Nếu còn trạng thái chưa xử lý, t không thể gán cho never nên code không biên dịch được.' },
    { t: 'mc', q: 'Nội dung trang nhảy xuống khi ảnh tải xong. Chỉ số nào xấu đi?', o: ['CLS', 'LCP', 'INP', 'SEO'], a: 0, e: 'CLS đo độ xê dịch bố cục. Đặt sẵn width và height cho ảnh là cách chữa đơn giản.' },
    { t: 'mc', q: 'Chốt lương phải sửa bảng lương và ghi lịch sử. Vì sao cần transaction?', o: ['Để cả hai cùng xong, hoặc không việc nào xảy ra', 'Để chạy nhanh hơn', 'Để giao diện đẹp hơn', 'Để khỏi cần đăng nhập'], a: 0, e: 'Server chết giữa chừng thì không bị cảnh lương đã đổi mà lịch sử trống.' },
    { t: 'order', q: 'Sắp xếp đường đi của một request qua backend ba lớp:', items: ['Route nhận request', 'Kiểm tra dữ liệu gửi lên', 'Service xử lý nghiệp vụ', 'Repository ghi database', 'Route trả response'], e: 'Mỗi lớp một việc nên dễ test từng phần.' },
  ],
};
export default unit;
