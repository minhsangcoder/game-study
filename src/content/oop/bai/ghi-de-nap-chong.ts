// Ghi đè và nạp chồng.
import { baiOop, chon, doc, ma, vat } from '../dung-bai';

const m = ma('ghi-de.js', `
class MayIn {
  in(chu) {
    console.log('[' + chu + ']'); @cha
  }
  nhieu(chu, so = 1) {
    for (let i = 0; i < so; i++) this.in(chu); @nhieu
  }
}
class MayInMau extends MayIn {
  in(chu) {
    console.log('đổi mực'); @them
    super.in(chu); @super
  }
}
const den = new MayIn(); @den
den.nhieu('A'); @goi1
const mau = new MayInMau(); @mau
mau.nhieu('B', 2); @goi2`, {
  cha: 'Cách in cơ bản.',
  nhieu: 'Tham số `so` có giá trị mặc định là 1. Đây là cách JavaScript thay cho nạp chồng.',
  them: 'Lớp con **ghi đè** `in()`: làm thêm việc của mình trước.',
  super: 'Rồi nhờ bản của lớp cha làm nốt, khỏi chép lại.',
  den: 'Máy in thường.',
  goi1: 'Gọi không có số lượng, nên dùng mặc định là 1.',
  mau: 'Máy in màu.',
  goi2: '`nhieu()` nằm ở lớp cha, nhưng nó gọi `this.in()`, nên bản ghi đè sẽ chạy.',
});
const cha = (o = {}) => vat('MayIn', 'lớp cha', { 'in(chu)': 'bản gốc', 'nhieu(chu, so = 1)': 'hàm' }, o);
const con = (o = {}) => vat('MayInMau', 'lớp con', { 'in(chu)': 'ghi đè' }, o);

