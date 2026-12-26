// Đa hình.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('da-hinh.js', `
class Hinh {
  constructor(ten) { this.ten = ten; }
  dienTich() { return 0; }
}
class ChuNhat extends Hinh {
  constructor(dai, rong) {
    super('Chữ nhật');
    this.dai = dai; this.rong = rong;
  }
  dienTich() { return this.dai * this.rong; } @cn
}
class TamGiac extends Hinh {
  constructor(day, cao) {
    super('Tam giác');
    this.day = day; this.cao = cao;
  }
  dienTich() { return this.day * this.cao / 2; } @tg
}
const ds = [new ChuNhat(4, 3), new TamGiac(4, 3)]; @ds
let tong = 0; @tong
for (const h of ds) { @lap
  const s = h.dienTich(); @goi
  console.log(h.ten + ': ' + s); @in
  tong += s; @cong
}
console.log('Tổng: ' + tong); @het`, {
  cn: 'Chữ nhật trả lời câu hỏi “diện tích bao nhiêu” theo cách của nó.',
  tg: 'Tam giác trả lời cùng câu hỏi theo cách khác.',
  ds: 'Một mảng chứa hai loại hình khác nhau.',
  tong: 'Bắt đầu cộng dồn từ 0.',
  lap: 'Lấy từng hình. Vòng lặp không cần biết đó là hình gì.',
  goi: 'Cùng một lời gọi. Hàm nào chạy là do **đối tượng** quyết định, lúc chương trình đang chạy.',
  in: 'In tên và diện tích.',
  cong: 'Cộng vào tổng.',
  het: 'Thêm hình mới vào mảng thì vòng lặp này không phải sửa.',
});
const cn = (o = {}) => vat('hình 1', 'ChuNhat', { dai: 4, rong: 3, 'dienTich()': 'dài × rộng' }, o);
const tg = (o = {}) => vat('hình 2', 'TamGiac', { day: 4, cao: 3, 'dienTich()': 'đáy × cao / 2' }, o);

export default baiOop({
  intro: 'Bấm nút “phát” trên điều khiển: tivi phát phim, loa phát nhạc, máy chiếu chiếu ảnh. Cùng một nút, mỗi máy làm theo cách của mình. Đó là đa hình.',
  tu: [
    { t: 'Đa hình (polymorphism)', n: 'Một lời gọi chung cho nhiều loại đối tượng, mỗi loại làm theo cách riêng.', dung: 'Thấy `if (loai === "a") … else if (loai === "b")` lặp ở nhiều nơi thì nghĩ tới nó.', vd: 'Theo tài liệu C#, từ này gốc Hy Lạp, nghĩa là “nhiều hình dạng”. Ví dụ ở đó là app vẽ: gọi `Draw()` cho mọi hình.', loi: 'Vẫn dùng `instanceof` để rẽ nhánh sau khi đã có đa hình.', src: ['csPoly', 'gPoly'] },
    { t: 'Ghi đè (override)', n: 'Lớp con viết lại một hàm đã có ở lớp cha, giữ nguyên tên và tham số.', dung: 'Trong Java, ghi `@Override` để trình biên dịch bắt lỗi gõ sai tên.', vd: '`TamGiac` viết lại `dienTich()` của `Hinh`.', loi: 'Gõ nhầm `dientich()`: không báo lỗi, nhưng bản của cha vẫn chạy và ra 0.', src: ['wOvr'] },
    { t: 'Chọn hàm lúc chạy (dynamic dispatch)', n: 'Hàm nào chạy là tùy đối tượng thật lúc đó, không tùy kiểu ghi ở biến.', dung: 'Dùng để đoán kết quả: nhìn sau chữ `new`, đừng nhìn kiểu của biến.', vd: 'Trong C#, lúc chạy máy tra kiểu thật của đối tượng rồi gọi bản ghi đè của nó.', loi: 'Quên rằng trong C#, hàm phải có `virtual` ở cha và `override` ở con thì mới như vậy.', src: ['csPoly', 'wOvr'] },
  ],
  vanDe: [
    'App vẽ cần tính tổng diện tích. Cách đầu tiên nghĩ ra: xem hình loại gì rồi rẽ nhánh. Rồi hàm vẽ cũng rẽ nhánh, hàm xuất file cũng rẽ nhánh. Thêm hình tròn thì phải sửa ba nơi, quên một nơi là sai.',
    'Đa hình đảo lại: **mỗi hình tự biết** tính diện tích của mình. Nơi gọi chỉ hỏi, không cần biết đang hỏi ai.',
  ],
  file: 'da-hinh.js', ma: m,
  buoc: [
    ['ds', 'Tạo hai hình, bỏ chung vào một mảng. Cả hai đều có `dienTich()`, nhưng cách tính khác nhau.', [cn(), tg()]],
    ['tong', 'Tổng bắt đầu từ 0.', null],
    ['lap', 'Lấy hình đầu tiên.', [cn({ tro: ['h'], tone: 'xet' }), tg()]],
    ['goi', 'Gọi `h.dienTich()`. `h` là một `ChuNhat`…', [cn({ tro: ['h'], tone: 'chon', moi: ['dienTich()'] }), tg()]],
    ['cn', '…nên bản của chữ nhật chạy: 4 × 3 = **12**.', null],
    ['in', 'In ra.', null, 'Chữ nhật: 12'],
    ['goi', 'Vòng sau, **vẫn dòng này**. Nhưng giờ `h` là một `TamGiac`…', [cn({ tone: 'xong' }), tg({ tro: ['h'], tone: 'chon', moi: ['dienTich()'] })]],
    ['tg', '…nên bản của tam giác chạy: 4 × 3 / 2 = **6**.', null],
    ['in', 'In ra.', null, 'Tam giác: 6'],
    ['het', '12 + 6 = 18. Không có câu `if` nào hỏi đây là hình gì.', [cn({ tone: 'xong' }), tg({ tone: 'xong' })], 'Tổng: 18'],
  ],
  yTuong: ['Các lớp khác nhau có **cùng một hàm**.', 'Nơi gọi chỉ cần biết hàm đó tồn tại.', 'Hàm nào chạy do **đối tượng thật** quyết định lúc chạy.', 'Thêm loại mới là thêm lớp, không sửa nơi gọi.'],
  hoi: ['Thêm lớp `HinhTron` vào chương trình. Phải sửa vòng lặp tính tổng không?', 'Không, chỉ cần `HinhTron` có `dienTich()`', ['Có, thêm một nhánh `if`', 'Có, viết vòng lặp thứ hai', 'Không thể thêm được'], 'Vòng lặp chỉ hỏi `dienTich()`, ai trả lời được thì dùng được.'],
  nen: 'Nhiều loại cùng làm một việc theo cách khác nhau, và sẽ còn thêm loại mới.',
  khong: 'Chỉ có hai trường hợp cố định và dùng ở đúng một nơi. Một câu `if` dễ đọc hơn hai lớp.',
  that: [
    ['Tài liệu C#', 'App vẽ: `Rectangle`, `Circle`, `Triangle` cùng ghi đè `Draw()` của `Shape`, rồi gọi trong một vòng lặp'],
    ['Phép cộng', 'MDN nhắc: số nguyên và số thực khác kiểu nhưng đều cộng được, đó cũng là một dạng đa hình'],
    ['`System.out.println(x)` trong Java', 'Gọi `toString()` của `x`. Lớp nào ghi đè thì in theo cách của lớp đó'],
  ],
  java: { n: 'Main.java', p: 'Biến khai báo kiểu `Hinh` nhưng giữ đối tượng `TamGiac`. Hàm chạy vẫn là của `TamGiac`. Java gọi mọi hàm thường theo cách này, C# thì phải ghi `virtual` và `override`.', l: `
