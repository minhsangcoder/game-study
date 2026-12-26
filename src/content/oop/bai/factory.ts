// Factory: giao việc tạo đối tượng cho một chỗ.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('tao-dich.js', `
class Slime {
  constructor() { this.mau = 10; } @cs
  keu() { return 'nhớp nhép'; }
}
class Doi {
  constructor() { this.mau = 6; } @cd
  keu() { return 'chít chít'; }
}
const BANG = { slime: Slime, doi: Doi };
function taoDich(loai) {
  const Lop = BANG[loai]; @tra
  if (!Lop) throw new Error('không có loại ' + loai); @kiem
  return new Lop(); @tao
}
for (const loai of ['slime', 'doi']) { @lap
  const d = taoDich(loai); @goi
  console.log(d.keu() + ' ' + d.mau); @in
}`, {
  cs: 'Slime có 10 máu.',
  cd: 'Dơi có 6 máu.',
  tra: 'Tra bảng: chữ này ứng với lớp nào?',
  kiem: 'Chữ lạ thì báo lỗi ngay, nói rõ chữ nào.',
  tao: 'Tạo đối tượng từ lớp vừa tra được.',
  lap: 'Dữ liệu màn chơi chỉ là những chữ, có thể đọc từ file.',
  goi: 'Xin một con địch theo tên. Nơi này **không nhắc tới lớp nào**.',
  in: 'Dùng như nhau, vì con nào cũng có `keu()` và `mau`.',
});
const bang = (o = {}) => vat('BANG', 'bảng tra', { slime: 'lớp Slime', doi: 'lớp Doi' }, o);
const sl = (o = {}) => vat('slime', 'Slime', { mau: 10 }, o);
const dd = (o = {}) => vat('dơi', 'Doi', { mau: 6 }, o);

export default baiOop({
  intro: 'Ở quán, bạn nói “một phở bò”, bếp lo phần còn lại. Bạn không cần biết nồi nào, dao nào. Factory là cái bếp đó: nói tên món, nhận về món đã làm xong.',
  tu: [
    { t: 'Factory', n: 'Hàm hoặc đối tượng chuyên tạo đối tượng khác, để nơi gọi khỏi phải biết lớp cụ thể.', dung: 'Khi loại cần tạo chỉ biết lúc chạy: đọc từ file, từ API, từ lựa chọn của người dùng.', vd: 'Hàm `taoDich("slime")` đọc tên từ dữ liệu màn chơi (ví dụ minh họa).', loi: 'Bọc mọi lệnh `new` trong factory dù chỉ có một loại.', src: ['wFact'] },
    { t: 'Factory method', n: 'Mẫu trong sách Design Patterns: lớp cha gọi một hàm tạo, lớp con ghi đè hàm đó để quyết định tạo gì.', dung: 'Khi lớp cha có sẵn quy trình và chỉ khác nhau ở thứ được tạo ra.', vd: 'Wikipedia lấy ví dụ trò mê cung: mê cung thường tạo phòng thường, mê cung phép ghi đè hàm tạo phòng để ra phòng phép.', loi: 'Gọi mọi hàm có chữ `tao` là factory method. Hàm tra bảng trong bài hay được gọi là simple factory.', src: ['wFact', 'wGof'] },
    { t: 'Bảng đăng ký (registry)', n: 'Bảng nối tên với lớp hoặc hàm tạo tương ứng.', dung: 'Thêm loại mới là thêm một dòng vào bảng.', vd: '`const BANG = { slime: Slime, doi: Doi }` (ví dụ minh họa của bài).', loi: 'Tra bằng chữ người dùng gửi lên mà không kiểm tra chữ đó có trong bảng.', src: ['wFact'] },
  ],
  vanDe: [
    'File màn chơi ghi: `["slime", "doi", "slime"]`. Chương trình phải biến **chữ** thành **đối tượng**. Viết chuỗi `if (loai === "slime") new Slime()` ở mọi chỗ cần tạo thì thêm một loại địch là phải đi tìm sửa hết.',
    'Factory gom việc “chọn lớp nào để tạo” về **một chỗ**.',
  ],
  file: 'tao-dich.js', ma: m,
  buoc: [
    ['lap', 'Màn chơi có hai chữ. Lấy chữ đầu: `slime`.', [bang()]],
    ['goi', 'Đưa chữ cho factory.', null],
    ['tra', 'Tra bảng: `slime` ứng với lớp `Slime`.', [bang({ tone: 'chon', moi: ['slime'] })]],
    ['kiem', 'Có trong bảng. Đi tiếp.', null],
    ['tao', 'Tạo đối tượng từ lớp đó.', null],
    ['cs', 'Slime tự đặt máu của mình.', [bang(), sl({ tone: 'xet', moi: ['mau'] })]],
    ['in', 'Nơi gọi dùng nó mà không biết tên lớp.', [bang(), sl({ tro: ['d'], tone: 'xong' })], 'nhớp nhép 10'],
    ['lap', 'Chữ tiếp theo: `doi`.', [bang(), sl()]],
    ['goi', '**Cùng dòng code**, khác chữ đưa vào.', null],
    ['tra', 'Tra bảng: `doi` ứng với lớp `Doi`.', [bang({ tone: 'chon', moi: ['doi'] }), sl()]],
    ['tao', 'Tạo.', null],
    ['cd', 'Dơi có 6 máu.', [bang(), sl(), dd({ tone: 'xet', moi: ['mau'] })]],
    ['in', 'Xong. Thêm loại địch mới chỉ cần viết lớp và thêm một dòng vào bảng.', [bang(), sl(), dd({ tro: ['d'], tone: 'xong' })], 'chít chít 6'],
  ],
  yTuong: ['Một chỗ duy nhất biết **chữ nào ứng với lớp nào**.', 'Nơi gọi chỉ biết các hàm chung.', 'Chữ lạ thì báo lỗi rõ ngay tại factory.', 'Thêm loại mới: thêm lớp và một dòng trong bảng.'],
  hoi: ['Khi nào chỉ cần `new` thẳng, không cần factory?', 'Lúc viết code đã biết chắc cần lớp nào', ['Loại đọc từ file', 'Loại do người dùng chọn', 'Loại do API trả về'], 'Không có gì để chọn thì không cần người chọn hộ.'],
  nen: 'Loại cần tạo chỉ biết lúc chạy, hoặc việc tạo cần nhiều bước mà bạn không muốn chép ở nhiều nơi.',
  khong: 'Chỉ có một lớp và một cách tạo. `new HoaDon()` rõ hơn `HoaDonFactory.create()`.',
  that: [
    ['DOM', '`document.createElement("div")`: đưa tên thẻ, trình duyệt trả về đúng loại phần tử. Bạn không gọi `new HTMLDivElement()`'],
    ['Java', '`List.of(…)` trả về một `List` mà bạn không cần biết lớp thật bên trong'],
    ['Mê cung (Wikipedia)', '`MagicMazeGame` ghi đè `makeRoom()` để tạo phòng phép, phần dựng mê cung ở lớp cha giữ nguyên'],
  ],
  java: { n: 'Main.java', p: 'Hai kiểu cạnh nhau. `XuongDich` tra bảng (simple factory). `Man` dùng **factory method**: lớp con ghi đè hàm tạo.', l: `
