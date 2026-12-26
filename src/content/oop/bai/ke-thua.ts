// Kế thừa.
import { baiOop, chon, doc, ma, vat } from '../dung-bai';

const m = ma('ke-thua.js', `
class NhanVat {
  constructor(ten) {
    this.ten = ten; @cha
  }
  chao() {
    console.log('Tôi là ' + this.ten); @chao
  }
}
class PhapSu extends NhanVat { @con
  constructor(ten, phep) {
    super(ten); @super
    this.phep = phep; @phep
  }
  niem() {
    console.log(this.ten + ' niệm ' + this.phep); @niem
  }
}
const lan = new PhapSu('Lan', 'Cầu lửa'); @tao
lan.niem(); @goi1
lan.chao(); @goi2
console.log(lan instanceof NhanVat); @la`, {
  cha: 'Lớp cha lo phần chung: tên.',
  chao: 'Viết một lần ở lớp cha, mọi lớp con đều dùng được.',
  con: '`extends`: pháp sư **là một** nhân vật, có mọi thứ của nhân vật.',
  super: 'Gọi hàm khởi tạo của lớp cha trước. Trong JavaScript, chưa gọi `super` thì chưa được dùng `this`.',
  phep: 'Rồi mới thêm phần riêng của pháp sư.',
  niem: 'Hàm chỉ pháp sư có. Vẫn đọc được `ten` do lớp cha đặt.',
  tao: 'Tạo một pháp sư.',
  goi1: 'Tìm `niem` ở lớp `PhapSu`: có ngay.',
  goi2: 'Tìm `chao` ở `PhapSu`: không có. Đi lên `NhanVat`: có.',
  la: '`instanceof` hỏi: đối tượng này có thuộc lớp đó, hoặc lớp con của lớp đó không?',
});
const cha = (o = {}) => vat('NhanVat', 'lớp cha', { 'chao()': 'hàm' }, o);
const con = (o = {}) => vat('PhapSu', 'lớp con', { 'niem()': 'hàm' }, o);
const lan = (r: Record<string, string>, o = {}) => vat('lan', 'đối tượng', r, o);
const du = { ten: 'Lan', phep: 'Cầu lửa' };

