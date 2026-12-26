// Trừu tượng.
import { baiOop, chon, doc, ma, vat } from '../dung-bai';

const m = ma('truu-tuong.js', `
class XuatFile {
  constructor() {
    if (new.target === XuatFile) throw new Error('Lớp trừu tượng'); @cam
  }
  xuat(hang) {
    const dong = hang.map(h => this.dong(h)); @buoc1
    console.log(this.dau() + dong.join('/')); @buoc2
  }
  dau() { return ''; } @macdinh
  dong(h) { throw new Error('Lớp con phải viết dong()'); }
}
class XuatCsv extends XuatFile {
  dau() { return 'ten,gia/'; } @dau
  dong(h) { return h.ten + ',' + h.gia; } @dong
}
const hang = [{ ten: 'Bút', gia: 5 }, { ten: 'Vở', gia: 9 }];
new XuatCsv().xuat(hang); @goi
try {
  new XuatFile(); @thu
} catch (e) {
  console.log(e.message); @loi
}`, {
  cam: '`new.target` là lớp đứng sau chữ `new`. Nếu ai đó tạo thẳng lớp này thì từ chối.',
  buoc1: 'Khung chung: đổi từng món thành một dòng. Đổi thế nào thì hỏi lớp con.',
  buoc2: 'Khung chung: ghép phần đầu với các dòng. (`/` thay cho xuống dòng để dễ nhìn.)',
  macdinh: 'Phần có sẵn cách làm mặc định. Lớp con muốn thì viết lại.',
  dau: 'CSV có dòng tiêu đề.',
  dong: 'Cách viết một dòng của riêng CSV.',
  goi: 'Gọi `xuat()` của lớp cha, nhưng trên đối tượng của lớp con.',
  thu: 'Thử tạo thẳng lớp trừu tượng.',
  loi: 'Bị chặn, in lời báo lỗi.',
});
const cha = (o = {}) => vat('XuatFile', 'lớp trừu tượng', { 'xuat()': 'có sẵn', 'dau()': 'mặc định', 'dong()': 'để trống' }, o);
const con = (o = {}) => vat('XuatCsv', 'lớp con', { 'dau()': 'viết lại', 'dong()': 'đã điền' }, o);

