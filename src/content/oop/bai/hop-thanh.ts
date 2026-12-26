// Hợp thành thay vì kế thừa.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('hop-thanh.js', `
class Ve {
  chay(vat) { console.log('vẽ ' + vat.ten); } @ve
}
class VaCham {
  chay(vat) { console.log(vat.ten + ' chặn đường'); } @va
}
class Vat {
  constructor(ten, phan) {
    this.ten = ten;
    this.phan = phan; @giu
  }
  capNhat() {
    for (const p of this.phan) p.chay(this); @nho
  }
}
const bui = new Vat('bụi cây', [new Ve()]); @bui
const vung = new Vat('vùng cấm', [new VaCham()]); @vung
const da = new Vat('tảng đá', [new Ve(), new VaCham()]); @da
bui.capNhat(); @c1
vung.capNhat(); @c2
da.capNhat(); @c3
bui.phan.push(new VaCham()); @them
bui.capNhat(); @c4`, {
  ve: 'Một phần chỉ lo việc vẽ.',
  va: 'Một phần chỉ lo việc va chạm.',
  giu: 'Vật **có** một danh sách các phần. Đây là hợp thành.',
  nho: 'Vật không tự làm gì, nó nhờ từng phần làm.',
  bui: 'Bụi cây: thấy được, đi xuyên qua được.',
  vung: 'Vùng cấm: không thấy, nhưng chặn đường.',
  da: 'Tảng đá: có cả hai. Không cần lớp mới.',
  c1: 'Cập nhật bụi cây.',
  c2: 'Cập nhật vùng cấm.',
  c3: 'Cập nhật tảng đá.',
  them: 'Gắn thêm khả năng **lúc đang chạy**. Kế thừa không làm được việc này.',
  c4: 'Bụi cây giờ cũng chặn đường.',
});
const bui = (co = false, o = {}) => vat('bụi cây', 'Vat', { Ve: 'có', VaCham: co ? 'có' : '–' }, o);
const vung = (o = {}) => vat('vùng cấm', 'Vat', { Ve: '–', VaCham: 'có' }, o);
const da = (o = {}) => vat('tảng đá', 'Vat', { Ve: 'có', VaCham: 'có' }, o);

export default baiOop({
  intro: 'Muốn có xe cứu hỏa, bạn không “lai” xe tải với vòi nước. Bạn lấy xe tải rồi **gắn** vòi nước lên. Trong code cũng vậy: gắn các phần vào thường dễ hơn lai các lớp.',
  tu: [
    { t: 'Hợp thành (composition)', n: 'Đối tượng này chứa đối tượng khác và nhờ nó làm việc. Đọc là “**có một**”.', dung: 'Câu “là một” nghe gượng thì chuyển sang “có một”.', vd: 'Theo sách Game Programming Patterns, lớp `GameObject` của Unity được thiết kế xoay quanh các component gắn vào.', loi: 'Tách vụn tới mức một việc nhỏ phải đi qua sáu đối tượng.', src: ['wCoi', 'gppComp'] },
    { t: 'Chứa lỏng (aggregation)', n: 'Có, nhưng không sở hữu. Cái chứa mất đi thì cái được chứa vẫn còn.', dung: 'Hỏi: “xóa cái chứa thì phần bên trong có nên mất theo không?”', vd: 'Một khoa có các giáo sư. Khoa đóng cửa, giáo sư vẫn còn đó, và có thể dạy ở khoa khác.', loi: 'Xóa đội bóng rồi xóa luôn cầu thủ.', src: ['wComp'] },
    { t: 'Chứa chặt (composition trong UML)', n: 'Sở hữu hẳn. Cái chứa mất thì phần bên trong mất theo.', dung: 'Tạo và hủy các phần ngay trong đối tượng chứa.', vd: 'Trường đại học có các khoa. Trường đóng cửa thì các khoa không còn.', loi: 'Tranh cãi chặt hay lỏng mà quên việc chính là code ai chịu trách nhiệm xóa.', src: ['wComp'] },
    { t: 'Ủy thác (delegation, forwarding)', n: 'Nhận lời gọi rồi chuyển cho phần bên trong làm.', dung: 'Viết hàm mỏng: `chay() { this.dongCo.chay(); }`.', vd: 'Theo Wikipedia, phải viết các hàm chuyển tiếp này là nhược điểm chính của hợp thành.', loi: 'Mở cả phần bên trong ra cho người ngoài dùng thẳng.', src: ['wCoi'] },
  ],
  vanDe: [
    'Sách Game Programming Patterns kể đúng chuyện này. Game có **vật trang trí** (vẽ được, không chạm), **vùng** (chạm được, không vẽ), và **đạo cụ** (cả hai). Dùng kế thừa: `DaoCu` phải kế thừa cả hai lớp kia. Mà mỗi lớp chỉ có một cha.',
    'Chọn cha nào thì cũng phải chép phần còn lại. Dồn hết lên lớp gốc thì vùng vô hình lại mang theo dữ liệu hình ảnh không dùng tới.',
  ],
  file: 'hop-thanh.js', ma: m,
  buoc: [
    ['bui', 'Bụi cây chỉ gắn phần vẽ.', [bui(false, { tone: 'xet' })]],
    ['vung', 'Vùng cấm chỉ gắn phần va chạm.', [bui(), vung({ tone: 'xet' })]],
    ['da', 'Tảng đá gắn cả hai. Cùng một lớp `Vat`, chỉ khác các phần gắn vào.', [bui(), vung(), da({ tone: 'xet' })]],
    ['c1', 'Cập nhật bụi cây.', [bui(false, { tone: 'chon', moi: ['Ve'] }), vung(), da()]],
    ['ve', 'Nó chỉ có một phần, nên chỉ vẽ.', null, 'vẽ bụi cây'],
    ['c2', 'Cập nhật vùng cấm.', [bui(), vung({ tone: 'chon', moi: ['VaCham'] }), da()]],
    ['va', 'Chỉ va chạm, không vẽ.', null, 'vùng cấm chặn đường'],
    ['c3', 'Cập nhật tảng đá.', [bui(), vung(), da({ tone: 'chon', moi: ['Ve', 'VaCham'] })]],
    ['nho', 'Đi qua từng phần: vẽ, rồi va chạm.', null, ['vẽ tảng đá', 'tảng đá chặn đường']],
    ['them', 'Bụi cây hóa đá giữa màn chơi: gắn thêm một phần.', [bui(true, { tone: 'xet', moi: ['VaCham'] }), vung(), da()]],
    ['c4', 'Không đổi lớp, không tạo lại đối tượng, bụi cây có thêm khả năng mới.', [bui(true, { tone: 'xong' }), vung(), da()], ['vẽ bụi cây', 'bụi cây chặn đường']],
  ],
  yTuong: ['Tách mỗi khả năng thành một **phần** nhỏ.', 'Đối tượng **có** các phần, và nhờ chúng làm việc.', 'Ghép các phần khác nhau thì ra loại mới, không cần lớp mới.', 'Đổi được cả lúc đang chạy.'],
  hoi: ['Có 3 khả năng độc lập (vẽ, va chạm, phát tiếng). Nếu mỗi tổ hợp là một lớp thì cần tối đa mấy lớp?', '8', ['3', '6', '4'], 'Mỗi khả năng có hoặc không: 2 × 2 × 2 = 8. Dùng hợp thành thì chỉ cần 3 phần và 1 lớp.'],
  nen: 'Các khả năng ghép tự do với nhau, hoặc cần đổi lúc đang chạy. Đây nên là lựa chọn đầu tiên.',
  khong: 'Quan hệ “là một” rõ ràng, ổn định, lớp con dùng gần hết của lớp cha. Khi đó kế thừa ngắn gọn hơn.',
  that: [
    ['Unity', 'Một `GameObject` gần như trống, khả năng đến từ các component gắn vào'],
    ['React', 'Tài liệu React khuyên dùng hợp thành. Ở Facebook, với hàng nghìn component, họ chưa thấy trường hợp nào nên dùng kế thừa giữa các component'],
    ['Cuốn Design Patterns (1994)', 'Một trong hai nguyên tắc của sách: ưu tiên hợp thành hơn kế thừa lớp'],
  ],
  java: { n: 'Main.java', p: 'Trong Java, các phần chung một interface. `Vat` chỉ biết interface đó.', l: `
