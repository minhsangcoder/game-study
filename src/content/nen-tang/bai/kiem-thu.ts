// Kiểm thử: nâng cao.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Test giống dây an toàn khi leo núi: không làm bạn leo nhanh hơn, nhưng cho bạn dám bước. Khi AI viết phần lớn code, dây này càng quan trọng.',
  src: ['playwright', 'fastcheck', 'stryker'],
  lecture: [
    { k: 'h', t: 'Test cái gì, bao nhiêu là đủ?' },
    { k: 'list', items: [
      '**Kim tự tháp test:** nhiều unit test (nhanh, rẻ), ít integration test (API + DB thật trong Docker, dùng Testcontainers), rất ít E2E (Playwright, chậm và dễ "chập chờn").',
      '**Kỹ thuật thiết kế test case:** phân vùng tương đương, giá trị biên (lương = 0, âm, cực lớn; tên 1 ký tự, 100 ký tự, 101 ký tự), bảng quyết định cho quy tắc phức tạp (tính thưởng theo thâm niên × đánh giá).',
      '**Test hành vi, không test cách cài đặt:** refactor không làm vỡ test mới là test tốt.',
      '**Property-based testing** (fast-check, Hypothesis): máy tự sinh hàng nghìn đầu vào ngẫu nhiên tìm lỗi.',
      '**Mutation testing** (Stryker): cố tình sửa code, nếu test vẫn xanh nghĩa là test chưa đủ mạnh. Coverage 90% chưa chắc test tốt.',
      '**Với code do AI viết:** tự viết test (hoặc ít nhất là tự viết danh sách case) trước khi nhờ AI code; đừng để cùng một AI vừa viết code vừa viết test cho chính nó mà không đọc lại.',
    ] },
    { k: 'ma', l: [
      'import fc from "fast-check";',
      'test("tính lương không bao giờ âm", () => {',
      '  fc.assert(fc.property(fc.nat(100_000_000), fc.nat(300), fc.integer({min:0,max:31}),',
      '    (luongCB, gioOT, ngayNghi) => tinhLuong({ luongCB, gioOT, ngayNghi }) >= 0));',
      '});',
    ] },
    { k: 'hoi', q: 'Coverage đạt 90%. Có chắc test đã tốt?', o: ['Chưa, dòng được chạy qua không có nghĩa là kết quả được kiểm tra', 'Rồi, trên 80% là an toàn', 'Rồi, nếu test chạy nhanh'], a: 0, e: 'Một test không có lệnh kiểm tra nào vẫn tăng coverage. Mutation testing cố tình sửa code để xem test có phát hiện không.' },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Khó:** Chạy Stryker trên module tính lương hoặc module PDF, đẩy mutation score lên ≥ 80%.',
    ] },
  ],
  notes: [
    { h: 'Kim tự tháp test', tag: 'Chiến lược', p: 'Nhiều unit test, ít integration test, rất ít E2E. Càng lên cao càng chậm và dễ chập chờn.' },
    { h: 'Giá trị biên', tag: 'Thiết kế case', p: 'Lỗi hay nằm ở mép: 0, âm, rỗng, đúng giới hạn, và giới hạn cộng một.' },
    { h: 'Test hành vi', tag: 'Chất lượng', p: 'Kiểm tra kết quả người dùng thấy, không kiểm tra code bên trong viết ra sao. Đổi cách viết mà test vỡ là test chưa tốt.' },
    { h: 'Với code của AI', tag: 'AI', p: 'Tự viết danh sách trường hợp trước. Cùng một AI vừa viết code vừa viết test dễ mang cùng một hiểu lầm sang cả hai.' },
  ],
  ex: [
    { t: 'mc', q: 'Tên cho phép 1 tới 100 ký tự. Bộ độ dài nào là giá trị biên tốt nhất?', o: ['0, 1, 100, 101', '10, 20, 30, 40', '50, 51, 52, 53', 'Chỉ cần 100'], a: 0, e: 'Hai phía của mỗi mép là nơi hay viết nhầm < thành <=.' },
    { t: 'mc', q: 'Máy tự sinh hàng nghìn đầu vào ngẫu nhiên để tìm lỗi. Đó là gì?', o: ['Property-based testing', 'E2E', 'Lint', 'Code review'], a: 0, e: 'Bạn chỉ nêu tính chất phải luôn đúng, ví dụ lương không bao giờ âm.' },
    { t: 'fill', q: 'Điền tính chất phải luôn đúng:', doc: { n: 'luong.test.js', l: ['(x) => tinhLuong(x) ___ 0'] }, o: ['>=', '<', '===', '!='], a: 0, e: 'Dù đầu vào thế nào, lương không được âm.' },
    { t: 'mc', q: 'Loại test nào nên có ít nhất?', o: ['E2E qua trình duyệt', 'Unit test', 'Cả hai bằng nhau', 'Không cần loại nào'], a: 0, e: 'E2E chậm và dễ chập chờn, để dành cho vài luồng quan trọng như đăng nhập, thanh toán.' },
    { t: 'order', q: 'Sắp xếp cách làm khi nhờ AI viết một hàm quan trọng:', items: ['Tự viết danh sách trường hợp cần đúng', 'Biến danh sách thành test', 'Nhờ AI viết code cho test qua', 'Đọc lại code và thử thêm giá trị biên'], e: 'Danh sách case của bạn là thước đo độc lập với AI.' },
  ],
};
export default unit;