export default baiOop({
  intro: 'Mọi loại xe đều có bánh, tay lái và phanh. Khi vẽ xe tải, người ta không vẽ lại từ đầu mà lấy bản vẽ xe chung rồi thêm thùng hàng. Kế thừa là lấy lại bản vẽ như vậy.',
  tu: [
    { t: 'Kế thừa (inheritance)', n: 'Lớp mới nhận lại dữ liệu và hàm của lớp có sẵn, rồi thêm hoặc sửa phần của mình.', dung: 'Đọc thành câu “con **là một** cha”. Nghe sai thì đừng kế thừa.', vd: 'Tài liệu C# lấy `Animal` làm cha, `Mammal` và `Reptile` làm con: thú là động vật, bò sát là động vật.', loi: 'Kế thừa chỉ để đỡ chép vài hàm, dù hai thứ không cùng loại.', src: ['csInh', 'gInh'] },
    { t: 'Lớp cha, lớp con', n: 'Lớp cha (base, superclass) là lớp được kế thừa. Lớp con (derived, subclass) là lớp nhận lại.', dung: 'Thứ mọi lớp con đều cần thì để ở cha. Thứ chỉ một con cần thì để ở con đó.', vd: 'Trong ví dụ của Microsoft, `ChangeRequest` kế thừa `WorkItem`.', loi: 'Dồn hàm chỉ một lớp con dùng lên lớp cha, làm các con khác mang theo thứ thừa.', src: ['csInh'] },
    { t: '`super`', n: 'Cách lớp con gọi sang lớp cha: gọi hàm khởi tạo, hoặc gọi hàm cùng tên của cha.', dung: 'Trong hàm khởi tạo của lớp con, gọi `super(...)` trước khi dùng `this`.', vd: 'C# dùng từ `base` cho cùng việc này.', loi: 'Quên `super()`: JavaScript báo `ReferenceError`.', src: ['mExt', 'wOvr'] },
    { t: 'Chuỗi nguyên mẫu (prototype chain)', n: 'Đường JavaScript đi để tìm một hàm: đối tượng, lớp của nó, lớp cha, cho tới khi hết.', dung: 'Hàm chạy không như ý thì lần theo đường này xem nó lấy từ đâu.', vd: '`lan.chao` không có trong `PhapSu` nên được tìm thấy ở `NhanVat`.', loi: 'Nghĩ hàm được chép sang lớp con. Nó vẫn chỉ có một bản ở lớp cha.', src: ['mProto'] },
  ],
  vanDe: [
    'Game có chiến binh, pháp sư, cung thủ. Cả ba đều có tên, máu, biết chào. Chép đoạn đó ba lần thì khi sửa phải nhớ sửa cả ba.',
    'Kế thừa để phần chung ở **một lớp cha**. Lớp con chỉ viết phần khác.',
  ],
  file: 'ke-thua.js', ma: m,
  buoc: [
    ['con', 'Khai báo lớp con. Mũi tên hướng lên: `PhapSu` kế thừa `NhanVat`.', doc('kế thừa', [cha(), con({ tone: 'xet' })])],
    ['tao', 'Tạo một `PhapSu`. Đối tượng còn trống.', doc('tìm tiếp ở', [cha(), con(), lan({}, { tone: 'xet' })])],
    ['super', 'Việc đầu tiên trong hàm khởi tạo: nhờ lớp cha làm phần chung.', doc('tìm tiếp ở', [cha({ tone: 'chon' }), con({ tone: 'xet' }), lan({})])],
    ['cha', 'Hàm khởi tạo của cha đặt tên. `this` vẫn là đối tượng `lan`.', doc('tìm tiếp ở', [cha({ tone: 'chon' }), con(), lan({ ten: 'Lan' }, { moi: ['ten'] })])],
    ['phep', 'Quay về lớp con, đặt phần riêng.', doc('tìm tiếp ở', [cha(), con({ tone: 'chon' }), lan(du, { moi: ['phep'] })])],
    ['goi1', 'Gọi `niem()`. Lớp `PhapSu` có hàm này, dừng tìm.', doc('tìm tiếp ở', [cha(), con({ tone: 'chon', moi: ['niem()'] }), lan(du, { tone: 'xet' })])],
    ['niem', 'Chạy hàm, đọc `ten` và `phep` của `lan`.', null, 'Lan niệm Cầu lửa'],
    ['goi2', 'Gọi `chao()`. `PhapSu` không có, đi lên lớp cha.', doc('tìm tiếp ở', [cha(), con({ tone: 'bo' }), lan(du, { tone: 'xet' })])],
    ['chao', 'Tìm thấy ở `NhanVat`. Hàm của cha chạy với dữ liệu của `lan`.', doc('tìm tiếp ở', [cha({ tone: 'chon', moi: ['chao()'] }), con({ tone: 'bo' }), lan(du, { tone: 'xet' })]), 'Tôi là Lan'],
    ['la', 'Đi từ `lan` lên có gặp `NhanVat` không? Có.', doc('tìm tiếp ở', [cha({ tone: 'xong' }), con(), lan(du)]), 'true'],
  ],
  yTuong: ['Phần chung ở lớp **cha**, phần riêng ở lớp **con**.', '`extends` để nối, `super` để nhờ cha.', 'Gọi hàm thì tìm từ lớp con đi lên.', 'Chỉ kế thừa khi câu “con **là một** cha” nghe đúng.'],
  hoi: ['Cặp nào kế thừa hợp lý?', 'Mèo kế thừa Động vật', ['Động cơ kế thừa Xe', 'Giỏ hàng kế thừa Mảng', 'Khách hàng kế thừa Đơn hàng'], 'Mèo là một động vật. Xe **có** động cơ, giỏ hàng **có** danh sách, khách hàng **có** đơn hàng: đó là chứa nhau, không phải kế thừa.'],
  nen: 'Các lớp thật sự cùng loại, có phần chung ổn định, và cây kế thừa chỉ một hai tầng.',
  khong: 'Chỉ muốn dùng lại vài hàm, hoặc thứ đó cần nhiều khả năng ghép lại. Khi đó dùng hợp thành.',
  that: [
    ['Godot', 'Mọi thứ trong cảnh kế thừa từ `Node`. Script của bạn mở rộng một lớp có sẵn'],
    ['C#', 'Mọi lớp đều kế thừa `System.Object`, nên cái gì cũng có `ToString()`'],
    ['JavaScript', '`class LoiMang extends Error` để tạo loại lỗi riêng mà vẫn dùng được như lỗi thường'],
  ],
  java: { n: 'Main.java', p: 'Java dùng cùng hai từ `extends` và `super`. Một lớp chỉ được kế thừa **một** lớp cha. Thêm `final` trước lớp là cấm kế thừa tiếp, C# gọi là `sealed`.', l: `
class NhanVat {
    protected final String ten;
    NhanVat(String ten) { this.ten = ten; }
    void chao() { System.out.println("Tôi là " + ten); }
}

final class PhapSu extends NhanVat {
    private final String phep;
    PhapSu(String ten, String phep) {
        super(ten);
        this.phep = phep;
    }
    void niem() { System.out.println(ten + " niệm " + phep); }
}

public class Main {
    public static void main(String[] args) {
        PhapSu lan = new PhapSu("Lan", "Cầu lửa");
        lan.niem();
        lan.chao();
        System.out.println(lan instanceof NhanVat);
    }
}` },
  sau: [
    { k: 'h', t: 'Bài toán kim cương' },
    { k: 'p', t: 'Lớp D kế thừa cả B và C, mà B và C cùng kế thừa A. Cả B và C đều viết lại hàm `chay()`. Gọi `d.chay()` thì chạy bản nào? Đây là **bài toán kim cương**.' },
    { k: 'bang', head: ['Ngôn ngữ', 'Xử lý thế nào'], rows: [['Java, C#', 'Chỉ cho kế thừa một lớp. Muốn nhiều khả năng thì dùng interface'], ['Python', 'Cho kế thừa nhiều lớp, và có thứ tự tìm rõ ràng (MRO): D, B, C, A'], ['C++', 'Cho kế thừa nhiều lớp. Muốn chỉ có một bản A thì dùng kế thừa ảo'], ['JavaScript', 'Chỉ một lớp cha. Có thể trộn thêm hàm bằng mixin']] },
    { k: 'h', t: 'Lớp cha dễ vỡ' },
    { k: 'p', t: 'Lớp con phụ thuộc cách lớp cha làm việc bên trong. Ví dụ lớp con đếm số món thêm vào, và ghi đè cả `them()` lẫn `themNhieu()`. Nếu `themNhieu()` của cha lại gọi `them()`, mỗi món bị đếm hai lần. Đổi lớp cha một chút là lớp con sai mà không ai động tới nó.' },
    { k: 'ma', n: 'dem-hai-lan.js', l: ['class Tui {', '  mon = [];', '  them(x) { this.mon.push(x); }', '  themNhieu(ds) { for (const x of ds) this.them(x); }', '}', 'class TuiDem extends Tui {', '  dem = 0;', '  them(x) { this.dem++; super.them(x); }', '  themNhieu(ds) { this.dem += ds.length; super.themNhieu(ds); }', '}', 'const t = new TuiDem();', 't.themNhieu(["a", "b", "c"]);', 'console.log(t.dem);   // 6, không phải 3'] },
  ],
  phongVan: [
    ['Kế thừa là gì, khi nào không nên dùng?', 'Là lớp con nhận lại dữ liệu và hàm của lớp cha. Không nên dùng khi quan hệ không phải “là một”, hoặc khi chỉ muốn dùng lại vài hàm. Lúc đó hợp thành linh hoạt hơn.'],
    ['Vì sao Java không cho kế thừa nhiều lớp?', 'Để tránh bài toán kim cương: hai lớp cha cùng có một hàm thì không biết lấy bản nào. Java cho cài đặt nhiều interface. Từ Java 8, interface có hàm mặc định, và nếu hai bản xung đột thì lớp phải tự viết lại.'],
    ['Hàm khởi tạo của cha và con, cái nào chạy trước?', 'Của cha chạy trước, để phần chung sẵn sàng rồi lớp con mới dùng.'],
    ['Hàm khởi tạo có được kế thừa không?', 'Trong Java và C# thì không. Lớp con phải có hàm khởi tạo riêng và gọi sang của cha.'],
  ],
  loi: ['Quên gọi `super()` hoặc dùng `this` trước nó.', 'Cây kế thừa bốn năm tầng, sửa một lớp là vỡ cả dãy.', 'Kế thừa khi quan hệ là “có” chứ không phải “là”.'],
  lam: ['Viết lớp `CungThu` kế thừa `NhanVat`, thêm số mũi tên và hàm `ban()`.', 'Chạy `dem-hai-lan.js`, giải thích vì sao ra 6, rồi sửa cho đúng.'],
  dap: { h: 'Đáp án câu đếm hai lần', l: ['// themNhieu() của cha gọi lại them() của con, nên đếm thêm lần nữa.', '// Sửa: chỉ đếm ở them(), bỏ hẳn themNhieu() ở lớp con.', 'class TuiDem extends Tui {', '  dem = 0;', '  them(x) { this.dem++; super.them(x); }', '}', '// t.dem bây giờ là 3'] },
  nho: ['Kế thừa khi câu “con là một cha” đúng.', '`super(...)` trước, `this` sau.', 'Hàm được tìm từ con lên cha.', 'Java, C#, JavaScript chỉ có một lớp cha.', 'Cây kế thừa càng thấp càng tốt.'],
  notes: [
    { h: 'Phép thử “là một”', tag: 'Quy tắc', p: 'Mèo là một động vật: kế thừa được. Xe là một động cơ: sai, xe **có** động cơ.' },
    { h: '`super` làm gì?', tag: 'Cú pháp', p: 'Gọi hàm khởi tạo hoặc hàm cùng tên của lớp cha.' },
    { h: 'Bài toán kim cương', tag: 'Phỏng vấn', p: 'Hai lớp cha cùng có một hàm, lớp con không biết lấy bản nào. Java và C# tránh bằng cách chỉ cho một lớp cha.' },
  ],
  src: ['csInh', 'gInh', 'mExt', 'mProto', 'wMulti', 'gdCls'],
  ex: [
    m.dien('con', 'extends', ['implements', 'super', 'static'], '`extends` nối lớp con với lớp cha.'),
    m.dien('super', 'super', ['this', 'NhanVat', 'new'], 'Gọi hàm khởi tạo của lớp cha.'),
    m.dien('phep', 'this.phep', ['super.phep', 'NhanVat.phep', 'static phep'], 'Phần riêng cất vào chính đối tượng.'),
    m.dien('la', 'instanceof', ['extends', '===', 'typeof'], '`instanceof` hỏi có thuộc lớp đó hay lớp con của nó không.'),
    m.hoiDong('goi2', ['goi1', 'tao', 'super'], 'Không có ở lớp con thì đi lên lớp cha.'),
    m.hoiDong('super', ['phep', 'cha', 'con'], 'Phần chung phải xong trước.'),
    { t: 'order', q: 'Xếp thứ tự khi chạy `new PhapSu("Lan", "Cầu lửa")`:', items: ['Vào hàm khởi tạo của PhapSu', 'Gọi super, hàm khởi tạo của NhanVat đặt tên', 'Quay về, đặt phép', 'Trả đối tượng về'], e: 'Cha xong trước, con thêm sau.' },
    chon('Quên gọi `super()` trong hàm khởi tạo của lớp con thì sao?', 'JavaScript báo lỗi khi tạo đối tượng', ['Chạy bình thường', 'Tên thành chuỗi rỗng', 'Lớp cha bị xóa'], '`this` chưa sẵn sàng khi lớp cha chưa chạy.'),
    chon('`Xe` và `DongCo` nên quan hệ thế nào?', 'Xe chứa một động cơ', ['Xe kế thừa động cơ', 'Động cơ kế thừa xe', 'Cả hai kế thừa nhau'], 'Xe **có** động cơ, không phải **là** động cơ.'),
    chon('Lớp con không có hàm được gọi. JavaScript làm gì?', 'Tìm tiếp ở lớp cha', ['Báo lỗi ngay', 'Trả về 0', 'Tự tạo hàm rỗng'], 'Đi hết chuỗi nguyên mẫu mà không thấy thì mới báo lỗi.'),
    chon('Bài toán kim cương xảy ra khi nào?', 'Một lớp có hai lớp cha cùng viết lại một hàm', ['Lớp có quá nhiều trường', 'Gọi `super` hai lần', 'Đặt tên lớp trùng nhau'], 'Không rõ nên lấy bản của cha nào.'),
  ],
});
