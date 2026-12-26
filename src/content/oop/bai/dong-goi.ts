// Đóng gói.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('vi-tien.js', `
class ViTien {
  #soDu = 0; @rieng
  get soDu() {
    return this.#soDu; @doc
  }
  nap(tien) {
    if (tien <= 0) return false; @kiem
    this.#soDu += tien; @cong
    return true;
  }
  tieu(tien) {
    if (tien > this.#soDu) return false; @du
    this.#soDu -= tien; @tru
    return true;
  }
}
const vi = new ViTien(); @tao
vi.nap(100); @nap
console.log(vi.tieu(500)); @tieu
vi.soDu = 1000000; @lau
console.log(vi.soDu); @xem`, {
  rieng: 'Dấu `#` làm trường này thành **riêng tư**. Code ngoài lớp không đọc, không ghi được.',
  doc: 'Cho xem số dư, nhưng chỉ xem. Đây là getter.',
  kiem: 'Chặn số âm và số 0 trước khi đổi gì.',
  cong: 'Chỉ code trong lớp mới viết được dòng này.',
  du: 'Luật “không tiêu quá số dư” nằm đúng một chỗ.',
  tru: 'Đủ tiền thì mới trừ.',
  tao: 'Ví mới, số dư 0.',
  nap: 'Bên ngoài chỉ nói “nạp 100”, không tự sửa số dư.',
  tieu: 'Đòi tiêu 500 khi chỉ có 100.',
  lau: 'Thử gán thẳng. Chỉ có getter, không có setter, nên lệnh này bị bỏ qua. Trong module hoặc chế độ strict thì nó báo lỗi `TypeError`.',
  xem: 'Số dư vẫn đúng.',
});
const lop = (n: number, o = {}) => vat('ví', 'ViTien', { '🔒 #soDu': n, 'nap()': 'mở', 'tieu()': 'mở', soDu: 'chỉ xem' }, o);

