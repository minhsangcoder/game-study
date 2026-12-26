// State: đổi cách cư xử theo trạng thái.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('nhan-vat.js', `
class Dung {
  bam(nv, phim) {
    if (phim === 'A') nv.doi(new Nhay()); @dA
    if (phim === 'xuống') nv.doi(new Cui()); @dX
  }
}
class Nhay {
  bam(nv, phim) {
    if (phim === 'xuống') nv.doi(new BoNhao()); @nX
  }
}
class Cui { bam(nv, phim) {} }
class BoNhao { bam(nv, phim) {} }
class NhanVat {
  tt = new Dung();
  doi(moi) {
    this.tt = moi; @doi
    console.log(moi.constructor.name); @in
  }
  bam(phim) {
    this.tt.bam(this, phim); @uy
  }
}
const nv = new NhanVat(); @tao
nv.bam('A'); @b1
nv.bam('A'); @b2
nv.bam('xuống'); @b3`, {
  dA: 'Đang đứng, bấm A thì nhảy.',
  dX: 'Đang đứng, bấm xuống thì cúi.',
  nX: 'Đang nhảy, bấm xuống thì **bổ nhào**. Cùng một phím, khác ý nghĩa.',
  doi: 'Thay trạng thái đang giữ.',
  in: 'In tên trạng thái mới.',
  uy: 'Nhân vật không tự xử lý phím. Nó hỏi trạng thái hiện tại.',
  tao: 'Bắt đầu ở trạng thái đứng.',
  b1: 'Bấm A lần một.',
  b2: 'Bấm A lần hai, lúc đang ở trên không.',
  b3: 'Bấm xuống, lúc đang ở trên không.',
});
const nv = (s: string, o = {}) => vat('nhân vật', 'NhanVat', { tt: `→ ${s}` }, { tro: ['nv'], ...o });
const d = (o = {}) => vat('Đứng', 'trạng thái', { A: 'nhảy', xuống: 'cúi' }, o);
const nh = (o = {}) => vat('Nhảy', 'trạng thái', { A: 'không làm gì', xuống: 'bổ nhào' }, o);
const bn = (o = {}) => vat('Bổ nhào', 'trạng thái', { A: 'không làm gì', xuống: 'không làm gì' }, o);

export default baiOop({
  intro: 'Bấm nút nguồn khi điện thoại đang tắt thì máy bật. Bấm khi màn hình đang sáng thì màn hình tối. Cùng một nút, ý nghĩa tùy tình trạng của máy. Mẫu State viết đúng điều đó thành code.',
  tu: [
    { t: 'State', n: 'Mỗi trạng thái là một đối tượng. Đối tượng chính nhờ trạng thái hiện tại xử lý, nên đổi trạng thái là đổi cách cư xử.', dung: 'Khi cùng một thao tác có ý nghĩa khác nhau tùy tình trạng.', vd: 'Game Programming Patterns lấy ví dụ một nữ nhân vật: đứng, nhảy, cúi, bổ nhào. Wikipedia lấy ví dụ quạt điện: tắt, nhẹ, mạnh.', loi: 'Tạo cả bộ lớp cho hai trạng thái bật/tắt đơn giản.', src: ['gppState', 'wState'] },
    { t: 'Máy trạng thái (state machine)', n: 'Mô hình có một số trạng thái cố định, mỗi lúc ở đúng một trạng thái, và chuyển khi có tín hiệu.', dung: 'Vẽ ra giấy trước: ô là trạng thái, mũi tên là thao tác làm chuyển.', vd: 'Đang nhảy bấm xuống thì sang bổ nhào. Đang cúi thả phím xuống thì về đứng.', loi: 'Quên nghĩ tới các cặp “trạng thái này + phím kia” ít gặp.', src: ['gppState'] },
    { t: 'Chuyển trạng thái (transition)', n: 'Việc đi từ trạng thái này sang trạng thái khác.', dung: 'Nên đi qua **một hàm chung** để còn chạy việc lúc vào và lúc ra.', vd: 'Vào trạng thái cúi thì đổi hình sang tư thế cúi. Sách gọi đó là việc lúc vào (entry action).', loi: 'Gán thẳng trạng thái ở nhiều nơi, có nơi quên đổi hình.', src: ['gppState'] },
  ],
  vanDe: [
    'Nhân vật nhảy khi bấm A. Có lỗi: bấm A liên tục thì bay mãi lên trời. Thêm cờ `dangNhay`. Rồi thêm cúi, thêm cờ `dangCui`. Rồi bấm xuống, nhảy, thả xuống giữa không trung và nhân vật đứng thẳng trên trời. Thêm cờ nữa.',
    'Ba cờ đúng/sai cho **tám** tổ hợp, phần lớn là vô nghĩa, như vừa nhảy vừa cúi. Mẫu State nói: mỗi lúc chỉ ở **đúng một** trạng thái.',
  ],
  file: 'nhan-vat.js', ma: m,
  buoc: [
    ['tao', 'Nhân vật đang đứng.', [nv('Đứng', { tone: 'xet' }), d()]],
    ['b1', 'Bấm A.', null],
    ['uy', 'Hỏi trạng thái hiện tại: đứng.', [nv('Đứng'), d({ tone: 'chon', moi: ['A'] })]],
    ['dA', 'Đứng mà bấm A: nhảy.', null],
    ['doi', 'Nhân vật chuyển sang giữ trạng thái nhảy.', [nv('Nhảy', { moi: ['tt'], tone: 'chon' }), d(), nh()]],
    ['in', 'Đã nhảy.', null, 'Nhay'],
    ['b2', 'Bấm A **lần nữa**, lúc đang ở trên không.', [nv('Nhảy'), d(), nh()]],
    ['uy', 'Cùng dòng này, nhưng giờ hỏi trạng thái nhảy.', [nv('Nhảy'), d(), nh({ tone: 'chon', moi: ['A'] })]],
    ['nX', 'Nhảy không quan tâm phím A. Không có gì xảy ra, **lỗi bay lên trời biến mất** mà không cần cờ nào.', null],
    ['b3', 'Bấm xuống.', null],
    ['uy', 'Vẫn hỏi trạng thái nhảy.', [nv('Nhảy'), d(), nh({ tone: 'chon', moi: ['xuống'] })]],
    ['nX', 'Lần này khớp: bổ nhào.', null],
    ['doi', 'Đổi trạng thái.', [nv('Bổ nhào', { moi: ['tt'], tone: 'chon' }), d(), nh(), bn()]],
    ['in', 'Nếu đang đứng thì cùng phím này đã là cúi.', [nv('Bổ nhào', { tone: 'xong' }), d(), nh(), bn({ tone: 'xong' })], 'BoNhao'],
  ],
  yTuong: ['Mỗi trạng thái là một lớp, **cùng tên hàm**.', 'Đối tượng chính giữ đúng một trạng thái và nhờ nó xử lý.', 'Trạng thái quyết định chuyển sang đâu.', 'Không còn tổ hợp cờ vô nghĩa.'],
  hoi: ['Một đơn hàng có `daTra`, `daGiao`, `daHuy` đều là đúng/sai. Vấn đề là gì?', 'Có thể vừa “đã giao” vừa “đã hủy”', ['Tốn bộ nhớ', 'Không lưu được', 'Tên quá ngắn'], 'Một ô `trangThai` duy nhất thì không thể rơi vào tổ hợp vô nghĩa.'],
  nen: 'Cùng một thao tác có ý nghĩa khác nhau tùy tình trạng, và có từ ba bốn trạng thái trở lên với dữ liệu riêng.',
  khong: 'Chỉ có vài trạng thái và ít hành vi. Một ô `trangThai` cùng `switch` là đủ, và nên thử trước.',
  that: [
    ['Nhân vật game', 'Đứng, nhảy, cúi, bổ nhào. Thời gian gồng đòn chỉ có nghĩa khi đang cúi, nên để trong trạng thái cúi'],
    ['Quạt điện (Wikipedia)', 'Mỗi lần giật dây: tắt sang nhẹ, nhẹ sang mạnh, mạnh về tắt'],
    ['Đơn hàng', 'Chờ trả tiền, đã trả, đang giao, xong. Nút “Hủy” chỉ có nghĩa ở một số bước (ví dụ minh họa)'],
  ],
  java: { n: 'Main.java', p: 'Quạt điện. Trạng thái không có dữ liệu riêng thì dùng `enum` cho gọn: mỗi giá trị là một đối tượng có sẵn, không phải tạo mới.', l: `
