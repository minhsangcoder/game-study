// Strategy: thay cách làm khi đang chạy.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('ship.js', `
class ShipThuong {
  phi(kg) { return kg * 5; } @thuong
}
class ShipNhanh {
  phi(kg) { return 20 + kg * 8; } @nhanh
}
class GioHang {
  constructor(kg, cach) { this.kg = kg; this.cach = cach; } @kt
  doiCach(cach) {
    this.cach = cach; @doi
  }
  phiShip() {
    return this.cach.phi(this.kg); @uy
  }
}
const gio = new GioHang(3, new ShipThuong()); @tao
console.log(gio.phiShip()); @g1
gio.doiCach(new ShipNhanh()); @bam
console.log(gio.phiShip()); @g2`, {
  thuong: 'Cách thường: 5 cho mỗi kg.',
  nhanh: 'Cách nhanh: 20 cố định, cộng 8 cho mỗi kg.',
  kt: 'Giỏ giữ số kg và **một cách tính**.',
  doi: 'Thay cách tính khi giỏ đang dùng.',
  uy: 'Giỏ không tự tính. Nó hỏi cách tính đang giữ.',
  tao: 'Giỏ 3 kg, mặc định giao thường.',
  g1: 'Hỏi phí ship.',
  bam: 'Khách bấm “Giao nhanh”.',
  g2: 'Cùng một dòng như trên, ra số khác.',
});
const t = (o = {}) => vat('thường', 'ShipThuong', { phi: 'kg × 5' }, o);
const n = (o = {}) => vat('nhanh', 'ShipNhanh', { phi: '20 + kg × 8' }, o);
const gio = (c: string, o = {}) => vat('giỏ', 'GioHang', { kg: 3, cach: c }, { tro: ['gio'], ...o });

export default baiOop({
  intro: 'Ứng dụng bản đồ cho chọn đi xe máy, đi bộ hay xe buýt. Điểm đi, điểm đến giữ nguyên, chỉ cách tính đường thay đổi. Mỗi cách tính là một chiến lược (strategy).',
  tu: [
    { t: 'Strategy', n: 'Đưa mỗi cách làm vào một đối tượng riêng, cùng một giao diện, để thay nhau được lúc chạy.', dung: 'Khi có nhiều cách làm **cùng một việc**.', vd: 'Wikipedia lấy ví dụ xe hơi: phanh thường và phanh ABS là hai chiến lược, đổi bằng `setBrakeBehavior()`.', loi: 'Tạo strategy khi chỉ có một cách làm.', src: ['wStrat'] },
    { t: 'Ngữ cảnh (context)', n: 'Đối tượng đang giữ một strategy và nhờ nó làm việc.', dung: 'Ngữ cảnh chỉ biết giao diện chung, không hỏi “bạn là cách nào”.', vd: 'Trong bài là `GioHang`. Trong ví dụ xe hơi là chiếc xe.', loi: 'Ngữ cảnh có dòng `if (cach instanceof ShipNhanh)`.', src: ['wStrat'] },
    { t: 'Hàm so sánh (comparator)', n: 'Hàm nói hai phần tử cái nào đứng trước. Đây là strategy ở dạng một hàm.', dung: 'Đưa vào hàm sắp xếp. Thuật toán giữ nguyên, tiêu chí thay đổi.', vd: '`ds.sort((a, b) => a.gia - b.gia)` xếp theo giá.', loi: 'Trong JavaScript, trả về `true`/`false` thay vì số âm, 0, số dương.', src: ['wStrat'] },
  ],
  vanDe: [
    'Hàm tính phí ship có `if (cach === "thuong") … else if (cach === "nhanh") …`. Hàm ước tính ngày giao cũng có chuỗi `if` y hệt. Hàm in nhãn cũng vậy. Thêm “giao trong ngày” là sửa ba nơi.',
    'Strategy gom mỗi cách thành **một đối tượng**. Giỏ hàng chỉ giữ một cái và nhờ nó tính.',
  ],
  file: 'ship.js', ma: m,
  buoc: [
    ['tao', 'Tạo giỏ 3 kg, đưa vào cách giao thường.', [t({ tone: 'xet' })]],
    ['kt', 'Giỏ giữ cách tính trong ô `cach`.', [t(), gio('→ thường', { tone: 'xet', moi: ['cach'] })]],
    ['g1', 'Hỏi phí.', null],
    ['uy', 'Giỏ chuyển câu hỏi cho cách đang giữ.', [t({ tone: 'chon', moi: ['phi'] }), gio('→ thường')]],
    ['thuong', '3 × 5 = **15**.', null, '15'],
    ['bam', 'Khách đổi ý, chọn giao nhanh. Tạo cách mới.', [t(), n({ tone: 'xet' }), gio('→ thường')]],
    ['doi', 'Chỉ **một ô** đổi. Giỏ vẫn là giỏ cũ, không mất món nào.', [t(), n(), gio('→ nhanh', { tone: 'chon', moi: ['cach'] })]],
    ['g2', 'Gọi lại đúng dòng cũ.', null],
    ['uy', 'Lần này câu hỏi tới cách giao nhanh.', [t(), n({ tone: 'chon', moi: ['phi'] }), gio('→ nhanh')]],
    ['nhanh', '20 + 3 × 8 = **44**.', [t(), n({ tone: 'xong' }), gio('→ nhanh', { tone: 'xong' })], '44'],
  ],
  yTuong: ['Mỗi cách làm là một đối tượng, **cùng tên hàm**.', 'Ngữ cảnh giữ một cách và nhờ nó làm.', 'Đổi cách là gán lại một ô, đổi được lúc đang chạy.', 'Đây là đa hình và hợp thành dùng cùng nhau.'],
  hoi: ['Nếu dùng kế thừa (`GioHangNhanh extends GioHang`), khách đổi ý thì sao?', 'Phải tạo giỏ mới rồi chép hết sang', ['Gọi `doiCach()`', 'Không cần làm gì', 'Trình duyệt tự đổi'], 'Lớp của một đối tượng cố định từ lúc tạo. Ô `cach` thì gán lại được.'],
  nen: 'Có từ hai cách làm cùng một việc, chọn lúc chạy: phí ship, cách xếp danh sách, độ khó của máy, cách nén file.',
  khong: 'Chỉ khác nhau một con số. Khi đó truyền con số vào là đủ, ví dụ `phi(kg, donGia)`.',
  that: [
    ['Sắp xếp', '`sort()` của JavaScript và `Comparator` của Java: thuật toán giữ nguyên, bạn đưa cách so sánh'],
    ['Xe hơi (Wikipedia)', 'Lớp xe nhờ một đối tượng phanh, thay phanh lúc chạy được'],
    ['Kiểm tra dữ liệu (Wikipedia)', 'Chọn cách kiểm tra theo loại dữ liệu, nguồn dữ liệu hay lựa chọn của người dùng'],
  ],
  java: { n: 'Main.java', p: 'Interface có một hàm thì Java cho viết strategy bằng lambda.', l: `
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

