// Giao diện (interface).
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('giao-dien.js', `
class GhiChu {
  constructor(chu) { this.chu = chu; }
  luu() { return 'ghi chú: ' + this.chu; } @gc
}
class BanVe {
  constructor(net) { this.net = net; }
  luu() { return 'bản vẽ ' + this.net + ' nét'; } @bv
}
class DongHo {
  gio() { return '09:00'; }
}
function luuHet(ds) {
  for (const x of ds) { @lap
    if (typeof x.luu !== 'function') { @hoi
      console.log('bỏ qua'); @bo
      continue;
    }
    console.log('Lưu ' + x.luu()); @luu
  }
}
luuHet([new GhiChu('mua sữa'), new DongHo(), new BanVe(12)]); @goi`, {
  gc: 'Ghi chú biết tự lưu.',
  bv: 'Bản vẽ cũng biết tự lưu, dù không họ hàng gì với ghi chú.',
  lap: 'Lấy từng thứ trong danh sách.',
  hoi: 'Hỏi: “bạn có `luu()` không?”, không hỏi “bạn là lớp gì?”.',
  bo: 'Không làm được việc này thì bỏ qua.',
  luu: 'Làm được thì gọi. Mỗi thứ tự lưu theo cách của mình.',
  goi: 'Ba lớp không có cha chung, vẫn đưa vào cùng một hàm.',
});
const gc = (o = {}) => vat('ghi chú', 'GhiChu', { chu: 'mua sữa', 'luu()': 'có' }, o);
const dh = (o = {}) => vat('đồng hồ', 'DongHo', { 'gio()': 'có', 'luu()': 'không' }, o);
const bv = (o = {}) => vat('bản vẽ', 'BanVe', { net: 12, 'luu()': 'có' }, o);

