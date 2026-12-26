// I: tách nhỏ giao diện.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('may-van-phong.js', `
class MayDaNang {
  in(x) { console.log('in ' + x); } @inDN
  quet() { return 'ảnh quét'; } @quet
}
class MayInNho {
  in(x) { console.log('in nhỏ ' + x); } @inNho
}
function phongIn(may) {
  may.in('hợp đồng'); @canIn
}
function saoChep(mayQuet, mayIn) {
  mayIn.in(mayQuet.quet()); @canHai
}
const to = new MayDaNang(); @to
const nho = new MayInNho(); @nho
phongIn(to); @g1
phongIn(nho); @g2
saoChep(to, nho); @g3`, {
  inDN: 'Máy đa năng biết in.',
  quet: 'Và biết quét.',
  inNho: 'Máy nhỏ chỉ biết in. Không ai bắt nó phải có `quet()`.',
  canIn: 'Phòng in chỉ đòi đúng một khả năng: in.',
  canHai: 'Sao chép cần hai vai: một thứ quét được, một thứ in được. Hai vai có thể là hai máy.',
  to: 'Máy to.',
  nho: 'Máy nhỏ.',
  g1: 'Máy to vào vai máy in.',
  g2: 'Máy nhỏ cũng vào vai đó được.',
  g3: 'Mỗi máy đóng một vai.',
});
const to = (o = {}) => vat('máy to', 'MayDaNang', { 'in()': 'có', 'quet()': 'có' }, o);
const nho = (o = {}) => vat('máy nhỏ', 'MayInNho', { 'in()': 'có' }, o);

export default baiOop({
  intro: 'Tuyển người trực quầy mà đòi biết nấu ăn, lái xe và sửa điện thì hoặc không ai nộp đơn, hoặc họ ghi bừa là biết. Chỉ đòi đúng việc cần làm thì ai hợp cũng vào được.',
  tu: [
    { t: 'Tách giao diện (interface segregation)', n: 'Đừng bắt ai phụ thuộc vào những hàm họ không dùng.', dung: 'Nhìn từ phía **người gọi**: họ cần mấy hàm? Interface chỉ nên có chừng đó.', vd: 'Robert C. Martin rút ra ý này khi tư vấn cho Xerox. Phần mềm máy in của họ có một lớp `Job` dùng cho mọi việc, sửa một chút cũng mất một giờ để build lại.', loi: 'Tách tới mức mỗi interface một hàm mà nơi nào cũng phải nhận cả năm cái.', src: ['wIsp'] },
    { t: 'Interface béo (fat interface)', n: 'Interface gom hàm của nhiều nhóm người dùng khác nhau.', dung: 'Dấu hiệu: lớp nhận nó phải viết hàm trống hoặc ném “không hỗ trợ”.', vd: 'Ở Xerox, việc bấm ghim lại dính tới mọi hàm của việc in, dù không bao giờ gọi.', loi: 'Cứ thêm hàm vào interface có sẵn vì “tiện”.', src: ['wIsp'] },
    { t: 'Interface theo vai (role interface)', n: 'Interface đặt theo một vai mà người gọi cần: in được, quét được.', dung: 'Một lớp đóng được nhiều vai thì nhận nhiều interface.', vd: 'Xerox sửa bằng cách cho mỗi loại việc một interface: việc in, việc bấm ghim. Lớp `Job` vẫn nhận tất cả.', loi: 'Đặt interface theo lớp (`IMayDaNang`) thay vì theo vai.', src: ['wIsp', 'csIf'] },
  ],
  vanDe: [
    'Bạn viết interface `MayVanPhong` có `in()`, `quet()`, `fax()`, `bamGhim()`. Máy đa năng nhận hết, rất đẹp. Rồi công ty mua máy in nhỏ. Nó phải viết ba hàm trống chỉ để “cho đủ”.',
    'Người gọi `fax()` không biết đó là hàm trống. Bấm gửi, không lỗi, và bản fax không bao giờ đi. Vấn đề nằm ở interface đòi quá nhiều.',
  ],
  file: 'may-van-phong.js', ma: m,
  buoc: [
    ['to', 'Máy to: in và quét.', [to({ tone: 'xet' })]],
    ['nho', 'Máy nhỏ: chỉ in, và **không phải giả vờ** biết quét.', [to(), nho({ tone: 'xet' })]],
    ['g1', 'Đưa máy to cho phòng in.', [to({ tro: ['may'], tone: 'chon', moi: ['in()'] }), nho()]],
    ['canIn', 'Phòng in chỉ dùng `in()`. Nó không biết máy còn quét được.', null],
    ['inDN', 'Máy to in.', null, 'in hợp đồng'],
    ['g2', 'Đưa máy nhỏ vào cùng hàm đó. Đủ điều kiện, vì chỉ đòi `in()`.', [to(), nho({ tro: ['may'], tone: 'chon', moi: ['in()'] })]],
    ['inNho', 'Máy nhỏ in.', null, 'in nhỏ hợp đồng'],
    ['g3', 'Sao chép cần hai vai. Máy to quét, máy nhỏ in.', [to({ tro: ['mayQuet'], tone: 'chon', moi: ['quet()'] }), nho({ tro: ['mayIn'], tone: 'chon', moi: ['in()'] })]],
    ['quet', 'Máy to quét ra ảnh.', null],
    ['inNho', 'Máy nhỏ in ảnh đó.', [to({ tone: 'xong' }), nho({ tone: 'xong' })], 'in nhỏ ảnh quét'],
  ],
  yTuong: ['Interface viết cho **người gọi**, không viết theo lớp.', 'Nhiều interface nhỏ tốt hơn một interface to.', 'Một lớp nhận được nhiều vai cùng lúc.', 'Hàm trống hoặc “không hỗ trợ” là dấu hiệu phải tách.'],
  hoi: ['Hàm `sapXep(ds)` cần gì ở mỗi phần tử?', 'Chỉ cần so sánh được với nhau', ['Phải là lớp HangHoa', 'Phải có tên, giá, ảnh', 'Phải lưu được vào database'], 'Đòi ít nhất thì dùng được cho nhiều thứ nhất.'],
  nen: 'Interface có nhóm hàm mà một số lớp phải để trống, hoặc sửa một hàm làm nhiều nơi không liên quan phải build lại.',
  khong: 'Mọi người dùng đều gọi đủ các hàm. Khi đó tách ra chỉ thêm tên phải nhớ.',
  that: [
    ['Java', '`Comparable` có một hàm, `Runnable` có một hàm. Lớp nào nhận cũng dễ'],
    ['Web API', 'Trang và worker dùng chung một mixin, nên hàm hẹn giờ có ở cả hai nơi mà worker không phải nhận phần giao diện'],
    ['C#', 'Một lớp nhận nhiều interface được, nên tách nhỏ không làm mất gì'],
  ],
  java: { n: 'Main.java', p: 'Java cho gộp hai vai ngay trên kiểu tham số: `<M extends InDuoc & QuetDuoc>`.', l: `