interface CachShip { int phi(int kg); }

class GioHang {
    private final int kg;
    private CachShip cach;
    GioHang(int kg, CachShip cach) { this.kg = kg; this.cach = cach; }
    void doiCach(CachShip c) { cach = c; }
    int phiShip() { return cach.phi(kg); }
}

public class Main {
    public static void main(String[] args) {
        GioHang gio = new GioHang(3, kg -> kg * 5);
        System.out.println(gio.phiShip());              // 15
        gio.doiCach(kg -> 20 + kg * 8);
        System.out.println(gio.phiShip());              // 44

        List<String> ds = new ArrayList<>(List.of("bưởi", "na", "cam"));
        ds.sort(Comparator.comparing(String::length));  // strategy có sẵn trong Java
        System.out.println(ds);                         // [na, cam, bưởi]
    }
}` },
  sau: [
    { k: 'h', t: 'Dùng hàm cho gọn' },
    { k: 'p', t: 'Trong JavaScript, strategy chỉ có một hàm thì truyền thẳng hàm. Dùng lớp khi mỗi cách có nhiều hàm, hoặc cần giữ dữ liệu riêng.' },
    { k: 'ma', l: ['const SHIP = {', '  thuong: kg => kg * 5,', '  nhanh:  kg => 20 + kg * 8,', '};', 'const phi = SHIP[cachChon](3);'] },
    { k: 'h', t: 'Phân biệt với các mẫu gần giống' },
    { k: 'bang', head: ['Mẫu', 'Câu hỏi nó trả lời'], rows: [['Strategy', 'Làm việc này **bằng cách nào**? Người dùng hoặc cấu hình chọn'], ['State', 'Đang ở **tình trạng nào**? Đối tượng tự chuyển'], ['Factory', '**Tạo** loại nào?']] },
    { k: 'p', t: 'Ba mẫu hay đi cùng nhau: người dùng chọn chữ “nhanh”, factory tạo `ShipNhanh`, giỏ hàng giữ nó làm strategy.' },
    { k: 'h', t: 'Dữ liệu cần cho mỗi cách khác nhau' },
    { k: 'p', t: 'Giao nhanh cần biết khoảng cách, giao thường thì không. Truyền cả đơn hàng thì cách nào cũng đủ dữ liệu nhưng biết hơi nhiều. Đưa dữ liệu riêng vào hàm khởi tạo của từng cách thường gọn hơn: `new ShipNhanh(khoangCach)`.' },
  ],
  phongVan: [
    ['Strategy là gì? Cho ví dụ.', 'Mỗi thuật toán nằm trong một đối tượng cùng interface, thay nhau được lúc chạy. Ví dụ phí ship thường và nhanh, hay `Comparator` khi sắp xếp.'],
    ['Strategy và State khác gì?', 'Cấu trúc gần như nhau, khác ý định. Strategy do bên ngoài chọn và các cách không biết nhau. State thì đối tượng tự chuyển, các trạng thái thường biết trạng thái kế tiếp.'],
    ['Strategy giúp gì cho nguyên tắc mở–đóng?', 'Thêm cách mới là thêm một lớp, lớp ngữ cảnh không phải sửa.'],
  ],
  loi: ['Ngữ cảnh vẫn có `if` theo loại strategy.', 'Tạo năm lớp chỉ khác một con số.', 'Hàm so sánh trả về đúng/sai thay vì số.'],
  lam: ['Thêm cách “miễn phí từ 5 kg trở lên”. Kiểm tra lớp `GioHang` có phải sửa không.', 'Xếp danh sách sách theo ba tiêu chí: tên, giá, năm. Lưu ba hàm so sánh trong một bảng.'],
  dap: { h: 'Đáp án xếp sách', l: ['const XEP = {', '  ten: (a, b) => a.ten.localeCompare(b.ten, "vi"),', '  gia: (a, b) => a.gia - b.gia,', '  nam: (a, b) => b.nam - a.nam,      // mới nhất trước', '};', 'const xepSach = (ds, tieuChi) => [...ds].sort(XEP[tieuChi]);'] },
  nho: ['Nhiều cách làm một việc, mỗi cách một đối tượng.', 'Ngữ cảnh giữ một cách và nhờ nó.', 'Đổi được khi đang chạy.', 'Một hàm thì truyền thẳng hàm là đủ.', 'Khác một con số thì chỉ cần truyền số.'],
  notes: [
    { h: 'Strategy', tag: 'Khái niệm', p: 'Cùng việc, nhiều cách, thay nhau lúc chạy.' },
    { h: 'Bạn đã dùng rồi', tag: 'Ví dụ', p: 'Hàm so sánh đưa vào `sort()` là một strategy.' },
    { h: 'Strategy hay State?', tag: 'Hay nhầm', p: 'Bên ngoài chọn là Strategy. Tự chuyển là State.' },
  ],
  src: ['wStrat', 'wGof', 'wState'],
  ex: [
    m.dien('uy', 'this.cach.phi', ['this.phi', 'ShipThuong.phi', 'this.kg.phi'], 'Nhờ cách đang giữ, không ghi cứng cách nào.'),
    m.dien('doi', 'this.cach = cach', ['cach = this.cach', 'this.kg = cach', 'return cach'], 'Gán lại ô giữ cách tính.'),
    m.dien('bam', 'new ShipNhanh()', ['ShipNhanh.phi', 'gio', 'new GioHang()'], 'Đưa vào một đối tượng có hàm `phi`.'),
    m.hoiDong('uy', ['kt', 'g1', 'tao'], 'Nhờ dòng này mà giỏ không cần `if` nào.'),
    m.hoiDong('doi', ['bam', 'uy', 'nhanh'], 'Kế thừa không làm được điều này.'),
    { t: 'order', q: 'Xếp thứ tự từ lúc khách bấm “Giao nhanh”:', items: ['Tạo đối tượng ShipNhanh', 'Gán vào ô `cach` của giỏ', 'Gọi `phiShip()`', 'ShipNhanh tính và trả về 44'], e: 'Giỏ hàng không đổi, chỉ ô `cach` đổi.' },
    chon('Giỏ 2 kg, giao nhanh. Phí là bao nhiêu?', '36', ['10', '28', '44'], '20 + 2 × 8 = 36.'),
    chon('`[3, 10, 2].sort((a, b) => b - a)` cho kết quả gì?', '[10, 3, 2]', ['[2, 3, 10]', '[10, 2, 3]', '[3, 10, 2]'], '`b - a` xếp giảm dần. Đổi cách so sánh là đổi strategy.'),
    chon('Bốn cách ship chỉ khác đơn giá mỗi kg. Nên làm gì?', 'Truyền đơn giá vào một hàm', ['Viết bốn lớp', 'Viết bốn factory', 'Dùng Singleton'], 'Khác con số thì để trong dữ liệu.'),
    chon('Trong game, máy có ba mức khó, đổi được giữa trận. Mẫu nào hợp?', 'Strategy', ['Singleton', 'Factory method', 'Không mẫu nào'], 'Ba cách ra quyết định, thay nhau khi đang chạy.'),
    chon('Dòng nào phá hỏng ý nghĩa của Strategy?', '`if (this.cach instanceof ShipNhanh)`', ['`this.cach.phi(this.kg)`', '`this.cach = cach`', '`new ShipThuong()`'], 'Ngữ cảnh lại phải biết từng loại.'),
  ],
});
