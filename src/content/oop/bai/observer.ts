// Observer: báo cho ai đã đăng ký.
import { baiOop, chon, ma, vat } from '../dung-bai';

const m = ma('su-kien.js', `
class SuKien {
  #nghe = [];
  dangKy(ham) {
    this.#nghe.push(ham); @dk
    return () => {
      this.#nghe = this.#nghe.filter(h => h !== ham); @huy
    };
  }
  bao(tin) {
    for (const h of this.#nghe) h(tin); @bao
  }
}
const roiCau = new SuKien(); @tao
const dem = { so: 0 };
roiCau.dangKy(ai => { dem.so++; console.log('thành tích: ' + ai); }); @a
const tat = roiCau.dangKy(ai => console.log('tiếng rơi')); @b
roiCau.bao('Mai'); @g1
tat(); @tat
roiCau.bao('Tú'); @g2`, {
  dk: 'Ghi tên người nghe vào danh sách.',
  huy: 'Chạy khi gọi hàm hủy: bỏ đúng người này khỏi danh sách.',
  bao: 'Báo tin cho từng người nghe. Không biết họ là ai.',
  tao: 'Sự kiện “có người rơi khỏi cầu”.',
  a: 'Phần thành tích đăng ký nghe.',
  b: 'Phần âm thanh cũng đăng ký, và giữ lại hàm hủy.',
  g1: 'Phần vật lý báo: Mai vừa rơi.',
  tat: 'Người chơi tắt tiếng. Hủy đăng ký.',
  g2: 'Tú rơi. Giờ chỉ còn một người nghe.',
});
const sk = (n: string, o = {}) => vat('rơi cầu', 'SuKien', { '🔒 #nghe': n }, o);
const tt = (n: number, o = {}) => vat('thành tích', 'người nghe', { so: n }, o);
const am = (o = {}) => vat('âm thanh', 'người nghe', { việc: 'phát tiếng rơi' }, o);

