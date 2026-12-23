// Máy chủ giả cho ô thử nghiệm HTTP: API nhân viên nhỏ, trả mã trạng thái theo đúng quy ước REST.
export type Method = 'GET' | 'POST' | 'PATCH' | 'DELETE';
export type Role = 'khach' | 'nhan-vien' | 'quan-ly';
export type Path = '/employees' | '/employees/7' | '/employees/99';
export interface Reply { status: number; text: string; body: string; why: string }

export function send(m: Method, path: Path, role: Role, validBody: boolean): Reply {
  if (role === 'khach') return { status: 401, text: 'Unauthorized', body: '{ "error": "Chưa đăng nhập" }', why: 'Máy chủ chưa biết bạn là ai, nên dừng ngay ở bước xác thực.' };
  const list = path === '/employees';
  if (list ? m === 'PATCH' || m === 'DELETE' : m === 'POST') return { status: 405, text: 'Method Not Allowed', body: '{ "error": "Đường dẫn này không nhận phương thức đó" }', why: list ? 'Không cho sửa hay xóa cả danh sách một lần: quá nguy hiểm.' : 'Tạo mới thì gửi vào danh sách /employees, không gửi vào một người cụ thể.' };
  if (m !== 'GET' && role !== 'quan-ly') return { status: 403, text: 'Forbidden', body: '{ "error": "Không đủ quyền" }', why: 'Máy chủ biết bạn là ai, nhưng nhân viên thường không được thay đổi hồ sơ.' };
  if (path === '/employees/99') return { status: 404, text: 'Not Found', body: '{ "error": "Không có nhân viên 99" }', why: 'Đường dẫn đúng dạng nhưng không có dữ liệu nào ứng với mã 99.' };
  if (m === 'GET') return { status: 200, text: 'OK', body: list ? '[{ "id": 7, "name": "Lan" }, { "id": 8, "name": "Huy" }]' : '{ "id": 7, "name": "Lan" }', why: 'Đọc dữ liệu thành công.' };
  if (m === 'DELETE') return { status: 204, text: 'No Content', body: '(không có nội dung)', why: 'Xóa xong, không còn gì để gửi về.' };
  if (!validBody) return { status: 422, text: 'Unprocessable Content', body: '{ "error": "name không được để trống" }', why: 'Gói tin đọc được nhưng dữ liệu sai quy tắc. Nhiều API dùng 400 cho trường hợp này.' };
  return m === 'POST' ? { status: 201, text: 'Created', body: '{ "id": 9, "name": "Mai" }', why: 'Đã tạo nhân viên mới. Thường kèm header Location: /employees/9.' } : { status: 200, text: 'OK', body: '{ "id": 7, "name": "Mai" }', why: 'Đã sửa, trả về bản mới nhất.' };
}