export default baiOop({
  intro: 'Bạn dùng cây ATM qua màn hình và bàn phím, không ai thò tay vào két. Máy kiểm tra mã, kiểm tra số dư, rồi mới nhả tiền. Đóng gói là làm cho đối tượng giống cây ATM đó.',
  tu: [
    { t: 'Đóng gói (encapsulation)', n: 'Gom dữ liệu và hàm vào một chỗ, rồi kiểm soát những gì bên ngoài được đụng tới.', dung: 'Để mọi thứ riêng tư trước, cần tới đâu mở tới đó.', vd: 'Tài liệu .NET viết: muốn đổi trạng thái của đối tượng thì đi qua một hàm đã định sẵn, không sửa thẳng vào bên trong.', loi: 'Để dữ liệu riêng tư rồi viết `get` và `set` cho mọi trường, thành ra vẫn mở toang.', src: ['gEnc', 'netPrin'] },
    { t: 'Riêng tư (private)', n: 'Chỉ code trong cùng lớp dùng được.', dung: 'JavaScript dùng dấu `#`. Java, C#, TypeScript dùng từ `private`.', vd: 'Theo tài liệu TypeScript, `private` của nó chỉ được kiểm tra lúc biên dịch, còn `#` của JavaScript vẫn riêng tư khi chạy.', loi: 'Nghĩ đặt tên `_soDu` là riêng tư. Đó chỉ là lời nhắn, ai cũng sửa được.', src: ['mPriv', 'tsCls', 'csAcc'] },
    { t: 'Được bảo vệ (protected)', n: 'Lớp đó và các lớp con của nó dùng được, bên ngoài thì không.', dung: 'Dùng khi lớp con thật sự cần. JavaScript không có từ khóa này.', vd: 'Trong C#, `protected` cho phép code ở lớp con truy cập.', loi: 'Để `protected` cho tiện, rồi lớp con sửa lung tung dữ liệu của lớp cha.', src: ['csAcc'] },
    { t: 'Bất biến của lớp (invariant)', n: 'Điều luôn đúng với mọi đối tượng của lớp, trước và sau mỗi lần gọi hàm.', dung: 'Viết thành một câu ở đầu lớp, rồi soát từng hàm có giữ nó không.', vd: 'Với ví tiền trong bài: “số dư không bao giờ âm”.', loi: 'Có một hàm quên kiểm tra, thế là luật mất tác dụng.', src: ['wLsp'] },
  ],
  vanDe: [
    'Số dư để công khai: `vi.soDu`. Hai mươi chỗ trong game cùng trừ tiền. Mười chín chỗ nhớ kiểm tra, một chỗ quên. Người chơi có số dư âm 300, và bạn không biết chỗ nào gây ra.',
    'Nếu chỉ có **một cửa** để trừ tiền, luật kiểm tra viết một lần là đủ. Có lỗi thì cũng chỉ tìm ở một chỗ.',
  ],
  file: 'vi-tien.js', ma: m,
  buoc: [
    ['tao', 'Tạo ví.', [lop(0, { tone: 'xet' })]],
    ['rieng', 'Số dư nằm sau ổ khóa. Bên ngoài chỉ thấy hai hàm và một chỗ xem.', [lop(0, { tone: 'xet', moi: ['🔒 #soDu'] })]],
    ['nap', 'Bên ngoài yêu cầu nạp 100.', [lop(0, { tro: ['vi'], tone: 'chon' })]],
    ['kiem', '100 lớn hơn 0, cho đi tiếp.', null],
    ['cong', 'Code trong lớp đổi số dư thành **100**.', [lop(100, { tro: ['vi'], tone: 'chon', moi: ['🔒 #soDu'] })]],
    ['tieu', 'Bên ngoài đòi tiêu 500.', [lop(100, { tro: ['vi'], tone: 'chon' })]],
    ['du', '500 lớn hơn 100. Từ chối, trả về `false`. Số dư chưa hề bị đụng tới.', [lop(100, { tro: ['vi'], tone: 'sai' })]],
    ['lau', 'In `false` xong, có người thử gán thẳng một triệu. Chỉ có cửa xem, không có cửa ghi, nên không có gì đổi.', null, 'false'],
    ['xem', 'Hỏi số dư.', [lop(100, { tro: ['vi'], tone: 'xong' })]],
    ['doc', 'Getter trả về số thật: **100**.', null, '100'],
  ],
  yTuong: ['Dữ liệu để **riêng tư**.', 'Muốn đổi thì gọi hàm, và hàm **kiểm tra luật** trước.', 'Muốn cho xem thì mở getter, không mở setter.', 'Sau này đổi cách lưu bên trong, code bên ngoài không phải sửa.'],
  hoi: ['Vì sao đặt kiểm tra “đủ tiền” trong `tieu()` tốt hơn ở nơi gọi?', 'Viết một lần, không nơi nào quên được', ['Chạy nhanh hơn', 'Tốn ít bộ nhớ hơn', 'Vì JavaScript bắt buộc'], 'Nơi gọi có thể có hai mươi chỗ. Cửa thì chỉ có một.'],
  nen: 'Dữ liệu có luật phải giữ: số dư, máu, số lượng tồn kho, trạng thái đơn hàng.',
  khong: 'Chỉ là gói dữ liệu để chuyển đi, không có luật gì, như kết quả trả về từ API. Một đối tượng thường là đủ.',
  that: [
    ['C#', 'Có sáu mức truy cập, từ `public` (ai cũng dùng) tới `private` (chỉ trong lớp)'],
    ['JavaScript', 'Dấu `#` được ngôn ngữ kiểm tra. Trước đó người ta giả lập bằng closure hoặc `WeakMap`'],
    ['Kiến trúc .NET', 'Áp dụng cả cho lớp dữ liệu và dịch vụ: bên ngoài chỉ dùng qua giao diện đã công bố, nên bên trong đổi thoải mái'],
  ],
  java: { n: 'Main.java', p: 'Java kiểm tra lúc biên dịch: viết `vi.soDu = 1000000` ở ngoài lớp là không chạy được. Không ghi gì trước trường thì mọi lớp trong cùng gói vẫn thấy, nên nhớ viết `private`.', l: `
class ViTien {
    private int soDu = 0;

    public int getSoDu() { return soDu; }

    public boolean nap(int tien) {
        if (tien <= 0) return false;
        soDu += tien;
        return true;
    }

    public boolean tieu(int tien) {
        if (tien <= 0 || tien > soDu) return false;
        soDu -= tien;
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        ViTien vi = new ViTien();
        vi.nap(100);
        System.out.println(vi.tieu(500));   // false
        System.out.println(vi.getSoDu());   // 100
    }
}` },
  sau: [
    { k: 'h', t: 'Lỗ hổng còn sót trong ví' },
    { k: 'p', t: 'Nhìn lại `tieu(tien)`: gọi `vi.tieu(-50)` thì sao? −50 không lớn hơn số dư, nên lọt qua, và `soDu -= -50` là **cộng** 50. Bản Java ở trên đã chặn bằng `tien <= 0`. Đóng gói chỉ gom luật về một chỗ, còn luật đúng hay không vẫn là việc của bạn.' },
    { k: 'h', t: 'Hỏi ít, bảo nhiều' },
    { k: 'p', t: 'Thay vì lấy dữ liệu ra, tự tính, rồi ghi lại, hãy bảo đối tượng tự làm.' },
    { k: 'so', badH: 'Lấy ra tự tính', goodH: 'Bảo nó làm', bad: '`if (vi.soDu >= gia) vi.datSoDu(vi.soDu - gia)`', good: '`if (vi.tieu(gia)) giaoHang()`' },
    { k: 'p', t: '**Luật Demeter** đi cùng hướng: chỉ nói chuyện với “bạn thân”. Viết `don.khach.diaChi.maVung` là biết quá nhiều chuyện nhà người khác. Hỏi `don.maVungGiao()` thì sau này đổi cách lưu địa chỉ cũng không vỡ. Luật này do Ian Holland đề xuất năm 1987.' },
    { k: 'h', t: 'Đừng để lọt mảng ra ngoài' },
    { k: 'ma', l: ['get mon() { return this.#mon; }        // lọt: bên ngoài push được', 'get mon() { return [...this.#mon]; }   // an toàn: đưa bản chép'] },
  ],
  phongVan: [
    ['Đóng gói là gì, lợi gì?', 'Là giấu dữ liệu và chỉ cho đổi qua các hàm có kiểm tra. Lợi: luật nằm một chỗ, dễ tìm lỗi, và đổi được cách lưu bên trong mà không làm vỡ code dùng nó.'],
    ['Có `get` và `set` cho mọi trường là đóng gói tốt?', 'Chưa chắc. Setter không kiểm tra gì thì cũng như để công khai. Nên đặt hàm theo việc: `nap`, `tieu`, thay vì `setSoDu`.'],
    ['Kể các mức truy cập trong Java.', '`private`: trong lớp. Không ghi gì: trong cùng gói. `protected`: cùng gói và lớp con. `public`: mọi nơi.'],
    ['Đóng gói khác trừu tượng ở đâu?', 'Đóng gói lo chuyện **che và bảo vệ** dữ liệu. Trừu tượng lo chuyện **chọn điều gì cần cho người dùng thấy**. Hai việc thường đi cùng nhau.'],
  ],
  loi: ['Mở setter cho mọi trường.', 'Trả thẳng mảng bên trong ra ngoài.', 'Quên chặn số âm.'],
  lam: ['Sửa `tieu()` để chặn số âm và số 0, rồi thử `vi.tieu(-50)`.', 'Viết lớp `BinhMau` có số lần dùng riêng tư, hàm `uong()` trả về `false` khi hết.'],
  dap: { h: 'Đáp án BinhMau', l: ['class BinhMau {', '  #con;', '  constructor(soLan) { this.#con = soLan; }', '  get con() { return this.#con; }', '  uong(nhanVat) {', '    if (this.#con === 0) return false;', '    this.#con--;', '    nhanVat.hoi(50);', '    return true;', '  }', '}'] },
  nho: ['Dữ liệu riêng tư, thay đổi qua hàm.', 'Hàm kiểm tra luật trước khi đổi.', '`#` riêng tư thật, `_` chỉ là lời nhắn.', 'Đặt hàm theo việc cần làm, đừng `set` từng trường.', 'Đừng trả thẳng mảng bên trong ra ngoài.'],
  notes: [
    { h: 'Vì sao giấu dữ liệu?', tag: 'Ý tưởng', p: 'Để luật nằm đúng một chỗ, và đổi bên trong mà bên ngoài không vỡ.' },
    { h: '`#` và `_`', tag: 'Hay nhầm', p: '`#soDu` bị ngôn ngữ chặn. `_soDu` chỉ là quy ước, ai cũng sửa được.' },
    { h: 'Getter không setter', tag: 'Cú pháp', p: 'Cho xem mà không cho ghi.' },
  ],
  src: ['gEnc', 'mPriv', 'netPrin', 'csAcc', 'tsCls', 'wDem'],
  ex: [
    m.dien('rieng', '#soDu', ['soDu', '_soDu', 'static soDu'], 'Chỉ dấu `#` mới được ngôn ngữ bảo vệ.', 'Điền để bên ngoài không sửa được:'),
    m.dien('kiem', '<= 0', ['>= 0', '=== 100', '> 0'], 'Từ chối số âm và số 0.'),
    m.dien('du', '>', ['<', '===', '<='], 'Tiêu nhiều hơn số đang có thì từ chối.'),
    m.hoiDong('doc', ['cong', 'rieng', 'du'], 'Xem được, không ghi được.'),
    m.hoiDong('lau', ['nap', 'tieu', 'xem'], 'Không có setter thì gán vào không có tác dụng.'),
    { t: 'order', q: 'Xếp thứ tự trong hàm `tieu()`:', items: ['Nhận số tiền muốn tiêu', 'Kiểm tra đủ tiền không', 'Trừ số dư', 'Báo thành công'], e: 'Kiểm tra trước, thay đổi sau.' },
    chon('Đặt tên `_soDu` trong JavaScript có chặn được bên ngoài không?', 'Không, chỉ là quy ước', ['Có, như `#`', 'Có, nhưng chỉ ở Chrome', 'Chỉ chặn đọc'], 'Muốn chặn thật thì dùng `#`.'),
    chon('Gọi `vi.tieu(-50)` với code trong bài thì sao?', 'Số dư tăng 50', ['Bị từ chối', 'Số dư giảm 50', 'Báo lỗi'], 'Trừ đi số âm là cộng. Phải chặn thêm `tien <= 0`.'),
    chon('`get mon() { return this.#mon; }` với `#mon` là mảng có vấn đề gì?', 'Bên ngoài vẫn thêm bớt được vào mảng', ['Không đọc được', 'Mảng bị xóa', 'Chạy rất chậm'], 'Getter đưa ra đường tới chính mảng đó. Đưa bản chép thì an toàn.'),
    chon('Đặt hàm nào thể hiện đóng gói tốt nhất?', '`donHang.huy()`', ['`donHang.setTrangThai(3)`', '`donHang.trangThai = 3`', '`trangThai[donHang] = 3`'], '`huy()` nói rõ việc cần làm và tự kiểm tra được, ví dụ đơn đã giao thì không hủy.'),
    chon('Lợi ích nào KHÔNG phải của đóng gói?', 'Chương trình luôn chạy nhanh hơn', ['Luật nằm một chỗ', 'Đổi bên trong không vỡ bên ngoài', 'Dễ tìm chỗ gây lỗi'], 'Đóng gói giúp dễ bảo trì, không phải để tăng tốc.'),
  ],
});
