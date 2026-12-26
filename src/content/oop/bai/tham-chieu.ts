// Tham chiếu và sao chép.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('tham-chieu.js', `
class Kiem {
  constructor(cong) {
    this.cong = cong;
    this.ngoc = { mau: 'đỏ' };
  }
}
const a = new Kiem(10); @tao
const b = a; @gan
b.cong = 99; @sua
console.log(a.cong); @xem
const c = Object.assign(new Kiem(0), a); @chep
c.cong = 5; @rieng
c.ngoc.mau = 'xanh'; @chung
console.log(a.cong + ' ' + a.ngoc.mau); @xem2
console.log((a === b) + ' ' + (a === c)); @so`, {
  tao: 'Tạo một đối tượng. Biến `a` không chứa cây kiếm, nó chỉ giữ **đường tới** cây kiếm.',
  gan: 'Chép đường đi, không chép cây kiếm. Giờ `a` và `b` cùng trỏ tới một chỗ.',
  sua: 'Đổi qua `b`, tức là đổi chính cây kiếm mà `a` cũng đang trỏ tới.',
  xem: 'Nhìn qua `a` cũng thấy số mới.',
  chep: '`Object.assign` chép từng trường sang một đối tượng mới. Đây là **chép nông**.',
  rieng: 'Số được chép hẳn, nên đổi ở `c` không ảnh hưởng `a`.',
  chung: '`ngoc` là một đối tượng khác nằm bên ngoài. Chép nông chỉ chép đường tới nó, nên cả hai kiếm chung một viên ngọc.',
  xem2: 'Công của `a` vẫn 99, nhưng ngọc đã thành xanh.',
  so: '`===` hỏi: có phải **cùng một đối tượng** không? Không so nội dung bên trong.',
});
const k = (t: string, cong: number, ng: string, o = {}) => vat(t, 'Kiem', { cong, ngoc: `→ ${ng}` }, o);
const ngoc = (t: string, mau: string, o = {}) => vat(t, 'đối tượng con', { mau }, o);

export default baiOop({
  intro: 'Bạn gửi cho bạn mình đường dẫn một file dùng chung. Bạn ấy sửa, bạn mở ra cũng thấy đổi, vì chỉ có một file. Muốn mỗi người một bản thì phải bấm “Tạo bản sao”. Biến và đối tượng cũng vậy.',
  tu: [
    { t: 'Tham chiếu (reference)', n: 'Đường tới một đối tượng. Biến giữ đường này chứ không giữ chính đối tượng.', dung: 'Thấy `b = a` với đối tượng thì đọc là “b cũng trỏ tới chỗ a đang trỏ”.', vd: 'Truyền đối tượng vào hàm, hàm sửa một trường thì bên ngoài cũng thấy đổi.', loi: 'Tưởng `b = a` tạo ra bản sao.', src: ['gShallow'] },
    { t: 'Chép nông (shallow copy)', n: 'Tạo đối tượng mới nhưng chỉ chép lớp ngoài cùng. Các đối tượng con vẫn dùng chung.', dung: 'Đủ dùng khi mọi trường đều là số, chữ, đúng sai.', vd: 'Theo MDN, `{...a}`, `slice()`, `Array.from()`, `Object.assign()` đều là chép nông.', loi: 'Chép nông rồi sửa đối tượng con, bản gốc đổi theo.', src: ['gShallow'] },
    { t: 'Chép sâu (deep copy)', n: 'Chép cả các đối tượng con, nên hai bản không còn dính gì với nhau.', dung: 'Dùng `structuredClone(x)` cho dữ liệu thường.', vd: 'Lưu lại trạng thái ván cờ trước khi thử một nước đi.', loi: 'Dùng cho đối tượng có lớp riêng: bản sao mất phương thức, vì `structuredClone` không chép nguyên mẫu.', src: ['gDeep', 'mAlgo'] },
  ],
  vanDe: [
    'Bạn viết `const banSao = kiemGoc`, sửa bản sao, rồi thấy bản gốc cũng đổi. Không có lỗi nào hiện ra, chỉ có số liệu sai.',
    'Đây là lỗi rất hay gặp khi mới dùng đối tượng. Hiểu một điều là hết: **biến giữ đường tới đối tượng, không giữ chính đối tượng**.',
  ],
  file: 'tham-chieu.js', ma: m,
  buoc: [
    ['tao', 'Tạo cây kiếm. `a` trỏ tới nó. Viên ngọc là một đối tượng riêng nằm bên ngoài.', [k('kiếm 1', 10, 'ngọc 1', { tro: ['a'], tone: 'xet' }), ngoc('ngọc 1', 'đỏ')]],
    ['gan', '`b = a`: không có cây kiếm mới. Chỉ thêm một biến trỏ vào kiếm 1.', [k('kiếm 1', 10, 'ngọc 1', { tro: ['a', 'b'], tone: 'chon' }), ngoc('ngọc 1', 'đỏ')]],
    ['sua', 'Đi theo `b` tới kiếm 1 và đổi công thành **99**.', [k('kiếm 1', 99, 'ngọc 1', { tro: ['a', 'b'], tone: 'chon', moi: ['cong'] }), ngoc('ngọc 1', 'đỏ')]],
    ['xem', 'Đi theo `a` cũng tới kiếm 1, nên in ra 99.', null, '99'],
    ['chep', 'Lần này có đối tượng mới: kiếm 2. Công được chép là 99, còn `ngoc` chỉ chép đường đi, nên vẫn là ngọc 1.', [k('kiếm 1', 99, 'ngọc 1', { tro: ['a', 'b'] }), k('kiếm 2', 99, 'ngọc 1', { tro: ['c'], tone: 'xet' }), ngoc('ngọc 1', 'đỏ')]],
    ['rieng', 'Đổi công của kiếm 2. Kiếm 1 không đổi.', [k('kiếm 1', 99, 'ngọc 1', { tro: ['a', 'b'] }), k('kiếm 2', 5, 'ngọc 1', { tro: ['c'], tone: 'xet', moi: ['cong'] }), ngoc('ngọc 1', 'đỏ')]],
    ['chung', 'Đi từ `c` tới ngọc 1 rồi đổi màu. Kiếm 1 cũng gắn viên ngọc này.', [k('kiếm 1', 99, 'ngọc 1', { tro: ['a', 'b'] }), k('kiếm 2', 5, 'ngọc 1', { tro: ['c'] }), ngoc('ngọc 1', 'xanh', { tone: 'sai', moi: ['mau'] })]],
    ['xem2', 'Nhìn từ `a`: công còn 99, nhưng ngọc đã **xanh** dù không ai sửa qua `a`.', null, '99 xanh'],
    ['so', '`a` và `b` cùng một đối tượng nên `true`. `c` là đối tượng khác nên `false`.', null, 'true false'],
  ],
  yTuong: ['Biến giữ **đường tới** đối tượng.', '`b = a` chép đường đi, không chép đối tượng.', '**Chép nông** tạo đối tượng mới nhưng dùng chung các đối tượng con.', '`===` hỏi “có phải cùng một đối tượng không”.'],
  hoi: ['`const x = {}; const y = {};` thì `x === y` là gì?', 'false', ['true', 'Báo lỗi', 'undefined'], 'Hai cặp ngoặc nhọn là hai đối tượng khác nhau, dù bên trong đều trống.'],
  nen: 'Muốn nhiều nơi cùng thấy một thứ: một nhân vật được cả giao diện, âm thanh và trí tuệ máy theo dõi.',
  khong: 'Muốn thử nghiệm hay lưu lịch sử mà không đụng bản gốc. Lúc đó phải chép.',
  that: [
    ['Các hàm chép có sẵn của JavaScript', 'Theo MDN, dấu ba chấm, `concat`, `slice`, `Array.from`, `Object.assign` đều chép nông'],
    ['`structuredClone()`', 'Chép sâu có sẵn trong trình duyệt. Gặp hàm bên trong thì báo `DataCloneError`'],
    ['Hai người chơi một máy', 'Sách Game Programming Patterns nhắc: đối tượng trạng thái dùng chung sẽ hỏng khi có hai nhân vật cùng lúc'],
  ],
  java: { n: 'Main.java', p: 'Java cũng giữ tham chiếu như vậy. `==` hỏi cùng đối tượng, còn so nội dung thì gọi `equals`. So hai chuỗi bằng `==` là lỗi rất hay gặp.', l: `
