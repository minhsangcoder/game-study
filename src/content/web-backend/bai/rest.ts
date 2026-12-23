// Thiết kế REST API: tài nguyên, phân trang, báo lỗi, thay đổi về sau.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'API tốt giống một cuốn thực đơn rõ ràng: người dùng đoán được món tiếp theo nằm ở đâu. Ta sẽ thiết kế API cho một app nội bộ công ty nhỏ.',
  src: ['mdn', 'rfc'],
  lecture: [
    { k: 'h', t: 'Đường dẫn là danh từ, phương thức là động từ' },
    { k: 'p', t: 'REST xoay quanh **tài nguyên**: nhân viên, ngày công, đơn nghỉ phép. Đường dẫn gọi tên tài nguyên, còn hành động đã có phương thức HTTP lo.' },
    { k: 'so', bad: '`POST /createEmployee`, `GET /deleteEmployee?id=7`, `POST /getAllEmployees2`', good: '`POST /employees`, `DELETE /employees/7`, `GET /employees`' },
    { k: 'bang', head: ['Việc cần làm', 'Request', 'Trả về'], rows: [
      ['Danh sách nhân viên', '`GET /employees`', '200 và mảng'],
      ['Một người', '`GET /employees/7`', '200 hoặc 404'],
      ['Thêm người', '`POST /employees`', '201 và người vừa tạo'],
      ['Đổi số điện thoại', '`PATCH /employees/7`', '200 và bản mới'],
      ['Ngày công của một người', '`GET /employees/7/timesheets?month=2026-12`', '200 và mảng'],
      ['Duyệt đơn nghỉ', '`POST /leave-requests/31/approve`', '200 và đơn đã duyệt'],
    ] },
    { k: 'p', t: 'Dòng cuối có động từ, và vậy là ổn. Một số hành động như duyệt hay gửi lại không phải là sửa một trường đơn giản. Giữ quy tắc cho phần lớn trường hợp, và cho phép ngoại lệ có lý do.' },
    { k: 'h', t: 'Danh sách phải có trang' },
    { k: 'p', t: 'Hôm nay có 12 nhân viên, trả hết cũng được. Bảng chấm công thì khác: 12 người × 365 ngày là hơn 4.000 dòng mỗi năm. Hãy giới hạn từ ngày đầu.' },
    { k: 'doc', doc: { n: 'GET /timesheets?limit=50&cursor=abc', l: ['{', '  "items": [ ... 50 dòng ... ],', '  "nextCursor": "def"', '}'] } },
    { k: 'list', items: ['**Theo số trang** (`page=3`): dễ làm, nhảy trang được. Trang càng sâu càng chậm, và dữ liệu mới chen vào thì bị lặp dòng.', '**Theo con trỏ** (`cursor=abc`): nhanh và ổn định, hợp với cuộn vô tận. Không nhảy thẳng tới trang 10 được.'] },
    { k: 'h', t: 'Báo lỗi để người khác sửa được' },
    { k: 'so', bad: '`200 OK` kèm `{ "success": false, "msg": "Lỗi" }`. Người gọi không biết lỗi gì, còn công cụ giám sát thì tưởng mọi thứ ổn.', good: '`422` kèm `{ "code": "VALIDATION", "fields": { "phone": "Cần đủ 10 số" } }`. Giao diện biết tô đỏ đúng ô.' },
    { k: 'nho', kind: 'luu-y', t: 'Đừng gửi nguyên văn lỗi database hay stack trace ra ngoài. Ghi chi tiết vào log, còn người dùng chỉ nhận mã lỗi và câu dễ hiểu.' },
    { k: 'h', t: 'Đổi API mà không làm gãy app cũ' },
    { k: 'p', t: '**Thêm** một trường mới thì an toàn. **Đổi tên, đổi kiểu hoặc xóa** trường sẽ làm hỏng app đang chạy. Khi buộc phải đổi: thêm trường mới, cho hai trường sống song song, chờ mọi nơi chuyển xong rồi mới bỏ trường cũ.' },
    { k: 'hoi', q: 'Bạn cần đổi `phone` (một số) thành `phones` (nhiều số). Cách an toàn nhất?', o: ['Đổi tên trường ngay trong đêm', 'Trả cả hai trường một thời gian, rồi mới bỏ `phone`', 'Đổi `phone` thành mảng'], a: 1, e: 'App cũ vẫn đọc được `phone`, còn app mới dùng `phones`. Không ai bị gãy giữa chừng.' },
    { k: 'lam', h: 'Thực hành: API cho hiệu sách', steps: ['Liệt kê 4 tài nguyên của một hiệu sách, ví dụ sản phẩm, đơn hàng.', 'Viết bảng 8 request như bảng ở trên, có mã trả về.', 'Với mỗi request ghi ai được gọi: khách, nhân viên hay chủ.', 'Đánh dấu danh sách nào cần phân trang.'] },
  ],
  notes: [
    { h: 'Danh từ và động từ', tag: 'Đường dẫn', p: 'Đường dẫn là danh từ số nhiều (`/employees/7`), phương thức HTTP là động từ.' },
    { h: 'Hai kiểu phân trang', tag: 'Danh sách', p: 'Số trang: dễ, nhảy trang được. Con trỏ: nhanh, ổn định khi dữ liệu thay đổi liên tục.' },
    { h: 'Lỗi tốt có 3 phần', tag: 'Báo lỗi', p: 'Mã HTTP đúng, mã lỗi để máy đọc, và câu dễ hiểu để người đọc.', tip: 'Đừng bao giờ trả 200 cho một việc thất bại.' },
    { h: 'Thay đổi an toàn', tag: 'Về sau', p: 'Thêm thì được. Đổi tên, đổi kiểu, xóa thì phải cho hai bản sống song song một thời gian.' },
  ],
  ex: [
    { t: 'mc', q: 'Đường dẫn nào đúng tinh thần REST để xóa nhân viên 7?', o: ['DELETE /employees/7', 'GET /employees/delete/7', 'POST /deleteEmployee', 'DELETE /employees'], a: 0, e: 'Danh từ và mã nằm ở đường dẫn, hành động nằm ở phương thức.' },
    { t: 'mc', q: 'Bảng chấm công liên tục có dòng mới, người dùng cuộn vô tận. Phân trang kiểu nào hợp?', o: ['Con trỏ', 'Số trang', 'Trả hết một lần', 'Không cần'], a: 0, e: 'Con trỏ không bị lặp dòng khi có dữ liệu mới chen vào.' },
    { t: 'fill', q: 'Điền phương thức để sửa riêng số điện thoại:', doc: { n: 'request', l: ['___ /employees/7', '{ "phone": "0900000000" }'] }, o: ['PATCH', 'GET', 'DELETE', 'HEAD'], a: 0, e: 'PATCH sửa một phần. PUT thì phải gửi toàn bộ hồ sơ.' },
    { t: 'mc', q: 'Vì sao không nên trả 200 khi lưu thất bại?', o: ['Người gọi và công cụ giám sát tưởng là thành công', 'Vì 200 chậm hơn', 'Vì trình duyệt cấm', 'Không có lý do'], a: 0, e: 'Mã trạng thái là thứ đầu tiên code và công cụ giám sát nhìn vào.' },
    { t: 'order', q: 'Sắp xếp các bước đổi tên một trường mà không gãy app cũ:', items: ['Thêm trường mới, vẫn giữ trường cũ', 'Chuyển các app sang trường mới', 'Kiểm tra không còn ai dùng trường cũ', 'Xóa trường cũ'], e: 'Thêm trước, xóa sau cùng.' },
  ],
};
export default unit;