import java.util.ArrayList;
import java.util.List;

interface Phan { void chay(Vat v); }

class Ve implements Phan {
    public void chay(Vat v) { System.out.println("vẽ " + v.ten); }
}
class VaCham implements Phan {
    public void chay(Vat v) { System.out.println(v.ten + " chặn đường"); }
}

class Vat {
    final String ten;
    private final List<Phan> phan = new ArrayList<>();
    Vat(String ten, Phan... ds) { this.ten = ten; phan.addAll(List.of(ds)); }
    void gan(Phan p) { phan.add(p); }
    void capNhat() { for (Phan p : phan) p.chay(this); }
}

public class Main {
    public static void main(String[] args) {
        Vat bui = new Vat("bụi cây", new Ve());
        new Vat("tảng đá", new Ve(), new VaCham()).capNhat();
        bui.gan(new VaCham());
        bui.capNhat();
    }
}` },
  sau: [
    { k: 'h', t: 'Cái giá của hợp thành' },
    { k: 'list', items: ['Phải viết hàm chuyển tiếp cho những gì muốn mở ra ngoài.', 'Các phần cần nói chuyện với nhau: phần vẽ cần biết phần di chuyển đang ở đâu. Thường để dữ liệu chung, như vị trí, ở đối tượng chứa.', 'Nhiều đối tượng nhỏ hơn, lúc đầu khó nhìn toàn cảnh.'] },
    { k: 'h', t: 'Mixin: trộn thêm hàm' },
    { k: 'p', t: 'JavaScript còn cách đứng giữa: hàm nhận một lớp và trả về lớp có thêm khả năng. Dùng ít thôi, vì trộn nhiều thì khó biết hàm từ đâu ra.' },
    { k: 'ma', n: 'mixin.js', l: ['const BietBay = Goc => class extends Goc {', '  bay() { console.log(this.ten + " bay"); }', '};', 'class Chim extends BietBay(Vat) {}', 'new Chim("sẻ", []).bay();   // sẻ bay'] },
    { k: 'h', t: 'Cách quyết định nhanh' },
    { k: 'p', t: 'Gợi ý do bài tự tổng hợp, không có nguồn:' },
    { k: 'list', num: true, items: ['Đọc “A là một B”. Gượng thì dùng hợp thành.', 'A có dùng **gần hết** hàm của B không? Không thì dùng hợp thành.', 'Sau này có đổi được lúc chạy không? Có thì dùng hợp thành.', 'Qua cả ba câu thì kế thừa được, giữ một hai tầng.'] },
  ],
  phongVan: [
    ['Vì sao ưu tiên hợp thành hơn kế thừa?', 'Linh hoạt hơn: ghép và đổi được lúc chạy, không bị giới hạn một lớp cha, không vỡ khi lớp cha đổi. Nhưng kế thừa vẫn hợp khi quan hệ “là một” rõ ràng.'],
    ['Aggregation khác composition thế nào?', 'Cả hai là “có một”. Composition thì sở hữu, cái chứa mất thì phần bên trong mất theo, như trường và khoa. Aggregation thì không, như khoa và giáo sư.'],
    ['Cho ví dụ kế thừa bị lạm dụng.', 'Ngăn xếp kế thừa danh sách: người dùng chèn được vào giữa, phá luật vào sau ra trước. Đúng ra ngăn xếp nên **chứa** một danh sách và chỉ mở `push`, `pop`.'],
  ],
  loi: ['Tạo một lớp cho mỗi tổ hợp khả năng.', 'Các phần gọi thẳng vào ruột của nhau.', 'Tách quá vụn khi chỉ có một loại vật.'],
  lam: ['Thêm phần `PhatTieng`, gắn cho bụi cây để nó kêu xào xạc.', 'Viết lớp `NganXep` chứa một mảng, chỉ mở `push`, `pop`, `rong`.'],
  dap: { h: 'Đáp án NganXep', l: ['class NganXep {', '  #ds = [];', '  push(x) { this.#ds.push(x); }', '  pop() { return this.#ds.pop(); }', '  get rong() { return this.#ds.length === 0; }', '}', '// Không ai chèn vào giữa được, vì mảng nằm bên trong.'] },
  nho: ['Kế thừa: “là một”. Hợp thành: “có một”.', 'Ghép phần nhỏ thay vì tạo lớp cho mỗi tổ hợp.', 'Hợp thành đổi được lúc chạy.', 'Unity và React đều đi theo hướng này.', 'Kế thừa vẫn tốt khi thật sự là một loại.'],
  notes: [
    { h: 'Là một hay có một?', tag: 'Quy tắc', p: 'Mèo **là** động vật: kế thừa. Xe **có** động cơ: hợp thành.' },
    { h: 'Bùng nổ số lớp', tag: 'Dấu hiệu', p: '3 khả năng bật tắt là 8 tổ hợp. Đừng viết 8 lớp.' },
    { h: 'Chặt và lỏng', tag: 'Phỏng vấn', p: 'Chặt: trường và khoa, mất cùng nhau. Lỏng: khoa và giáo sư, vẫn còn.' },
  ],
  src: ['gppComp', 'wCoi', 'wComp', 'react', 'wGof', 'gMixin'],
  ex: [
    m.dien('nho', 'p.chay(this)', ['this.chay(p)', 'p.capNhat()', 'super.chay()'], 'Nhờ từng phần làm, và đưa chính vật cho nó biết đang lo cho ai.'),
    m.dien('da', 'new Ve(), new VaCham()', ['new Ve()', 'new VaCham()', 'new Vat()'], 'Tảng đá vừa thấy được vừa chặn đường.'),
    m.dien('them', 'push', ['pop', 'extends', 'capNhat'], 'Gắn thêm một phần vào danh sách.'),
    m.hoiDong('giu', ['nho', 'them', 've'], 'Chữ “có” trong “có một” nằm ở đây.'),
    m.hoiDong('them', ['da', 'c1', 'va'], 'Lợi thế lớn so với kế thừa.'),
    { t: 'order', q: 'Xếp thứ tự chuyển từ kế thừa sang hợp thành:', items: ['Liệt kê các khả năng của những lớp hiện có', 'Tách mỗi khả năng thành một phần', 'Cho đối tượng giữ danh sách phần', 'Tạo từng loại bằng cách ghép phần'], e: 'Bắt đầu từ khả năng, không bắt đầu từ cây lớp.' },
    chon('Quan hệ nào là “có một”?', 'Điện thoại và pin', ['Mèo và động vật', 'Hình vuông và hình', 'Xe tải và xe'], 'Điện thoại có pin, không phải là pin.'),
    chon('Xóa đội bóng thì cầu thủ vẫn còn. Đây là gì?', 'Chứa lỏng (aggregation)', ['Chứa chặt (composition)', 'Kế thừa', 'Ghi đè'], 'Cầu thủ tồn tại độc lập với đội.'),
    chon('Ngăn xếp kế thừa danh sách có vấn đề gì?', 'Người dùng chèn được vào giữa', ['Không lưu được dữ liệu', 'Chạy chậm gấp đôi', 'Không tạo được đối tượng'], 'Lớp con mở luôn mọi hàm của lớp cha.'),
    chon('4 khả năng bật tắt độc lập có bao nhiêu tổ hợp?', '16', ['4', '8', '12'], '2 mũ 4.'),
    chon('Khi nào kế thừa hợp hơn?', 'Lớp con thật sự là một loại của cha và dùng gần hết hàm của cha', ['Chỉ cần dùng lại một hàm', 'Cần đổi khả năng lúc chạy', 'Cần ghép tự do nhiều khả năng'], 'Ba trường hợp kia đều nên dùng hợp thành.'),
  ],
});