export default baiOop({
  intro: 'Con sửa lại công thức nấu phở của mẹ: đó là ghi đè. Quán có “phở bò”, “phở gà”, “phở hai người” cùng tên phở: đó là nạp chồng. Hai từ nghe na ná, và phỏng vấn rất hay hỏi.',
  tu: [
    { t: 'Ghi đè (overriding)', n: 'Lớp con viết lại hàm của lớp cha, cùng tên và cùng tham số.', dung: 'Khi lớp con làm việc đó theo cách khác.', vd: 'Hàm nào chạy tùy đối tượng: `Thought dates = new Advice()` rồi gọi `dates.message()` thì bản của `Advice` chạy.', loi: 'Đổi cả tham số nên thành hàm khác, không còn là ghi đè.', src: ['wOvr'] },
    { t: 'Nạp chồng (overloading)', n: 'Nhiều hàm cùng tên trong một lớp, khác số lượng hoặc kiểu tham số.', dung: 'Khi cùng một việc nhưng đầu vào khác dạng.', vd: 'Tài liệu .NET lấy ví dụ `WriteLine`: in được số, chữ, hoặc chỉ xuống dòng. Java, C#, C++ có nạp chồng. Python và C thì không.', loi: 'Đặt cùng tên cho hai việc khác hẳn nhau.', src: ['wOvl', 'netOver'] },
    { t: 'Chữ ký hàm (signature)', n: 'Tên hàm cùng danh sách kiểu tham số. Trình biên dịch dựa vào đây để phân biệt các hàm.', dung: 'Hai hàm nạp chồng phải khác chữ ký.', vd: '`in(int)` và `in(String)` là hai chữ ký khác nhau.', loi: 'Chỉ đổi kiểu trả về: trong Java và C++ vẫn bị coi là trùng.', src: ['wOvl'] },
  ],
  vanDe: [
    'Bạn viết hai hàm `in(chu)` và `in(chu, so)` trong cùng một lớp JavaScript, như từng làm với Java. Không báo lỗi. Nhưng hàm đầu biến mất, vì JavaScript chỉ giữ hàm **viết sau cùng**.',
    'Hiểu rõ hai từ này giúp bạn đoán được hàm nào chạy, ở ngôn ngữ nào cũng vậy.',
  ],
  file: 'ghi-de.js', ma: m,
  buoc: [
    ['den', 'Tạo máy in thường.', doc('kế thừa', [cha({ tone: 'xet', tro: ['den'] }), con()])],
    ['goi1', 'Gọi `nhieu("A")`, không nói mấy bản.', doc('kế thừa', [cha({ tone: 'chon', tro: ['den'], moi: ['nhieu(chu, so = 1)'] }), con()])],
    ['nhieu', '`so` lấy mặc định là **1**. Vòng lặp chạy một lần, gọi `this.in`.', null],
    ['cha', '`this` là máy thường, nên bản gốc chạy.', doc('kế thừa', [cha({ tone: 'chon', tro: ['den'], moi: ['in(chu)'] }), con()]), '[A]'],
    ['mau', 'Tạo máy in màu.', doc('kế thừa', [cha(), con({ tone: 'xet', tro: ['mau'] })])],
    ['goi2', 'Lớp con không có `nhieu()`, nên dùng của cha.', doc('kế thừa', [cha({ tone: 'chon', moi: ['nhieu(chu, so = 1)'] }), con({ tro: ['mau'] })])],
    ['nhieu', '`so` là 2. Code của cha gọi `this.in`, mà `this` bây giờ là máy màu.', null],
    ['them', 'Bản **ghi đè** của lớp con chạy.', doc('kế thừa', [cha(), con({ tone: 'chon', tro: ['mau'], moi: ['in(chu)'] })]), 'đổi mực'],
    ['super', '`super.in` gọi lên bản gốc của cha.', doc('kế thừa', [cha({ tone: 'chon', moi: ['in(chu)'] }), con({ tro: ['mau'] })])],
    ['cha', 'Bản gốc in ra. Hết vòng một.', null, '[B]'],
    ['them', 'Vòng hai, lặp lại y như vậy.', doc('kế thừa', [cha(), con({ tone: 'chon', tro: ['mau'], moi: ['in(chu)'] })]), 'đổi mực'],
    ['super', 'In bản thứ hai.', doc('kế thừa', [cha({ tone: 'xong' }), con({ tone: 'xong', tro: ['mau'] })]), '[B]'],
  ],
  yTuong: ['**Ghi đè:** lớp con viết lại hàm của cha. Chọn **lúc chạy**, theo đối tượng.', '**Nạp chồng:** cùng tên, khác tham số, trong một lớp. Chọn **lúc biên dịch**, theo kiểu.', 'JavaScript chỉ có ghi đè. Nạp chồng thì thay bằng tham số mặc định.', '`super.ham()` để dùng lại bản của cha.'],
  hoi: ['Lớp JavaScript có `in(a)` rồi bên dưới có `in(a, b)`. Gọi `in("x")` thì hàm nào chạy?', 'Hàm `in(a, b)`, với `b` là `undefined`', ['Hàm `in(a)`', 'Cả hai', 'Báo lỗi trùng tên'], 'Hàm viết sau thay thế hàm viết trước. JavaScript không xét số tham số.'],
  nen: 'Ghi đè khi lớp con làm khác lớp cha. Nạp chồng khi cùng một việc mà đầu vào nhiều dạng.',
  khong: 'Ghi đè để hàm không làm gì, hoặc nạp chồng tới mức không đoán được bản nào sẽ chạy.',
  that: [
    ['.NET', '`Console.WriteLine` được nạp chồng để in nhiều kiểu dữ liệu'],
    ['Java', '`toString()`, `equals()`, `hashCode()` là ba hàm của `Object` hay được ghi đè nhất trong bài tập'],
    ['C#', 'Phải ghi `virtual` ở cha và `override` ở con. Ghi `new` thì là che hàm cũ đi, không phải ghi đè'],
  ],
  java: { n: 'Main.java', p: 'Java có cả hai, và đây là câu đố phỏng vấn: nạp chồng nhìn **kiểu ghi ở biến**, ghi đè nhìn **đối tượng thật**. Chạy thử để thấy.', l: `
class Thu { String keu() { return "..."; } }
class Meo extends Thu { @Override String keu() { return "meo"; } }

public class Main {
    static String cham(Thu t) { return "chăm thú: " + t.keu(); }
    static String cham(Meo m) { return "chăm mèo: " + m.keu(); }

    public static void main(String[] args) {
        Thu x = new Meo();              // biến kiểu Thu, đối tượng Meo
        System.out.println(cham(x));    // chăm thú: meo
        System.out.println(cham(new Meo()));   // chăm mèo: meo
    }
}` },
  sau: [
    { k: 'p', t: 'Trong ví dụ Java: trình biên dịch chỉ biết `x` kiểu `Thu`, nên chọn `cham(Thu)`. Tới lúc chạy, `t.keu()` nhìn đối tượng thật là mèo, nên kêu “meo”.' },
    { k: 'h', t: 'Bảng so sánh' },
    { k: 'bang', head: ['', 'Ghi đè', 'Nạp chồng'], rows: [['Ở đâu', 'Lớp con và lớp cha', 'Thường trong cùng một lớp'], ['Tham số', 'Giống nhau', 'Phải khác nhau'], ['Chọn lúc nào', 'Lúc chạy', 'Lúc biên dịch'], ['Dựa vào', 'Đối tượng thật', 'Kiểu ghi trong code'], ['JavaScript', 'Có', 'Không']] },
    { k: 'h', t: 'JavaScript thay nạp chồng bằng gì?' },
    { k: 'ma', n: 'thay-nap-chong.js', l: ['// 1. Tham số mặc định', 'nhieu(chu, so = 1) { … }', '', '// 2. Gói tùy chọn vào một đối tượng, dễ đọc khi có nhiều tham số', 'in(chu, { so = 1, mau = false } = {}) { … }', 'may.in("A", { mau: true });', '', '// 3. Hai việc khác nhau thì đặt hai tên', 'inChu(chu) { … }', 'inAnh(anh) { … }'] },
    { k: 'h', t: 'Ghi đè `equals` thì ghi đè luôn `hashCode`' },
    { k: 'p', t: 'Trong Java, `HashMap` tìm bằng `hashCode` trước rồi mới tới `equals`. Hai đối tượng “bằng nhau” mà mã băm khác nhau thì `HashMap` tìm không ra. Dùng `record` thì Java viết sẵn cả hai.' },
  ],
  phongVan: [
    ['Ghi đè và nạp chồng khác nhau thế nào?', 'Ghi đè là lớp con viết lại hàm của cha, cùng tham số, chọn lúc chạy. Nạp chồng là nhiều hàm cùng tên khác tham số, chọn lúc biên dịch.'],
    ['`@Override` để làm gì khi bỏ đi vẫn chạy?', 'Để trình biên dịch kiểm tra. Gõ sai tên hoặc sai tham số thì báo lỗi ngay, thay vì âm thầm tạo ra một hàm mới.'],
    ['Có ghi đè được hàm `static` và `private` trong Java không?', 'Không. Hàm `static` thuộc về lớp, viết lại ở lớp con là che đi chứ không ghi đè. Hàm `private` lớp con không nhìn thấy nên không ghi đè được.'],
  ],
  loi: ['Viết hai hàm cùng tên trong một lớp JavaScript.', 'Quên `super` nên mất phần việc của lớp cha.', 'Bỏ `@Override` rồi gõ sai tên hàm.'],
  lam: ['Đoán trước rồi chạy: thêm `in(chu, dam) { … }` xuống cuối lớp `MayIn`, gọi `den.in("x")`.', 'Viết `NhatKyCoGio` kế thừa `NhatKy`, ghi đè `ghi()` để thêm giờ phía trước rồi gọi bản của cha.'],
  dap: { h: 'Đáp án NhatKyCoGio', l: ['class NhatKy {', '  ghi(s) { console.log(s); }', '}', 'class NhatKyCoGio extends NhatKy {', '  ghi(s) {', '    super.ghi(new Date().toLocaleTimeString() + " " + s);', '  }', '}'] },
  nho: ['Ghi đè: cha và con, cùng tham số, chọn lúc chạy.', 'Nạp chồng: cùng lớp, khác tham số, chọn lúc biên dịch.', 'JavaScript không có nạp chồng, hàm sau đè hàm trước.', 'Chỉ khác kiểu trả về thì chưa đủ trong Java.', 'Java: ghi đè `equals` thì ghi đè luôn `hashCode`.'],
  notes: [
    { h: 'Mẹo nhớ', tag: 'Mẹo', p: 'Ghi **đè** thì có cha ở dưới bị đè lên. Nạp **chồng** thì nhiều hàm chồng lên một cái tên.' },
    { h: 'Chọn lúc nào?', tag: 'So sánh', p: 'Ghi đè: lúc chạy, theo đối tượng. Nạp chồng: lúc biên dịch, theo kiểu của biến.' },
    { h: 'JavaScript', tag: 'Lưu ý', p: 'Hai hàm cùng tên thì hàm sau thắng. Dùng tham số mặc định thay cho nạp chồng.' },
  ],
  src: ['wOvr', 'wOvl', 'netOver', 'csPoly'],
  ex: [
    m.dien('super', 'super', ['this', 'MayIn', 'den'], 'Gọi `this.in` ở đây sẽ tự gọi mình mãi không dừng.'),
    m.dien('nhieu', 'this.in', ['super.in', 'MayIn.in', 'so.in'], 'Gọi qua `this` thì bản ghi đè mới có cơ hội chạy.'),
    m.dien('goi2', "'B', 2", ["2, 'B'", "'B' * 2", "'B2'"], 'Chữ trước, số lượng sau.'),
    m.hoiDong('nhieu', ['cha', 'them', 'den'], 'Một hàm phục vụ hai cách gọi.'),
    m.hoiDong('super', ['them', 'goi1', 'mau'], 'Thêm việc mà không chép lại code cũ.'),
    { t: 'order', q: 'Xếp thứ tự khi chạy `mau.nhieu("B")`:', items: ['Tìm thấy nhieu() ở lớp cha', 'nhieu() gọi this.in()', 'in() của lớp con chạy, in “đổi mực”', 'super.in() in ra [B]'], e: 'Hàm của cha vẫn gọi được bản ghi đè của con.' },
    chon('`in(int x)` và `in(String x)` trong cùng một lớp Java là gì?', 'Nạp chồng', ['Ghi đè', 'Kế thừa', 'Lỗi biên dịch'], 'Cùng tên, khác kiểu tham số.'),
    chon('`int tinh(int a)` và `double tinh(int a)` cùng lớp Java thì sao?', 'Không biên dịch được', ['Nạp chồng bình thường', 'Ghi đè', 'Chọn ngẫu nhiên'], 'Chỉ khác kiểu trả về thì trình biên dịch không phân biệt được.'),
    chon('Ghi đè được chọn dựa vào gì?', 'Đối tượng thật lúc chạy', ['Kiểu ghi ở biến', 'Thứ tự viết trong file', 'Số dòng của hàm'], 'Đó là đa hình lúc chạy.'),
    chon('Ghi đè `equals` mà quên `hashCode`. Hỏng ở đâu?', '`HashMap` tìm không ra khóa', ['Không biên dịch được', 'Phép cộng sai', '`toString` trả về rỗng'], '`HashMap` nhìn mã băm trước.'),
    chon('Trong JavaScript, cách nào thay nạp chồng tốt nhất khi có nhiều tùy chọn?', 'Một đối tượng tùy chọn có giá trị mặc định', ['Viết nhiều hàm cùng tên', 'Dùng biến toàn cục', 'Truyền mười tham số theo thứ tự'], 'Gọi `{ mau: true }` đọc là hiểu.'),
  ],
});