class Kiem {
    int cong;
    Kiem(int cong) { this.cong = cong; }
    Kiem(Kiem goc) { this.cong = goc.cong; }   // hàm khởi tạo để chép
}

public class Main {
    public static void main(String[] args) {
        Kiem a = new Kiem(10);
        Kiem b = a;
        b.cong = 99;
        System.out.println(a.cong);            // 99

        Kiem c = new Kiem(a);
        c.cong = 5;
        System.out.println(a.cong);            // vẫn 99

        String x = new String("game");
        String y = new String("game");
        System.out.println(x == y);            // false: hai đối tượng
        System.out.println(x.equals(y));       // true: cùng nội dung
    }
}` },
  sau: [
    { k: 'h', t: 'Truyền vào hàm thì sao?' },
    { k: 'p', t: 'Hàm nhận **bản sao của đường đi**. Đi theo đường đó để sửa thì bên ngoài thấy. Gán biến sang đối tượng khác thì bên ngoài không thấy.' },
    { k: 'ma', n: 'truyen-vao-ham.js', l: ['function sua(k)  { k.cong = 1; }            // bên ngoài thấy', 'function thay(k) { k = new Kiem(1000); }    // bên ngoài không thấy', '', 'const kiem = new Kiem(10);', 'thay(kiem); console.log(kiem.cong);         // 10', 'sua(kiem);  console.log(kiem.cong);         // 1'] },
    { k: 'h', t: '`const` không khóa đối tượng' },
    { k: 'p', t: '`const a` chỉ cấm cho `a` trỏ sang chỗ khác. Các trường bên trong vẫn sửa được. Muốn khóa lớp ngoài cùng thì dùng `Object.freeze(a)`.' },
    { k: 'h', t: 'Khi nào đối tượng biến mất?' },
    { k: 'p', t: 'JavaScript, Java và C# có bộ dọn rác: đối tượng không còn đường nào tới được thì sẽ bị dọn. Nên để quên một đối tượng trong danh sách dài là nó ở lại bộ nhớ mãi.' },
  ],
  phongVan: [
    ['Chép nông khác chép sâu thế nào?', 'Chép nông tạo đối tượng mới và chép các trường ngoài cùng, đối tượng con vẫn dùng chung. Chép sâu chép luôn các đối tượng con nên hai bản độc lập. Ví dụ `{...a}` là nông, `structuredClone(a)` là sâu.'],
    ['`==` và `equals` trong Java khác gì nhau?', '`==` với đối tượng hỏi có cùng một đối tượng không. `equals` so nội dung, theo cách lớp đó định nghĩa. Lớp tự viết mà chưa ghi đè `equals` thì nó cũng chỉ so đối tượng.'],
    ['JavaScript truyền tham số kiểu gì?', 'Truyền bản sao của giá trị. Với đối tượng, giá trị đó là đường tới đối tượng. Vì vậy sửa trường thì bên ngoài thấy, còn gán lại tham số thì không.'],
  ],
  loi: ['Dùng `b = a` để “sao lưu”.', 'Chép nông rồi sửa đối tượng con.', 'So hai đối tượng bằng `===` để xem có giống nội dung.'],
  lam: ['Tạo giỏ hàng có mảng `mon`. Chép bằng `{...gio}`, thêm món vào bản sao, xem giỏ gốc có đổi không.', 'Sửa lại để giỏ gốc không đổi, theo hai cách.'],
  dap: { h: 'Đáp án hai cách chép giỏ hàng', l: ['const gio = { mon: ["bút"] };', '', '// Cách 1: chép thêm mảng bên trong', 'const a = { ...gio, mon: [...gio.mon] };', '', '// Cách 2: chép sâu', 'const b = structuredClone(gio);', '', 'a.mon.push("vở"); b.mon.push("thước");', 'console.log(gio.mon.length);   // 1'] },
  nho: ['Biến giữ đường tới đối tượng.', '`b = a` không tạo bản sao.', 'Chép nông: đối tượng con dùng chung.', '`===` so đối tượng, không so nội dung.', '`const` cấm đổi biến, không khóa đối tượng.'],
  notes: [
    { h: '`b = a` làm gì?', tag: 'Hay nhầm', p: 'Cho `b` trỏ tới cùng đối tượng với `a`. Chỉ có một đối tượng.' },
    { h: 'Nông và sâu', tag: 'So sánh', p: 'Nông: chép lớp ngoài, đối tượng con dùng chung. Sâu: chép hết.' },
    { h: '`===` với đối tượng', tag: 'Hay nhầm', p: 'Hỏi có cùng một đối tượng không, không so nội dung.' },
  ],
  src: ['gShallow', 'gDeep', 'mClone', 'mAlgo', 'gppState'],
  ex: [
    m.dien('gan', 'a', ['new Kiem(10)', 'a.cong', '{ ...a }'], 'Cho `b` trỏ tới đúng chỗ `a` đang trỏ.', 'Điền để `a` và `b` là cùng một đối tượng:'),
    m.dien('chep', 'Object.assign', ['a.copy', 'Kiem.new', 'Object.same'], '`Object.assign` chép từng trường sang đối tượng mới.'),
    m.dien('chung', 'ngoc', ['cong', 'kiem', 'this'], 'Viên ngọc là đối tượng con, bị dùng chung sau khi chép nông.'),
    m.hoiDong('gan', ['chep', 'tao', 'so'], 'Không có cây kiếm mới nào ở dòng này.'),
    m.hoiDong('chung', ['rieng', 'sua', 'gan'], 'Đây là cái bẫy của chép nông.'),
    { t: 'order', q: 'Xếp từ ít tách biệt nhất tới tách biệt nhất:', items: ['`b = a`', 'Chép nông', 'Chép sâu'], e: 'Cùng một đối tượng, rồi chung đối tượng con, rồi không chung gì.' },
    chon('`const a = [1, 2]; const b = a; b.push(3);` thì `a` có mấy phần tử?', '3', ['2', '1', 'Báo lỗi vì `const`'], '`a` và `b` là cùng một mảng.'),
    chon('Muốn lưu bàn cờ trước khi thử một nước đi, cách nào an toàn nhất?', '`structuredClone(banCo)`', ['`const luu = banCo`', '`{ ...banCo }`', '`banCo === luu`'], 'Bàn cờ có nhiều hàng lồng nhau, phải chép sâu.'),
    chon('`const kiem = new Kiem(10); kiem.cong = 20;` có lỗi không?', 'Không, `const` chỉ cấm gán lại biến', ['Có, vì `const`', 'Có, vì thiếu `new`', 'Không, nhưng công vẫn là 10'], 'Đường đi không đổi, chỉ nội dung nơi đến đổi.'),
    chon('Trong Java, so nội dung hai chuỗi bằng gì?', '`x.equals(y)`', ['`x == y`', '`x = y`', '`x.same(y)`'], '`==` chỉ hỏi có cùng đối tượng không.'),
    chon('Hàm `function thay(k) { k = new Kiem(1000); }` ảnh hưởng gì tới biến bên ngoài?', 'Không ảnh hưởng gì', ['Công thành 1000', 'Biến bên ngoài thành null', 'Báo lỗi'], 'Hàm chỉ đổi bản sao đường đi của riêng nó.'),
  ],
});