export default baiOop({
  intro: 'Lái xe chỉ cần vô lăng, ga, phanh. Không cần biết xăng cháy ra sao. Mẫu đơn xin việc thì có sẵn khung, chỉ chừa chỗ trống để điền. Trừu tượng là hai ý đó: giấu chi tiết, và để sẵn chỗ trống.',
  tu: [
    { t: 'Trừu tượng (abstraction)', n: 'Chỉ đưa ra điều người dùng cần biết, giấu cách làm bên trong.', dung: 'Hỏi: “người gọi cần biết ít nhất là gì?” rồi chỉ đưa ra chừng đó.', vd: 'Theo MDN, nhờ vậy có thể thay đổi bên trong một lớp mà không ảnh hưởng người dùng nó.', loi: 'Đặt ra lớp trừu tượng khi mới có đúng một cách làm.', src: ['gAbs'] },
    { t: 'Lớp trừu tượng (abstract class)', n: 'Lớp chưa hoàn chỉnh, không tạo đối tượng thẳng từ nó được. Lớp con phải điền nốt.', dung: 'Dùng khi các lớp con chung một phần code, chỉ khác vài bước.', vd: 'Trong C#, lớp `abstract` không `new` được, chỉ dùng qua lớp con.', loi: 'Lớp trừu tượng chỉ toàn hàm trống. Lúc đó interface gọn hơn.', src: ['csInh', 'csAbs'] },
    { t: 'Hàm trừu tượng (abstract method)', n: 'Hàm chỉ có tên và tham số, chưa có phần thân. Lớp con bắt buộc phải viết.', dung: 'Đánh dấu đúng chỗ các lớp con khác nhau.', vd: 'Java và C# báo lỗi ngay lúc biên dịch nếu lớp con quên viết. JavaScript không có, nên phải tự ném lỗi.', loi: 'Để hàm trả về giá trị giả, lớp con quên viết mà không ai biết.', src: ['csInh', 'csAbs'] },
    { t: 'Khung có chỗ trống (template method)', n: 'Lớp cha viết thứ tự các bước, lớp con điền vài bước trong đó.', dung: 'Khi quy trình giống nhau mà chi tiết khác nhau.', vd: 'Trong bài: `xuat()` là khung, `dau()` và `dong()` là chỗ điền.', loi: 'Quá nhiều chỗ trống, đọc lớp con không hiểu quy trình ra sao.', src: ['wGof'] },
  ],
  vanDe: [
    'Cửa hàng cần xuất danh sách hàng ra CSV, rồi ra Markdown, rồi ra JSON. Ba hàm gần giống nhau: đi qua từng món, đổi thành một dòng, ghép lại. Chỉ khác cách viết một dòng.',
    'Ta để **phần giống** ở lớp cha và **chừa chỗ trống** cho phần khác. Lớp cha chưa dùng được một mình, nên gọi là lớp trừu tượng.',
  ],
  file: 'truu-tuong.js', ma: m,
  buoc: [
    ['goi', 'Tạo một `XuatCsv` rồi gọi `xuat()`.', doc('kế thừa', [cha(), con({ tone: 'xet' })])],
    ['cam', '`new.target` là `XuatCsv`, không phải `XuatFile`, nên cho qua.', null],
    ['buoc1', '`xuat()` nằm ở lớp cha. Nó cần đổi từng món thành một dòng, nên gọi `this.dong(h)`.', doc('kế thừa', [cha({ tone: 'chon', moi: ['xuat()'] }), con()])],
    ['dong', '`this` là đối tượng của `XuatCsv`, nên bản của lớp con chạy: **Bút,5**.', doc('kế thừa', [cha(), con({ tone: 'chon', moi: ['dong()'] })])],
    ['dong', 'Món thứ hai: **Vở,9**.', null],
    ['buoc2', 'Quay lại khung của cha, giờ cần phần đầu.', doc('kế thừa', [cha({ tone: 'chon', moi: ['xuat()'] }), con()])],
    ['dau', 'Lớp con đã viết lại `dau()`, nên dùng bản của nó.', doc('kế thừa', [cha(), con({ tone: 'chon', moi: ['dau()'] })]), 'ten,gia/Bút,5/Vở,9'],
    ['thu', 'In kết quả xong, thử tạo thẳng `XuatFile`.', doc('kế thừa', [cha({ tone: 'xet' }), con()])],
    ['cam', 'Lần này `new.target` chính là `XuatFile`. Ném lỗi.', doc('kế thừa', [cha({ tone: 'sai' }), con()])],
    ['loi', 'Bắt lỗi và in ra. Lớp còn chỗ trống thì không tạo đối tượng được.', null, 'Lớp trừu tượng'],
  ],
  yTuong: ['Lớp cha viết **khung** các bước.', 'Bước nào khác nhau thì để **trống** hoặc cho cách làm mặc định.', 'Lớp con **điền** chỗ trống.', 'Không ai được tạo đối tượng từ lớp còn trống.'],
  hoi: ['Muốn thêm kiểu xuất Markdown, cần làm gì?', 'Viết một lớp con với `dau()` và `dong()`', ['Chép lại `xuat()` rồi sửa', 'Sửa lớp XuatFile', 'Sửa lớp XuatCsv'], 'Khung đã có sẵn, chỉ điền phần khác.'],
  nen: 'Nhiều lớp cùng quy trình, chỉ khác một hai bước.',
  khong: 'Mới có một cách làm. Chờ tới khi có cách thứ hai, thứ ba rồi hãy rút ra phần chung.',
  that: [
    ['Godot', 'Engine lo vòng lặp game. Bạn chỉ viết `_ready()` và `_process()`, engine sẽ gọi đúng lúc'],
    ['React (component kiểu lớp)', '`render()` là chỗ bạn điền, React quyết định khi nào gọi'],
    ['C#', 'Từ khóa `abstract` cho lớp chưa hoàn chỉnh, `sealed` cho lớp cấm kế thừa tiếp'],
  ],
  java: { n: 'Main.java', p: 'Java có từ `abstract`. Trình biên dịch lo cả hai việc: cấm `new XuatFile()`, và bắt lớp con phải viết `dong()`. Thêm `final` ở `xuat()` để không ai đổi khung.', l: `
import java.util.List;

record Hang(String ten, int gia) {}

abstract class XuatFile {
    final String xuat(List<Hang> hang) {
        StringBuilder s = new StringBuilder(dau());
        for (Hang h : hang) s.append(dong(h)).append("\\n");
        return s.toString();
    }
    String dau() { return ""; }           // có thể viết lại
    abstract String dong(Hang h);         // bắt buộc phải viết
}

class XuatCsv extends XuatFile {
    @Override String dau() { return "ten,gia\\n"; }
    @Override String dong(Hang h) { return h.ten() + "," + h.gia(); }
}

class XuatMarkdown extends XuatFile {
    @Override String dong(Hang h) { return "- " + h.ten() + ": " + h.gia(); }
}

public class Main {
    public static void main(String[] args) {
        var hang = List.of(new Hang("Bút", 5), new Hang("Vở", 9));
        System.out.print(new XuatCsv().xuat(hang));
        System.out.print(new XuatMarkdown().xuat(hang));
    }
}` },
  sau: [
    { k: 'h', t: 'Lớp trừu tượng hay interface?' },
    { k: 'bang', head: ['', 'Lớp trừu tượng', 'Interface'], rows: [['Trả lời câu hỏi', 'Nó **là** gì', 'Nó **làm được** gì'], ['Có code và dữ liệu chung', 'Có', 'Java, C# cho hàm mặc định, nhưng không giữ dữ liệu của đối tượng'], ['Một lớp nhận được mấy cái', 'Một', 'Nhiều'], ['Dùng khi', 'Các lớp con chung một phần code', 'Các lớp không liên quan cùng làm được một việc']] },
    { k: 'h', t: 'Trừu tượng bị rò rỉ' },
    { k: 'p', t: 'Người gọi phải biết chi tiết bên trong thì lớp che chưa tốt. Ví dụ `xuat()` đòi truyền thêm “dấu phân cách”, trong khi xuất JSON không cần dấu đó. Dấu phân cách là chuyện riêng của CSV, nên nằm trong `XuatCsv`.' },
    { k: 'h', t: 'Đừng trừu tượng quá sớm' },
    { k: 'p', t: 'Tài liệu kiến trúc .NET khuyên: thà để trùng lặp còn hơn gắn chặt vào một sự trừu tượng sai. Hai đoạn code trông giống nhau có thể chỉ tình cờ giống, và sẽ thay đổi theo hai hướng khác nhau.' },
  ],
  phongVan: [
    ['Lớp trừu tượng khác interface thế nào?', 'Lớp trừu tượng giữ được code và dữ liệu chung, nhưng mỗi lớp chỉ kế thừa một. Interface nói một lớp làm được gì, và một lớp nhận được nhiều cái. Có phần chung thì chọn lớp trừu tượng, chỉ cần cam kết khả năng thì chọn interface.'],
    ['Lớp trừu tượng có hàm khởi tạo không?', 'Có. Không gọi thẳng được, nhưng lớp con gọi qua `super()` để đặt dữ liệu chung.'],
    ['Lớp trừu tượng có thể không có hàm trừu tượng nào không?', 'Có. Khi đó nó chỉ có tác dụng cấm tạo đối tượng thẳng từ lớp đó.'],
  ],
  loi: ['Quên viết hàm bắt buộc mà JavaScript không báo cho tới khi chạy.', 'Trừu tượng khi mới có một trường hợp.', 'Bắt người gọi biết chi tiết bên trong.'],
  lam: ['Viết `XuatMarkdown`, mỗi món là `- Bút: 5`.', 'Xóa hàm `dong()` khỏi lớp con rồi chạy, xem lỗi hiện ra lúc nào.'],
  dap: { h: 'Đáp án XuatMarkdown', l: ['class XuatMarkdown extends XuatFile {', '  dong(h) { return "- " + h.ten + ": " + h.gia; }', '}', 'new XuatMarkdown().xuat(hang);   // - Bút: 5/- Vở: 9', '', '// Thiếu dong(): lỗi chỉ hiện lúc gọi xuat().', '// Với Java hoặc TypeScript thì báo ngay lúc biên dịch.'] },
  nho: ['Trừu tượng: chỉ đưa ra điều cần biết.', 'Lớp trừu tượng: có khung, có chỗ trống, không `new` được.', 'Lớp con điền chỗ trống.', 'Có code chung thì lớp trừu tượng, chỉ cam kết khả năng thì interface.', 'Đợi có hai ba trường hợp rồi hãy rút phần chung.'],
  notes: [
    { h: 'Vì sao cấm `new`?', tag: 'Ý tưởng', p: 'Vì lớp còn chỗ trống, tạo ra cũng chưa dùng được.' },
    { h: 'Khung và chỗ trống', tag: 'Mẫu', p: 'Cha giữ thứ tự các bước, con điền bước khác nhau. Tên là template method.' },
    { h: 'Hay interface?', tag: 'So sánh', p: 'Trừu tượng: là gì, có code chung. Interface: làm được gì, nhận được nhiều cái.' },
  ],
  src: ['gAbs', 'csAbs', 'csInh', 'csIf', 'mTarget', 'netPrin', 'wGof'],
  ex: [
    m.dien('cam', 'new.target', ['this', 'super', 'typeof'], '`new.target` cho biết lớp nào đang được tạo.'),
    m.dien('buoc1', 'this.dong', ['super.dong', 'XuatFile.dong', 'hang.dong'], 'Gọi qua `this` để bản của lớp con chạy.'),
    m.dien('dong', 'h.gia', ['hang', 'this.gia', 'h'], 'Một dòng CSV gồm tên và giá.'),
    m.hoiDong('buoc1', ['macdinh', 'thu', 'cam'], 'Cha biết có bước này, con biết làm thế nào.'),
    m.hoiDong('cam', ['dau', 'goi', 'buoc2'], 'JavaScript không có từ `abstract` nên phải tự chặn.'),
    { t: 'order', q: 'Xếp thứ tự rút ra một lớp trừu tượng:', items: ['Viết hai ba lớp cụ thể trước', 'Tìm các bước giống nhau', 'Đưa phần giống lên lớp cha', 'Để trống các bước khác nhau'], e: 'Có ví dụ thật rồi mới biết phần nào chung.' },
    chon('Thứ nào không tạo đối tượng thẳng được?', 'Lớp trừu tượng', ['Lớp con đã viết đủ hàm', 'Lớp thường', 'Lớp có hàm tĩnh'], 'Vì nó còn chỗ trống.'),
    chon('Các lớp con dùng chung nhiều code, chỉ khác một bước. Chọn gì?', 'Lớp trừu tượng', ['Interface', 'Biến toàn cục', 'Chép code ra từng lớp'], 'Phần chung cần chỗ để ở.'),
    chon('Lớp con trong Java quên viết hàm trừu tượng. Khi nào biết?', 'Lúc biên dịch', ['Lúc khách dùng', 'Không bao giờ', 'Khi tắt chương trình'], 'Đó là lợi ích của từ khóa `abstract` so với tự ném lỗi.'),
    chon('App mới có đúng một cách xuất file. Nên làm gì?', 'Viết một lớp hoặc hàm bình thường', ['Tạo lớp trừu tượng để dành', 'Tạo năm interface', 'Viết sẵn mười kiểu xuất'], 'Chưa có trường hợp thứ hai thì chưa biết phần chung là gì.'),
    chon('`xuat()` ở lớp cha gọi `this.dong(h)`. Bản nào chạy?', 'Bản của lớp con', ['Bản của lớp cha', 'Cả hai bản', 'Không bản nào'], '`this` là đối tượng của lớp con, và đây chính là đa hình.'),
  ],
});
