// Thành viên tĩnh.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('ve.js', `
class Ve {
  static daBan = 0; @dem
  constructor(khach) {
    this.khach = khach; @khach
    Ve.daBan = Ve.daBan + 1; @tang
    this.so = Ve.daBan; @so
  }
  static conLai(tong) {
    return tong - Ve.daBan; @con
  }
}
const an = new Ve('An'); @an
const binh = new Ve('Bình'); @binh
console.log(binh.khach + ': vé số ' + binh.so); @in
console.log(Ve.conLai(50)); @goi
console.log(an.daBan); @nham`, {
  dem: '`static` đặt biến này ở lớp, không ở từng vé. Cả lớp chỉ có một con số.',
  khach: 'Tên khách là của riêng từng vé.',
  tang: 'Tăng con số chung. Viết `Ve.` vì nó thuộc về lớp.',
  so: 'Lấy con số chung lúc này làm số riêng của vé.',
  con: 'Hàm tĩnh không gắn với vé nào, chỉ dùng số chung và tham số nhận vào.',
  an: 'Bán vé đầu tiên.',
  binh: 'Bán vé thứ hai.',
  in: 'Đọc dữ liệu riêng của vé Bình.',
  goi: 'Gọi hàm tĩnh qua tên lớp, không cần có vé nào trong tay.',
  nham: 'Vé An không có trường `daBan`. JavaScript trả về `undefined` chứ không báo lỗi.',
});
const lop = (n: number, o = {}) => vat('lớp Ve', 'của chung', { 'static daBan': n }, o);

export default baiOop({
  intro: 'Mỗi vé xem phim có số ghế riêng. Nhưng con số “đã bán bao nhiêu vé” không nằm trên vé nào cả, nó thuộc về quầy vé. Thành viên tĩnh là những thứ thuộc về cả lớp như vậy.',
  tu: [
    { t: 'Thành viên tĩnh (static)', n: 'Biến hoặc hàm thuộc về lớp, không thuộc về từng đối tượng.', dung: 'Gọi qua tên lớp: `Ve.daBan`.', vd: '`Notification.requestPermission()` là hàm tĩnh: xin quyền trước khi có thông báo nào.', loi: 'Gọi qua đối tượng: `an.daBan` trong JavaScript ra `undefined`.', src: ['mStatic', 'gStatic'] },
    { t: 'Thành viên của đối tượng (instance)', n: 'Biến hoặc hàm mà mỗi đối tượng có riêng.', dung: 'Hỏi: “hai đối tượng khác nhau có giá trị khác nhau không?” Có thì để ở đây.', vd: '`thongBao.close()` đóng đúng cái thông báo đó, nên không phải hàm tĩnh.', loi: 'Để máu của nhân vật thành `static`: một người bị đánh, cả phe mất máu.', src: ['gStatic'] },
    { t: 'Hàm tiện ích (utility function)', n: 'Hàm chỉ tính từ tham số, không cần dữ liệu của đối tượng nào.', dung: 'Để làm hàm tĩnh, hoặc trong JavaScript cứ viết thành hàm thường.', vd: '`Math.max(3, 7)` không cần tạo đối tượng `Math` nào.', loi: 'Tạo lớp chỉ toàn hàm tĩnh trong JavaScript, trong khi vài hàm `export` là đủ.', src: ['mStatic'] },
  ],
  vanDe: [
    'Bạn cần đánh số vé: 1, 2, 3… Để biến đếm trong từng vé thì vé nào cũng đếm từ đầu. Để biến đếm bên ngoài lớp thì ai cũng sửa được, và phải nhớ nó ở đâu.',
    'Chỗ hợp lý là **trong lớp nhưng không trong từng đối tượng**. Từ khóa là `static`.',
  ],
  file: 've.js', ma: m,
  buoc: [
    ['dem', 'Lớp vừa được khai báo. Con số chung bắt đầu từ 0, dù chưa có vé nào.', [lop(0, { tone: 'xet' })]],
    ['an', 'Bán vé cho An.', [lop(0), vat('vé 1', 'Ve', {}, { tone: 'xet' })]],
    ['khach', 'Tên khách cất vào vé này.', [lop(0), vat('vé 1', 'Ve', { khach: 'An' }, { tone: 'xet', moi: ['khach'] })]],
    ['tang', 'Con số **chung** tăng lên 1.', [lop(1, { tone: 'chon', moi: ['static daBan'] }), vat('vé 1', 'Ve', { khach: 'An' })]],
    ['so', 'Vé chép con số lúc này thành số riêng của nó.', [lop(1), vat('vé 1', 'Ve', { khach: 'An', so: 1 }, { tone: 'xet', moi: ['so'] })]],
    ['binh', 'Bán vé cho Bình. Lớp vẫn nhớ đã bán 1 vé.', [lop(1), vat('vé 1', 'Ve', { khach: 'An', so: 1 }, { tro: ['an'] }), vat('vé 2', 'Ve', {}, { tone: 'xet' })]],
    ['tang', 'Con số chung lên 2. Số trên vé của An không đổi.', [lop(2, { tone: 'chon', moi: ['static daBan'] }), vat('vé 1', 'Ve', { khach: 'An', so: 1 }, { tro: ['an'] }), vat('vé 2', 'Ve', { khach: 'Bình' })]],
    ['so', 'Vé của Bình nhận số 2.', [lop(2), vat('vé 1', 'Ve', { khach: 'An', so: 1 }, { tro: ['an'] }), vat('vé 2', 'Ve', { khach: 'Bình', so: 2 }, { tone: 'xet', moi: ['so'] })]],
    ['in', 'Đọc dữ liệu riêng của vé 2.', [lop(2), vat('vé 1', 'Ve', { khach: 'An', so: 1 }, { tro: ['an'] }), vat('vé 2', 'Ve', { khach: 'Bình', so: 2 }, { tro: ['binh'], tone: 'chon' })], 'Bình: vé số 2'],
    ['con', 'Gọi `Ve.conLai(50)`: hàm chạy trên lớp, lấy 50 trừ 2.', [lop(2, { tone: 'chon' }), vat('vé 1', 'Ve', { khach: 'An', so: 1 }, { tro: ['an'] }), vat('vé 2', 'Ve', { khach: 'Bình', so: 2 }, { tro: ['binh'] })]],
    ['nham', 'In 48 xong thì tới dòng này: tìm `daBan` trên vé của An. Không có, nên ra `undefined`.', [lop(2), vat('vé 1', 'Ve', { khach: 'An', so: 1 }, { tro: ['an'], tone: 'sai' }), vat('vé 2', 'Ve', { khach: 'Bình', so: 2 }, { tro: ['binh'] })], ['48', 'undefined']],
  ],
  yTuong: ['Biến thường: mỗi đối tượng một bản.', 'Biến `static`: cả lớp một bản.', 'Hàm `static` gọi qua tên lớp và không có đối tượng nào trong `this`.'],
  hoi: ['Lớp `NhanVat` có 100 đối tượng và một biến `static soLuong`. Có mấy bản `soLuong`?', '1', ['100', '101', '0'], 'Biến tĩnh thuộc về lớp, mà lớp chỉ có một.'],
  nen: 'Bộ đếm chung, hằng số chung, hàm tạo đối tượng theo cách đặc biệt, hàm tính toán không cần dữ liệu riêng.',
  khong: 'Dữ liệu thật ra là của từng đối tượng, hoặc chỉ để “lấy ở đâu cũng được”. Biến tĩnh sửa được từ mọi nơi thì khó tìm lỗi như biến toàn cục.',
  that: [
    ['API thông báo của trình duyệt', '`Notification.requestPermission()` là hàm tĩnh, `thongBao.close()` là hàm của đối tượng'],
    ['Theo MDN', 'Hàm tĩnh hay dùng để tạo hoặc chép đối tượng. Biến tĩnh hay dùng cho bộ nhớ đệm và cấu hình cố định'],
    ['C#', 'Có cả lớp tĩnh: không tạo đối tượng từ nó được, chỉ gọi qua tên lớp'],
  ],
  java: { n: 'Main.java', p: 'Giống JavaScript, nhưng Java cho gọi biến tĩnh qua đối tượng (`an.daBan`) và vẫn ra số chung. Đừng viết vậy, vì người đọc tưởng đó là số riêng.', l: `