interface InDuoc   { void in(String x); }
interface QuetDuoc { String quet(); }

class MayDaNang implements InDuoc, QuetDuoc {
    public void in(String x) { System.out.println("in " + x); }
    public String quet() { return "ảnh quét"; }
}

class MayInNho implements InDuoc {
    public void in(String x) { System.out.println("in nhỏ " + x); }
}

public class Main {
    static void saoChep(QuetDuoc q, InDuoc i) { i.in(q.quet()); }

    static <M extends InDuoc & QuetDuoc> void tuSaoChep(M may) { may.in(may.quet()); }

    public static void main(String[] args) {
        MayDaNang to = new MayDaNang();
        saoChep(to, new MayInNho());
        tuSaoChep(to);                 // MayInNho vào đây thì không biên dịch được
    }
}` },
  sau: [
    { k: 'h', t: 'Trước khi tách' },
    { k: 'ma', n: 'beo.ts', l: ['interface MayVanPhong {', '  in(x: string): void;', '  quet(): string;', '  fax(so: string): void;', '}', '', 'class MayInNho implements MayVanPhong {', '  in(x: string) { … }', '  quet(): string { throw new Error("không hỗ trợ"); }', '  fax() { /* trống: gửi fax mà không có gì xảy ra */ }', '}'] },
    { k: 'h', t: 'Áp dụng cho cả hàm và API' },
    { k: 'p', t: 'Không có interface thì ý này vẫn dùng được: hàm chỉ nên nhận đúng thứ nó cần. `guiThu(nguoiDung)` mà chỉ dùng email thì viết `guiThu(email)`. Test cũng dễ hơn, khỏi dựng cả một người dùng.' },
    { k: 'h', t: 'Ba nguyên tắc nói về cùng một dấu hiệu' },
    { k: 'p', t: 'Hàm ném “không hỗ trợ” vừa phá lời hứa của lớp cha (L), vừa cho thấy interface quá to (I). Thường sửa I xong là L tự hết.' },
  ],
  phongVan: [
    ['Nguyên tắc tách giao diện là gì?', 'Không bắt lớp nào phụ thuộc vào hàm nó không dùng. Chia interface to thành các interface nhỏ theo vai mà người gọi cần.'],
    ['Khác gì với nguyên tắc một trách nhiệm?', 'Một trách nhiệm nhìn từ phía lớp: vì sao phải sửa nó. Tách giao diện nhìn từ phía người gọi: họ bị buộc phải biết những gì.'],
    ['Tách bao nhiêu là đủ?', 'Theo cách dùng thật. Các hàm luôn được gọi cùng nhau thì để chung.'],
  ],
  loi: ['Viết hàm trống cho đủ interface.', 'Tách mỗi hàm một interface dù luôn dùng chung.', 'Truyền cả đối tượng to khi chỉ cần một trường.'],
  lam: ['Interface `NhanVat` có `di()`, `boi()`, `bay()`, `noiChuyen()`. Tách ra cho cá, chim và dân làng.', 'Tìm một hàm trong dự án của bạn nhận cả đối tượng nhưng chỉ dùng một trường, rồi sửa lại.'],
  dap: { h: 'Đáp án tách NhanVat', l: ['interface DiDuoc   { di(): void }', 'interface BoiDuoc  { boi(): void }', 'interface BayDuoc  { bay(): void }', 'interface NoiDuoc  { noiChuyen(): void }', '', 'class Ca      implements BoiDuoc {}', 'class Chim    implements DiDuoc, BayDuoc {}', 'class DanLang implements DiDuoc, NoiDuoc {}', '// (thân hàm bỏ bớt cho gọn)'] },
  nho: ['Chỉ đòi đúng thứ người gọi cần.', 'Interface nhỏ theo vai, một lớp nhận nhiều vai.', 'Hàm trống là dấu hiệu interface quá to.', 'Hàm nhận tham số cũng vậy: đòi ít thôi.', 'Các hàm luôn đi cùng nhau thì đừng tách.'],
  notes: [
    { h: 'Nhìn từ phía nào?', tag: 'Ý tưởng', p: 'Từ phía người gọi: họ cần hàm nào thì interface có hàm đó.' },
    { h: 'Dấu hiệu interface béo', tag: 'Kiểm tra', p: 'Có lớp phải viết hàm trống hoặc ném “không hỗ trợ”.' },
    { h: 'Chuyện ở Xerox', tag: 'Nguồn gốc', p: 'Một lớp `Job` cho mọi việc, sửa chút xíu cũng build lại một giờ. Sửa bằng interface theo từng loại việc.' },
  ],
  src: ['wIsp', 'csIf', 'wSolid', 'gMixin'],
  ex: [
    m.dien('canIn', 'may.in', ['may.quet', 'may.fax', 'in.may'], 'Phòng in chỉ cần một khả năng.'),
    m.dien('canHai', 'mayQuet.quet()', ['mayIn.quet()', 'mayQuet.in()', 'this.quet()'], 'Người đóng vai quét mới biết quét.'),
    m.dien('g3', 'to, nho', ['nho, to', 'to', 'nho, nho'], 'Vai đầu tiên phải quét được, máy nhỏ thì không.'),
    m.hoiDong('canHai', ['canIn', 'g1', 'to'], 'Đòi hai vai, không đòi một chiếc máy làm được hết.'),
    m.hoiDong('inNho', ['quet', 'g3', 'canHai'], 'Không phải viết hàm trống cho đủ.'),
    { t: 'order', q: 'Xếp thứ tự tách một interface béo:', items: ['Liệt kê những nơi gọi nó', 'Ghi mỗi nơi dùng những hàm nào', 'Gom các hàm hay dùng cùng nhau thành một vai', 'Cho các lớp nhận đúng vai của mình'], e: 'Cách dùng thật quyết định cách tách.' },
    chon('Gọi `phongIn({ in: x => console.log(x) })` được không?', 'Được, vì có `in()`', ['Không, vì không phải máy in', 'Không, vì thiếu `quet()`', 'Được, nhưng in ra hai lần'], 'Đòi ít thì đối tượng viết tay cũng vào vai được, rất tiện để test.'),
    chon('Hàm `guiThu(nguoiDung)` chỉ dùng `nguoiDung.email`. Sửa thế nào?', 'Nhận thẳng `email`', ['Nhận thêm `donHang`', 'Nhận cả danh sách người dùng', 'Để nguyên và thêm interface'], 'Đừng đòi nhiều hơn mức cần.'),
    chon('Dấu hiệu nào cho thấy interface quá to?', 'Có lớp phải viết hàm trống', ['Interface có tên dài', 'Có hai lớp nhận nó', 'Nó được dùng nhiều'], 'Lớp bị bắt hứa điều nó không làm được.'),
    chon('Ba hàm `mo()`, `doc()`, `dong()` luôn được gọi cùng nhau. Có nên tách ba interface?', 'Không', ['Có, mỗi hàm một cái', 'Có, tách thành hai', 'Phải xóa bớt hàm'], 'Tách theo người dùng, không tách theo số hàm.'),
    chon('Hàm trống nguy hiểm hơn ném lỗi ở chỗ nào?', 'Không ai biết việc đã không được làm', ['Tốn bộ nhớ', 'Làm máy nóng', 'Không biên dịch được'], 'Bấm gửi fax, không báo gì, và fax không bao giờ đi.'),
  ],
});
