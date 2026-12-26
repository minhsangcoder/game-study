// L: con thay được cha.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('hinh-vuong.js', `
class ChuNhat {
  constructor(r, c) { this.r = r; this.c = c; }
  datRong(r) { this.r = r; } @r1
  datCao(c) { this.c = c; } @c1
  dienTich() { return this.r * this.c; }
}
class Vuong extends ChuNhat {
  constructor(canh) { super(canh, canh); }
  datRong(r) { this.r = r; this.c = r; } @r2
  datCao(c) { this.r = c; this.c = c; } @c2
}
function thu(h) {
  h.datRong(5); @rong
  h.datCao(4); @cao
  console.log(h.dienTich() === 20 ? 'đúng' : 'sai: ' + h.dienTich()); @xem
}
thu(new ChuNhat(1, 1)); @t1
thu(new Vuong(1)); @t2`, {
  r1: 'Đổi chiều rộng, chiều cao giữ nguyên.',
  c1: 'Đổi chiều cao, chiều rộng giữ nguyên.',
  r2: 'Hình vuông phải giữ bốn cạnh bằng nhau, nên đổi luôn cả chiều cao.',
  c2: 'Tương tự, đổi luôn cả chiều rộng.',
  rong: 'Người viết hàm này chỉ biết `h` là hình chữ nhật.',
  cao: 'Họ tin rằng đổi chiều cao thì chiều rộng vẫn là 5.',
  xem: '5 × 4 phải là 20. Với hình chữ nhật thì luôn đúng.',
  t1: 'Thử với hình chữ nhật thật.',
  t2: 'Đưa hình vuông vào chỗ của hình chữ nhật.',
});
const cn = (r: number, c: number, o = {}) => vat('hình A', 'ChuNhat', { rong: r, cao: c }, o);
const vu = (r: number, c: number, o = {}) => vat('hình B', 'Vuong (con của ChuNhat)', { rong: r, cao: c }, o);

export default baiOop({
  intro: 'Quán hết sữa bò, thay bằng sữa đậu nành mà cà phê vẫn uống được thì thay thế đó ổn. Thay bằng nước rửa chén, dù cũng là chất lỏng, thì không. Lớp con cũng phải thay được cho lớp cha theo nghĩa đó.',
  tu: [
    { t: 'Thay thế Liskov (Liskov substitution)', n: 'Chỗ nào dùng được lớp cha thì đưa lớp con vào cũng phải chạy đúng.', dung: 'Lấy test của lớp cha chạy với lớp con. Test nào hỏng là vi phạm.', vd: 'Barbara Liskov nêu ý này năm 1987, rồi cùng Jeannette Wing viết thành bài báo năm 1994.', loi: 'Chỉ xét “là một” theo nghĩa đời thường. Hình vuông là hình chữ nhật trong toán, nhưng chưa chắc trong code.', src: ['wLsp'] },
    { t: 'Điều kiện trước (precondition)', n: 'Điều người gọi phải bảo đảm trước khi gọi hàm.', dung: 'Lớp con **không được đòi hỏi nhiều hơn** lớp cha.', vd: 'Cha nhận mọi số tiền dương. Con chỉ nhận từ 100 trở lên thì người gọi cũ bị từ chối bất ngờ (ví dụ minh họa).', loi: 'Thêm kiểm tra ở lớp con rồi ném lỗi mà cha không ném.', src: ['wLsp'] },
    { t: 'Điều kiện sau (postcondition)', n: 'Điều hàm hứa sẽ đúng sau khi chạy xong.', dung: 'Lớp con **không được hứa ít hơn** lớp cha.', vd: '`datCao()` của hình chữ nhật hứa chiều rộng không đổi. Hình vuông phá lời hứa đó.', loi: 'Lời hứa chỉ nằm trong đầu, không ghi thành test.', src: ['wLsp'] },
  ],
  vanDe: [
    'Trong toán, hình vuông là một hình chữ nhật. Vậy `Vuong extends ChuNhat` nghe rất đúng. Code chạy, không lỗi cú pháp. Rồi một hàm viết từ năm ngoái bắt đầu tính sai diện tích.',
    'Chữ **L** nói: “là một” trong code nghĩa là **cư xử được như** lớp cha, không chỉ là cùng họ.',
  ],
  file: 'hinh-vuong.js', ma: m,
  buoc: [
    ['t1', 'Đưa một hình chữ nhật vào hàm thử.', [cn(1, 1, { tro: ['h'], tone: 'xet' })]],
    ['rong', 'Đặt chiều rộng là 5.', null],
    ['r1', 'Chỉ chiều rộng đổi.', [cn(5, 1, { tro: ['h'], tone: 'chon', moi: ['rong'] })]],
    ['cao', 'Đặt chiều cao là 4.', null],
    ['c1', 'Chỉ chiều cao đổi. Chiều rộng vẫn 5.', [cn(5, 4, { tro: ['h'], tone: 'chon', moi: ['cao'] })]],
    ['xem', '5 × 4 = 20, đúng như mong đợi.', [cn(5, 4, { tro: ['h'], tone: 'xong' })], 'đúng'],
    ['t2', 'Giờ đưa hình vuông vào **cùng hàm đó**. Trình biên dịch nào cũng cho qua, vì nó là lớp con.', [vu(1, 1, { tro: ['h'], tone: 'xet' })]],
    ['r2', 'Đặt chiều rộng 5: hình vuông tự đổi cả chiều cao thành 5.', [vu(5, 5, { tro: ['h'], tone: 'chon', moi: ['rong', 'cao'] })]],
    ['c2', 'Đặt chiều cao 4: chiều rộng cũng thành **4**. Lời hứa “chiều rộng không đổi” bị phá.', [vu(4, 4, { tro: ['h'], tone: 'sai', moi: ['rong', 'cao'] })]],
    ['xem', '4 × 4 = 16. Hàm `thu` không sai, lớp con mới sai.', null, 'sai: 16'],
  ],
  yTuong: ['Lớp con phải **giữ mọi lời hứa** của lớp cha.', 'Không đòi hỏi nhiều hơn, không hứa ít hơn.', 'Không ném lỗi mà lớp cha không ném.', 'Cách thử: chạy test của lớp cha với lớp con.'],
  hoi: ['Lớp cha `Chim` có `bay()`. Lớp `ChimCanhCut` ghi đè `bay()` để ném lỗi. Có ổn không?', 'Không, nơi gọi `bay()` cho mọi con chim sẽ hỏng', ['Có, vì chim cánh cụt không bay', 'Có, vì vẫn là lớp con', 'Không, vì tên quá dài'], 'Nếu không phải chim nào cũng bay thì `bay()` không nên nằm ở lớp `Chim`.'],
  nen: 'Trước khi viết `extends`, và khi thấy lớp con phải ném lỗi hoặc để trống hàm của cha.',
  khong: 'Lớp con chỉ dùng nội bộ ở một chỗ và không ai coi nó như lớp cha. Khi đó cũng nên hỏi có cần kế thừa không.',
  that: [
    ['Java', '`List.of(1, 2, 3)` trả về danh sách không sửa được. Gọi `add()` thì ném `UnsupportedOperationException`, dù kiểu vẫn là `List`'],
    ['Bài báo của Liskov và Wing (1994)', 'Thêm luật về lịch sử: con không được cho đổi thứ mà cha hứa là không đổi. Điểm sửa được không thể là con của điểm bất biến'],
  ],
  java: { n: 'Main.java', p: 'Sửa bằng cách không cho đổi kích thước sau khi tạo. Không còn `datRong`, `datCao` thì không còn lời hứa nào để phá.', l: `