import java.util.List;

abstract class Hinh {
    abstract double dienTich();
}

class ChuNhat extends Hinh {
    final double dai, rong;
    ChuNhat(double dai, double rong) { this.dai = dai; this.rong = rong; }
    @Override double dienTich() { return dai * rong; }
}

class TamGiac extends Hinh {
    final double day, cao;
    TamGiac(double day, double cao) { this.day = day; this.cao = cao; }
    @Override double dienTich() { return day * cao / 2; }
}

public class Main {
    public static void main(String[] args) {
        List<Hinh> ds = List.of(new ChuNhat(4, 3), new TamGiac(4, 3));
        double tong = 0;
        for (Hinh h : ds) tong += h.dienTich();
        System.out.println(tong);   // 18.0
    }
}` },
  sau: [
    { k: 'h', t: 'Từ `if` sang đa hình' },
    { k: 'so', badH: 'Hỏi loại rồi rẽ nhánh', goodH: 'Để đối tượng tự trả lời', bad: '`if (h.loai === "tron") … else if (h.loai === "vuong") …` lặp lại ở mỗi chỗ dùng', good: '`h.dienTich()` ở mọi chỗ, mỗi lớp giữ cách tính của mình' },
    { k: 'h', t: 'Các dạng đa hình hay được hỏi' },
    { k: 'bang', head: ['Dạng', 'Chọn lúc nào', 'Ví dụ'], rows: [['Ghi đè', 'Lúc chạy', '`h.dienTich()` ở bài này'], ['Nạp chồng', 'Lúc biên dịch', '`in(int)` và `in(String)` trong Java'], ['Kiểu tổng quát (generics)', 'Lúc biên dịch', '`List<Hinh>`, `List<String>` dùng chung một `List`'], ['Vịt (duck typing)', 'Lúc chạy', 'JavaScript, Python: có hàm đó là dùng được, không cần chung lớp cha']] },
    { k: 'h', t: 'JavaScript không cần lớp cha' },
    { k: 'p', t: 'Vòng lặp trong bài chỉ cần thứ có `dienTich()` và `ten`. Một đối tượng viết tay cũng được. Lớp cha `Hinh` ở đây để người đọc biết mọi hình phải có gì.' },
    { k: 'ma', l: ['ds.push({ ten: "Tròn", dienTich: () => 3.14 * 2 * 2 });   // vẫn chạy'] },
  ],
  phongVan: [
    ['Đa hình là gì? Cho ví dụ.', 'Là gọi cùng một hàm trên nhiều loại đối tượng, mỗi loại làm theo cách riêng. Ví dụ danh sách hình, gọi `dienTich()` cho từng cái, không cần biết là hình gì.'],
    ['`Hinh h = new TamGiac(4, 3); h.dienTich()` chạy bản nào?', 'Bản của `TamGiac`. Kiểu của biến chỉ quyết định được gọi hàm nào, còn bản nào chạy là do đối tượng thật.'],
    ['Đa hình lúc biên dịch và lúc chạy khác gì?', 'Lúc biên dịch là nạp chồng: trình biên dịch chọn theo kiểu tham số. Lúc chạy là ghi đè: chọn theo đối tượng thật.'],
  ],
  loi: ['Gõ sai tên hàm khi ghi đè nên bản của cha vẫn chạy.', 'Dùng `instanceof` liên tục trong vòng lặp.', 'Tạo lớp cho hai trường hợp chỉ dùng một lần.'],
  lam: ['Thêm lớp `Tron`, chạy lại mà không sửa vòng lặp.', 'Cho một hàm tính phí giao hàng có ba nhánh `if` (thường, nhanh, hỏa tốc). Viết lại bằng ba lớp cùng có `phi(km)`.'],
  dap: { h: 'Đáp án phí giao hàng', l: ['class Thuong  { phi(km) { return 15000; } }', 'class Nhanh   { phi(km) { return 20000 + km * 1000; } }', 'class HoaToc  { phi(km) { return 40000 + km * 3000; } }', '', 'const cach = { thuong: new Thuong(), nhanh: new Nhanh(), hoaToc: new HoaToc() };', 'console.log(cach.nhanh.phi(5));   // 25000 (số minh họa)'] },
  nho: ['Cùng lời gọi, mỗi lớp làm theo cách riêng.', 'Đối tượng thật quyết định hàm nào chạy.', 'Thêm loại mới là thêm lớp, không sửa nơi gọi.', 'Java: ghi `@Override`. C#: `virtual` và `override`.', 'Hai trường hợp cố định thì `if` là đủ.'],
  notes: [
    { h: 'Dấu hiệu nên dùng đa hình', tag: 'Dùng khi', p: 'Cùng một chuỗi `if` theo loại lặp ở nhiều nơi.' },
    { h: 'Hàm nào chạy?', tag: 'Hay nhầm', p: 'Nhìn sau chữ `new`, không nhìn kiểu của biến.' },
    { h: 'Vịt là gì?', tag: 'Khái niệm', p: 'Có đúng hàm cần gọi thì dùng được, không cần chung lớp cha.' },
  ],
  src: ['csPoly', 'gPoly', 'wOvr', 'wOvl', 'pyGlo'],
  ex: [
    m.dien('goi', 'h.dienTich()', ['ds.dienTich()', 'Hinh.dienTich()', 'h.dai * h.rong'], 'Gọi trên từng hình lấy ra từ mảng.'),
    m.dien('tg', '/ 2', ['* 2', '- 2', '+ 2'], 'Diện tích tam giác là đáy nhân cao chia đôi.'),
    m.dien('ds', 'new TamGiac', ['new Hinh', 'TamGiac', 'extends TamGiac'], 'Phải tạo đối tượng tam giác.'),
    m.hoiDong('goi', ['in', 'cong', 'ds'], 'Đây là chỗ đa hình xảy ra.'),
    m.hoiDong('het', ['tong', 'lap', 'tg'], 'Nơi gọi đứng yên khi thêm loại mới.'),
    { t: 'order', q: 'Xếp thứ tự khi chạy `h.dienTich()` với `h` là tam giác:', items: ['Xem `h` đang trỏ tới đối tượng nào', 'Tìm `dienTich` ở lớp TamGiac', 'Chạy bản của TamGiac', 'Trả kết quả về nơi gọi'], e: 'Tìm ở lớp con trước, có rồi thì không lên lớp cha.' },
    chon('Java: `Hinh h = new ChuNhat(4, 3);` rồi `h.dienTich()` ra bao nhiêu?', '12', ['0', '6', 'Không biên dịch được'], 'Đối tượng thật là chữ nhật.'),
    chon('Lớp `Tron` gõ nhầm thành `dientich()` (chữ t thường). Gọi `dienTich()` thì sao?', 'Chạy bản của lớp cha, ra 0', ['Báo lỗi ngay', 'Chạy đúng', 'Tự sửa tên'], 'JavaScript phân biệt hoa thường. Java có `@Override` để bắt lỗi này.'),
    chon('Khi nào `if` tốt hơn đa hình?', 'Chỉ hai trường hợp cố định, dùng ở một nơi', ['Có mười loại và còn thêm', 'Rẽ nhánh lặp ở năm file', 'Mỗi loại có dữ liệu riêng'], 'Tạo lớp cho việc quá nhỏ chỉ làm khó đọc.'),
    chon('Vòng lặp trong bài cần mỗi phần tử có gì?', '`ten` và `dienTich()`', ['Lớp cha tên Hinh', '`dai` và `rong`', 'Hàm khởi tạo hai tham số'], 'JavaScript chỉ quan tâm có hàm đó hay không.'),
    chon('Code nào cho thấy đa hình chưa được tận dụng?', '`if (h instanceof ChuNhat) tinhChuNhat(h)`', ['`h.dienTich()`', '`ds.push(new Tron(2))`', '`class Tron extends Hinh`'], 'Vẫn hỏi loại rồi rẽ nhánh, thêm loại mới lại phải sửa.'),
  ],
});
