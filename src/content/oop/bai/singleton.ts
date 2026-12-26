// Singleton: chỉ một đối tượng.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('nhat-ky.js', `
class NhatKy {
  static #ban = null;
  dong = [];
  static lay() {
    if (NhatKy.#ban === null) { @hoi
      NhatKy.#ban = new NhatKy(); @tao
    }
    return NhatKy.#ban; @tra
  }
  ghi(chu) {
    this.dong.push(chu); @ghi
  }
}
const a = NhatKy.lay(); @a
a.ghi('mở app'); @ga
const b = NhatKy.lay(); @b
b.ghi('đăng nhập'); @gb
console.log(a === b, a.dong.length); @xem`, {
  hoi: 'Đã có bản nào chưa?',
  tao: 'Chưa có thì tạo, đúng **một lần** trong cả chương trình.',
  tra: 'Lần nào cũng trả về bản đó.',
  ghi: 'Ghi thêm một dòng.',
  a: 'Nơi thứ nhất xin nhật ký.',
  ga: 'Ghi qua biến `a`.',
  b: 'Nơi thứ hai, ở file khác, cũng xin nhật ký.',
  gb: 'Ghi qua biến `b`.',
  xem: 'Hai biến có trỏ cùng một đối tượng không?',
});
const lop = (v: string, o = {}) => vat('NhatKy', 'lớp', { '🔒 #ban': v }, o);
const nk = (n: number, tro: string[], o = {}) => vat('nhật ký', 'đối tượng duy nhất', { dong: `${n} dòng` }, { tro, ...o });

export default baiOop({
  intro: 'Một nước chỉ có một thủ đô. Ai hỏi “thủ đô ở đâu” cũng được chỉ về cùng một chỗ. Singleton làm vậy với đối tượng: cả chương trình chỉ một bản, và ai cũng biết đường tới.',
  tu: [
    { t: 'Mẫu thiết kế (design pattern)', n: 'Cách giải đã được đặt tên cho một vấn đề hay lặp lại khi thiết kế code.', dung: 'Dùng làm từ chung khi bàn với nhau. “Chỗ này dùng Observer” ngắn hơn giải thích cả đoạn.', vd: 'Sách Design Patterns (1994) của bốn tác giả, hay gọi là Gang of Four, liệt kê 23 mẫu thuộc ba nhóm: tạo đối tượng, cấu trúc, hành vi.', loi: 'Tìm chỗ để nhét mẫu vào, thay vì gặp vấn đề rồi mới tìm mẫu.', src: ['wGof'] },
    { t: 'Singleton', n: 'Lớp chỉ có một đối tượng, và có một lối vào chung tới đối tượng đó.', dung: 'Dành cho thứ mà có hai bản là **sai**.', vd: 'Godot có Autoload: đặt một scene luôn được nạp và gọi được từ mọi nơi. Tài liệu Godot nói rõ nó chưa phải singleton đúng nghĩa, vì vẫn tạo thêm bản khác được.', loi: 'Dùng chỉ vì lười truyền tham số.', src: ['wSing', 'gppSing', 'gdAuto'] },
    { t: 'Tạo khi cần (lazy initialization)', n: 'Đợi tới lần dùng đầu tiên mới tạo đối tượng.', dung: 'Tiết kiệm nếu có thể không dùng tới.', vd: 'Game Programming Patterns cảnh báo: nếu hệ thống âm thanh mất vài trăm mili giây để khởi tạo và bị tạo giữa trận đấu, người chơi sẽ thấy giật.', loi: 'Tạo khi cần trong chương trình nhiều luồng mà không khóa, có lúc ra hai bản.', src: ['gppSing', 'wSing'] },
  ],
  vanDe: [
    'Hai phần của app cùng ghi vào một file nhật ký. Mỗi phần tự `new NhatKy()` thì có hai đối tượng cùng mở một file, dòng của người này đè lên dòng của người kia.',
    'Singleton bảo đảm **chỉ có một bản**. Đây là mẫu dễ nhất, và cũng là mẫu **bị dùng sai nhiều nhất**, nên nửa bài này nói về lúc không nên dùng.',
  ],
  file: 'nhat-ky.js', ma: m,
  buoc: [
    ['a', 'Nơi thứ nhất xin nhật ký.', [lop('null')]],
    ['hoi', '`#ban` đang là `null`: chưa có bản nào.', [lop('null', { tone: 'xet' })]],
    ['tao', 'Tạo bản đầu tiên, cất vào ô chung của lớp.', [lop('→ nhật ký', { moi: ['🔒 #ban'], tone: 'chon' }), nk(0, [])]],
    ['tra', 'Trả bản đó ra.', [lop('→ nhật ký'), nk(0, ['a'])]],
    ['ga', 'Ghi qua `a`.', null],
    ['ghi', 'Một dòng.', [lop('→ nhật ký'), nk(1, ['a'], { tone: 'chon', moi: ['dong'] })]],
    ['b', 'Nơi thứ hai cũng xin.', null],
    ['hoi', 'Lần này đã có. **Bỏ qua** việc tạo.', [lop('→ nhật ký', { tone: 'xet' }), nk(1, ['a'])]],
    ['tra', 'Trả về đúng bản cũ. Hai tên, một đối tượng.', [lop('→ nhật ký'), nk(1, ['a', 'b'], { tone: 'xet' })]],
    ['gb', 'Ghi qua `b`.', null],
    ['ghi', 'Dòng thứ hai vào cùng chỗ.', [lop('→ nhật ký'), nk(2, ['a', 'b'], { tone: 'chon', moi: ['dong'] })]],
    ['xem', 'Cùng một đối tượng, đủ hai dòng.', [lop('→ nhật ký'), nk(2, ['a', 'b'], { tone: 'xong' })], 'true 2'],
  ],
  yTuong: ['Lớp tự giữ bản duy nhất trong ô tĩnh riêng tư.', 'Hàm tĩnh `lay()` tạo nếu chưa có, rồi trả về.', 'Mọi nơi đều nhận cùng một đối tượng.', 'Hai lời hứa khác nhau: **chỉ một bản** và **ai cũng với tới**. Thường bạn chỉ cần lời hứa đầu.'],
  hoi: ['Lý do nào đủ tốt để dùng Singleton?', 'Có hai bản thì chương trình chạy sai', ['Đỡ phải truyền tham số', 'Lớp có tên Manager', 'Để code trông chuyên nghiệp'], 'Lười truyền tham số thì cái giá là biến toàn cục.'],
  nen: 'Thứ thật sự chỉ được có một: hàng đợi ghi vào một file, một thiết bị phần cứng.',
  khong: 'Dữ liệu người dùng, giỏ hàng, trạng thái màn chơi. “Hiện giờ chỉ có một” không có nghĩa là mãi mãi một: thêm chế độ hai người chơi là phải gỡ hết.',
  that: [
    ['Godot Autoload', 'Giữ điểm, túi đồ khi chuyển màn. Tài liệu cũng khuyên cân nhắc cách khác trước khi dùng'],
    ['.NET', 'Đăng ký dịch vụ kiểu singleton: bộ chứa DI giữ một bản, còn lớp vẫn là lớp thường'],
    ['Module JavaScript', 'Một file module chỉ chạy một lần, nên `export const nhatKy = new NhatKy()` là đủ, không cần lớp đặc biệt'],
  ],
  java: { n: 'Main.java', p: 'Đặt hàm khởi tạo là `private` để bên ngoài không `new` được. Tạo sẵn ngay khi nạp lớp thì không lo hai luồng cùng tạo.', l: `
import java.util.ArrayList;
import java.util.List;

final class NhatKy {
    private static final NhatKy BAN = new NhatKy();   // JVM bảo đảm chỉ chạy một lần
    private final List<String> dong = new ArrayList<>();

    private NhatKy() {}
    static NhatKy lay() { return BAN; }

    synchronized void ghi(String chu) { dong.add(chu); }
    synchronized int soDong() { return dong.size(); }
}

public class Main {
    public static void main(String[] args) {
        NhatKy a = NhatKy.lay(), b = NhatKy.lay();
        a.ghi("mở app");
        b.ghi("đăng nhập");
        System.out.println((a == b) + " " + a.soDong());   // true 2
        // new NhatKy();  → lỗi biên dịch: constructor private
    }
}` },
  sau: [
    { k: 'h', t: 'Vì sao nhiều người chê Singleton?' },
    { k: 'list', items: ['Nó là **biến toàn cục** mặc áo đẹp: chỗ nào cũng sửa được, lỗi khó lần.', 'Nó **giấu phụ thuộc**: nhìn hàm khởi tạo không biết lớp đang dùng nhật ký.', 'Nó làm **test dính nhau**: test trước để lại dữ liệu cho test sau.', 'Nó mời gọi gọi bừa: phần vật lý tiện tay gọi luôn phần âm thanh.'] },
    { k: 'h', t: 'Thay bằng gì?' },
    { k: 'bang', head: ['Bạn cần', 'Nên dùng'], rows: [['Chỉ một bản', 'Tạo một lần ở nơi khởi động rồi truyền vào'], ['Dùng ở nhiều nơi', 'Tiêm phụ thuộc, hoặc để trong một đối tượng ai cũng đã có'], ['Hàm tiện ích', 'Hàm thường hoặc hàm tĩnh']] },
    { k: 'ma', n: 'main.js', l: ['// Vẫn chỉ có một nhật ký, nhưng ai dùng thì nhìn là biết', 'const nhatKy = new NhatKy();', 'const dangNhap = new DangNhap(nhatKy);', 'const thanhToan = new ThanhToan(nhatKy);'] },
    { k: 'h', t: 'Lỗi hai luồng' },
    { k: 'p', t: 'Trong Java hay C#, hai luồng cùng hỏi “có chưa?” trong một khoảnh khắc thì cùng nhận câu trả lời “chưa” và cùng tạo. Tạo sẵn khi nạp lớp, hoặc khóa lại, là tránh được. Code JavaScript trong bài không gặp chuyện này, vì giữa lúc hỏi và lúc tạo không có đoạn code nào khác chen vào.' },
  ],
  phongVan: [
    ['Singleton là gì, viết thế nào?', 'Lớp chỉ có một đối tượng và một lối vào chung. Hàm khởi tạo để private, giữ bản duy nhất trong biến tĩnh, có hàm tĩnh trả về nó.'],
    ['Vì sao Singleton hay bị coi là mẫu xấu?', 'Nó là trạng thái toàn cục: giấu phụ thuộc, khó test, dễ dính các phần không liên quan. Nên tạo một bản rồi truyền vào nơi cần.'],
    ['Làm sao để an toàn khi có nhiều luồng?', 'Tạo sẵn trong biến `static final`, để JVM lo phần nạp lớp. Nếu muốn tạo khi cần thì phải khóa đúng cách.'],
  ],
  loi: ['Dùng Singleton để khỏi truyền tham số.', 'Để dữ liệu của từng người dùng vào Singleton trên máy chủ: người này thấy dữ liệu của người kia.', 'Quên xóa trạng thái giữa các test.'],
  lam: ['Viết lại ví dụ, bỏ hàm `lay()`: tạo nhật ký ở một nơi và truyền vào hai lớp dùng nó.', 'Tìm một biến toàn cục trong dự án của bạn. Nó cần “chỉ một bản” hay cần “ai cũng với tới”?'],
  dap: { h: 'Đáp án truyền tham số', l: ['class MoApp    { constructor(nk) { this.nk = nk; } chay() { this.nk.ghi("mở app"); } }', 'class DangNhap { constructor(nk) { this.nk = nk; } chay() { this.nk.ghi("đăng nhập"); } }', '', 'const nk = new NhatKy();', 'new MoApp(nk).chay();', 'new DangNhap(nk).chay();', 'nk.dong.length;      // 2', '// Test thì tạo NhatKy mới cho mỗi test, không dính nhau.'] },
  nho: ['Một đối tượng, một lối vào chung.', 'Chỉ dùng khi có hai bản là sai.', 'Nó là biến toàn cục, có đủ nhược điểm của biến toàn cục.', 'Tạo một lần rồi truyền vào thường tốt hơn.', 'Nhiều luồng thì tạo sẵn hoặc khóa.'],
  notes: [
    { h: 'Hai lời hứa', tag: 'Khái niệm', p: 'Chỉ một bản, và ai cũng với tới. Thường bạn chỉ cần lời hứa đầu.' },
    { h: 'Thay bằng gì?', tag: 'Mẹo', p: 'Tạo một lần lúc khởi động rồi truyền vào nơi cần.' },
    { h: '23 mẫu', tag: 'Nguồn gốc', p: 'Sách Design Patterns 1994, ba nhóm: tạo đối tượng, cấu trúc, hành vi.' },
  ],
  src: ['wSing', 'gppSing', 'gdAuto', 'wGof', 'netDi'],
  ex: [
    m.dien('hoi', '=== null', ['!== null', '=== 0', '> 1'], 'Chỉ tạo khi chưa có.'),
    m.dien('tra', 'NhatKy.#ban', ['new NhatKy()', 'this.dong', 'null'], 'Trả bản đang giữ. Trả `new NhatKy()` thì mất hết ý nghĩa.'),
    m.dien('b', 'NhatKy.lay()', ['new NhatKy()', 'a.lay()', 'NhatKy.#ban'], 'Lối vào chung là hàm tĩnh.'),
    m.hoiDong('tao', ['tra', 'ghi', 'b'], 'Lần gọi thứ hai không chạy tới dòng này.'),
    m.hoiDong('hoi', ['a', 'xem', 'ga'], 'Không có dòng này thì mỗi lần gọi ra một bản mới.'),
    { t: 'order', q: 'Lần gọi `lay()` đầu tiên diễn ra thế nào?', items: ['Hỏi `#ban` có là null không', 'Tạo đối tượng mới', 'Cất vào `#ban`', 'Trả `#ban` ra ngoài'], e: 'Từ lần thứ hai chỉ còn bước hỏi và bước trả.' },
    chon('Trên máy chủ web, để giỏ hàng trong Singleton thì sao?', 'Mọi khách dùng chung một giỏ', ['Chạy nhanh hơn', 'Mỗi khách một giỏ', 'Giỏ tự xóa'], 'Máy chủ phục vụ nhiều người bằng cùng một chương trình.'),
    chon('Vì sao Singleton làm test khó hơn?', 'Test trước để lại dữ liệu cho test sau', ['Test không gọi được hàm tĩnh', 'Singleton không có hàm', 'Test chỉ chạy được một lần'], 'Cả bộ test dùng chung một đối tượng.'),
    chon('Muốn cả app dùng một kết nối mà không dùng Singleton thì làm gì?', 'Tạo một lần lúc khởi động rồi truyền vào', ['Tạo mới ở mỗi hàm', 'Chép đối tượng', 'Không thể làm được'], 'Vẫn một bản, và phụ thuộc hiện rõ.'),
    chon('`a` và `b` cùng lấy từ `lay()`. Ghi qua `b` thì `a.dong` thế nào?', 'Cũng thấy dòng mới', ['Không đổi', 'Bị xóa', 'Báo lỗi'], 'Hai tên cùng trỏ một đối tượng.'),
    chon('Autoload trong Godot có phải singleton đúng nghĩa không?', 'Không, vẫn tạo thêm bản khác được', ['Có, engine cấm tạo thêm', 'Có, vì nó là biến', 'Không, vì chỉ dùng được một màn'], 'Tài liệu Godot nói rõ điều này.'),
  ],
});