interface Hinh { int dienTich(); }

record ChuNhat(int rong, int cao) implements Hinh {
    public int dienTich() { return rong * cao; }
    ChuNhat doiRong(int r) { return new ChuNhat(r, cao); }   // trả về hình mới
}

record Vuong(int canh) implements Hinh {
    public int dienTich() { return canh * canh; }
}

public class Main {
    public static void main(String[] args) {
        Hinh[] ds = { new ChuNhat(1, 4).doiRong(5), new Vuong(4) };
        for (Hinh h : ds) System.out.println(h.dienTich());   // 20, 16

        try {
            java.util.List.of(1, 2, 3).add(4);
        } catch (UnsupportedOperationException e) {
            System.out.println("List.of không cho thêm");
        }
    }
}` },
  sau: [
    { k: 'h', t: 'Ba cách sửa' },
    { k: 'bang', head: ['Cách', 'Khi nào dùng'], rows: [['Tách thành hai lớp ngang hàng cùng nhận `Hinh`', 'Chỉ cần tính diện tích chung'], ['Làm đối tượng không đổi được', 'Không cần sửa kích thước tại chỗ'], ['Bỏ lớp `Vuong`, dùng `ChuNhat(4, 4)`', 'Hình vuông không có gì đặc biệt']] },
    { k: 'h', t: 'Danh sách tự kiểm' },
    { k: 'p', t: 'Gợi ý do bài tự tổng hợp từ các luật của nguyên tắc:' },
    { k: 'list', items: ['Có hàm nào của cha mà con phải để trống hoặc ném lỗi?', 'Con có từ chối đầu vào mà cha chấp nhận?', 'Con có làm thêm điều gì khiến người gọi bất ngờ?', 'Nơi gọi có phải hỏi `instanceof` để né lớp con này?'] },
    { k: 'h', t: 'Viết lời hứa thành test' },
    { k: 'ma', n: 'loi-hua.js', l: ['// Một bộ test, chạy cho mọi lớp con', 'function thuChuNhat(tao) {', '  const h = tao();', '  h.datRong(5); h.datCao(4);', '  console.assert(h.r === 5, "đổi cao không được đổi rộng");', '}', 'thuChuNhat(() => new ChuNhat(1, 1));', 'thuChuNhat(() => new Vuong(1));      // báo ngay'] },
  ],
  phongVan: [
    ['Nguyên tắc Liskov là gì? Cho ví dụ vi phạm.', 'Lớp con phải dùng được ở mọi chỗ của lớp cha mà chương trình vẫn đúng. Vi phạm kinh điển: hình vuông kế thừa hình chữ nhật có `datRong`, `datCao`. Đổi chiều cao làm đổi luôn chiều rộng, nên code tính 5 × 4 ra 16.'],
    ['Vì sao trình biên dịch không bắt được lỗi này?', 'Nó chỉ kiểm tra tên hàm và kiểu. Lời hứa về cách cư xử thì phải bắt bằng test.'],
    ['Lớp con ném lỗi “không hỗ trợ” nói lên điều gì?', 'Lớp cha hứa quá nhiều. Nên tách phần không phải ai cũng làm được ra một interface riêng.'],
  ],
  loi: ['Kế thừa vì nghe giống ngoài đời.', 'Ghi đè hàm bằng thân trống hoặc ném lỗi.', 'Dùng `instanceof` để né lớp con hư.'],
  lam: ['Sửa ví dụ để cả hai lần thử đều cho kết quả hợp lý, theo một trong ba cách.', 'Sửa trường hợp `Chim` và `ChimCanhCut`.'],
  dap: { h: 'Đáp án chim cánh cụt', l: ['class Chim { an() { … } }', 'class ChimBay extends Chim { bay() { … } }', '', 'class Se extends ChimBay {}', 'class ChimCanhCut extends Chim { boi() { … } }', '', '// Nơi cần bay thì nhận ChimBay, không bao giờ gặp chim cánh cụt.'] },
  nho: ['Con phải cư xử được như cha.', 'Không đòi nhiều hơn, không hứa ít hơn.', 'Hàm ghi đè mà ném “không hỗ trợ” là dấu hiệu xấu.', 'Chạy test của cha với con để kiểm tra.', '“Là một” ngoài đời chưa chắc là “là một” trong code.'],
  notes: [
    { h: 'Hình vuông và chữ nhật', tag: 'Kinh điển', p: 'Đổi chiều cao của hình vuông làm đổi luôn chiều rộng, phá lời hứa của hình chữ nhật.' },
    { h: 'Dấu hiệu vi phạm', tag: 'Kiểm tra', p: 'Hàm ghi đè để trống, ném lỗi, hoặc nơi gọi phải dùng `instanceof`.' },
    { h: 'Cách kiểm tra', tag: 'Mẹo', p: 'Lấy nguyên bộ test của lớp cha chạy với lớp con.' },
  ],
  src: ['wLsp', 'wSolid'],
  ex: [
    m.dien('r2', 'this.c = r', ['this.c = 0', 'super.r = c', 'r = this.c'], 'Hình vuông buộc hai cạnh bằng nhau, và đây là chỗ phá lời hứa.'),
    m.dien('xem', '=== 20', ['=== 16', '=== 25', '=== 9'], '5 × 4 là điều người gọi mong đợi.'),
    m.dien('t2', 'new Vuong(1)', ['Vuong', 'new Hinh()', 'extends Vuong'], 'Đưa đối tượng lớp con vào chỗ lớp cha.'),
    m.hoiDong('c2', ['c1', 'cao', 't1'], 'Người gọi không hề biết chiều rộng cũng bị đổi.'),
    m.hoiDong('cao', ['r1', 'xem', 't2'], 'Niềm tin này đúng với lớp cha, và phải đúng cả với lớp con.'),
    { t: 'order', q: 'Xếp thứ tự kiểm tra một lớp con mới:', items: ['Liệt kê lời hứa của lớp cha', 'Viết mỗi lời hứa thành một test', 'Chạy test với lớp cha', 'Chạy cùng test với lớp con'], e: 'Test qua với cha mà hỏng với con là vi phạm.' },
    chon('Lớp con được phép làm gì?', 'Chấp nhận nhiều loại đầu vào hơn cha', ['Từ chối đầu vào cha chấp nhận', 'Ném lỗi mới mà cha không ném', 'Trả về ít hơn điều cha hứa'], 'Nới lỏng điều kiện thì người gọi cũ không bị ảnh hưởng.'),
    chon('`ThuMuaDuLieu extends Mang` nhưng `xoa()` ném lỗi. Nên làm gì?', 'Không kế thừa, chỉ chứa mảng bên trong', ['Bắt lỗi ở mọi nơi gọi', 'Đổi tên hàm `xoa`', 'Để im cho qua'], 'Không giữ được lời hứa của cha thì không nên là con.'),
    chon('Vì sao lỗi hình vuông khó tìm?', 'Không báo lỗi, chỉ ra số sai', ['Chương trình tắt ngay', 'Máy chạy chậm', 'Trình biên dịch báo nhầm dòng'], 'Kiểu vẫn đúng, chỉ cách cư xử là sai.'),
    chon('Làm hình không đổi được sau khi tạo giúp gì?', 'Không còn hàm đổi kích thước để phá lời hứa', ['Chạy nhanh gấp đôi', 'Không cần tính diện tích', 'Hình vuông có thêm cạnh'], 'Bất biến gỡ được nhiều vấn đề kiểu này.'),
    chon('Chữ L trong SOLID đặt theo tên ai?', 'Barbara Liskov', ['Linus Torvalds', 'Lillian', 'Leslie Lamport'], 'Bà nêu ý này trong một bài nói năm 1987.'),
  ],
});
