// S: một trách nhiệm.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('hoa-don.js', `
class HoaDon {
  constructor(mon) { this.mon = mon; }
  tong() {
    return this.mon.reduce((t, x) => t + x.gia, 0); @tong
  }
}
class InHoaDon {
  chay(hd) {
    for (const x of hd.mon) console.log(x.ten + ' ' + x.gia); @dong
    console.log('Tổng ' + hd.tong()); @cuoi
  }
}
class KhoHoaDon {
  #ds = [];
  luu(hd) {
    this.#ds.push(hd); @luu
    console.log('đã lưu ' + this.#ds.length); @bao
  }
}
const hd = new HoaDon([{ ten: 'Phở', gia: 45 }, { ten: 'Trà', gia: 5 }]); @tao
new InHoaDon().chay(hd); @in
new KhoHoaDon().luu(hd); @kho`, {
  tong: 'Hóa đơn chỉ lo **tính tiền**.',
  dong: 'Cách trình bày từng dòng nằm ở lớp in.',
  cuoi: 'Lớp in hỏi tổng, không tự tính.',
  luu: 'Cách cất giữ nằm ở lớp kho.',
  bao: 'Báo đã lưu mấy hóa đơn.',
  tao: 'Tạo hóa đơn hai món.',
  in: 'Muốn đổi mẫu in thì chỉ sửa `InHoaDon`.',
  kho: 'Muốn đổi sang database thì chỉ sửa `KhoHoaDon`.',
});
const hd = (o = {}) => vat('hóa đơn', 'HoaDon', { món: 'Phở 45, Trà 5', lo: 'tính tiền' }, o);
const inn = (o = {}) => vat('máy in', 'InHoaDon', { lo: 'trình bày' }, o);
const kho = (n: number, o = {}) => vat('kho', 'KhoHoaDon', { '🔒 #ds': `${n} hóa đơn`, lo: 'cất giữ' }, o);

export default baiOop({
  intro: 'Quán phở có người nấu, người thu tiền, người rửa bát. Đổi cách thu tiền thì chỉ người thu tiền phải học lại. Một người làm cả ba việc thì đổi việc nào cũng rối cả quán.',
  tu: [
    { t: 'SOLID', n: 'Tên ghép từ năm nguyên tắc thiết kế lớp: một trách nhiệm, mở–đóng, thay thế Liskov, tách giao diện, đảo phụ thuộc.', dung: 'Dùng để tìm chỗ khó sửa trong code đã có, không phải danh sách phải đánh dấu đủ.', vd: 'Robert C. Martin viết về các nguyên tắc này trong bài năm 2000. Michael Feathers ghép thành chữ SOLID khoảng năm 2004.', loi: 'Áp cả năm cho một app nhỏ, đẻ ra hàng chục lớp.', src: ['wSolid'] },
    { t: 'Một trách nhiệm (single responsibility)', n: 'Một lớp chỉ nên có một lý do để phải sửa.', dung: 'Hỏi: “những **ai** có thể yêu cầu sửa lớp này?” Hai nhóm người thì tách đôi.', vd: 'Ví dụ kinh điển: phần soạn báo cáo và phần in báo cáo. Nội dung đổi vì một lý do, cách trình bày đổi vì lý do khác.', loi: 'Hiểu thành “mỗi lớp chỉ có một hàm”.', src: ['wSrp', 'netPrin'] },
    { t: 'Lớp ôm đồm (god class)', n: 'Lớp biết quá nhiều và làm quá nhiều việc.', dung: 'Dấu hiệu: tên có chữ `Manager`, `Util`, `Helper`, và file nào cũng phải đụng tới nó.', vd: 'Sách Game Programming Patterns kể một lớp nhân vật ôm cả phím bấm, vật lý và hình ảnh, nên ai sửa cũng phải hiểu hết.', loi: 'Tách ra thành mười lớp nhưng chúng vẫn gọi lẫn vào ruột nhau.', src: ['gppComp'] },
  ],
  vanDe: [
    'Lớp `HoaDon` tính tiền, in ra giấy, lưu vào database, gửi email. Kế toán đòi đổi cách làm tròn. Quản lý đòi đổi mẫu in. Kỹ thuật đổi database. Ba nhóm người cùng sửa **một file**, và sửa mẫu in lại làm hỏng phần tính tiền.',
    'Chữ **S** trong SOLID nói: mỗi lớp chỉ nên có **một lý do để sửa**.',
  ],
  file: 'hoa-don.js', ma: m,
  buoc: [
    ['tao', 'Hóa đơn chỉ giữ danh sách món và biết cộng tiền.', [hd({ tone: 'xet' })]],
    ['in', 'Đưa hóa đơn cho lớp in.', [hd(), inn({ tone: 'xet' })]],
    ['dong', 'Lớp in lo trình bày từng dòng.', [hd(), inn({ tone: 'chon' })], ['Phở 45', 'Trà 5']],
    ['cuoi', 'Tới dòng tổng, nó hỏi hóa đơn chứ không tự cộng.', [hd({ tone: 'chon' }), inn()]],
    ['tong', 'Hóa đơn cộng: 45 + 5 = **50**. Luật tính tiền chỉ ở đây.', null, 'Tổng 50'],
    ['kho', 'Đưa cùng hóa đơn đó cho kho.', [hd(), inn(), kho(0, { tone: 'xet' })]],
    ['luu', 'Kho cất vào danh sách. Mai đổi sang database thì hai lớp kia không biết gì.', [hd(), inn(), kho(1, { tone: 'chon', moi: ['🔒 #ds'] })]],
    ['bao', 'Xong. Ba lớp, ba lý do để sửa.', [hd({ tone: 'xong' }), inn({ tone: 'xong' }), kho(1, { tone: 'xong' })], 'đã lưu 1'],
  ],
  yTuong: ['Một lớp, **một lý do để sửa**.', 'Lý do thường đến từ một nhóm người: kế toán, thiết kế, kỹ thuật.', 'Tách theo lý do thay đổi, không tách theo số dòng.'],
  hoi: ['Lớp nào đang vi phạm rõ nhất?', '`NguoiDung` vừa giữ tên, vừa gửi email, vừa vẽ ảnh đại diện', ['`DiaChi` có 6 trường', '`GioHang` có `them`, `bot`, `tong`', '`NgayThang` có 12 hàm về ngày'], 'Ba việc đó đổi vì ba lý do khác nhau. Lớp nhiều hàm mà cùng một chuyện thì không sao.'],
  nen: 'Một file mà nhiều người hay cùng sửa, sửa chỗ này hỏng chỗ kia, hoặc khó viết test vì phải dựng cả database.',
  khong: 'App nhỏ, một lớp vài chục dòng, chưa ai than phiền. Tách sớm quá thì phải nhảy qua nhiều file mới hiểu một việc.',
  that: [
    ['Kiến trúc .NET', 'Áp dụng cho cả tầng: giao diện, nghiệp vụ và truy cập dữ liệu nằm ở ba project riêng'],
    ['Game Programming Patterns', 'Tách nhân vật thành phần nhập phím, phần vật lý, phần hình ảnh. Người làm vật lý sửa mà không cần biết phần hình'],
    ['React', 'Tài liệu khuyên đưa phần code không phải giao diện ra module riêng, component chỉ việc dùng'],
  ],
  java: { n: 'Main.java', p: 'Cùng cách tách. `record` của Java hợp cho lớp chỉ giữ dữ liệu.', l: `
import java.util.ArrayList;
import java.util.List;

record Mon(String ten, int gia) {}

record HoaDon(List<Mon> mon) {
    int tong() { return mon.stream().mapToInt(Mon::gia).sum(); }
}

class InHoaDon {
    String chay(HoaDon hd) {
        StringBuilder s = new StringBuilder();
        for (Mon x : hd.mon()) s.append(x.ten()).append(" ").append(x.gia()).append("\\n");
        return s.append("Tổng ").append(hd.tong()).toString();
    }
}

class KhoHoaDon {
    private final List<HoaDon> ds = new ArrayList<>();
    int luu(HoaDon hd) { ds.add(hd); return ds.size(); }
}

public class Main {
    public static void main(String[] args) {
        HoaDon hd = new HoaDon(List.of(new Mon("Phở", 45), new Mon("Trà", 5)));
        System.out.println(new InHoaDon().chay(hd));
        System.out.println("đã lưu " + new KhoHoaDon().luu(hd));
    }
}` },
  sau: [
    { k: 'h', t: '“Một lý do” nghĩa là gì?' },
    { k: 'p', t: 'Robert C. Martin sau này nói rõ hơn vì chữ “lý do” dễ gây tranh cãi: mỗi module chỉ nên chịu trách nhiệm trước **một nhóm người** (actor). Một người có thể đóng nhiều vai, nhưng mỗi vai nên có phần code riêng.' },
    { k: 'h', t: 'Trước khi tách' },
    { k: 'ma', n: 'om-dom.js', l: ['class HoaDon {', '  tong()     { … }          // kế toán yêu cầu', '  inRaGiay() { … }          // quản lý cửa hàng yêu cầu', '  luuVaoDb() { … }          // đội kỹ thuật yêu cầu', '  guiEmail() { … }          // đội chăm sóc khách yêu cầu', '}'] },
    { k: 'h', t: 'Năm chữ SOLID trong một bảng' },
    { k: 'bang', head: ['Chữ', 'Nguyên tắc', 'Một câu'], rows: [['S', 'Một trách nhiệm', 'Một lý do để sửa'], ['O', 'Mở–đóng', 'Thêm được mà không sửa code cũ'], ['L', 'Thay thế Liskov', 'Lớp con dùng được ở mọi chỗ của lớp cha'], ['I', 'Tách giao diện', 'Đừng bắt ai phụ thuộc hàm họ không dùng'], ['D', 'Đảo phụ thuộc', 'Dựa vào cam kết, không dựa vào lớp cụ thể']] },
  ],
  phongVan: [
    ['Nguyên tắc một trách nhiệm là gì?', 'Một lớp chỉ nên có một lý do để thay đổi, hay nói rõ hơn là chỉ phục vụ một nhóm người yêu cầu. Ví dụ tách tính tiền, in và lưu hóa đơn.'],
    ['Làm sao biết một lớp làm quá nhiều?', 'Thử tả nó trong một câu mà không dùng chữ “và”. Xem lịch sử Git: nhiều người sửa cùng file vì các lý do khác nhau. Xem test: phải dựng nhiều thứ không liên quan.'],
    ['Tách nhỏ mãi có tốt không?', 'Không. Mỗi lớp thêm vào là một chỗ phải đọc. Tách khi có lý do thật, không tách cho đủ nguyên tắc.'],
  ],
  loi: ['Hiểu thành “mỗi lớp một hàm”.', 'Tách xong nhưng các lớp vẫn sửa thẳng dữ liệu của nhau.', 'Đặt tên `XuLyChung` rồi nhét mọi thứ vào.'],
  lam: ['Lấy một lớp dài nhất trong dự án của bạn. Ghi cạnh mỗi hàm: ai là người sẽ yêu cầu sửa nó?', 'Lớp `BaiViet` có `noiDung`, `demTu()`, `luuFile()`, `xuatHtml()`. Tách thành các lớp hợp lý.'],
  dap: { h: 'Đáp án BaiViet', l: ['class BaiViet {', '  constructor(noiDung) { this.noiDung = noiDung; }', '  demTu() { return this.noiDung.trim().split(/\\s+/).length; }', '}', 'class KhoBaiViet { luu(bai) { /* ghi file */ } }', 'class XuatHtml   { chay(bai) { return "<p>" + bai.noiDung + "</p>"; } }', '// Nhớ xử lý ký tự < > trước khi đưa vào HTML thật.'] },
  nho: ['Một lớp, một lý do để sửa.', 'Hỏi “ai sẽ yêu cầu sửa cái này?”.', 'Nhiều hàm không sao, miễn cùng một chuyện.', 'Tả lớp mà phải dùng chữ “và” là dấu hiệu nên tách.', 'Đừng tách khi chưa có lý do thật.'],
  notes: [
    { h: 'Phép thử chữ “và”', tag: 'Mẹo', p: '“Lớp này tính tiền **và** gửi email” là hai lớp.' },
    { h: 'Lý do là ai?', tag: 'Ý tưởng', p: 'Mỗi nhóm người yêu cầu thay đổi là một lý do.' },
    { h: 'SOLID', tag: 'Tên gọi', p: 'Một trách nhiệm, Mở–đóng, Liskov, Tách giao diện, Đảo phụ thuộc.' },
  ],
  src: ['wSrp', 'wSolid', 'netPrin', 'gppComp', 'react'],
  ex: [
    m.dien('cuoi', 'hd.tong()', ['this.tong()', '50', 'hd.mon.length'], 'Lớp in hỏi hóa đơn, không tự tính.'),
    m.dien('luu', 'this.#ds', ['hd.mon', 'HoaDon', 'console'], 'Danh sách là chuyện riêng của kho.'),
    m.dien('in', 'InHoaDon', ['HoaDon', 'KhoHoaDon', 'TongHoaDon'], 'Việc trình bày thuộc về lớp in.'),
    m.hoiDong('tong', ['dong', 'luu', 'tao'], 'Đổi cách làm tròn thì chỉ sửa ở đây.'),
    m.hoiDong('kho', ['in', 'cuoi', 'tong'], 'Cách cất giữ có thể đổi mà hai lớp kia không biết.'),
    { t: 'order', q: 'Xếp thứ tự tách một lớp ôm đồm:', items: ['Liệt kê các việc lớp đang làm', 'Ghi ai sẽ yêu cầu sửa từng việc', 'Gom việc theo từng nhóm người', 'Chuyển mỗi nhóm sang một lớp, chạy lại test'], e: 'Tách theo lý do thay đổi, không theo số dòng.' },
    chon('Câu tả nào cho thấy lớp cần tách?', '“Đọc file và gửi email và vẽ biểu đồ”', ['“Giữ giỏ hàng của một khách”', '“Tính khoảng cách giữa hai điểm”', '“Cất và lấy hóa đơn trong database”'], 'Cất và lấy là cùng một chuyện, còn ba việc kia thì không.'),
    chon('Đổi mẫu in hóa đơn làm sai số tiền. Nguyên nhân hay gặp?', 'In và tính tiền nằm chung một lớp', ['Máy in hỏng', 'Hóa đơn quá dài', 'Thiếu hàm tĩnh'], 'Hai việc trộn vào nhau nên sửa việc này đụng việc kia.'),
    chon('Lớp `NgayThang` có 12 hàm đều về ngày tháng. Có vi phạm không?', 'Không, vì cùng một chuyện', ['Có, vì nhiều hơn 1 hàm', 'Có, vì nhiều hơn 10 hàm', 'Có, phải tách thành 12 lớp'], 'Nguyên tắc không đếm số hàm.'),
    chon('Chữ S trong SOLID là gì?', 'Single responsibility', ['Singleton', 'Static', 'State'], 'Một trách nhiệm.'),
    chon('Lợi ích nào thấy ngay khi viết test?', 'Thử phần tính tiền mà không cần database', ['Test tự viết', 'Không cần test nữa', 'Test chạy song song'], '`HoaDon` không còn dính gì tới chỗ lưu.'),
  ],
});
