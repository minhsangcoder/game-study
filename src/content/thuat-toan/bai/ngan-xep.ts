// Ngăn xếp qua bài kiểm tra ngoặc.
import { baiThuatToan, chon, ghi, hang, ma, mang } from '../dung-bai';
import type { Tone } from '../../types';

const m = ma('kiem-tra-ngoac.js', `
function hopLe(s) {
  const cap = { ')': '(', ']': '[', '}': '{' }; @cap
  const nganXep = []; @tao
  for (const c of s) { @lap
    if (!(c in cap)) nganXep.push(c); @mo
    else if (nganXep.pop() !== cap[c]) return false; @dong
  }
  return nganXep.length === 0; @het
}`, {
  cap: 'Bảng tra: mỗi ngoặc đóng ứng với ngoặc mở nào.',
  tao: 'Ngăn xếp giữ các ngoặc mở đang chờ được đóng.',
  lap: 'Đọc từng ký tự từ trái sang phải.',
  mo: 'Gặp ngoặc mở thì đặt lên đỉnh ngăn xếp.',
  dong: 'Gặp ngoặc đóng thì lấy ngoặc ở đỉnh ra so. Khác loại hoặc ngăn xếp đã trống là sai ngay.',
  het: 'Đọc hết chuỗi mà ngăn xếp còn ngoặc nghĩa là có ngoặc mở chưa được đóng.',
});

function run(s: string) {
  const g = ghi(m), a = [...s], cap: Record<string, string> = { ')': '(', ']': '[', '}': '{' }, st: string[] = [];
  const ve = (i: number, tone: Tone, dinh?: Tone) => [mang(a, { tone: { ...Object.fromEntries(a.map((_, j) => [j, j < i ? 'bo' : undefined]).filter(x => x[1])), ...(i < a.length && { [i]: tone }) }, ptr: i < a.length ? { c: i } : {} }), hang('Ngăn xếp (đỉnh ở bên phải)', st, dinh && st.length ? { [st.length - 1]: dinh } : undefined)];
  g.buoc('tao', 'Ngăn xếp trống, chưa có ngoặc nào chờ đóng.', ve(0, 'xet'));
  for (let i = 0; i < a.length; i++) {
    const c = a[i];
    if (!(c in cap)) { st.push(c); g.buoc('mo', `\`${c}\` là ngoặc mở, đặt lên đỉnh.`, ve(i, 'chon', 'chon'), { c }); continue; }
    const dinh = st[st.length - 1], ok = dinh === cap[c];
    g.buoc('dong', dinh === undefined ? `\`${c}\` là ngoặc đóng nhưng ngăn xếp trống. **Sai**.` : `\`${c}\` cần \`${cap[c]}\`. Đỉnh đang là \`${dinh}\`: ${ok ? 'khớp, lấy ra' : '**sai loại**'}.`, ve(i, ok ? 'xong' : 'sai', ok ? 'xong' : 'sai'), { c });
    st.pop();
    if (!ok) return { steps: g.steps, kq: false };
  }
  g.buoc('het', st.length ? `Hết chuỗi nhưng còn ${st.length} ngoặc chưa đóng. Trả về **false**.` : 'Hết chuỗi, ngăn xếp trống. Trả về **true**.', ve(a.length, 'xet', st.length ? 'sai' : undefined));
  return { steps: g.steps, kq: st.length === 0 };
}