enum Quat {
    TAT  { Quat giatDay() { return NHE; } },
    NHE  { Quat giatDay() { return MANH; } },
    MANH { Quat giatDay() { return TAT; } };

    abstract Quat giatDay();
}

public class Main {
    public static void main(String[] args) {
        Quat q = Quat.TAT;
        for (int i = 0; i < 4; i++) {
            q = q.giatDay();
            System.out.print(q + " ");
        }
        System.out.println();   // NHE MANH TAT NHE
    }
}` },
  sau: [
    { k: 'h', t: 'Ba bậc, đi từ dưới lên' },
    { k: 'bang', head: ['Cách', 'Hợp khi'], rows: [['Một ô `trangThai` và `switch`', 'Ít trạng thái, ít hàm'], ['Bảng chuyển', 'Nhiều trạng thái nhưng hành vi đơn giản'], ['Mỗi trạng thái một lớp', 'Trạng thái có dữ liệu và hành vi riêng']] },
    { k: 'ma', n: 'bang-chuyen.js', l: ['const CHUYEN = {', '  dung: { A: "nhay", xuong: "cui" },', '  nhay: { xuong: "boNhao", chamDat: "dung" },', '  cui:  { thaXuong: "dung" },', '};', 'const tiep = (tt, phim) => CHUYEN[tt]?.[phim] ?? tt;', 'tiep("nhay", "A");       // "nhay": phím không có trong bảng thì giữ nguyên'] },
    { k: 'h', t: 'Việc lúc vào và lúc ra' },
    { k: 'ma', l: ['doi(moi) {', '  this.tt.ra?.(this);', '  this.tt = moi;', '  this.tt.vao?.(this);     // đổi hình, phát tiếng, đặt lại đồng hồ', '}'] },
    { k: 'h', t: 'Dùng chung hay tạo mới?' },
    { k: 'p', t: 'Trạng thái không có dữ liệu riêng thì một bản dùng chung là đủ. Có dữ liệu riêng, như thời gian gồng, thì mỗi nhân vật cần bản của mình. Dùng chung thì hai người chơi sẽ gồng chung một đồng hồ.' },
  ],
  phongVan: [
    ['Mẫu State là gì?', 'Mỗi trạng thái là một đối tượng cùng interface. Đối tượng chính nhờ trạng thái hiện tại xử lý, nên khi trạng thái đổi thì cách cư xử đổi theo.'],
    ['State khác Strategy ở đâu?', 'Cấu trúc giống nhau, ý định khác. Strategy là cách làm do bên ngoài chọn, các cách không biết nhau. State thay đổi trong lúc chạy theo thao tác, và trạng thái thường tự chuyển sang trạng thái kế.'],
    ['Khi nào chỉ cần `switch`?', 'Khi có ít trạng thái và ít hàm phụ thuộc trạng thái. Khi cùng chuỗi `switch` lặp lại ở nhiều hàm thì chuyển sang State.'],
  ],
  loi: ['Dùng nhiều cờ đúng/sai thay cho một ô trạng thái.', 'Dùng chung một đối tượng trạng thái có dữ liệu riêng cho nhiều nhân vật.', 'Quên đường quay về: nhảy xong không bao giờ đứng lại.'],
  lam: ['Ví dụ còn thiếu đường về: thêm tín hiệu `chạm đất` để từ `Nhay` và `BoNhao` quay về `Dung`.', 'Vẽ máy trạng thái của một đơn hàng, ghi rõ bước nào được hủy.'],
  dap: { h: 'Đáp án chạm đất', l: ['class Nhay {', '  bam(nv, phim) {', "    if (phim === 'xuống') nv.doi(new BoNhao());", "    if (phim === 'chạm đất') nv.doi(new Dung());", '  }', '}', 'class BoNhao {', "  bam(nv, phim) { if (phim === 'chạm đất') nv.doi(new Dung()); }", '}'] },
  nho: ['Mỗi lúc đúng một trạng thái.', 'Trạng thái hiện tại quyết định phím có nghĩa gì.', 'Ba cờ đúng/sai là tám tổ hợp, phần lớn vô nghĩa.', 'Thử `switch` trước, lớp sau.', 'Vẽ ra giấy để thấy đường chuyển còn thiếu.'],
  notes: [
    { h: 'State', tag: 'Khái niệm', p: 'Cùng một thao tác, khác ý nghĩa tùy trạng thái đang giữ.' },
    { h: 'Bỏ cờ đúng/sai', tag: 'Mẹo', p: 'Các cờ không thể cùng đúng thì gộp thành một ô trạng thái.' },
    { h: 'Dữ liệu riêng', tag: 'Lưu ý', p: 'Trạng thái có dữ liệu riêng thì mỗi đối tượng cần một bản.' },
  ],
  src: ['gppState', 'wState', 'wStrat', 'wGof'],
  ex: [
    m.dien('uy', 'this.tt.bam', ['this.bam', 'nv.doi', 'Dung.bam'], 'Nhờ trạng thái đang giữ. Gọi `this.bam` là gọi lại chính nó mãi.'),
    m.dien('nX', 'new BoNhao()', ['new Cui()', 'new Dung()', 'new Nhay()'], 'Trên không mà bấm xuống thì bổ nhào.'),
    m.dien('doi', 'moi', ['new Dung()', 'this', 'null'], 'Giữ trạng thái vừa được đưa vào.'),
    m.hoiDong('uy', ['doi', 'b1', 'dA'], 'Cùng một dòng, kết quả tùy trạng thái.'),
    m.hoiDong('nX', ['dA', 'dX', 'b3'], 'Đang đứng thì cùng phím này lại là cúi.'),
    { t: 'order', q: 'Xếp thứ tự khi đang đứng mà bấm A:', items: ['Nhân vật nhận phím', 'Hỏi trạng thái Đứng', 'Đứng yêu cầu chuyển sang Nhảy', 'Nhân vật giữ trạng thái Nhảy'], e: 'Trạng thái quyết định, nhân vật chỉ giữ.' },
    chon('Bốn cờ đúng/sai độc lập tạo ra bao nhiêu tổ hợp?', '16', ['4', '8', '32'], '2 × 2 × 2 × 2. Phần lớn thường vô nghĩa.'),
    chon('Đang `Cui` mà bấm A, theo code trong bài thì sao?', 'Không có gì xảy ra', ['Nhảy', 'Bổ nhào', 'Báo lỗi'], '`Cui.bam` để trống. Muốn cúi mà nhảy được thì viết thêm ở đó.'),
    chon('Quạt đang ở mức mạnh, giật dây một lần thì sang gì?', 'Tắt', ['Nhẹ', 'Mạnh hơn', 'Giữ nguyên'], 'Vòng tắt, nhẹ, mạnh rồi lại tắt.'),
    chon('Hai người chơi dùng chung một đối tượng `Cui` có `thoiGianGong`. Lỗi gì?', 'Người này gồng làm đồng hồ người kia chạy', ['Không ai cúi được', 'Máy chạy chậm', 'Mất phím bấm'], 'Có dữ liệu riêng thì mỗi người cần một bản.'),
    chon('Dấu hiệu nên bỏ `switch` để dùng mẫu State?', 'Cùng chuỗi `switch (trangThai)` lặp ở nhiều hàm', ['Có hai trạng thái', 'Hàm có tham số', 'Chưa có lỗi nào'], 'Mỗi lần thêm trạng thái phải sửa mọi chuỗi `switch` đó.'),
  ],
});
