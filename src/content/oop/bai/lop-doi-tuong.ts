// Lớp và đối tượng.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('nhan-vat.js', `
class NhanVat {
  constructor(ten, mau) {
    this.ten = ten; @ten
    this.mau = mau; @mau
  }
  trung(satThuong) {
    this.mau = this.mau - satThuong; @tru
    console.log(this.ten + ' còn ' + this.mau); @in
  }
}
const an = new NhanVat('An', 100); @an
const binh = new NhanVat('Bình', 80); @binh
an.trung(30); @goi
console.log(binh.mau); @xem`, {
  ten: '`this` là đối tượng đang được tạo. Cất tên vào đối tượng đó.',
  mau: 'Cất máu ban đầu. Mỗi đối tượng giữ con số riêng của mình.',
  tru: 'Trừ máu của đúng đối tượng đang được gọi, không đụng tới đối tượng khác.',
  in: 'Đọc dữ liệu của chính đối tượng đó rồi in ra.',
  an: '`new` tạo một đối tượng mới từ lớp, rồi chạy `constructor` để đặt giá trị ban đầu.',
  binh: 'Cùng một lớp, tạo thêm một đối tượng khác hẳn.',
  goi: 'Gọi phương thức của `an`. Trong lúc hàm chạy, `this` chính là `an`.',
  xem: 'Máu của `binh` vẫn như cũ.',
});
const lop = vat('NhanVat', 'lớp (bản thiết kế)', { 'trung()': 'hàm' });

export default baiOop({
  intro: 'Một khuôn bánh làm ra được hàng trăm cái bánh. Khuôn quyết định hình dáng, còn mỗi cái bánh có nhân riêng. Lớp là cái khuôn, đối tượng là từng cái bánh.',
  tu: [
    { t: 'Lớp (class)', n: 'Bản thiết kế nói một loại đối tượng có dữ liệu gì và làm được gì.', dung: 'Đặt tên bằng danh từ số ít: `KhachHang`, `DonHang`.', vd: 'Tài liệu C# của Microsoft ví lớp như bản vẽ (blueprint). MDN lấy ví dụ lớp `Professor`: có tên, môn dạy, và biết chấm bài.', loi: 'Đặt tên lớp bằng động từ như `TinhTien`. Thường đó chỉ nên là một hàm.', src: ['csOop', 'mOop'] },
    { t: 'Đối tượng (object, instance)', n: 'Một thứ cụ thể được tạo ra từ lớp, có dữ liệu riêng của nó.', dung: 'Mỗi lần viết `new` là có thêm một đối tượng.', vd: 'Từ lớp `Professor`, MDN tạo hai đối tượng: Walsh dạy Tâm lý học, Lillian dạy Thơ.', loi: 'Nghĩ sửa một đối tượng thì các đối tượng khác cùng lớp cũng đổi.', src: ['mOop', 'gInst'] },
    { t: 'Hàm khởi tạo (constructor)', n: 'Hàm chạy ngay lúc tạo đối tượng, để đặt dữ liệu ban đầu.', dung: 'Nhận những gì bắt buộc phải có. Tạo xong là đối tượng dùng được ngay.', vd: 'Trong JavaScript hàm này luôn tên là `constructor`. Trong Java và C#, nó trùng tên với lớp.', loi: 'Nhét việc nặng vào đây, như gọi mạng hay đọc file.', src: ['gCons', 'mOop'] },
    { t: 'Phương thức (method)', n: 'Hàm nằm trong đối tượng, làm việc với dữ liệu của chính nó.', dung: 'Gọi bằng dấu chấm: `an.trung(30)`.', vd: '`"xin chào".toUpperCase()` là gọi một phương thức của chuỗi.', loi: 'Quên `this.` khi đọc dữ liệu bên trong, JavaScript báo biến chưa khai báo.', src: ['gMethod'] },
  ],
  vanDe: [
    'Game có hai nhân vật. Bạn viết `tenAn`, `mauAn`, `tenBinh`, `mauBinh`. Tới nhân vật thứ mười thì có hai chục biến rời rạc, và hàm trừ máu phải biết đang trừ biến nào.',
    'Lập trình hướng đối tượng gom dữ liệu và hàm đi với nhau vào một chỗ. Bạn mô tả **một lần** nhân vật gồm những gì, rồi tạo bao nhiêu nhân vật cũng được.',
  ],
  file: 'nhan-vat.js', ma: m,
  buoc: [
    ['an', 'Gặp `new NhanVat("An", 100)`. Một đối tượng trống được tạo từ bản thiết kế.', [lop, vat('đối tượng 1', 'NhanVat', {}, { tone: 'xet' })]],
    ['ten', 'Hàm khởi tạo chạy. `this` là đối tượng 1, tên được cất vào đó.', [lop, vat('đối tượng 1', 'NhanVat', { ten: 'An' }, { tone: 'xet', moi: ['ten'] })]],
    ['mau', 'Cất tiếp máu ban đầu.', [lop, vat('đối tượng 1', 'NhanVat', { ten: 'An', mau: 100 }, { tone: 'xet', moi: ['mau'] })]],
    ['binh', 'Lại `new`: thêm một đối tượng khác, và biến `an` giờ trỏ tới đối tượng 1.', [lop, vat('đối tượng 1', 'NhanVat', { ten: 'An', mau: 100 }, { tro: ['an'] }), vat('đối tượng 2', 'NhanVat', {}, { tone: 'xet' })]],
    ['mau', 'Hàm khởi tạo chạy lại từ đầu, nhưng lần này `this` là đối tượng 2.', [lop, vat('đối tượng 1', 'NhanVat', { ten: 'An', mau: 100 }, { tro: ['an'] }), vat('đối tượng 2', 'NhanVat', { ten: 'Bình', mau: 80 }, { tone: 'xet', moi: ['ten', 'mau'] })]],
    ['goi', 'Gọi `an.trung(30)`. Đứng trước dấu chấm là `an`, nên `this` sẽ là đối tượng 1.', [lop, vat('đối tượng 1', 'NhanVat', { ten: 'An', mau: 100 }, { tro: ['an', 'this'], tone: 'chon' }), vat('đối tượng 2', 'NhanVat', { ten: 'Bình', mau: 80 }, { tro: ['binh'] })]],
    ['tru', '100 trừ 30. Chỉ máu của đối tượng 1 đổi thành **70**.', [lop, vat('đối tượng 1', 'NhanVat', { ten: 'An', mau: 70 }, { tro: ['an', 'this'], tone: 'chon', moi: ['mau'] }), vat('đối tượng 2', 'NhanVat', { ten: 'Bình', mau: 80 }, { tro: ['binh'] })]],
    ['in', 'In tên và máu của đối tượng đang được gọi.', null, 'An còn 70'],
    ['xem', 'Xem máu của `binh`: vẫn **80**. Hai đối tượng không ảnh hưởng nhau.', [lop, vat('đối tượng 1', 'NhanVat', { ten: 'An', mau: 70 }, { tro: ['an'] }), vat('đối tượng 2', 'NhanVat', { ten: 'Bình', mau: 80 }, { tro: ['binh'], tone: 'xong' })], '80'],
  ],
  yTuong: ['**Lớp** là bản thiết kế, viết một lần.', '**Đối tượng** được tạo bằng `new`, mỗi cái giữ dữ liệu riêng.', '**Hàm khởi tạo** đặt dữ liệu ban đầu.', '**`this`** là đối tượng đứng trước dấu chấm lúc gọi hàm.'],
  hoi: ['Tạo 5 nhân vật từ lớp `NhanVat`. Có mấy lớp, mấy đối tượng?', '1 lớp, 5 đối tượng', ['5 lớp, 5 đối tượng', '5 lớp, 1 đối tượng', '1 lớp, 1 đối tượng'], 'Bản thiết kế chỉ có một. Mỗi lần `new` thêm một đối tượng.'],
  nen: 'Dữ liệu và hàm luôn đi cùng nhau, và có nhiều cái cùng loại: nhân vật, đơn hàng, cửa sổ.',
  khong: 'Chỉ cần tính một kết quả từ vài đầu vào. Một hàm thường là đủ, đừng bọc thêm lớp cho “có hướng đối tượng”.',
  that: [
    ['Ngôn ngữ Simula (1961–1967, Na Uy)', 'Đưa ra lớp và kế thừa, thường được coi là ngôn ngữ hướng đối tượng đầu tiên'],
    ['Godot', '`Node` là một lớp có sẵn. Viết script cho nhân vật là mở rộng lớp đó'],
    ['Trình duyệt', '`new Date()`, `new Map()`, `new Notification("…")` đều tạo đối tượng từ lớp có sẵn'],
  ],
  java: { n: 'Main.java', p: 'Java bắt khai báo kiểu của từng trường, và mọi thứ phải nằm trong lớp. Hàm khởi tạo trùng tên với lớp.', l: `
