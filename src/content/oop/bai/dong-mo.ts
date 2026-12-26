// O: mở để thêm, đóng để sửa.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('giam-gia.js', `
class GiamSinhVien {
  hop(don) { return don.sinhVien; }
  giam(don) { return don.gia * 0.1; } @sv
}
class GiamMuaNhieu {
  hop(don) { return don.soLuong >= 10; }
  giam(don) { return 20; } @nhieu
}
function tinhGia(don, luat) {
  let gia = don.gia; @dau
  for (const l of luat) { @lap
    if (l.hop(don)) gia -= l.giam(don); @ap
  }
  return gia;
}
const don = { gia: 200, soLuong: 12, sinhVien: true }; @don
const luat = [new GiamSinhVien(), new GiamMuaNhieu()]; @luat
console.log(tinhGia(don, luat)); @goi1
class GiamDemKhuya {
  hop(don) { return true; }
  giam(don) { return 5; } @dem
}
luat.push(new GiamDemKhuya()); @them
console.log(tinhGia(don, luat)); @goi2`, {
  sv: 'Luật sinh viên: giảm 10%.',
  nhieu: 'Luật mua nhiều: giảm 20.',
  dau: 'Bắt đầu từ giá gốc.',
  lap: 'Đi qua từng luật. Không cần biết có bao nhiêu luật, là luật gì.',
  ap: 'Luật nào hợp thì áp dụng.',
  don: 'Đơn 200, mua 12 món, khách là sinh viên.',
  luat: 'Danh sách luật đang chạy.',
  goi1: 'Tính với hai luật.',
  dem: 'Luật mới, viết thành **lớp mới**.',
  them: 'Cắm luật mới vào danh sách.',
  goi2: 'Hàm `tinhGia` không bị sửa chữ nào mà vẫn tính luật mới.',
});
const sv = (o = {}) => vat('sinh viên', 'luật', { hop: 'là sinh viên', giam: '10%' }, o);
const nh = (o = {}) => vat('mua nhiều', 'luật', { hop: 'từ 10 món', giam: 20 }, o);
const dk = (o = {}) => vat('đêm khuya', 'luật mới', { hop: 'luôn', giam: 5 }, o);
const gia = (n: number, o = {}) => vat('đang tính', 'tinhGia()', { gia: n }, o);

export default baiOop({
  intro: 'Điện thoại có cổng USB-C. Hãng làm tai nghe mới, ổ nhớ mới, bạn cứ cắm vào, không ai mở điện thoại ra hàn lại. Code tốt cũng có những “cổng cắm” như vậy.',
  tu: [
    { t: 'Mở–đóng (open–closed)', n: 'Mở để thêm chức năng, đóng để khỏi phải sửa code đã chạy tốt.', dung: 'Tìm chỗ **hay thay đổi**, đặt cổng cắm ở đúng chỗ đó.', vd: 'Bertrand Meyer nêu nguyên tắc này năm 1988, lúc đó dựa vào kế thừa. Từ thập niên 1990 người ta hiểu theo hướng dùng interface và đa hình.', loi: 'Hiểu là không bao giờ được sửa code cũ. Sửa lỗi thì vẫn phải sửa.', src: ['wOcp'] },
    { t: 'Điểm mở rộng (extension point)', n: 'Chỗ trong code được thiết kế để cắm thêm phần mới.', dung: 'Thường là một danh sách các đối tượng cùng interface, hoặc một hàm truyền vào.', vd: 'Thêm một cách phanh mới cho lớp xe bằng một lớp mới, không sửa lớp xe.', loi: 'Mở ở mọi chỗ “cho chắc”, đọc code không biết đâu là đường chính.', src: ['wStrat', 'wOcp'] },
    { t: 'Lỗi quay lại (regression)', n: 'Thứ đang chạy tốt bỗng hỏng sau một lần sửa.', dung: 'Đây là lý do chính để hạn chế sửa code cũ, và để viết test.', vd: 'Tài liệu .NET nhận xét: thêm lớp mới an toàn hơn sửa lớp cũ, vì chưa có code nào dựa vào lớp mới.', loi: 'Thêm một nhánh `else if` rồi làm sai điều kiện của nhánh phía trên.', src: ['netPrin'] },
  ],
  vanDe: [
    'Hàm tính giá bắt đầu bằng một câu `if` cho sinh viên. Rồi thêm mua nhiều, thêm sinh nhật, thêm lễ. Sau một năm có mười lăm nhánh lồng nhau, và mỗi lần thêm khuyến mãi là một lần run tay vì sợ hỏng mười bốn cái cũ.',
    'Ta muốn: **thêm khuyến mãi là thêm file mới**, còn hàm tính giá thì để yên.',
  ],
  file: 'giam-gia.js', ma: m,
  buoc: [
    ['don', 'Một đơn hàng giá 200.', [vat('đơn', 'dữ liệu', { gia: 200, soLuong: 12, sinhVien: 'có' })]],
    ['luat', 'Hai luật, mỗi luật tự biết khi nào áp dụng và giảm bao nhiêu.', [sv(), nh()]],
    ['goi1', 'Tính giá.', [sv(), nh(), gia(200, { tone: 'xet' })]],
    ['lap', 'Lấy luật đầu tiên.', [sv({ tro: ['l'], tone: 'xet' }), nh(), gia(200)]],
    ['ap', 'Khách là sinh viên: hợp.', [sv({ tro: ['l'], tone: 'chon' }), nh(), gia(200)]],
    ['sv', 'Giảm 10% của 200 là 20. Còn **180**.', [sv({ tone: 'xong' }), nh(), gia(180, { moi: ['gia'] })]],
    ['lap', 'Lấy luật thứ hai.', [sv({ tone: 'xong' }), nh({ tro: ['l'], tone: 'xet' }), gia(180)]],
    ['nhieu', '12 món, đủ điều kiện. Giảm 20, còn **160**.', [sv({ tone: 'xong' }), nh({ tone: 'xong' }), gia(160, { moi: ['gia'] })], '160'],
    ['them', 'Khuyến mãi mới. Viết một lớp, cắm vào danh sách.', [sv(), nh(), dk({ tone: 'xet' })]],
    ['goi2', 'Gọi lại đúng hàm cũ.', [sv(), nh(), dk(), gia(200, { tone: 'xet' })]],
    ['dem', 'Hai luật đầu vẫn ra 160, rồi tới luật mới giảm 5. Còn **155**. `tinhGia` không đổi một chữ.', [sv({ tone: 'xong' }), nh({ tone: 'xong' }), dk({ tone: 'xong' }), gia(155, { moi: ['gia'] })], '155'],
  ],
  yTuong: ['Tìm phần **hay thay đổi** (ở đây là luật giảm giá).', 'Cho mỗi biến thể một lớp có cùng các hàm.', 'Phần ổn định chỉ đi qua danh sách.', 'Thêm biến thể là thêm lớp, không sửa phần ổn định.'],
  hoi: ['Dấu hiệu nào cho thấy nên áp dụng nguyên tắc này?', 'Một chuỗi `else if` cứ vài tuần lại dài thêm', ['Một hàm chưa bao giờ phải sửa', 'File có ít dòng', 'Lớp chỉ có một đối tượng'], 'Chỗ hay đổi mới cần cổng cắm.'],
  nen: 'Chỗ đã phải thêm biến thể hai ba lần: khuyến mãi, cổng thanh toán, định dạng xuất, loại kẻ địch.',
  khong: 'Chỗ chưa bao giờ đổi. Đoán trước tương lai thường đoán sai, và để lại lớp trừu tượng không ai dùng.',
  that: [
    ['Trình duyệt', '`addEventListener` cho gắn thêm bao nhiêu hàm cũng được mà không sửa phần tử'],
    ['Mẫu Strategy', 'Theo Wikipedia, mẫu này đi cùng nguyên tắc mở–đóng: thêm cách làm mới mà không sửa lớp đang dùng nó'],
    ['Microservice', 'Tài liệu .NET khuyên: muốn mở rộng hệ thống thì thường nên thêm dịch vụ mới, đừng nhét thêm việc vào dịch vụ cũ'],
  ],
  java: { n: 'Main.java', p: 'Trong Java, cổng cắm là interface `LuatGiam`. Trình biên dịch bảo đảm luật nào cũng có đủ hai hàm.', l: `