export default baiOop({
  intro: 'Bạn bấm chuông đăng ký một kênh video. Có video mới, kênh báo cho mọi người đã đăng ký. Chủ kênh không cần biết bạn là ai, và bạn hủy lúc nào cũng được.',
  tu: [
    { t: 'Observer', n: 'Một đối tượng giữ danh sách người nghe và tự báo cho họ khi có chuyện.', dung: 'Khi một việc xảy ra mà nhiều phần khác nhau cần phản ứng.', vd: 'Game Programming Patterns lấy ví dụ thành tích “rơi khỏi cầu”: phần vật lý chỉ báo tin, phần thành tích tự nghe, hai bên không dính nhau.', loi: 'Dùng cho hai việc luôn đi với nhau. Gọi thẳng thì dễ đọc hơn.', src: ['gppObs', 'wObs'] },
    { t: 'Đăng ký và hủy đăng ký (subscribe, unsubscribe)', n: 'Ghi tên vào danh sách người nghe, và rút tên ra.', dung: 'Nơi nào đăng ký thì nơi đó lo hủy khi không cần nữa.', vd: 'Trình duyệt có cặp `addEventListener` và `removeEventListener`.', loi: 'Hủy bằng một hàm mới viết giống hệt. Phải đưa **đúng hàm đã đăng ký**.', src: ['mEvt', 'wObs'] },
    { t: 'Người nghe bị bỏ quên (lapsed listener)', n: 'Người nghe không còn dùng nữa nhưng vẫn nằm trong danh sách, nên không được dọn khỏi bộ nhớ.', dung: 'Đóng màn hình thì hủy hết đăng ký của màn hình đó.', vd: 'Màn hình trạng thái của game mở ra đóng vào nhiều lần, mỗi lần để lại một bản vẫn nghe tin và vẫn tốn máy.', loi: 'Tin rằng bộ dọn rác sẽ lo hết.', src: ['gppObs', 'wObs'] },
    { t: 'Tín hiệu (signal)', n: 'Tên gọi của Observer trong Godot: node phát tin, node khác nối vào để phản ứng.', dung: 'Dùng để các node nói chuyện mà không cần giữ tham chiếu tới nhau.', vd: 'Nút bấm trong Godot phát tín hiệu `pressed` khi được nhấn.', loi: 'Nối tín hiệu vòng quanh, A báo B, B báo lại A.', src: ['gdSig'] },
  ],
  vanDe: [
    'Nhân vật rơi khỏi cầu. Phần thành tích muốn biết, phần âm thanh muốn biết, phần thống kê cũng muốn biết. Viết thẳng vào phần vật lý thì code tính trọng lực lại có dòng `thanhTich.moKhoa()`.',
    'Observer đảo lại: phần vật lý chỉ nói **“có người rơi”**. Ai quan tâm thì tự đăng ký nghe.',
  ],
  file: 'su-kien.js', ma: m,
  buoc: [
    ['tao', 'Tạo sự kiện. Chưa ai nghe.', [sk('trống', { tone: 'xet' })]],
    ['a', 'Phần thành tích đăng ký.', [sk('trống'), tt(0, { tone: 'xet' })]],
    ['dk', 'Thêm vào danh sách.', [sk('thành tích', { tone: 'chon', moi: ['🔒 #nghe'] }), tt(0)]],
    ['b', 'Phần âm thanh cũng đăng ký.', [sk('thành tích'), tt(0), am({ tone: 'xet' })]],
    ['dk', 'Danh sách có hai người nghe.', [sk('thành tích, âm thanh', { tone: 'chon', moi: ['🔒 #nghe'] }), tt(0), am()]],
    ['g1', 'Mai rơi. Phần vật lý chỉ gọi **một dòng** này.', [sk('thành tích, âm thanh', { tone: 'xet' }), tt(0), am()]],
    ['bao', 'Đi qua danh sách, báo từng người.', [sk('thành tích, âm thanh'), tt(1, { tone: 'chon', moi: ['so'] }), am({ tone: 'chon' })], ['thành tích: Mai', 'tiếng rơi']],
    ['tat', 'Người chơi tắt tiếng: gọi hàm hủy đã giữ.', null],
    ['huy', 'Lọc bỏ đúng hàm đó khỏi danh sách.', [sk('thành tích', { tone: 'chon', moi: ['🔒 #nghe'] }), tt(1), am({ tone: 'mo' })]],
    ['g2', 'Tú rơi. Phần vật lý **không biết** danh sách đã đổi.', [sk('thành tích', { tone: 'xet' }), tt(1), am({ tone: 'mo' })]],
    ['bao', 'Chỉ còn một người được báo.', [sk('thành tích'), tt(2, { tone: 'xong', moi: ['so'] }), am({ tone: 'mo' })], 'thành tích: Tú'],
  ],
  yTuong: ['Người phát tin giữ **danh sách người nghe**.', 'Có chuyện thì đi qua danh sách và gọi từng người.', 'Người phát không biết người nghe là ai.', 'Đăng ký xong phải có đường **hủy**.'],
  hoi: ['Thêm phần thống kê cũng muốn biết khi có người rơi. Phải sửa phần vật lý không?', 'Không, chỉ thêm một lần `dangKy`', ['Có, thêm một dòng gọi', 'Có, thêm tham số', 'Không thể thêm được'], 'Người phát tin không biết và không cần biết ai đang nghe.'],
  nen: 'Một sự kiện mà nhiều nơi phản ứng, và danh sách nơi phản ứng có thể thay đổi.',
  khong: 'Bước B luôn phải chạy sau bước A và là một phần của A. Gọi thẳng, đọc từ trên xuống là hiểu.',
  that: [
    ['Trình duyệt', '`button.addEventListener("click", ham)`. Một nút có thể có nhiều người nghe'],
    ['C#', 'Có sẵn từ khóa `event`, đăng ký bằng `+=`, hủy bằng `-=`'],
    ['Godot', 'Tín hiệu, có sẵn trong engine'],
    ['Java', 'Từng có `java.util.Observer`, nay đã bị khuyên không dùng từ Java 9'],
  ],
  java: { n: 'Main.java', p: 'Dùng `Consumer<String>` làm kiểu của người nghe. `CopyOnWriteArrayList` cho phép hủy đăng ký ngay trong lúc đang báo tin.', l: `
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.function.Consumer;

class SuKien {
    private final List<Consumer<String>> nghe = new CopyOnWriteArrayList<>();

    Runnable dangKy(Consumer<String> ham) {
        nghe.add(ham);
        return () -> nghe.remove(ham);
    }
    void bao(String tin) { for (Consumer<String> h : nghe) h.accept(tin); }
}

public class Main {
    public static void main(String[] args) {
        SuKien roiCau = new SuKien();
        roiCau.dangKy(ai -> System.out.println("thành tích: " + ai));
        Runnable tat = roiCau.dangKy(ai -> System.out.println("tiếng rơi"));
        roiCau.bao("Mai");
        tat.run();
        roiCau.bao("Tú");
    }
}` },
  sau: [
    { k: 'h', t: 'Người nghe chậm làm cả đoàn chậm' },
    { k: 'p', t: 'Trong bài, `bao()` gọi **lần lượt**. Một người nghe mất nửa giây thì phần vật lý cũng đứng nửa giây. Việc nặng nên để người nghe tự xếp vào hàng đợi rồi làm sau.' },
    { k: 'h', t: 'Một người nghe hỏng' },
    { k: 'p', t: 'Người nghe đầu ném lỗi thì vòng lặp dừng, những người sau không nhận được tin. Bọc `try/catch` quanh từng lần gọi nếu các bên không nên ảnh hưởng nhau.' },
    { k: 'ma', l: ['bao(tin) {', '  for (const h of this.#nghe) {', '    try { h(tin); } catch (loi) { console.error(loi); }', '  }', '}'] },
    { k: 'h', t: 'Observer và pub/sub' },
    { k: 'bang', head: ['', 'Observer', 'Pub/sub'], rows: [['Ai giữ danh sách?', 'Chính nơi phát tin', 'Một bên trung gian (broker)'], ['Phạm vi', 'Thường trong một chương trình', 'Hay dùng giữa nhiều dịch vụ']] },
    { k: 'h', t: 'Khó lần theo hơn' },
    { k: 'p', t: 'Đổi lấy sự tách rời là khó đọc: nhìn dòng `bao()` không biết điều gì sẽ xảy ra. Đặt tên sự kiện rõ (`roiCau`, không phải `capNhat`) và tìm theo tên đó khi gỡ lỗi.' },
  ],
  phongVan: [
    ['Observer là gì? Cho ví dụ.', 'Một đối tượng giữ danh sách người nghe và báo cho họ khi có thay đổi. Ví dụ sự kiện click của trình duyệt, `event` của C#, tín hiệu của Godot.'],
    ['Observer gây rò rỉ bộ nhớ thế nào?', 'Danh sách vẫn giữ tham chiếu tới người nghe đã hết dùng, nên bộ dọn rác không dọn được. Phải hủy đăng ký, hoặc dùng tham chiếu yếu.'],
    ['Observer khác pub/sub ở đâu?', 'Observer: nơi phát biết danh sách người nghe và gọi trực tiếp. Pub/sub: có bên trung gian, hai phía không biết nhau.'],
  ],
  loi: ['Quên hủy đăng ký khi đóng màn hình.', 'Hủy bằng hàm khác với hàm đã đăng ký.', 'Đăng ký trong hàm chạy mỗi khung hình, thành hàng nghìn người nghe.'],
  lam: ['Thêm người nghe thứ ba ghi lại tên mọi người đã rơi vào một mảng.', 'Viết thêm hàm `dangKyMotLan(ham)`: nghe đúng một lần rồi tự hủy.'],
  dap: { h: 'Đáp án dangKyMotLan', l: ['dangKyMotLan(ham) {', '  const huy = this.dangKy(tin => {', '    huy();            // hủy trước', '    ham(tin);         // rồi mới chạy', '  });', '  return huy;', '}', '// Trình duyệt có sẵn: addEventListener("click", ham, { once: true })'] },
  nho: ['Nơi phát tin không biết ai nghe.', 'Ai cần thì tự đăng ký.', 'Đăng ký ở đâu thì hủy ở đó.', 'Quên hủy là rò rỉ bộ nhớ.', 'Người nghe chậm làm nơi phát chậm theo.'],
  notes: [
    { h: 'Observer', tag: 'Khái niệm', p: 'Giữ danh sách người nghe, có chuyện thì báo cho tất cả.' },
    { h: 'Bẫy lớn nhất', tag: 'Lỗi hay gặp', p: 'Quên hủy đăng ký. Màn hình đã đóng vẫn nghe tin.' },
    { h: 'Có sẵn ở đâu?', tag: 'Ví dụ', p: 'addEventListener, event của C#, tín hiệu của Godot.' },
  ],
  src: ['gppObs', 'wObs', 'mEvt', 'gdSig', 'wGof'],
  ex: [
    m.dien('dk', 'push(ham)', ['push(tin)', 'filter(ham)', 'pop()'], 'Thêm người nghe vào cuối danh sách.'),
    m.dien('huy', 'h !== ham', ['h === ham', 'ham', 'h > ham'], 'Giữ lại mọi người **khác** người vừa hủy.'),
    m.dien('bao', 'h(tin)', ['h', 'tin(h)', 'this.bao(tin)'], 'Gọi hàm của người nghe, kèm nội dung tin.'),
    m.hoiDong('bao', ['g1', 'dk', 'a'], 'Đây là điểm tách rời hai bên.'),
    m.hoiDong('tat', ['b', 'g2', 'bao'], 'Từ đây phần âm thanh không nhận tin nữa.'),
    { t: 'order', q: 'Xếp thứ tự vòng đời của một người nghe:', items: ['Mở màn hình', 'Đăng ký nghe', 'Nhận tin và phản ứng', 'Hủy đăng ký khi đóng màn hình'], e: 'Thiếu bước cuối là rò rỉ bộ nhớ.' },
    chon('Mở rồi đóng màn hình túi đồ 5 lần, quên hủy đăng ký. Nhặt một món thì sao?', 'Có 5 người nghe cùng chạy', ['Không có gì', 'Món đồ mất', 'Chỉ 1 người nghe chạy'], 'Mỗi lần mở lại thêm một người nghe mới, người cũ vẫn còn.'),
    chon('`nut.removeEventListener("click", () => chay())` có gỡ được không?', 'Không, vì đó là một hàm mới', ['Có', 'Có, nếu cùng nội dung', 'Không, vì thiếu `new`'], 'So sánh theo tham chiếu. Phải giữ lại đúng hàm đã đăng ký.'),
    chon('Người nghe đầu tiên ném lỗi. Với `bao()` như trong bài thì người thứ hai thế nào?', 'Không nhận được tin', ['Vẫn nhận bình thường', 'Nhận hai lần', 'Tự hủy đăng ký'], 'Lỗi làm vòng lặp dừng. Bọc `try/catch` nếu cần tách.'),
    chon('Trường hợp nào nên gọi thẳng, không cần Observer?', 'Lưu đơn xong luôn phải trừ kho', ['Nhiều phần nghe tin lên cấp', 'Người chơi tự bật tắt thông báo', 'Plugin muốn nghe sự kiện của app'], 'Đó là một phần của cùng một việc, gọi thẳng dễ đọc hơn.'),
    chon('Trong Godot, Observer có tên gì?', 'Tín hiệu (signal)', ['Autoload', 'Scene', 'Node'], 'Node phát tín hiệu, node khác nối vào.'),
  ],
});
