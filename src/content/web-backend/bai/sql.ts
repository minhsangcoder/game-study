// SQL nâng cao.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Truy vấn chạy 5 ms trên máy bạn với 100 dòng, rồi mất 8 giây khi có một triệu dòng. Bài này là những thứ quyết định khoảng cách đó (con số chỉ để minh họa).',
  src: ['pg'],
  lecture: [
    { k: 'h', t: 'Index: vì sao truy vấn chậm' },
    { k: 'ma', l: [
      'EXPLAIN ANALYZE SELECT * FROM nhan_vien WHERE phong_ban_id = 3 AND trang_thai = \'dang-lam\';',
      '-- Thấy "Seq Scan" trên bảng lớn → thiếu index',
      'CREATE INDEX idx_nv_pb_tt ON nhan_vien (phong_ban_id, trang_thai);',
      '-- Index nhiều cột dùng được khi lọc theo cột ĐẦU TIÊN (quy tắc tiền tố trái)',
    ] },
    { k: 'hoi', q: 'Có index trên (phong_ban_id, trang_thai). Truy vấn nào khó tận dụng nó nhất?', o: ['Chỉ lọc theo `trang_thai`', 'Lọc theo `phong_ban_id`', 'Lọc theo cả hai'], a: 0, e: 'Index nhiều cột giống danh bạ xếp theo họ rồi tới tên. Chỉ biết tên thì phải lật gần hết cuốn.' },
    { k: 'h', t: 'Window function cho báo cáo' },
    { k: 'ma', l: [
      '-- Top 3 lương cao nhất mỗi phòng ban, kèm chênh lệch so với trung bình phòng',
      'SELECT * FROM (',
      '  SELECT ten, phong_ban_id, luong,',
      '         RANK() OVER (PARTITION BY phong_ban_id ORDER BY luong DESC) AS hang,',
      '         luong - AVG(luong) OVER (PARTITION BY phong_ban_id) AS chenh',
      '  FROM nhan_vien) t',
      'WHERE hang <= 3;',
    ] },
    { k: 'h', t: 'Transaction và mức cô lập' },
    { k: 'ma', l: [
      'BEGIN;',
      'SELECT so_luong FROM kho_sach WHERE id = 7 FOR UPDATE;   -- khoá dòng, chống 2 người cùng đặt cuốn sách cuối',
      'UPDATE kho_sach SET so_luong = so_luong - 1 WHERE id = 7;',
      'INSERT INTO don_dat (sach_id, khach_id) VALUES (7, 99);',
      'COMMIT;',
    ] },
    { k: 'list', items: [
      '**N+1 query:** lấy 50 nhân viên rồi lặp 50 lần lấy phòng ban. Dùng JOIN hoặc `include` của ORM.',
      '**Migration** có phiên bản (Prisma Migrate, Knex, Alembic), không sửa DB production bằng tay.',
      '**Chuẩn hoá** đến 3NF, rồi chủ động phi chuẩn hoá ở chỗ cần đọc nhanh.',
    ] },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Vừa:** Tạo 1 triệu dòng giả bằng `generate_series`, đo một truy vấn trước và sau khi thêm index, ghi lại thời gian.',
    ] },
  ],
  notes: [
    { h: 'Đọc EXPLAIN', tag: 'Tốc độ', p: 'Thấy `Seq Scan` trên bảng lớn mà chỉ lấy vài dòng thì nghĩ tới index.', tip: 'Index làm ghi chậm hơn một chút và tốn chỗ, nên chỉ tạo cái cần dùng.' },
    { h: 'Window function', tag: 'Báo cáo', p: 'Tính hạng, trung bình theo nhóm mà vẫn giữ từng dòng, không gộp lại như `GROUP BY`.' },
    { h: 'FOR UPDATE', tag: 'Tranh chấp', p: 'Khóa dòng đang đọc trong transaction, để hai người không cùng đặt cuốn sách cuối.' },
    { h: 'N+1 query', tag: 'Lỗi hay gặp', p: 'Lấy 50 dòng rồi hỏi thêm 50 lần. Gộp lại bằng JOIN hoặc `include` của ORM.' },
  ],
  ex: [
    { t: 'mc', q: 'Trang danh sách 50 nhân viên tạo ra 51 câu truy vấn. Lỗi gì?', o: ['N+1 query', 'Thiếu HTTPS', 'SQL injection', 'Deadlock'], a: 0, e: 'Một câu lấy danh sách, thêm 50 câu lấy phòng ban từng người.' },
    { t: 'fill', q: 'Điền để xếp hạng riêng trong từng phòng ban:', doc: { n: 'top.sql', l: ['RANK() OVER (___ phong_ban_id ORDER BY luong DESC)'] }, o: ['PARTITION BY', 'GROUP BY', 'WHERE', 'LIMIT'], a: 0, e: 'PARTITION BY chia nhóm để tính, nhưng giữ nguyên từng dòng.' },
    { t: 'mc', q: 'Hai khách cùng đặt cuốn sách cuối cùng trong một giây. Chống bằng gì?', o: ['Transaction và khóa dòng FOR UPDATE', 'Thêm index', 'Nút to hơn', 'Tăng RAM'], a: 0, e: 'Người thứ hai phải chờ, rồi thấy số lượng đã là 0. Code phải kiểm tra số lượng trước khi trừ.' },
    { t: 'mc', q: 'Muốn biết vì sao một truy vấn chậm, chạy gì trước?', o: ['EXPLAIN ANALYZE', 'DROP TABLE', 'COMMIT', 'CREATE USER'], a: 0, e: 'Nó cho thấy database đi đường nào và tốn thời gian ở đâu.' },
    { t: 'order', q: 'Sắp xếp một lần đặt sách an toàn:', items: ['BEGIN', 'Đọc số lượng và khóa dòng', 'Kiểm tra còn hàng', 'Trừ kho và tạo đơn', 'COMMIT'], e: 'Mọi thứ nằm trong một transaction, hỏng giữa chừng thì quay lại hết.' },
  ],
};
export default unit;
