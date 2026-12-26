// D: đảo ngược phụ thuộc.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('dat-hang.js', `
class GuiEmail {
  gui(ai, chu) { console.log('email tới ' + ai + ': ' + chu); } @email
}
class GuiGia {
  thu = [];
  gui(ai, chu) { this.thu.push(chu); } @gia
}
class DatHang {
  constructor(kenh) {
    this.kenh = kenh; @nhan
  }
  chot(khach) {
    this.kenh.gui(khach, 'Đơn đã nhận'); @bao
  }
}
const that = new DatHang(new GuiEmail()); @that
that.chot('an@example.com'); @g1
const gia = new GuiGia(); @tgia
new DatHang(gia).chot('test'); @g2
console.log(gia.thu.length === 1 ? 'test qua' : 'test hỏng'); @kiem`, {
  email: 'Bản thật: gửi email.',
  gia: 'Bản giả cho test: chỉ ghi lại, không gửi đi đâu.',
  nhan: 'Nhận kênh gửi **từ bên ngoài**. Lớp này không tự `new GuiEmail()`.',
  bao: 'Chỉ cần biết kênh có hàm `gui()`.',
  that: 'Khi chạy thật thì cắm bản thật vào.',
  g1: 'Chốt đơn, email được gửi.',
  tgia: 'Khi kiểm thử thì tạo bản giả.',
  g2: 'Cùng một lớp `DatHang`, cắm bản giả vào.',
  kiem: 'Xem bản giả đã nhận đúng một thư chưa. Không có email nào thật sự bị gửi.',
});
const dh = (k: string, o = {}) => vat('đặt hàng', 'DatHang', { kenh: k }, o);
const em = (o = {}) => vat('kênh thật', 'GuiEmail', { 'gui()': 'gửi email' }, o);
const gi = (n: number, o = {}) => vat('kênh giả', 'GuiGia', { thu: `${n} thư`, 'gui()': 'chỉ ghi lại' }, o);

export default baiOop({
  intro: 'Đèn bàn không hàn thẳng vào dây điện trong tường. Nó có phích, tường có ổ, hai bên chỉ thống nhất hình dạng. Nhờ vậy bạn mang đèn sang phòng khác, và thợ thử ổ điện bằng bút thử.',
  tu: [
    { t: 'Đảo phụ thuộc (dependency inversion)', n: 'Phần nghiệp vụ và phần kỹ thuật cùng dựa vào một bản cam kết. Nghiệp vụ không dựa thẳng vào kỹ thuật.', dung: 'Phần nghiệp vụ đặt ra điều nó cần. Phần kỹ thuật làm theo.', vd: 'Đặt hàng cần “một thứ gửi được tin”. Email, SMS hay bản giả đều phải làm theo điều đó.', loi: 'Nghĩ “đảo” là phần thấp gọi ngược lên phần cao. Cả hai cùng nhìn về bản cam kết.', src: ['wDip', 'netPrin'] },
    { t: 'Tiêm phụ thuộc (dependency injection, DI)', n: 'Đưa những thứ một lớp cần từ bên ngoài vào, thay vì để nó tự tạo.', dung: 'Cách phổ biến nhất: nhận qua hàm khởi tạo.', vd: '.NET có sẵn DI. Java có Spring. Angular có hàm `inject()`.', loi: 'Nghĩ phải có thư viện mới làm được. Truyền tham số như trong bài đã là DI.', src: ['wDi', 'netDi'] },
    { t: 'Phụ thuộc (dependency)', n: 'Đối tượng mà một đối tượng khác cần để làm việc.', dung: 'Nhìn hàm khởi tạo là thấy hết lớp cần gì.', vd: 'Tài liệu .NET khuyên lớp nên khai rõ mọi thứ nó cần. Giấu đi là “không trung thực” với người dùng.', loi: 'Hàm khởi tạo nhận mười thứ. Lớp đó đang làm quá nhiều việc.', src: ['netDi', 'netPrin'] },
    { t: 'Bản giả (test double)', n: 'Đối tượng thay cho thứ thật khi kiểm thử.', dung: 'Thay cho mạng, database, thanh toán, đồng hồ.', vd: '`GuiGia` trong bài ghi lại thư thay vì gửi đi.', loi: 'Làm giả cả phần tính toán, thành ra test không kiểm tra gì.', src: ['wDi'] },
  ],
  vanDe: [
    'Trong `DatHang` có dòng `this.kenh = new GuiEmail()`. Chạy tốt. Rồi bạn viết test, và mỗi lần chạy test là khách thật nhận một email. Muốn đổi sang SMS thì phải sửa lớp đặt hàng, dù cách đặt hàng không hề đổi.',
    'Lỗi ở chỗ phần **quan trọng** (luật đặt hàng) lại dính chặt vào phần **chi tiết** (gửi bằng gì).',
  ],
  file: 'dat-hang.js', ma: m,
  buoc: [
    ['that', 'Tạo kênh thật trước, rồi đưa vào lớp đặt hàng.', [em({ tone: 'xet' })]],
    ['nhan', 'Lớp đặt hàng cất kênh được đưa. Nó không biết đó là email.', [em(), dh('→ kênh thật', { tone: 'xet', moi: ['kenh'] })]],
    ['g1', 'Chốt đơn.', [em(), dh('→ kênh thật', { tone: 'chon', tro: ['that'] })]],
    ['bao', 'Gọi `gui()` của kênh đang có.', [em({ tone: 'chon', moi: ['gui()'] }), dh('→ kênh thật', { tro: ['that'] })]],
    ['email', 'Bản thật gửi email.', null, 'email tới an@example.com: Đơn đã nhận'],
    ['tgia', 'Giờ tới phần kiểm thử. Tạo một kênh giả.', [gi(0, { tro: ['gia'], tone: 'xet' })]],
    ['nhan', '**Cùng lớp `DatHang`**, không sửa chữ nào, nhận kênh giả.', [gi(0, { tro: ['gia'] }), dh('→ kênh giả', { tone: 'xet', moi: ['kenh'] })]],
    ['bao', 'Vẫn dòng này.', [gi(0, { tro: ['gia'], tone: 'chon', moi: ['gui()'] }), dh('→ kênh giả')]],
    ['gia', 'Lần này thư chỉ được ghi lại.', [gi(1, { tro: ['gia'], tone: 'chon', moi: ['thu'] }), dh('→ kênh giả')]],
    ['kiem', 'Có đúng một thư. Test chạy trong nháy mắt, không cần mạng.', [gi(1, { tro: ['gia'], tone: 'xong' }), dh('→ kênh giả', { tone: 'xong' })], 'test qua'],
  ],
  yTuong: ['Lớp **nhận** thứ nó cần, không tự tạo.', 'Nó chỉ dựa vào **bản cam kết** (có hàm `gui`).', 'Nơi khởi động chương trình quyết định cắm bản nào.', 'Test thì cắm bản giả.'],
  hoi: ['Dòng nào làm lớp `DatHang` khó kiểm thử nhất?', '`this.kenh = new GuiEmail()` trong hàm khởi tạo', ['`this.kenh = kenh`', '`this.kenh.gui(…)`', '`constructor(kenh)`'], 'Tự tạo bên trong thì không ai thay được.'],
  nen: 'Thứ chạm ra bên ngoài: mạng, database, email, thanh toán, giờ hệ thống, số ngẫu nhiên.',
  khong: 'Thứ thuần tính toán và ổn định, như `Math` hay một lớp giữ dữ liệu. Tạo thẳng bên trong cho gọn.',
  that: [
    ['.NET', 'DI có sẵn: đăng ký lớp nào ứng với interface nào, khung chương trình tự đưa vào hàm khởi tạo'],
    ['Spring, Angular', 'Cũng tự tạo và đưa các đối tượng vào nơi cần'],
    ['Kiểm thử', 'Theo Wikipedia, lợi ích hay được nhắc nhất của DI là thử từng phần riêng bằng bản giả'],
  ],
  java: { n: 'Main.java', p: 'Bản cam kết là interface `KenhGui`. Nên để nó **cùng chỗ với `DatHang`**, vì chính phần nghiệp vụ đặt ra yêu cầu. Đó là chữ “đảo”.', l: `
