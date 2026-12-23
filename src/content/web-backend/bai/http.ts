// HTTP: request, response, phương thức, mã trạng thái.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Mỗi lần bạn mở một trang web là một cuộc hỏi đáp. Hiểu cuộc hỏi đáp đó, bạn tự đọc được phần lớn lỗi web.',
  src: ['mdn', 'rfc'],
  lecture: [
    { k: 'h', t: 'Một câu hỏi, một câu trả lời' },
    { k: 'p', t: 'Hãy tưởng tượng quán ăn: bạn (trình duyệt) ghi phiếu gọi món, người phục vụ mang vào bếp (máy chủ), rồi mang ra một món hoặc một lời xin lỗi. Phiếu gọi món là **request**, thứ mang ra là **response**. Bếp không tự mang gì ra nếu bạn không gọi.' },
    { k: 'doc', doc: { n: 'request', l: ['GET /employees/7 HTTP/1.1', 'Host: congty.example.com', 'Accept: application/json', 'Authorization: Bearer eyJhbGci...'] } },
    { k: 'doc', doc: { n: 'response', l: ['HTTP/1.1 200 OK', 'Content-Type: application/json', '', '{ "id": 7, "name": "Lan" }'] } },
    { k: 'p', t: 'Request có **phương thức** (muốn làm gì), **đường dẫn** (với cái gì), **header** (thông tin kèm theo) và đôi khi có **body** (dữ liệu gửi đi). Response có **mã trạng thái**, header và body.' },
    { k: 'h', t: 'Phương thức: ý định của bạn' },
    { k: 'bang', head: ['Phương thức', 'Dùng để', 'Gửi lại lần nữa có sao không?'], rows: [
      ['GET', 'Đọc', 'Không sao, không đổi dữ liệu'],
      ['POST', 'Tạo mới, thực hiện hành động', 'Có thể tạo hai bản'],
      ['PUT', 'Thay toàn bộ', 'Kết quả như nhau'],
      ['PATCH', 'Sửa một phần', 'Tùy cách viết'],
      ['DELETE', 'Xóa', 'Kết quả như nhau: vẫn là không còn'],
    ] },
    { k: 'p', t: 'Cột cuối gọi là **idempotent**: làm một lần hay nhiều lần thì kết quả trên máy chủ như nhau. Nó quan trọng vì mạng hay đứt, và trình duyệt hoặc người dùng sẽ gửi lại.' },
    { k: 'nho', kind: 'luu-y', t: 'Đừng dùng GET để xóa hay sửa. Trình duyệt và bot tìm kiếm có thể tự mở các link GET, và dữ liệu của bạn biến mất mà không ai bấm gì.' },
    { k: 'h', t: 'Mã trạng thái: đọc chữ số đầu tiên' },
    { k: 'list', items: ['**2xx:** được rồi. 200 đọc hoặc sửa xong, 201 đã tạo, 204 xong và không có gì để trả.', '**3xx:** đi chỗ khác. 301 chuyển hẳn, 304 bản bạn đang giữ vẫn dùng được.', '**4xx:** lỗi ở phía **người gửi**. 400 gửi sai dạng, 401 chưa đăng nhập, 403 không đủ quyền, 404 không có, 429 gửi quá nhiều.', '**5xx:** lỗi ở phía **máy chủ**. 500 code bị lỗi, 502 và 503 máy chủ phía sau không trả lời.'] },
    { k: 'lab', id: 'http' },
    { k: 'hoi', q: 'Nhân viên đã đăng nhập, bấm xem bảng lương của người khác và bị chặn. Mã nào đúng nhất?', o: ['401 Unauthorized', '403 Forbidden', '500 Internal Server Error'], a: 1, e: '401 nghĩa là “tôi chưa biết bạn là ai”. Ở đây máy chủ biết rõ, nhưng người đó không có quyền, nên là 403.' },
    { k: 'h', t: 'HTTP không nhớ bạn là ai' },
    { k: 'p', t: 'Mỗi request đứng một mình, máy chủ không tự nhớ request trước. Vì vậy sau khi đăng nhập, trình duyệt phải gửi kèm thẻ nhận dạng trong mọi request, thường là **cookie** phiên hoặc **token**. Ai có được thẻ đó thì được coi là bạn, nên phải giữ nó thật kỹ.' },
    { k: 'lam', h: 'Thực hành: nghe lén chính mình', steps: ['Mở một trang web trên máy tính, bấm F12, chọn thẻ Network, tải lại trang.', 'Bấm vào dòng đầu tiên. Tìm phương thức, mã trạng thái và header Content-Type.', 'Lọc Fetch/XHR và bấm vài nút trên trang. Tìm một request POST.', 'Mở một đường dẫn không tồn tại trên trang đó và xem mã trả về.'] },
  ],
  notes: [
    { h: 'Request gồm những gì?', tag: 'Cấu trúc', p: 'Phương thức, đường dẫn, header, và body nếu có gửi dữ liệu.' },
    { h: 'Đọc nhanh mã trạng thái', tag: 'Mã lỗi', p: '2xx xong, 3xx đi chỗ khác, 4xx lỗi người gửi, 5xx lỗi máy chủ.', tip: 'Thấy 4xx thì xem lại thứ mình gửi. Thấy 5xx thì xem log máy chủ.' },
    { h: '401 khác 403', tag: 'Dễ nhầm', p: '401: chưa biết bạn là ai, hãy đăng nhập. 403: biết rồi, nhưng bạn không có quyền.' },
    { h: 'Idempotent', tag: 'Thuật ngữ', p: 'Gửi một lần hay nhiều lần, kết quả trên máy chủ như nhau. GET, PUT, DELETE có tính này, POST thì không.' },
  ],
  ex: [
    { t: 'mc', q: 'Phần nào của request nói cho máy chủ biết bạn muốn ĐỌC hay XÓA?', o: ['Phương thức', 'Header Host', 'Mã trạng thái', 'Tên trình duyệt'], a: 0, e: 'GET để đọc, DELETE để xóa. Mã trạng thái nằm ở response.' },
    { t: 'fill', q: 'Điền mã trạng thái khi tạo nhân viên mới thành công:', doc: { n: 'response', l: ['> POST /employees', '< ___ Created', '{ "id": 9, "name": "Mai" }'] }, o: ['201', '200', '404', '500'], a: 0, e: '201 Created dành cho việc tạo mới thành công.' },
    { t: 'mc', q: 'Khách bấm Đặt hàng, mạng chậm nên bấm thêm lần nữa và có hai đơn. Vì sao?', o: ['POST không idempotent: mỗi lần gửi có thể tạo một bản', 'GET bị lỗi', 'Mã 404', 'Trình duyệt cũ'], a: 0, e: 'Cách chữa: khóa nút sau lần bấm đầu, và gửi kèm một mã riêng để máy chủ nhận ra đơn trùng.' },
    { t: 'mc', q: 'Web trả về 500 khi bạn lưu hồ sơ. Nên nhìn vào đâu trước?', o: ['Log của máy chủ', 'Tốc độ mạng của khách', 'CSS của trang', 'Tên miền'], a: 0, e: '5xx nghĩa là code phía máy chủ gặp lỗi, và log cho biết lỗi ở dòng nào.' },
    { t: 'order', q: 'Sắp xếp hành trình của một request:', items: ['Trình duyệt tạo request', 'Máy chủ kiểm tra đăng nhập và quyền', 'Máy chủ đọc database', 'Máy chủ gửi response kèm mã trạng thái', 'Trình duyệt hiện kết quả'], e: 'Luôn kiểm tra quyền trước khi chạm tới dữ liệu.' },
  ],
};
export default unit;