import java.util.Map;
import java.util.function.Supplier;

interface Dich { String keu(); }
class Slime implements Dich { public String keu() { return "nhớp nhép"; } }
class Doi implements Dich   { public String keu() { return "chít chít"; } }

class XuongDich {
    private static final Map<String, Supplier<Dich>> BANG =
        Map.of("slime", Slime::new, "doi", Doi::new);

    static Dich tao(String loai) {
        Supplier<Dich> s = BANG.get(loai);
        if (s == null) throw new IllegalArgumentException("không có loại " + loai);
        return s.get();
    }
}

abstract class Man {
    protected abstract Dich taoDich();              // factory method
    String batDau() { return "gặp: " + taoDich().keu(); }
}
class Hang extends Man { protected Dich taoDich() { return new Doi(); } }

public class Main {
    public static void main(String[] args) {
        System.out.println(XuongDich.tao("slime").keu());
        System.out.println(new Hang().batDau());
    }
}` },
  sau: [
    { k: 'h', t: 'Ba thứ cùng mang tên “factory”' },
    { k: 'bang', head: ['Tên', 'Cách làm'], rows: [['Simple factory', 'Một hàm tra bảng hoặc `switch` rồi `new`. Không nằm trong 23 mẫu của sách'], ['Factory method', 'Lớp cha gọi hàm tạo, lớp con ghi đè'], ['Abstract factory', 'Một đối tượng tạo ra cả bộ đồ hợp nhau, ví dụ nút và ô nhập cùng một giao diện']] },
    { k: 'h', t: 'Cẩn thận khi tra bằng chữ từ bên ngoài' },
    { k: 'p', t: 'Trong JavaScript, `BANG["constructor"]` không phải `undefined`, vì mọi đối tượng thường đều thừa hưởng nó từ `Object.prototype`. Chữ do người dùng gửi lên thì dùng `Map`, hoặc kiểm tra bằng `Object.hasOwn`.' },
    { k: 'ma', l: ['const BANG = new Map([["slime", Slime], ["doi", Doi]]);', 'const Lop = BANG.get(loai);', 'if (!Lop) throw new Error("không có loại " + loai);'] },
    { k: 'h', t: 'Khi lớp chỉ khác nhau ở con số' },
    { k: 'p', t: 'Slime và Dơi mà chỉ khác máu và tiếng kêu thì không cần hai lớp. Một lớp `Dich` cùng bảng dữ liệu là đủ: `{ slime: { mau: 10, keu: "nhớp nhép" } }`.' },
  ],
  phongVan: [
    ['Factory giải quyết vấn đề gì?', 'Tách nơi dùng khỏi nơi chọn lớp. Nơi gọi chỉ biết interface, còn việc chọn và tạo gom về một chỗ, nên thêm loại mới ít phải sửa.'],
    ['Factory method khác simple factory thế nào?', 'Simple factory là một hàm chọn lớp theo tham số. Factory method dựa vào kế thừa: lớp cha gọi hàm tạo trừu tượng, lớp con quyết định tạo gì.'],
    ['Factory khác hàm khởi tạo ở đâu?', 'Hàm khởi tạo luôn tạo đúng lớp của nó. Factory có thể trả về lớp con, trả lại đối tượng có sẵn, và có tên nói rõ ý.'],
  ],
  loi: ['Rải `switch (loai)` ở nhiều nơi thay vì một chỗ.', 'Chữ lạ thì trả về `null` im lặng, lỗi nổ ở nơi khác.', 'Tạo factory cho lớp chỉ có một loại.'],
  lam: ['Thêm loại `rong` có 50 máu. Đếm xem phải sửa mấy chỗ.', 'Viết factory `taoXuat(duoi)` nhận `"json"` hoặc `"csv"` và trả về đối tượng có hàm `xuat(ds)`.'],
  dap: { h: 'Đáp án taoXuat', l: ['class XuatJson { xuat(ds) { return JSON.stringify(ds); } }', 'class XuatCsv  { xuat(ds) { return ds.map(d => Object.values(d).join(",")).join("\\n"); } }', '', 'const XUAT = new Map([["json", XuatJson], ["csv", XuatCsv]]);', 'function taoXuat(duoi) {', '  const Lop = XUAT.get(duoi);', '  if (!Lop) throw new Error("chưa hỗ trợ ." + duoi);', '  return new Lop();', '}', '// CSV thật còn phải bọc ngoặc kép khi ô có dấu phẩy.'] },
  nho: ['Gom việc chọn lớp để tạo về một chỗ.', 'Nơi gọi chỉ biết hàm chung.', 'Thêm loại: thêm lớp và một dòng trong bảng.', 'Chữ lạ thì báo lỗi ngay.', 'Chỉ có một loại thì cứ `new`.'],
  notes: [
    { h: 'Factory để làm gì?', tag: 'Khái niệm', p: 'Đưa tên, nhận đối tượng. Nơi gọi khỏi biết lớp cụ thể.' },
    { h: 'Factory method', tag: 'Hay nhầm', p: 'Lớp cha gọi hàm tạo, lớp con ghi đè. Khác với hàm tra bảng.' },
    { h: 'Ví dụ có sẵn', tag: 'Ví dụ', p: '`document.createElement("div")`.' },
  ],
  src: ['wFact', 'wGof'],
  ex: [
    m.dien('tra', 'BANG[loai]', ['BANG.loai', 'new BANG()', 'loai[BANG]'], 'Dùng ngoặc vuông vì tên nằm trong biến. `BANG.loai` sẽ tìm đúng chữ “loai”.'),
    m.dien('tao', 'new Lop()', ['Lop', 'new Slime()', 'BANG'], 'Tạo từ lớp vừa tra được, không ghi cứng lớp nào.'),
    m.dien('kiem', '!Lop', ['Lop', 'loai', '!BANG'], 'Tra không thấy thì ra `undefined`.'),
    m.hoiDong('goi', ['tao', 'cs', 'kiem'], 'Nơi gọi chỉ biết chữ và các hàm chung.'),
    m.hoiDong('kiem', ['tra', 'in', 'lap'], 'Báo ngay tại chỗ thì dễ sửa hơn nhiều.'),
    { t: 'order', q: 'Xếp thứ tự các việc trong `taoDich("doi")`:', items: ['Tra chữ `doi` trong bảng', 'Kiểm tra có tìm thấy không', 'Tạo đối tượng từ lớp', 'Trả đối tượng về nơi gọi'], e: 'Kiểm tra trước khi tạo.' },
    chon('File màn chơi ghi nhầm `"slim"`. Chuyện gì xảy ra?', 'Lỗi “không có loại slim” ngay lúc tạo', ['Tạo ra Slime', 'Tạo ra Doi', 'Không có gì xảy ra'], 'Lỗi nói rõ chữ sai nên sửa được ngay.'),
    chon('Thêm loại địch mới cần sửa mấy chỗ code cũ?', 'Một dòng trong bảng', ['Mọi nơi gọi `taoDich`', 'Cả hai lớp cũ', 'Vòng lặp màn chơi'], 'Cộng thêm lớp mới, là code mới chứ không phải code cũ.'),
    chon('Cái nào là factory có sẵn trong trình duyệt?', '`document.createElement("img")`', ['`console.log("img")`', '`Math.max(1, 2)`', '`"img".length`'], 'Đưa tên, nhận về đúng loại phần tử.'),
    chon('Mười loại địch chỉ khác nhau máu và tốc độ. Nên làm gì?', 'Một lớp và một bảng số liệu', ['Mười lớp', 'Mười factory', 'Mười hàm tĩnh'], 'Khác dữ liệu thì để trong dữ liệu.'),
    chon('Trong factory method, ai quyết định tạo lớp nào?', 'Lớp con ghi đè hàm tạo', ['Người dùng gõ tên lớp', 'Bảng tra', 'Trình biên dịch'], 'Lớp cha chỉ giữ quy trình chung.'),
  ],
});