import java.util.ArrayList;
import java.util.List;

interface KenhGui { void gui(String ai, String chu); }

class DatHang {
    private final KenhGui kenh;
    DatHang(KenhGui kenh) { this.kenh = kenh; }
    void chot(String khach) { kenh.gui(khach, "Đơn đã nhận"); }
}

class GuiEmail implements KenhGui {
    public void gui(String ai, String chu) { System.out.println("email tới " + ai + ": " + chu); }
}

public class Main {
    public static void main(String[] args) {
        new DatHang(new GuiEmail()).chot("an@example.com");

        List<String> thu = new ArrayList<>();
        new DatHang((ai, chu) -> thu.add(chu)).chot("test");   // interface một hàm: dùng lambda
        System.out.println(thu.size() == 1 ? "test qua" : "test hỏng");
    }
}` },
  sau: [
    { k: 'h', t: 'Hai câu gốc của nguyên tắc' },
    { k: 'list', num: true, items: ['Phần cấp cao không phụ thuộc phần cấp thấp. Cả hai phụ thuộc vào trừu tượng.', 'Trừu tượng không phụ thuộc chi tiết. Chi tiết phụ thuộc vào trừu tượng.'] },
    { k: 'h', t: 'Ba từ hay bị lẫn' },
    { k: 'bang', head: ['Từ', 'Là gì'], rows: [['Đảo phụ thuộc (DIP)', 'Nguyên tắc: dựa vào cam kết'], ['Tiêm phụ thuộc (DI)', 'Kỹ thuật: đưa thứ cần dùng từ ngoài vào'], ['Bộ chứa DI (container)', 'Công cụ: tự tạo và nối các đối tượng. Có thì tiện, không có vẫn làm được']] },
    { k: 'h', t: 'Nơi nối dây' },
    { k: 'p', t: 'Ai cũng nhận từ ngoài thì cuối cùng phải có một chỗ tạo ra tất cả. Đó là điểm khởi động chương trình. Gom hết các lệnh `new` quan trọng vào đấy, muốn biết app dùng gì chỉ cần đọc một file.' },
    { k: 'ma', n: 'main.js', l: ['const kenh = process.env.KENH === "sms" ? new GuiSms() : new GuiEmail();', 'const kho = new KhoPostgres(process.env.DB);', 'const datHang = new DatHang(kenh, kho);', 'chayWeb(datHang);'] },
    { k: 'p', t: 'Cái giá của DI theo những người phê bình: khó lần theo code hơn vì chỗ tạo nằm xa chỗ dùng, và tốn công lúc đầu.' },
  ],
  phongVan: [
    ['Đảo phụ thuộc và tiêm phụ thuộc khác gì?', 'Đảo phụ thuộc là nguyên tắc: cả nghiệp vụ và kỹ thuật dựa vào cùng một cam kết. Tiêm phụ thuộc là một cách làm: đưa đối tượng cần dùng từ ngoài vào.'],
    ['Vì sao nên tiêm qua hàm khởi tạo?', 'Thiếu thứ cần dùng thì không tạo được đối tượng, nên tạo xong là dùng được ngay. Nhìn hàm khởi tạo cũng biết lớp cần gì.'],
    ['DI có nhược điểm gì?', 'Khó lần theo code hơn, tốn công thiết lập, và dễ dính vào một framework. App nhỏ thì truyền tham số bằng tay là đủ.'],
  ],
  loi: ['Tự `new` thứ chạm ra mạng ngay trong lớp nghiệp vụ.', 'Tạo interface cho cả những lớp chỉ giữ dữ liệu.', 'Hàm khởi tạo nhận mười phụ thuộc mà không tách lớp.'],
  lam: ['Viết lớp `ChaoTheoGio` in “Chào buổi sáng” trước 12 giờ. Làm sao để test được mà không phải chờ tới sáng?', 'Tìm trong dự án của bạn một chỗ `new` thứ gì đó chạm ra mạng, chuyển nó thành tham số.'],
  dap: { h: 'Đáp án ChaoTheoGio', l: ['class ChaoTheoGio {', '  constructor(layGio = () => new Date().getHours()) {', '    this.layGio = layGio;', '  }', '  chao() { return this.layGio() < 12 ? "Chào buổi sáng" : "Chào buổi chiều"; }', '}', 'new ChaoTheoGio(() => 8).chao();    // test lúc 8 giờ', 'new ChaoTheoGio(() => 15).chao();   // test lúc 15 giờ', 'new ChaoTheoGio().chao();           // chạy thật'] },
  nho: ['Nhận từ ngoài, đừng tự `new` thứ chạm ra bên ngoài.', 'Dựa vào cam kết, không dựa vào lớp cụ thể.', 'DIP là nguyên tắc, DI là kỹ thuật.', 'Gom việc tạo đối tượng về một chỗ lúc khởi động.', 'Lợi thấy ngay: test bằng bản giả.'],
  notes: [
    { h: 'DIP và DI', tag: 'Hay nhầm', p: 'DIP: nguyên tắc dựa vào cam kết. DI: đưa thứ cần dùng từ ngoài vào.' },
    { h: 'Đảo cái gì?', tag: 'Khái niệm', p: 'Bình thường nghiệp vụ dựa vào kỹ thuật. Đảo lại: kỹ thuật làm theo điều nghiệp vụ đặt ra.' },
    { h: 'Thứ gì nên tiêm?', tag: 'Dùng khi', p: 'Mạng, database, email, giờ, số ngẫu nhiên.' },
  ],
  src: ['wDip', 'wDi', 'netPrin', 'netDi', 'wSolid'],
  ex: [
    m.dien('nhan', '= kenh', ['= new GuiEmail()', '= GuiGia', '= null'], 'Cất thứ được đưa vào, không tự tạo.'),
    m.dien('bao', 'this.kenh.gui', ['GuiEmail.gui', 'this.gui', 'khach.gui'], 'Gọi qua kênh đang có, không cần biết là kênh gì.'),
    m.dien('g2', 'gia', ['that', 'new GuiEmail()', 'DatHang'], 'Test thì cắm bản giả.'),
    m.hoiDong('nhan', ['bao', 'email', 'g1'], 'Đây là tiêm phụ thuộc qua hàm khởi tạo.'),
    m.hoiDong('kiem', ['gia', 'that', 'tgia'], 'Kiểm tra được mà không làm phiền ai.'),
    { t: 'order', q: 'Xếp thứ tự gỡ một lớp dính chặt vào email:', items: ['Tìm dòng `new GuiEmail()` trong lớp', 'Xem lớp cần những hàm nào của nó', 'Thêm tham số vào hàm khởi tạo', 'Tạo GuiEmail ở nơi khởi động rồi truyền vào'], e: 'Lớp nghiệp vụ không còn nhắc tới chữ Email.' },
    chon('Truyền tham số qua hàm khởi tạo bằng tay có phải DI không?', 'Có', ['Không, phải dùng Spring', 'Không, phải có interface', 'Chỉ đúng trong Java'], 'Framework chỉ tự động hóa việc đó.'),
    chon('Thứ nào KHÔNG cần tiêm vào?', 'Hàm cộng hai số', ['Cổng thanh toán', 'Đồng hồ hệ thống', 'Kết nối database'], 'Thuần tính toán thì lúc nào cũng ra cùng kết quả, không cần thay.'),
    chon('Hàm khởi tạo nhận 11 phụ thuộc nói lên điều gì?', 'Lớp đang làm quá nhiều việc', ['Lớp rất linh hoạt', 'Cần thêm phụ thuộc thứ 12', 'Phải dùng hàm tĩnh'], 'Quay lại nguyên tắc một trách nhiệm.'),
    chon('Interface `KenhGui` nên do bên nào đặt ra?', 'Bên đặt hàng, vì họ là người cần', ['Bên gửi email', 'Nhà cung cấp mạng', 'Người viết test'], 'Phần chi tiết phải làm theo phần quan trọng.'),
    chon('Muốn đổi từ email sang SMS, phải sửa gì?', 'Viết `GuiSms` và đổi chỗ khởi động', ['Sửa lớp DatHang', 'Sửa mọi nơi gọi `chot()`', 'Viết lại toàn bộ test'], 'Lớp đặt hàng không biết đang dùng kênh nào.'),
  ],
});
