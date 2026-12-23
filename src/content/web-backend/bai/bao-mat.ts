// Bảo mật cho web nhỏ: phân quyền, injection, mật khẩu, khóa bí mật.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Web nhỏ vẫn bị tấn công, vì phần lớn là máy tự quét. Bốn thói quen dưới đây chặn được những lỗi hay gặp nhất.',
  src: ['owasp', 'sheets'],
  lecture: [
    { k: 'h', t: 'Quy tắc gốc: đừng tin trình duyệt' },
    { k: 'p', t: 'Mọi thứ chạy trên máy người dùng đều sửa được: nút bị ẩn, ô bị khóa, giá tiền trong form. Ai cũng gửi được request tùy ý mà không cần mở trang của bạn. Vì vậy **mọi kiểm tra quan trọng phải nằm ở máy chủ**. Kiểm tra ở giao diện chỉ để người dùng tiện hơn.' },
    { k: 'h', t: 'Phân quyền: lỗi số một' },
    { k: 'p', t: 'OWASP Top 10 bản 2025 vẫn xếp **Broken Access Control** ở vị trí đầu tiên. Dạng hay gặp nhất rất đơn giản: đổi con số trên đường dẫn.' },
    { k: 'vd', h: 'Xem trộm phiếu lương', t: ['Lan đăng nhập và mở `/payslips/107`, là phiếu lương của mình.', 'Lan tò mò sửa thành `/payslips/108` và thấy lương của Huy. Máy chủ chỉ kiểm tra “đã đăng nhập chưa”, quên kiểm tra “phiếu này có phải của Lan không”.', 'Đổi mã thành chuỗi ngẫu nhiên khó đoán hơn, nhưng **không thay được** việc kiểm tra quyền.'] },
    { k: 'doc', doc: { n: 'payslips.js', l: ['app.get("/payslips/:id", requireLogin, async (req, res) => {', '  const slip = await db.payslips.find(req.params.id);', '  const allowed = slip && (slip.userId === req.user.id || req.user.role === "manager");', '  if (!allowed) return res.status(404).json({ code: "NOT_FOUND" });', '  res.json(slip);', '});'] } },
    { k: 'nho', t: 'Trả 404 thay vì 403 ở đây là có chủ ý: người lạ không biết được phiếu 108 có tồn tại hay không.' },
    { k: 'h', t: 'SQL injection: dữ liệu biến thành lệnh' },
    { k: 'p', t: 'Khi bạn nối chữ người dùng gõ vào câu SQL, họ có thể gõ luôn một đoạn SQL. Cách chữa là **câu lệnh có tham số**: gửi lệnh một đường, dữ liệu một đường, nên dữ liệu không bao giờ được chạy như lệnh.' },
    { k: 'so', bad: '`db.query("SELECT * FROM users WHERE name = \'" + name + "\'")`', good: '`db.query("SELECT * FROM users WHERE name = $1", [name])`', badH: 'Nối chuỗi', goodH: 'Có tham số' },
    { k: 'p', t: 'Cùng ý tưởng đó với HTML: hiện chữ người dùng nhập mà không thoát ký tự thì họ chèn được mã chạy trong trình duyệt người khác. Đó là **XSS**. React tự thoát ký tự cho bạn, trừ khi bạn dùng `dangerouslySetInnerHTML`.' },
    { k: 'h', t: 'Mật khẩu và khóa bí mật' },
    { k: 'list', items: ['Không lưu mật khẩu dạng đọc được. Dùng hàm băm **chậm** dành riêng cho mật khẩu như Argon2id hoặc bcrypt. MD5 và SHA-256 quá nhanh nên dễ bị dò.', 'Tốt hơn nữa: dùng đăng nhập Google hoặc một dịch vụ có sẵn, khỏi phải giữ mật khẩu.', 'API key và chuỗi kết nối database để trong **biến môi trường** trên máy chủ, không bao giờ đưa vào Git.', 'Biến có tiền tố `VITE_` hay `NEXT_PUBLIC_` được đóng gói vào web, ai cũng đọc được.'] },
    { k: 'nho', kind: 'luu-y', t: 'Lỡ đẩy khóa lên GitHub thì xóa commit là chưa đủ, vì bot có thể đã đọc. Việc đầu tiên là **thu hồi khóa và tạo khóa mới**.' },
    { k: 'hoi', q: 'Nút Xóa chỉ hiện với quản lý. Như vậy đã an toàn chưa?', o: ['Rồi, nhân viên không thấy nút thì không xóa được', 'Chưa, máy chủ vẫn phải kiểm tra quyền khi nhận request', 'Rồi, nếu nút được ẩn bằng CSS'], a: 1, e: 'Nhân viên vẫn gửi được request DELETE bằng công cụ khác. Ẩn nút chỉ làm giao diện gọn.' },
    { k: 'lam', h: 'Thực hành: soát web của chính bạn', steps: ['Chỉ làm trên web của bạn. Thử trên web người khác khi chưa được phép là phạm pháp.', 'Tạo hai tài khoản A và B. Đăng nhập A, thử mở dữ liệu của B bằng cách đổi mã trên đường dẫn.', 'Tìm trong code mọi chỗ nối chuỗi vào câu SQL.', 'Tìm trong lịch sử Git các chữ key, secret, password.', 'Ghi lại từng lỗi, sửa, rồi thử lại đúng cách đã phá được.'] },
  ],
  notes: [
    { h: 'Kiểm tra ở máy chủ', tag: 'Gốc', p: 'Giao diện chỉ giúp tiện hơn. Mọi quy tắc về quyền, giá tiền, giới hạn phải kiểm tra lại ở máy chủ.' },
    { h: 'Hai câu hỏi về quyền', tag: 'Phân quyền', p: 'Bạn là ai (xác thực)? Bạn có được chạm vào **đúng món này** không (phân quyền)? Quên câu thứ hai là lỗi hay gặp nhất.' },
    { h: 'Tách lệnh và dữ liệu', tag: 'Injection', p: 'Luôn dùng câu lệnh có tham số, không nối chuỗi vào SQL.' },
    { h: 'Lộ khóa thì làm gì?', tag: 'Sự cố', p: 'Thu hồi và tạo khóa mới ngay, sau đó mới dọn lịch sử Git.' },
  ],
  ex: [
    { t: 'mc', q: 'Đổi /payslips/107 thành /payslips/108 và xem được lương người khác. Lỗi gì?', o: ['Phân quyền sai (Broken Access Control)', 'SQL injection', 'XSS', 'Quên HTTPS'], a: 0, e: 'Máy chủ biết bạn là ai nhưng không kiểm tra món dữ liệu này có thuộc về bạn không.' },
    { t: 'fill', q: 'Điền để câu lệnh an toàn:', doc: { n: 'query.js', l: ['const sql = "SELECT * FROM users WHERE email = ___";', 'db.query(sql, [email]);'] }, o: ['$1', '" + email + "', 'email', '*'], a: 0, e: '$1 là chỗ trống để thư viện đưa dữ liệu vào, không chạy nó như lệnh.' },
    { t: 'mc', q: 'Nên lưu mật khẩu thế nào?', o: ['Băm bằng Argon2id hoặc bcrypt', 'Mã hóa rồi để khóa trong code', 'Băm bằng MD5', 'Để nguyên cho dễ khôi phục'], a: 0, e: 'Hàm băm chậm khiến việc dò hàng loạt trở nên rất tốn kém.' },
    { t: 'mc', q: 'Biến nào để lộ khóa cho mọi người dùng web?', o: ['VITE_SECRET_KEY dùng trong code giao diện', 'SECRET_KEY chỉ dùng ở máy chủ', 'Khóa trong trình quản lý bí mật của Vercel', 'Khóa trong file .env không đưa lên Git'], a: 0, e: 'Tiền tố VITE_ khiến giá trị được đóng gói vào file JavaScript gửi tới trình duyệt.' },
    { t: 'order', q: 'Bạn vừa đẩy nhầm API key lên GitHub. Sắp xếp việc cần làm:', items: ['Thu hồi khóa cũ, tạo khóa mới', 'Cập nhật biến môi trường trên máy chủ', 'Xem lịch sử dùng khóa có gì lạ không', 'Dọn khóa khỏi lịch sử Git và thêm file vào .gitignore'], e: 'Thu hồi trước hết, vì khóa đã lộ thì xóa commit không lấy lại được.' },
  ],
};
export default unit;