export default baiOop({
  intro: 'Ổ điện không quan tâm bạn cắm quạt hay máy tính, miễn là phích vừa. Hình dạng ổ cắm là một bản cam kết giữa hai bên. Trong code, bản cam kết đó gọi là interface.',
  tu: [
    { t: 'Interface (giao diện)', n: 'Bản cam kết: ai nhận nó thì phải có đủ các hàm được liệt kê.', dung: 'Đặt tên theo khả năng: `LuuDuoc`, `SoSanhDuoc`.', vd: 'Tài liệu C# gọi interface là một “hợp đồng”. Java có `Comparable`: lớp nào nhận thì `sort` xếp được.', loi: 'Nhồi mười hàm vào một interface, ai nhận cũng phải viết hàm trống.', src: ['csIf'] },
    { t: 'Cài đặt (implement)', n: 'Viết đủ các hàm mà interface đòi.', dung: 'Java, TypeScript viết `implements`. C# viết sau dấu hai chấm.', vd: 'Tài liệu TypeScript: `class Sonar implements Pingable`. Lớp `Ball` thiếu hàm `ping()` thì báo lỗi.', loi: 'Trong TypeScript, tưởng `implements` tự thêm hàm hay kiểu vào lớp. Nó chỉ kiểm tra.', src: ['tsCls', 'csIf'] },
    { t: 'Kiểu con vịt (duck typing)', n: 'Không hỏi thuộc lớp nào, chỉ hỏi có hàm cần gọi không.', dung: 'Cách tự nhiên của JavaScript và Python.', vd: 'Python giải thích: trông như vịt, kêu như vịt thì chắc là vịt.', loi: 'Không kiểm tra gì cả, tới lúc chạy mới báo “x.luu is not a function”.', src: ['pyGlo'] },
  ],
  vanDe: [
    'App có nút “Lưu tất cả”. Ghi chú, bản vẽ, bản thu âm đều lưu được, nhưng chúng chẳng cùng họ. Ép chúng kế thừa một lớp cha chung chỉ để có hàm `luu()` là gượng.',
    'Điều nút Lưu cần không phải “bạn là gì” mà là “**bạn có lưu được không**”. Interface trả lời đúng câu đó.',
  ],
  file: 'giao-dien.js', ma: m,
  buoc: [
    ['goi', 'Đưa ba thứ khác họ vào cùng một hàm.', [gc(), dh(), bv()]],
    ['lap', 'Thứ đầu tiên: ghi chú.', [gc({ tro: ['x'], tone: 'xet' }), dh(), bv()]],
    ['hoi', 'Có `luu()` không? **Có**.', [gc({ tro: ['x'], tone: 'chon', moi: ['luu()'] }), dh(), bv()]],
    ['gc', 'Gọi `luu()` của ghi chú.', null, 'Lưu ghi chú: mua sữa'],
    ['lap', 'Thứ hai: đồng hồ.', [gc({ tone: 'xong' }), dh({ tro: ['x'], tone: 'xet' }), bv()]],
    ['hoi', 'Có `luu()` không? **Không**.', [gc({ tone: 'xong' }), dh({ tro: ['x'], tone: 'sai', moi: ['luu()'] }), bv()]],
    ['bo', 'Bỏ qua, đi tiếp. Không cần biết nó là đồng hồ.', null, 'bỏ qua'],
    ['lap', 'Thứ ba: bản vẽ.', [gc({ tone: 'xong' }), dh({ tone: 'bo' }), bv({ tro: ['x'], tone: 'xet' })]],
    ['hoi', 'Có `luu()`. **Có**.', [gc({ tone: 'xong' }), dh({ tone: 'bo' }), bv({ tro: ['x'], tone: 'chon', moi: ['luu()'] })]],
    ['bv', 'Gọi `luu()` của bản vẽ. Cách lưu khác, lời gọi giống nhau.', null, 'Lưu bản vẽ 12 nét'],
  ],
  yTuong: ['Interface nói **làm được gì**, không nói **là gì**.', 'Lớp không họ hàng vẫn nhận chung một interface.', 'Một lớp nhận được nhiều interface.', 'Nơi gọi chỉ biết interface, nên thay lớp nào vào cũng được.'],
  hoi: ['Vì sao không cho `GhiChu` và `BanVe` kế thừa một lớp cha `ThuLuuDuoc`?', 'Vì chúng chỉ giống ở một khả năng, không cùng loại', ['Vì JavaScript không có kế thừa', 'Vì lớp cha chạy chậm', 'Vì hai lớp khác tên'], 'Mỗi lớp chỉ có một lớp cha. Dùng suất đó cho một khả năng nhỏ là phí.'],
  nen: 'Nơi gọi chỉ cần một khả năng, còn ai cung cấp thì tùy. Rất hợp để thay bằng bản giả lúc kiểm thử.',
  khong: 'Chỉ có một lớp và không định thay. Tạo interface cho từng lớp chỉ làm gấp đôi số file.',
  that: [
    ['Java', '`Comparable`, `Runnable`, `List` là interface. `ArrayList` và `LinkedList` đều nhận `List`'],
    ['C#', 'Struct không kế thừa được lớp khác, nhưng vẫn nhận interface'],
    ['TypeScript', '`implements` kiểm tra lớp có đủ hàm không. Kiểu so theo hình dạng, nên có đủ hàm là dùng được dù không ghi `implements`'],
    ['JavaScript', '`for...of` chạy được với mọi thứ có `[Symbol.iterator]`: mảng, chuỗi, `Map`, hay lớp bạn tự viết'],
  ],
  java: { n: 'Main.java', p: 'Java bắt ghi rõ `implements`. Danh sách kiểu `List<LuuDuoc>` thì không bỏ đồng hồ vào được, nên không cần hỏi lúc chạy. Lỗi bị bắt sớm hơn.', l: `
import java.util.List;

interface LuuDuoc {
    String luu();
    default void luuVaBao() {              // hàm có sẵn, từ Java 8
        System.out.println("Lưu " + luu());
    }
}

record GhiChu(String chu) implements LuuDuoc {
    public String luu() { return "ghi chú: " + chu; }
}

record BanVe(int net) implements LuuDuoc, Comparable<BanVe> {
    public String luu() { return "bản vẽ " + net + " nét"; }
    public int compareTo(BanVe b) { return net - b.net; }
}

public class Main {
    public static void main(String[] args) {
        List<LuuDuoc> ds = List.of(new GhiChu("mua sữa"), new BanVe(12));
        for (LuuDuoc x : ds) x.luuVaBao();
    }
}` },
  sau: [
    { k: 'h', t: 'Viết bằng TypeScript' },
    { k: 'ma', n: 'giao-dien.ts', l: ['interface LuuDuoc { luu(): string }', '', 'class GhiChu implements LuuDuoc {', '  constructor(private chu: string) {}', '  luu() { return "ghi chú: " + this.chu; }', '}', '', 'function luuHet(ds: LuuDuoc[]) {', '  for (const x of ds) console.log("Lưu " + x.luu());', '}', '', 'luuHet([new GhiChu("mua sữa"), { luu: () => "đồ viết tay" }]);  // cả hai đều hợp lệ'] },
    { k: 'h', t: 'Viết code theo interface' },
    { k: 'p', t: 'Cuốn Design Patterns (1994) có một câu hay được nhắc lại: “Program to an interface, not an implementation”, nghĩa là dựa vào bản cam kết, đừng dựa vào một lớp cụ thể.' },
    { k: 'so', badH: 'Dựa vào lớp cụ thể', goodH: 'Dựa vào cam kết', bad: '`ArrayList<String> ds = new ArrayList<>();` ở mọi tham số', good: '`List<String> ds = new ArrayList<>();`, sau này đổi loại danh sách chỉ sửa một chỗ' },
  ],
  phongVan: [
    ['Interface để làm gì?', 'Để nơi gọi chỉ phụ thuộc vào khả năng cần dùng, không phụ thuộc lớp cụ thể. Nhờ vậy thay lớp khác vào được, và lúc kiểm thử đưa bản giả vào.'],
    ['Một lớp nhận hai interface có hàm mặc định trùng tên thì sao?', 'Trong Java, trình biên dịch báo lỗi cho tới khi lớp tự viết lại hàm đó.'],
    ['JavaScript không có interface, vậy làm sao?', 'Dựa vào kiểu con vịt: có hàm thì gọi. Muốn kiểm tra sớm thì dùng TypeScript.'],
  ],
  loi: ['Interface quá to.', 'Tạo interface cho lớp chỉ có một bản và không bao giờ thay.', 'Quên kiểm tra trong JavaScript nên lỗi tới lúc chạy mới lộ.'],
  lam: ['Viết lớp `DaiSo` dùng được với `for...of`, chạy từ số đầu tới số cuối.', 'Tìm trong app của bạn hai lớp không cùng họ mà cùng làm được một việc, đặt tên cho khả năng đó.'],
  dap: { h: 'Đáp án DaiSo', l: ['class DaiSo {', '  constructor(dau, cuoi) { this.dau = dau; this.cuoi = cuoi; }', '  *[Symbol.iterator]() {', '    for (let i = this.dau; i <= this.cuoi; i++) yield i;', '  }', '}', 'console.log([...new DaiSo(3, 6)]);   // [3, 4, 5, 6]'] },
  nho: ['Interface: cam kết làm được gì.', 'Một lớp một cha, nhưng nhiều interface.', 'Đặt tên theo khả năng.', 'Nơi gọi dựa vào interface thì dễ thay, dễ kiểm thử.', 'JavaScript dùng kiểu con vịt, TypeScript kiểm tra giúp.'],
  notes: [
    { h: 'Interface trả lời câu gì?', tag: 'Khái niệm', p: '“Nó làm được gì?”, không phải “nó là gì?”.' },
    { h: 'Vì sao dễ kiểm thử?', tag: 'Lợi ích', p: 'Đưa bản giả có cùng hàm vào thay cho database hay mạng.' },
    { h: 'Kiểu con vịt', tag: 'JavaScript', p: 'Có hàm cần gọi là dùng được, không cần khai báo.' },
  ],
  src: ['csIf', 'tsCls', 'pyGlo', 'wGof', 'wMulti'],
  ex: [
    m.dien('hoi', "'function'", ["'object'", "'class'", "'luu'"], '`typeof` của một hàm là `"function"`.'),
    m.dien('luu', 'x.luu()', ['x.gio()', 'ds.luu()', 'GhiChu.luu()'], 'Gọi hàm lưu của chính thứ đang xét.'),
    m.dien('goi', 'luuHet', ['luu', 'GhiChu', 'new LuuHet'], 'Đưa cả danh sách vào hàm.'),
    m.hoiDong('hoi', ['lap', 'bo', 'gc'], 'Hỏi khả năng thay vì hỏi loại.'),
    m.hoiDong('goi', ['bv', 'luu', 'bo'], 'Không cần lớp cha chung.'),
    { t: 'order', q: 'Xếp thứ tự khi thiết kế bằng interface:', items: ['Xem nơi gọi cần khả năng gì', 'Đặt tên cho khả năng đó', 'Liệt kê ít hàm nhất có thể', 'Cho các lớp cài đặt'], e: 'Bắt đầu từ người dùng, không bắt đầu từ lớp.' },
    chon('Tên interface nào nói rõ khả năng?', '`SoSanhDuoc`', ['`LopCha1`', '`DuLieuChung`', '`QuanLy`'], 'Đọc tên là biết làm được gì.'),
    chon('Một lớp Java có thể có gì?', 'Một lớp cha và nhiều interface', ['Nhiều lớp cha và một interface', 'Nhiều lớp cha', 'Chỉ một interface'], 'Đó là cách Java tránh bài toán kim cương.'),
    chon('Trong TypeScript, đối tượng `{ luu: () => "x" }` đưa vào chỗ cần `LuuDuoc` được không?', 'Được, vì đủ hình dạng', ['Không, vì thiếu `implements`', 'Không, vì không phải lớp', 'Được, nhưng luôn trả về undefined'], 'TypeScript so theo hình dạng.'),
    chon('Vì sao viết `List<String> ds = new ArrayList<>()`?', 'Để sau này đổi loại danh sách chỉ sửa một chỗ', ['Vì chạy nhanh hơn', 'Vì ArrayList không có kiểu', 'Vì List tạo được đối tượng'], 'Phần còn lại của code chỉ biết `List`.'),
    chon('Khi nào không cần interface?', 'Chỉ có một lớp và không định thay', ['Có ba nhà cung cấp thanh toán', 'Cần bản giả để kiểm thử', 'Nhiều lớp khác họ cùng lưu được'], 'Thêm interface lúc đó chỉ thêm file phải đọc.'),
  ],
});