class NhanVat {
    String ten;
    int mau;

    NhanVat(String ten, int mau) {
        this.ten = ten;
        this.mau = mau;
    }

    void trung(int satThuong) {
        mau = mau - satThuong;
        System.out.println(ten + " còn " + mau);
    }
}

public class Main {
    public static void main(String[] args) {
        NhanVat an = new NhanVat("An", 100);
        NhanVat binh = new NhanVat("Bình", 80);
        an.trung(30);
        System.out.println(binh.mau);
    }
}` },
  sau: [
    { k: 'h', t: '`this` trong JavaScript dễ mất' },
    { k: 'p', t: 'Trong Java, `this` luôn là đối tượng của lớp. Trong JavaScript, `this` tùy vào **cách gọi**. Tách hàm ra khỏi đối tượng rồi mới gọi là mất `this`.' },
    { k: 'ma', n: 'mat-this.js', l: ['const danh = an.trung;', 'danh(10);                       // lỗi: this là undefined', '', 'nut.onclick = an.trung;         // cũng mất: this thành cái nút', 'nut.onclick = () => an.trung(10);   // đúng: vẫn gọi qua dấu chấm'] },
    { k: 'h', t: 'Lớp trong JavaScript là gì bên dưới?' },
    { k: 'p', t: 'JavaScript dùng **nguyên mẫu** (prototype). Dữ liệu nằm trong từng đối tượng, còn phương thức chỉ có một bản, nằm ở `NhanVat.prototype`. Mọi đối tượng cùng lớp dùng chung bản đó, nên tạo một nghìn nhân vật vẫn chỉ có một hàm `trung`.' },
    { k: 'ma', l: ['an.trung === binh.trung                         // true: cùng một hàm', 'Object.getPrototypeOf(an) === NhanVat.prototype // true', 'typeof NhanVat                                  // "function"'] },
    { k: 'h', t: 'Bốn tính chất sẽ học tiếp' },
    { k: 'bang', head: ['Tính chất', 'Một câu'], rows: [['Đóng gói', 'Giấu dữ liệu, chỉ cho đổi qua hàm'], ['Kế thừa', 'Lớp con dùng lại của lớp cha'], ['Đa hình', 'Cùng một lời gọi, mỗi lớp làm theo cách riêng'], ['Trừu tượng', 'Chỉ đưa ra điều cần biết, giấu chi tiết']] },
  ],
  phongVan: [
    ['Lớp khác đối tượng thế nào?', 'Lớp là bản thiết kế, viết trong code. Đối tượng là thứ cụ thể được tạo ra lúc chạy, có dữ liệu riêng. Một lớp tạo ra được nhiều đối tượng.'],
    ['Hàm khởi tạo khác phương thức thường ở đâu?', 'Hàm khởi tạo tự chạy một lần lúc `new`, không ghi kiểu trả về. Phương thức chạy khi được gọi, gọi bao nhiêu lần cũng được.'],
    ['Hướng đối tượng khác lập trình thủ tục ở đâu?', 'Lập trình thủ tục để dữ liệu và hàm riêng nhau, hàm nhận dữ liệu vào. Hướng đối tượng gom hai thứ vào một đối tượng, và đối tượng tự lo dữ liệu của mình. Nên nói thêm: không phải bài nào cũng cần hướng đối tượng.'],
  ],
  loi: ['Quên `new` khi tạo đối tượng.', 'Quên `this.` trong phương thức.', 'Dồn hết mọi việc vào một lớp khổng lồ.'],
  lam: ['Viết lớp `Sach` có `ten`, `gia`, và phương thức `giam(phanTram)`. Tạo hai cuốn, giảm giá một cuốn, kiểm tra cuốn kia không đổi.', 'Chọn một app bạn hay dùng, ghi ra ba lớp có thể có trong đó, mỗi lớp hai trường và một phương thức.'],
  dap: { h: 'Đáp án lớp Sach', l: ['class Sach {', '  constructor(ten, gia) {', '    this.ten = ten;', '    this.gia = gia;', '  }', '  giam(phanTram) {', '    this.gia = this.gia * (100 - phanTram) / 100;', '  }', '}', 'const a = new Sach("Dế Mèn", 50000);', 'const b = new Sach("Kiều", 60000);', 'a.giam(10);', 'console.log(a.gia, b.gia);   // 45000 60000'] },
  nho: ['Lớp là bản thiết kế, đối tượng là thứ được tạo ra.', '`new` tạo đối tượng rồi chạy hàm khởi tạo.', '`this` là đối tượng đứng trước dấu chấm.', 'Mỗi đối tượng giữ dữ liệu riêng, phương thức thì dùng chung.', 'Chỉ cần tính một kết quả thì dùng hàm, không cần lớp.'],
  notes: [
    { h: 'Lớp và đối tượng', tag: 'Khái niệm', p: 'Khuôn bánh và cái bánh. Một khuôn, nhiều bánh, mỗi bánh nhân riêng.' },
    { h: '`this` là ai?', tag: 'Hay nhầm', p: 'Là đối tượng đứng trước dấu chấm lúc gọi: `an.trung()` thì `this` là `an`.' },
    { h: 'Hàm khởi tạo', tag: 'Khái niệm', p: 'Chạy một lần lúc `new`, đặt dữ liệu ban đầu.' },
  ],
  src: ['mOop', 'mClass', 'csOop', 'wOop', 'mProto', 'gdCls'],
  ex: [
    m.dien('an', 'new', ['class', 'this', 'constructor'], '`new` tạo đối tượng mới từ lớp.'),
    m.dien('mau', 'this', ['NhanVat', 'an', 'new'], 'Phải cất vào đối tượng đang tạo, tức `this`.'),
    m.dien('goi', 'an', ['NhanVat', 'this', 'new'], 'Phương thức được gọi trên một đối tượng cụ thể, không gọi trên lớp.'),
    m.hoiDong('tru', ['ten', 'binh', 'xem'], 'Chỉ đối tượng đứng trước dấu chấm bị trừ máu.'),
    m.hoiDong('an', ['mau', 'goi', 'in'], 'Một đối tượng mới ra đời ở dòng này.'),
    { t: 'order', q: 'Xếp thứ tự khi chạy `const an = new NhanVat("An", 100)`:', items: ['Tạo đối tượng trống', 'Chạy hàm khởi tạo với `this` là đối tượng đó', 'Trả đối tượng về', 'Biến `an` trỏ tới đối tượng'], e: 'Biến chỉ nhận được đối tượng sau khi hàm khởi tạo chạy xong.' },
    chon('Trong `binh.trung(10)`, `this` là gì?', 'Đối tượng `binh`', ['Lớp NhanVat', 'Đối tượng `an`', 'Số 10'], 'Nhìn thứ đứng trước dấu chấm.'),
    chon('Sau `an.trung(30)`, máu của `binh` thế nào?', 'Không đổi', ['Cũng giảm 30', 'Về 0', 'Bằng máu của `an`'], 'Mỗi đối tượng giữ số máu riêng.'),
    chon('Trường hợp nào KHÔNG cần lớp?', 'Hàm đổi độ C sang độ F', ['Các nhân vật trong game', 'Các đơn hàng trong cửa hàng', 'Các cửa sổ đang mở'], 'Chỉ có một đầu vào và một kết quả, không có dữ liệu cần giữ.'),
    chon('Tên lớp nào hợp lý nhất?', 'DonHang', ['TinhTien', 'xuLy', 'DuLieu2'], 'Lớp là một loại sự vật, nên đặt bằng danh từ rõ nghĩa.'),
    chon('`const danh = an.trung; danh(10);` báo lỗi vì sao?', 'Gọi không qua dấu chấm nên mất `this`', ['Vì 10 quá nhỏ', 'Vì `an` là hằng số', 'Vì hàm chỉ gọi được một lần'], '`this` tùy cách gọi. Tách hàm ra là không còn đối tượng nào đứng trước dấu chấm.'),
  ],
});
