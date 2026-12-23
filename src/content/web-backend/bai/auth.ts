// Xác thực, phân quyền và mật mã.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'App nội bộ công ty có nhiều vai trò: chủ, kế toán, quản lý phòng, nhân viên. Mỗi người chỉ được xem đúng phần của mình. Sai ở đây là lỗ hổng nghiêm trọng nhất (A01).',
  src: ['sheets'],
  lecture: [
    { k: 'h', t: 'Phân biệt' },
    { k: 'list', items: [
      '**Authentication (xác thực):** bạn là ai? → đăng nhập.',
      '**Authorization (phân quyền):** bạn được làm gì? → kiểm tra quyền.',
    ] },
    { k: 'h', t: 'Lưu mật khẩu' },
    { k: 'ma', l: [
      'import argon2 from "argon2";',
      'const hash = await argon2.hash(matKhau);           // tự thêm salt, chậm có chủ đích',
      'const dung = await argon2.verify(hash, matKhauNhap);',
      '// KHÔNG BAO GIỜ: lưu nguyên văn, MD5, SHA-256 trần (quá nhanh, bị dò bằng GPU)',
    ] },
    { k: 'h', t: 'Session cookie hay JWT?' },
    { k: 'bang', head: ['', 'Session + cookie', 'JWT'], rows: [
      ['Lưu ở đâu', 'Server lưu phiên (Redis/DB), trình duyệt giữ id trong cookie', 'Toàn bộ thông tin nằm trong token đã ký'],
      ['Đăng xuất / thu hồi', 'Dễ: xoá phiên', 'Khó: phải chờ hết hạn hoặc có danh sách chặn'],
      ['Hợp với', '**Web thông thường (khuyên dùng cho app nội bộ, web bán hàng)**', 'API cho app di động, nhiều service'],
    ] },
    { k: 'p', t: 'Nếu dùng JWT: thời hạn ngắn (15 phút) + refresh token xoay vòng lưu trong cookie HttpOnly; kiểm tra thuật toán ký (chặn `alg: none`); không để dữ liệu nhạy cảm trong payload vì ai cũng giải mã base64 được.' },
    { k: 'hoi', q: 'App nội bộ công ty chỉ chạy trên trình duyệt và cần đuổi một tài khoản ra ngay. Nên dùng gì?', o: ['Session và cookie, xóa phiên là xong', 'JWT hạn 30 ngày', 'Lưu mật khẩu trong localStorage'], a: 0, e: 'JWT đã phát ra thì có hiệu lực tới khi hết hạn, trừ khi bạn làm thêm danh sách chặn.' },
    { k: 'h', t: 'Mô hình phân quyền' },
    { k: 'list', items: [
      '**RBAC** (theo vai trò): `hr` sửa được hồ sơ, `nhan-vien` chỉ xem của mình. Đủ cho 90% dự án.',
      '**ABAC** (theo thuộc tính): "quản lý chỉ duyệt nghỉ phép cho nhân viên trong phòng mình".',
      '**ReBAC** (theo quan hệ): kiểu Google Drive, ai được chia sẻ gì.',
    ] },
    { k: 'ma', l: [
      'const QUYEN = {',
      '  "chu":       ["*"],',
      '  "hr":        ["nhan-vien:doc", "nhan-vien:sua", "bang-luong:doc", "bang-luong:sua"],',
      '  "quan-ly":   ["nhan-vien:doc", "nghi-phep:duyet"],',
      '  "nhan-vien": ["ho-so-minh:doc", "nghi-phep:tao"],',
      '};',
      'const can = (quyen) => (req, res, next) => {',
      '  const ds = req.user.roles.flatMap(r => QUYEN[r] ?? []);',
      '  return ds.includes("*") || ds.includes(quyen) ? next() : res.sendStatus(403);',
      '};',
      'app.patch("/api/v1/nghi-phep/:id/duyet", auth, can("nghi-phep:duyet"), async (req, res) => {',
      '  const don = await db.nghiPhep.findUnique({ where: { id: +req.params.id }, include: { nhanVien: true } });',
      '  if (!don || don.nhanVien.phongBanId !== req.user.phongBanId) return res.sendStatus(403);   // ABAC',
      '  // ...',
      '});',
    ] },
    { k: 'h', t: 'Mật mã cho lập trình viên: dùng đúng công cụ' },
    { k: 'bang', head: ['Nhu cầu', 'Dùng'], rows: [
      ['Lưu mật khẩu', 'Hàm băm chậm: Argon2id, bcrypt'],
      ['Kiểm tra file không bị sửa', 'Băm SHA-256'],
      ['Chứng minh tin nhắn từ đúng người (webhook)', 'HMAC-SHA256, so sánh bằng `timingSafeEqual`'],
      ['Mã hoá dữ liệu để giải mã lại (số tài khoản)', 'Mã hoá đối xứng AES-256-GCM (có xác thực)'],
      ['Trao đổi khoá, chữ ký số', 'Bất đối xứng: RSA, Ed25519 (SSH key, HTTPS)'],
      ['Sinh token, mã OTP', '`crypto.randomBytes`, không dùng `Math.random`'],
    ] },
    { k: 'nho', t: '**Quy tắc vàng:** Không bao giờ tự chế thuật toán mã hoá. Dùng thư viện chuẩn, và với đăng nhập hãy cân nhắc dịch vụ có sẵn (Auth.js, Better Auth, Supabase Auth, Clerk, Keycloak) kèm passkey/MFA.', kind: 'luu-y' },
    { k: 'h', t: 'Đăng nhập bằng Google (OAuth 2.0 / OpenID Connect)' },
    { k: 'p', t: 'Luồng **Authorization Code + PKCE**: người dùng bấm "Đăng nhập bằng Google" → chuyển sang Google → Google gửi về một `code` → backend đổi code lấy token → đọc thông tin người dùng từ `id_token`. Không cần tự giữ mật khẩu, nên an toàn hơn cho web nhỏ.' },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Vừa:** Làm đăng nhập bằng session cookie (HttpOnly, Secure, SameSite=Lax) + Argon2 + rate limit 5 lần sai/15 phút.',
      '**Khó:** Cài RBAC + ABAC như mẫu cho app nội bộ công ty, viết test chứng minh: nhân viên không xem được lương người khác, quản lý không duyệt được đơn phòng khác. Thêm đăng nhập Google.',
    ] },
    { k: 'dap', h: 'Gợi ý kiểm tra chữ ký webhook (HMAC)', b: [
      { k: 'ma', l: [
        'import crypto from "node:crypto";',
        'function hopLe(rawBody, chuKy, secret) {',
        '  const mong = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");',
        '  const a = Buffer.from(mong), b = Buffer.from(chuKy ?? "");',
        '  return a.length === b.length && crypto.timingSafeEqual(a, b);',
        '}',
      ] },
    ] },
  ],
  notes: [
    { h: 'Hai chữ dễ nhầm', tag: 'Khái niệm', p: 'Authentication: bạn là ai? Authorization: bạn được làm gì?' },
    { h: 'RBAC trước, ABAC khi cần', tag: 'Phân quyền', p: 'Theo vai trò là đủ cho đa số web. Thêm quy tắc theo thuộc tính khi có câu như “chỉ trong phòng mình”.' },
    { h: 'Băm khác mã hóa', tag: 'Mật mã', p: 'Băm thì không quay lại được, dùng cho mật khẩu. Mã hóa thì giải ra lại được, dùng cho số tài khoản.' },
    { h: 'Đừng tự chế', tag: 'Quy tắc vàng', p: 'Dùng thư viện chuẩn hoặc dịch vụ đăng nhập có sẵn, kèm passkey hoặc MFA.' },
  ],
  ex: [
    { t: 'mc', q: 'Lưu mật khẩu bằng gì?', o: ['Argon2id', 'SHA-256', 'Base64', 'AES'], a: 0, e: 'Hàm băm mật khẩu phải chậm có chủ đích. SHA-256 quá nhanh nên dễ bị dò.' },
    { t: 'mc', q: '“Quản lý chỉ duyệt đơn của nhân viên phòng mình” là kiểu phân quyền nào?', o: ['ABAC (theo thuộc tính)', 'Chỉ RBAC', 'OAuth', 'HMAC'], a: 0, e: 'Phải so thuộc tính phòng ban của hai người, vai trò thôi thì chưa đủ.' },
    { t: 'mc', q: 'Payload của JWT thông thường có bí mật không?', o: ['Không, ai cầm token cũng đọc được', 'Có, vì đã ký', 'Có, vì dùng base64', 'Tùy trình duyệt'], a: 0, e: 'Chữ ký chỉ chống sửa, không che nội dung.' },
    { t: 'fill', q: 'Điền cách băm để kiểm tra webhook đúng người gửi:', doc: { n: 'webhook.js', l: ['const mong = crypto.___("sha256", secret)'] }, o: ['createHmac', 'randomBytes', 'createServer', 'randomUUID'], a: 0, e: 'HMAC trộn thêm khóa bí mật chung, nên người lạ không tạo được chữ ký đúng.' },
    { t: 'order', q: 'Sắp xếp luồng đăng nhập bằng Google:', items: ['Người dùng bấm Đăng nhập bằng Google', 'Đồng ý trên trang của Google', 'Google gửi về một code', 'Backend đổi code lấy token', 'Đọc thông tin từ id_token'], e: 'Backend đổi code lấy token, nên token không lộ trên thanh địa chỉ.' },
  ],
};
export default unit;