import java.util.ArrayList;
import java.util.List;

record Don(int gia, int soLuong, boolean sinhVien) {}

interface LuatGiam {
    boolean hop(Don d);
    int giam(Don d);
}

class GiamSinhVien implements LuatGiam {
    public boolean hop(Don d) { return d.sinhVien(); }
    public int giam(Don d) { return d.gia() / 10; }
}

class GiamMuaNhieu implements LuatGiam {
    public boolean hop(Don d) { return d.soLuong() >= 10; }
    public int giam(Don d) { return 20; }
}

public class Main {
    static int tinhGia(Don d, List<LuatGiam> luat) {
        int gia = d.gia();
        for (LuatGiam l : luat) if (l.hop(d)) gia -= l.giam(d);
        return gia;
    }
    public static void main(String[] args) {
        List<LuatGiam> luat = new ArrayList<>(List.of(new GiamSinhVien(), new GiamMuaNhieu()));
        System.out.println(tinhGia(new Don(200, 12, true), luat));   // 160
    }
}` },
  sau: [
    { k: 'h', t: 'Trước và sau' },
    { k: 'so', badH: 'Phải sửa mỗi lần thêm', goodH: 'Chỉ cắm thêm', bad: '`if (sv) … else if (nhieu) … else if (tet) …` trong một hàm', good: '`luat.push(new GiamTet())`' },
    { k: 'h', t: 'Không cần lớp cũng làm được' },
    { k: 'p', t: 'Mỗi luật chỉ là một hai hàm, nên trong JavaScript dùng danh sách hàm cũng đủ.' },
    { k: 'ma', l: ['const luat = [', '  d => d.sinhVien ? d.gia * 0.1 : 0,', '  d => d.soLuong >= 10 ? 20 : 0,', '];', 'const tinhGia = (d, luat) => d.gia - luat.reduce((t, f) => t + f(d), 0);'] },
    { k: 'h', t: 'Câu hỏi khó: luật ảnh hưởng nhau' },
    { k: 'p', t: 'Giảm 10% trên giá gốc hay trên giá đã giảm? Có được cộng dồn không? Thứ tự luật có quan trọng không? Cổng cắm không tự trả lời các câu này. Phải hỏi người ra khuyến mãi, rồi viết luật chung vào `tinhGia`, ví dụ “giá không được dưới 0”.' },
  ],
  phongVan: [
    ['Nguyên tắc mở–đóng là gì?', 'Thêm được chức năng mới mà không phải sửa code đang chạy tốt. Thường làm bằng interface và đa hình: phần ổn định gọi qua interface, phần mới là lớp mới.'],
    ['Sửa lỗi có vi phạm nguyên tắc này không?', 'Không. Nguyên tắc nói về thêm chức năng. Code sai thì phải sửa.'],
    ['Có nên làm mọi lớp đều mở rộng được không?', 'Không. Mỗi cổng cắm làm code khó đọc hơn. Đợi thấy chỗ đó thay đổi hai ba lần rồi hãy mở.'],
  ],
  loi: ['Mở rộng ở chỗ không bao giờ đổi.', 'Tạo lớp mới nhưng vẫn phải thêm `if` ở nơi gọi.', 'Quên xét các luật ảnh hưởng lẫn nhau.'],
  lam: ['Thêm luật “sinh nhật giảm 15%”. Kiểm tra bạn có phải sửa `tinhGia` không.', 'Thêm vào `tinhGia` luật chung: giá không được dưới 0. Giải thích vì sao luật này đặt ở đây mà không đặt trong từng lớp.'],
  dap: { h: 'Đáp án', l: ['class GiamSinhNhat {', '  hop(don) { return don.sinhNhat === true; }', '  giam(don) { return don.gia * 0.15; }', '}', 'luat.push(new GiamSinhNhat());', '', '// Trong tinhGia: return Math.max(0, gia);', '// Từng luật không biết các luật khác, nên chỉ nơi cộng dồn mới giữ được luật này.'] },
  nho: ['Thêm lớp mới, không sửa lớp cũ.', 'Đặt cổng cắm ở chỗ hay thay đổi.', 'Đợi hai ba lần thay đổi rồi hãy mở.', 'Sửa lỗi thì vẫn cứ sửa.', 'Danh sách hàm cũng là một kiểu cổng cắm.'],
  notes: [
    { h: 'Mở cái gì, đóng cái gì?', tag: 'Khái niệm', p: 'Mở để thêm biến thể mới. Đóng phần đang chạy tốt.' },
    { h: 'Dấu hiệu', tag: 'Dùng khi', p: 'Chuỗi `else if` dài thêm mỗi khi có yêu cầu mới.' },
    { h: 'Đừng đoán trước', tag: 'Lưu ý', p: 'Chỗ chưa từng đổi thì chưa cần cổng cắm.' },
  ],
  src: ['wOcp', 'wStrat', 'netPrin', 'mEvt'],
  ex: [
    m.dien('ap', 'l.hop(don)', ['don.sinhVien', 'l.giam', 'luat.hop'], 'Hỏi chính luật đó xem có hợp không.'),
    m.dien('them', 'new GiamDemKhuya()', ['tinhGia()', 'new Don()', 'GiamDemKhuya.hop'], 'Cắm một đối tượng luật mới.'),
    m.dien('lap', 'luat', ['don', 'gia', 'l'], 'Đi qua danh sách luật.'),
    m.hoiDong('goi2', ['goi1', 'them', 'dau'], 'Đây là điều nguyên tắc mở–đóng hứa hẹn.'),
    m.hoiDong('lap', ['ap', 'don', 'sv'], 'Phần ổn định không biết tên luật nào.'),
    { t: 'order', q: 'Xếp thứ tự đổi chuỗi `else if` thành cổng cắm:', items: ['Tìm phần khác nhau giữa các nhánh', 'Đặt tên cho các hàm mà nhánh nào cũng cần', 'Chuyển mỗi nhánh thành một lớp', 'Thay chuỗi `if` bằng vòng lặp qua danh sách'], e: 'Có test trước khi đổi thì yên tâm hơn.' },
    chon('Thêm cổng thanh toán mới mà phải sửa 6 file cũ. Vấn đề là gì?', 'Thiếu điểm mở rộng cho cổng thanh toán', ['Có quá ít file', 'Cổng thanh toán sai', 'Phải dùng hàm tĩnh'], 'Chỗ hay thêm biến thể cần một cổng cắm.'),
    chon('Đơn 200, sinh viên, mua 3 món. Chỉ có hai luật đầu. Giá là bao nhiêu?', '180', ['160', '200', '155'], 'Chỉ luật sinh viên hợp: 200 − 20.'),
    chon('Nguyên tắc mở–đóng có cấm sửa lỗi trong code cũ không?', 'Không', ['Có', 'Chỉ cấm vào thứ Sáu', 'Chỉ cho sửa tên biến'], 'Nó nói về thêm chức năng, không nói về sửa lỗi.'),
    chon('App chỉ có một cách tính phí ship suốt ba năm. Nên làm gì?', 'Để nguyên một hàm', ['Tạo interface và năm lớp', 'Tạo danh sách luật rỗng', 'Viết plugin'], 'Chỗ không đổi thì không cần cổng cắm.'),
    chon('Thêm luật mới bằng lớp mới an toàn hơn vì sao?', 'Chưa có code nào dựa vào lớp mới', ['Lớp mới chạy nhanh hơn', 'Lớp mới không có lỗi', 'Lớp cũ tự xóa'], 'Sai thì chỉ hỏng phần mới, phần cũ vẫn như cũ.'),
  ],
});