export default baiThuatToan({
  intro: 'Chồng đĩa trong bếp: đĩa đặt lên sau cùng được lấy ra đầu tiên. Ngoặc trong code cũng vậy, ngoặc mở sau cùng phải được đóng trước.',
  tu: [
    { t: 'Ngăn xếp (stack)', n: 'Nơi chứa mà cái vào sau cùng được lấy ra đầu tiên.', dung: 'Bài toán có “mở rồi đóng” hoặc “quay lại bước trước” thì thử ngăn xếp.', vd: 'Giống chồng đĩa: đặt lên trên, lấy từ trên.', loi: 'Dùng `shift()` để lấy. Đó là lấy ở đầu, thành hàng đợi.', src: ['wStack'] },
    { t: 'Đẩy và lấy (push, pop)', n: 'Push thêm vào trên cùng, pop lấy cái trên cùng ra. Cả hai đều O(1).', dung: 'Kiểm tra rỗng trước khi pop.', vd: 'Kiểm tra ngoặc: gặp `(` thì push, gặp `)` thì pop và so có khớp không.', loi: 'Duyệt hết chuỗi rồi mà quên xem ngăn xếp còn sót gì không.', src: ['wStack'] },
    { t: 'Ngăn xếp lời gọi (call stack)', n: 'Nơi chương trình nhớ hàm nào đang gọi hàm nào để biết đường quay về.', dung: 'Đọc báo lỗi thì xem danh sách hàm này để biết lỗi đến từ đâu.', vd: 'Đệ quy không có điểm dừng làm nó đầy, chương trình báo lỗi tràn ngăn xếp.', loi: 'Tăng giới hạn thay vì sửa điểm dừng.', src: ['wStack', 'wRec'] },
  ],
  baiToan: ['Cho một chuỗi chỉ gồm các ký tự `( ) [ ] { }`. Kiểm tra mọi ngoặc có được đóng **đúng loại và đúng thứ tự** hay không.'],
  vao: [['`{[()]}`', 'true', 'Mở sau, đóng trước'], ['`([)]`', 'false', 'Ngoặc tròn đóng khi ngoặc vuông còn mở'], ['`((`', 'false', 'Còn hai ngoặc chưa đóng']],
  file: 'kiem-tra-ngoac.js', ma: m,
  algo: { fn: 'hopLe', run, data: [{ t: '{[()]}', args: ['{[()]}'] }, { t: '([)]', args: ['([)]'] }, { t: '(()', args: ['(()'] }, { t: ')(', args: [')('] }] },
  yTuong: ['Ngoặc mở thì cất vào ngăn xếp.', 'Ngoặc đóng phải khớp với ngoặc mở **gần nhất**, chính là phần tử ở đỉnh.', 'Cuối cùng ngăn xếp phải trống.'],
  hoi: ['Vì sao đếm số ngoặc mở và đóng bằng nhau là chưa đủ?', 'Vì `([)]` có số lượng bằng nhau mà vẫn sai thứ tự', ['Vì đếm quá chậm', 'Vì số có thể âm', 'Đếm là đủ rồi'], 'Phải biết ngoặc mở gần nhất thuộc loại gì, và ngăn xếp nhớ đúng điều đó.'],
  tocDo: [['Thời gian', 'O(n)', 'Mỗi ký tự vào ra nhiều nhất một lần'], ['Bộ nhớ', 'O(n)', 'Chuỗi toàn ngoặc mở thì cất hết'], ['push, pop, xem đỉnh', 'O(1)', 'Chỉ đụng tới đỉnh']],
  nen: 'Việc bắt đầu sau phải xong trước: ngoặc lồng nhau, hoàn tác, gọi hàm, quay lại trang trước.',
  khong: 'Cần phục vụ theo thứ tự đến trước: dùng hàng đợi (queue).',
  apDung: ['Nút Hoàn tác (undo) trong trình soạn thảo.', 'Ngăn xếp lời gọi hàm: lỗi “Maximum call stack” là khi nó đầy.', 'Trình soạn code báo thiếu thẻ đóng HTML.'],
  sau: [
    { k: 'h', t: 'Ngăn xếp đơn điệu' },
    { k: 'p', t: 'Một dạng hay gặp ở mức trung bình: với mỗi ngày, hỏi phải chờ mấy ngày nữa mới có ngày ấm hơn. Ngăn xếp giữ những ngày **chưa tìm được câu trả lời**. Ngày mới ấm hơn thì trả lời cho lần lượt các ngày ở đỉnh.' },
    { k: 'ma', n: 'ngay-am-hon.js', l: ['function ngayAmHon(nhiet) {', '  const cho = Array(nhiet.length).fill(0), st = [];   // st giữ vị trí', '  for (let i = 0; i < nhiet.length; i++) {', '    while (st.length && nhiet[i] > nhiet[st.at(-1)]) {', '      const j = st.pop();', '      cho[j] = i - j;', '    }', '    st.push(i);', '  }', '  return cho;', '}', 'ngayAmHon([30, 28, 27, 29, 31]);   // [4, 2, 1, 1, 0]'] },
    { k: 'p', t: 'Có `while` trong `for` nhưng vẫn O(n): mỗi ngày vào và ra ngăn xếp nhiều nhất một lần.' },
    { k: 'h', t: 'Ngăn xếp và đệ quy' },
    { k: 'p', t: 'Mỗi lần gọi hàm, máy cất chỗ đang làm dở lên ngăn xếp. Vì thế mọi hàm đệ quy đều viết lại được bằng vòng lặp với một ngăn xếp tự quản lý, có ích khi dữ liệu quá sâu.' },
    { k: 'bang', head: ['', 'Ngăn xếp (stack)', 'Hàng đợi (queue)'], rows: [['Thứ tự', 'Vào sau ra trước', 'Vào trước ra trước'], ['Trong JavaScript', '`push` và `pop`', '`push` và `shift` (shift chậm với mảng lớn)'], ['Dùng trong', 'DFS, hoàn tác', 'BFS, hàng chờ xử lý']] },
  ],
  loi: ['Quên trường hợp ngoặc đóng khi ngăn xếp trống.', 'Quên kiểm tra ngăn xếp trống ở cuối.', 'So với ngoặc đầu tiên thay vì ngoặc ở đỉnh.'],
  noi: '“Ngoặc mở sau phải đóng trước, tức là vào sau ra trước, nên em dùng ngăn xếp. Gặp ngoặc đóng thì so với đỉnh. Cuối cùng ngăn xếp phải trống. O(n) thời gian và bộ nhớ.”',
  baiLC: [['20. Valid Parentheses', 'Đúng bài này'], ['155. Min Stack', 'Lấy được số nhỏ nhất trong O(1)'], ['150. Evaluate Reverse Polish Notation', 'Tính biểu thức bằng ngăn xếp'], ['739. Daily Temperatures', 'Ngăn xếp đơn điệu']],
  lam: ['Thử hàm với chuỗi rỗng, `]` và `(([]){})`. Đoán kết quả trước khi chạy.', 'Viết `MinStack` có `push`, `pop` và `min`, tất cả O(1).'],
  dap: { h: 'Đáp án MinStack', l: ['class MinStack {', '  #a = [];                                   // mỗi phần tử: [giá trị, nhỏ nhất tới lúc này]', '  push(x) { this.#a.push([x, Math.min(x, this.min() ?? Infinity)]); }', '  pop() { return this.#a.pop()?.[0]; }', '  min() { return this.#a.at(-1)?.[1]; }', '}'] },
  nho: ['Vào sau ra trước. Dấu hiệu: lồng nhau, hoàn tác, “gần nhất”.', 'Ngoặc đóng so với **đỉnh**, cuối cùng ngăn xếp phải trống.', 'push, pop, xem đỉnh đều O(1).', 'Ngăn xếp đơn điệu giải bài “phần tử lớn hơn kế tiếp” trong O(n).', 'Đệ quy chính là dùng ngăn xếp của máy.'],
  notes: [
    { h: 'LIFO là gì?', tag: 'Khái niệm', p: 'Last in, first out: vào sau, ra trước.' },
    { h: 'Ba lỗi khiến ngoặc sai', tag: 'Kiểm tra', p: 'Sai loại, đóng khi chưa mở, mở mà không đóng.' },
    { h: 'Stack hay queue?', tag: 'So sánh', p: 'Cần cái mới nhất thì stack. Cần cái cũ nhất thì queue.' },
  ],
  ex: [
    m.dien('mo', 'nganXep.push(c)', ['nganXep.pop()', 'return false', 'nganXep.shift()'], 'Ngoặc mở được cất lên đỉnh, chờ ngoặc đóng.'),
    m.dien('dong', 'nganXep.pop()', ['nganXep[0]', 'nganXep.push(c)', 'nganXep.length'], 'Lấy ngoặc mở gần nhất ra để so.'),
    m.dien('het', 'nganXep.length === 0', ['true', 'nganXep.length > 0', 's.length === 0'], 'Chuỗi `((` không gặp ngoặc đóng sai nào nhưng vẫn không hợp lệ.'),
    m.dien('dong', 'cap[c]', ['c', 'cap', 's[0]'], 'Cần ngoặc mở tương ứng với ngoặc đóng đang xét.'),
    m.hoiDong('mo', ['dong', 'het', 'cap'], 'Ngoặc mở không nằm trong bảng `cap` vì bảng chỉ có khóa là ngoặc đóng.'),
    m.hoiDong('het', ['tao', 'dong', 'lap'], 'Bước kiểm tra này rất hay bị quên.'),
    chon('Chuỗi nào hợp lệ?', '`[]{()}`', ['`[(])`', '`}{`', '`(()`'], 'Các ngoặc nằm cạnh nhau cũng được, miễn là đóng đúng loại, đúng thứ tự.'),
    chon('Chức năng nào hợp với ngăn xếp nhất?', 'Nút Hoàn tác trong trình soạn thảo', ['Hàng chờ in tài liệu', 'Tìm khách theo mã', 'Danh sách xếp hạng'], 'Hoàn tác việc vừa làm gần nhất trước.'),
    chon('Đang đọc `{[(`. Ngăn xếp có gì, đỉnh là gì?', '`{ [ (`, đỉnh là `(`', ['`( [ {`, đỉnh là `{`', 'Chỉ có `(`', 'Trống'], 'Ký tự đọc sau cùng nằm ở đỉnh.'),
    chon('Hàm đệ quy không có điểm dừng gây lỗi gì trong JavaScript?', 'Maximum call stack size exceeded', ['Out of index', 'Syntax error', 'Chạy chậm nhưng không lỗi'], 'Mỗi lần gọi chiếm một chỗ trong ngăn xếp lời gọi, tới lúc đầy thì báo lỗi.'),
    { t: 'order', q: 'Ngăn xếp trống, làm push(1), push(2), pop(), push(3). Từ đáy lên đỉnh còn lại gì? Chạm theo thứ tự các việc xảy ra:', items: ['Đặt 1 vào', 'Đặt 2 lên trên 1', 'Lấy 2 ra', 'Đặt 3 lên trên 1'], e: 'Cuối cùng còn 1 ở đáy và 3 ở đỉnh.' },
  ],
});