class Ve {
    static int daBan = 0;
    static final int GIA = 45000;      // hằng số chung
    final String khach;
    final int so;

    Ve(String khach) {
        this.khach = khach;
        daBan++;
        this.so = daBan;
    }

    static int conLai(int tong) {
        return tong - daBan;           // không dùng được khach ở đây
    }
}

public class Main {
    public static void main(String[] args) {
        new Ve("An");
        Ve binh = new Ve("Bình");
        System.out.println(binh.khach + ": vé số " + binh.so);
        System.out.println(Ve.conLai(50));
    }
}` },
  sau: [
    { k: 'h', t: 'Hàm tĩnh để tạo đối tượng' },
    { k: 'p', t: 'Một lớp chỉ có một `constructor`. Muốn có nhiều cách tạo, mỗi cách một tên dễ hiểu, thì viết hàm tĩnh.' },
    { k: 'ma', n: 'mau.js', l: ['class Mau {', '  constructor(r, g, b) { this.r = r; this.g = g; this.b = b; }', '  static trang() { return new Mau(255, 255, 255); }', '  static tuHex(s) {', '    const n = parseInt(s.slice(1), 16);', '    return new Mau(n >> 16, (n >> 8) & 255, n & 255);', '  }', '}', 'Mau.tuHex("#ff8000");   // r: 255, g: 128, b: 0'] },
    { k: 'h', t: 'Cái giá của biến tĩnh' },
    { k: 'list', items: ['**Khó kiểm thử:** test trước làm đổi con số, test sau chạy sai.', '**Khó tìm lỗi:** chỗ nào trong chương trình cũng sửa được.', '**Khó chạy hai bản:** hai quầy vé trong một chương trình phải chung một bộ đếm.'] },
    { k: 'p', t: 'Cách gọn hơn thường là một đối tượng `QuayVe` giữ bộ đếm. Có hai quầy thì tạo hai đối tượng.' },
  ],
  phongVan: [
    ['Biến tĩnh khác biến của đối tượng thế nào?', 'Biến tĩnh thuộc về lớp, chỉ có một bản, gọi qua tên lớp. Biến của đối tượng thì mỗi đối tượng một bản.'],
    ['Vì sao hàm tĩnh trong Java không dùng được biến thường?', 'Vì hàm tĩnh chạy mà không cần đối tượng nào. Không có đối tượng thì không biết đọc biến của ai.'],
    ['Vì sao `main` trong Java là `static`?', 'Lúc chương trình bắt đầu chưa có đối tượng nào. `static` cho phép máy ảo Java gọi `main` ngay qua lớp.'],
  ],
  loi: ['Gọi thành viên tĩnh qua đối tượng.', 'Dùng `static` cho dữ liệu của từng đối tượng.', 'Dùng biến tĩnh như biến toàn cục.'],
  lam: ['Viết lớp `DonHang` tự đánh mã `DH-1`, `DH-2`…', 'Thêm hàm tĩnh `tuChuoi("An|50000")` tạo đơn hàng từ một chuỗi.'],
  dap: { h: 'Đáp án lớp DonHang', l: ['class DonHang {', '  static dem = 0;', '  constructor(khach, tien) {', '    DonHang.dem++;', '    this.ma = "DH-" + DonHang.dem;', '    this.khach = khach;', '    this.tien = tien;', '  }', '  static tuChuoi(s) {', '    const [khach, tien] = s.split("|");', '    return new DonHang(khach, Number(tien));', '  }', '}', 'DonHang.tuChuoi("An|50000");   // ma: DH-1'] },
  nho: ['`static` là của lớp, chỉ có một bản.', 'Gọi qua tên lớp.', 'Hàm tĩnh không có đối tượng riêng để đọc.', 'Hợp cho bộ đếm, hằng số, hàm tạo có tên.', 'Biến tĩnh sửa được từ mọi nơi thì nguy hiểm như biến toàn cục.'],
  notes: [
    { h: 'Khi nào dùng static?', tag: 'Dùng khi', p: 'Khi thứ đó không thuộc riêng đối tượng nào: bộ đếm chung, hằng số, hàm tính.' },
    { h: 'Gọi thế nào?', tag: 'Cú pháp', p: '`Ve.daBan`, không phải `an.daBan`.' },
    { h: 'Cẩn thận', tag: 'Lưu ý', p: 'Biến tĩnh sửa được từ mọi nơi, test dễ ảnh hưởng nhau.' },
  ],
  src: ['mStatic', 'gStatic', 'csStatic', 'gppSing'],
  ex: [
    m.dien('dem', 'static', ['const', 'this', 'new'], '`static` đặt biến ở lớp.'),
    m.dien('khach', 'this.khach', ['Ve.khach', 'static khach', 'khach.this'], 'Tên khách là của từng vé.'),
    m.dien('goi', 'Ve', ['an', 'this', 'new'], 'Hàm tĩnh gọi qua tên lớp.'),
    m.hoiDong('tang', ['khach', 'so', 'in'], 'Con số chung của cả lớp tăng ở đây.'),
    m.hoiDong('nham', ['goi', 'in', 'con'], 'Lỗi này không báo gì nên khó thấy.'),
    { t: 'order', q: 'Xếp thứ tự trong hàm khởi tạo của vé:', items: ['Cất tên khách', 'Tăng số vé đã bán của lớp', 'Lấy con số đó làm số vé'], e: 'Phải tăng trước rồi mới lấy số, không thì vé đầu tiên mang số 0.' },
    chon('Thứ nào nên để `static`?', 'Giá trần chung cho mọi vé', ['Tên khách', 'Số ghế', 'Giờ khách vào phòng'], 'Ba thứ kia mỗi vé một khác.'),
    chon('Để `static mau` trong lớp `NhanVat` thì chuyện gì xảy ra?', 'Mọi nhân vật chung một số máu', ['Máu tăng nhanh hơn', 'Không tạo được nhân vật', 'Mỗi nhân vật vẫn có máu riêng'], 'Biến tĩnh chỉ có một bản cho cả lớp.'),
    chon('`an.daBan` trong JavaScript trả về gì?', '`undefined`', ['2', '0', 'Báo lỗi và dừng chương trình'], 'Biến tĩnh nằm ở lớp, không nằm trên đối tượng.'),
    chon('`Math.max(3, 7)` là gọi kiểu gì?', 'Gọi hàm mà không cần tạo đối tượng', ['Tạo một đối tượng Math', 'Gọi hàm khởi tạo', 'Gọi hàm riêng tư'], 'Kết quả chỉ phụ thuộc vào hai số đưa vào.'),
    chon('Test A chạy trước làm test B sai, dù code đúng. Nghi ngờ gì trước?', 'Một biến tĩnh bị test A thay đổi', ['Máy chạy chậm', 'Tên hàm quá dài', 'Thiếu dấu chấm phẩy'], 'Biến tĩnh sống suốt chương trình, nên giữ lại giá trị từ test trước.'),
  ],
});
