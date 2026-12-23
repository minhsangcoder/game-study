// Duyệt cây nhị phân theo thứ tự giữa (inorder).
import { baiThuatToan, chon, ghi, hang, ma } from '../dung-bai';
import type { GraphView, Tone } from '../../types';

interface Nut { gt: number; trai: Nut | null; phai: Nut | null }
const nut = (gt: number, trai: Nut | null = null, phai: Nut | null = null): Nut => ({ gt, trai, phai });

const m = ma('duyet-cay.js', `
function duyet(nut, kq = []) {
  if (nut === null) return kq; @dung
  duyet(nut.trai, kq); @trai
  kq.push(nut.gt); @ghi
  duyet(nut.phai, kq); @phai
  return kq; @het
}`, {
  dung: 'Đi vào chỗ không có nút thì quay về ngay. Đây là điểm dừng.',
  trai: 'Duyệt hết cây con bên trái trước.',
  ghi: 'Bên trái xong rồi mới ghi giá trị của nút này.',
  phai: 'Cuối cùng duyệt cây con bên phải.',
  het: 'Trả danh sách đã ghi về cho nơi gọi.',
});

function run(goc: Nut) {
  const g = ghi(m), kq: number[] = [], xong = new Set<Nut>(), goi: Nut[] = [];
  const nodes: { n: Nut; x: number; y: number }[] = [], edges: GraphView['edges'] = [];
  const dat = (n: Nut, x: number, y: number, rong: number) => { nodes.push({ n, x, y }); for (const [c, s] of [[n.trai, -1], [n.phai, 1]] as const) if (c) { edges.push({ a: `${n.gt}`, b: `${c.gt}` }); dat(c, x + s * rong, y + 66, rong / 2); } };
  dat(goc, 180, 26, 84);
  const h = Math.max(...nodes.map(n => n.y)) + 28;
  const ve = (nay?: Nut, tone: Tone = 'xet') => [
    { k: 'do-thi', h, edges, nodes: nodes.map(({ n, x, y }) => ({ id: `${n.gt}`, x, y, t: n.gt, tone: n === nay ? tone : xong.has(n) ? ('xong' as const) : goi.includes(n) ? ('chon' as const) : undefined })) } satisfies GraphView,
    hang('Đang gọi dở (ngăn xếp lời gọi)', goi.map(n => `duyet(${n.gt})`)), hang('kq', kq, Object.fromEntries(kq.map((_, i) => [i, 'xong' as const]))),
  ];
  const di = (n: Nut) => {
    goi.push(n);
    g.buoc('trai', n.trai ? `Ở nút ${n.gt}. Chưa ghi gì, đi sang trái tới **${n.trai.gt}** trước.` : `Ở nút ${n.gt}. Bên trái không có nút.`, ve(n));
    if (n.trai) di(n.trai);
    kq.push(n.gt); xong.add(n);
    g.buoc('ghi', `Bên trái của ${n.gt} đã xong. Ghi **${n.gt}**.`, ve(n, 'xong'));
    g.buoc('phai', n.phai ? `Đi sang phải của ${n.gt}, tới **${n.phai.gt}**.` : `Bên phải của ${n.gt} không có nút. Quay về.`, ve(n));
    if (n.phai) di(n.phai);
    goi.pop();
  };
  di(goc);
  g.buoc('het', `Duyệt xong: [${kq.join(', ')}].`, ve());
  return { steps: g.steps, kq };
}

export default baiThuatToan({
  intro: 'Thư mục chứa thư mục con, trong thư mục con lại có thư mục con nữa. Muốn xem hết, bạn mở một nhánh tới tận cùng rồi quay ra mở nhánh kế. Duyệt cây bằng đệ quy đúng là như vậy.',
  tu: [
    { t: 'Cây tìm kiếm nhị phân', n: 'Cây mà số ở mỗi nút lớn hơn mọi số bên trái và nhỏ hơn mọi số bên phải.', dung: 'Tìm thì so với nút hiện tại rồi rẽ trái hoặc phải.', vd: 'Cây cân bằng thì tìm tốn O(log n). Cây lệch hẳn một bên thì tốn O(n), như danh sách.', loi: 'Thêm số đã xếp sẵn vào cây thường, cây thành một đường thẳng.', src: ['wBst'] },
    { t: 'Duyệt trước, giữa, sau', n: 'Ba thứ tự đi qua cây, khác nhau ở lúc ghé nút gốc: trước, giữa, hay sau hai nhánh con.', dung: 'Chép cây thì duyệt trước. Lấy số theo thứ tự thì duyệt giữa. Xóa cây thì duyệt sau.', vd: 'Duyệt giữa trên cây tìm kiếm cho ra các số tăng dần.', loi: 'Học thuộc tên mà không nhớ chữ “trước, giữa, sau” nói về nút gốc.', src: ['wTree'] },
    { t: 'Đệ quy', n: 'Hàm tự gọi lại mình với bài toán nhỏ hơn, tới khi gặp trường hợp dừng.', dung: 'Viết trường hợp dừng trước tiên.', vd: 'Giai thừa: `0! = 1` là chỗ dừng, còn lại `n! = n × (n − 1)!`.', loi: 'Quên trường hợp nút rỗng.', src: ['wRec'] },
  ],
  baiToan: ['**Cây nhị phân** gồm các nút, mỗi nút có nhiều nhất hai con: `trai` và `phai`. Hãy đi qua mọi nút theo thứ tự **trái, giữa, phải** và ghi lại giá trị.', 'Với **cây tìm kiếm nhị phân** (bên trái nhỏ hơn, bên phải lớn hơn), thứ tự này cho ra dãy tăng dần.'],
  vao: [['Gốc 8, con trái 3 (con 1 và 6), con phải 10', '[1, 3, 6, 8, 10]', 'Cây tìm kiếm nên ra dãy tăng dần'], ['null', '[]', 'Cây rỗng']],
  file: 'duyet-cay.js', ma: m,
  algo: { fn: 'duyet', run, data: [{ t: 'Cây 5 nút', args: [nut(8, nut(3, nut(1), nut(6)), nut(10))] }, { t: 'Cây 7 nút', args: [nut(8, nut(3, nut(1), nut(6)), nut(12, nut(10), nut(14)))] }] },
  yTuong: ['Mỗi nút cùng hai nhánh của nó cũng là một cây nhỏ hơn, nên dùng đệ quy rất tự nhiên.', 'Với mỗi nút: làm xong cây con trái, ghi nút, rồi làm cây con phải.', 'Gặp chỗ trống (`null`) thì quay về.'],
  hoi: ['Muốn ghi nút cha **trước** các con thì sửa thế nào?', 'Đưa dòng `kq.push` lên trước hai lời gọi đệ quy', ['Đổi `trai` thành `phai`', 'Bỏ điểm dừng', 'Đảo ngược kết quả'], 'Đó là thứ tự trước (preorder). Ba thứ tự duyệt chỉ khác nhau chỗ đặt dòng ghi.'],
  tocDo: [['Thời gian', 'O(n)', 'Mỗi nút ghé một lần'], ['Bộ nhớ', 'O(h)', 'h là chiều cao cây, bằng số lời gọi dở cùng lúc'], ['Cây lệch hẳn một bên', 'O(n) bộ nhớ', 'Lúc đó cây cao bằng số nút']],
  nen: 'Dữ liệu lồng nhau: thư mục, bình luận trả lời nhau, sơ đồ tổ chức, HTML.',
  khong: 'Cần đi theo từng tầng hoặc tìm nút gần gốc nhất: dùng BFS với hàng đợi.',
  apDung: ['Tính tổng dung lượng thư mục: xong các con rồi mới cộng cho cha (thứ tự sau).', 'In mục lục nhiều cấp: in cha trước rồi tới con (thứ tự trước).', 'React duyệt cây component để biết phải vẽ lại phần nào.'],
  sau: [
    { k: 'h', t: 'Bốn cách duyệt' },
    { k: 'bang', head: ['Tên', 'Thứ tự', 'Cây 5 nút ở trên', 'Hay dùng để'], rows: [['Trước (preorder)', 'Nút, trái, phải', '8, 3, 1, 6, 10', 'Sao chép cây, in mục lục'], ['Giữa (inorder)', 'Trái, nút, phải', '1, 3, 6, 8, 10', 'Lấy dãy tăng dần từ cây tìm kiếm'], ['Sau (postorder)', 'Trái, phải, nút', '1, 6, 3, 10, 8', 'Tính từ con lên cha, xóa cây'], ['Theo tầng', 'Từng tầng từ trên xuống', '8, 3, 10, 1, 6', 'Tìm nút gần gốc nhất (BFS)']] },
    { k: 'h', t: 'Khung giải hầu hết bài về cây' },
    { k: 'p', t: 'Hỏi ba câu: cây rỗng thì trả về gì? Nếu hai con đã trả lời xong, ghép thế nào ra câu trả lời của mình? Con cần biết gì từ cha?' },
    { k: 'ma', n: 'khung-cay.js', l: ['// Chiều cao cây', 'const cao = n => (n === null ? 0 : 1 + Math.max(cao(n.trai), cao(n.phai)));', '', '// Có đúng là cây tìm kiếm không? Con cần biết khoảng cho phép từ cha', 'function laCayTimKiem(n, min = -Infinity, max = Infinity) {', '  if (n === null) return true;', '  if (n.gt <= min || n.gt >= max) return false;', '  return laCayTimKiem(n.trai, min, n.gt) && laCayTimKiem(n.phai, n.gt, max);', '}'] },
    { k: 'nho', kind: 'luu-y', t: 'Bẫy phổ biến: chỉ so mỗi nút với hai con trực tiếp. Cây có gốc 8, con trái 3, và con phải của 3 là 9 qua được phép so đó, nhưng 9 lớn hơn 8 mà lại nằm bên trái.' },
    { k: 'h', t: 'Tìm trong cây tìm kiếm' },
    { k: 'p', t: 'Mỗi bước chọn trái hoặc phải nên giống tìm nhị phân: O(h). Cây cân bằng thì h khoảng log n. Thêm dữ liệu đã sắp xếp vào cây thường làm cây lệch thành một đường thẳng, h bằng n. Cây đỏ đen và AVL tự xoay để giữ cân bằng.' },
  ],
  loi: ['Quên điểm dừng khi nút là null.', 'Tạo `kq` mới ở mỗi lần gọi nên mất kết quả của các con.', 'Kiểm tra cây tìm kiếm mà chỉ so với con trực tiếp.'],
  noi: '“Em duyệt theo thứ tự giữa bằng đệ quy: trái, nút, phải. Đây là cây tìm kiếm nên kết quả tăng dần. O(n) thời gian, O(h) bộ nhớ cho ngăn xếp lời gọi. Nếu cây quá sâu em đổi sang vòng lặp với ngăn xếp.”',
  baiLC: [['94. Binary Tree Inorder Traversal', 'Đúng bài này'], ['104. Maximum Depth of Binary Tree', 'Chiều cao cây'], ['98. Validate Binary Search Tree', 'Truyền khoảng cho phép xuống con'], ['230. Kth Smallest Element in a BST', 'Duyệt giữa và dừng ở nút thứ k'], ['102. Binary Tree Level Order Traversal', 'Duyệt theo tầng']],
  lam: ['Vẽ cây 7 nút và viết ra cả bốn thứ tự duyệt.', 'Viết lại hàm duyệt bằng vòng lặp với một ngăn xếp.'],
  dap: { h: 'Đáp án bản dùng vòng lặp', l: ['function duyetLap(goc) {', '  const kq = [], st = [];', '  let n = goc;', '  while (n || st.length) {', '    while (n) { st.push(n); n = n.trai; }   // đi hết bên trái', '    n = st.pop();', '    kq.push(n.gt);', '    n = n.phai;', '  }', '  return kq;', '}'] },
  nho: ['Ba thứ tự duyệt chỉ khác chỗ đặt dòng ghi nút.', 'Duyệt giữa trên cây tìm kiếm cho dãy tăng dần.', 'O(n) thời gian, O(h) bộ nhớ.', 'Bài về cây: cây rỗng trả gì, ghép kết quả hai con ra sao, cha truyền gì xuống.', 'Kiểm tra cây tìm kiếm phải truyền khoảng min, max.'],
  notes: [
    { h: 'Ba thứ tự duyệt sâu', tag: 'Ghi nhớ', p: 'Trước: nút, trái, phải. Giữa: trái, nút, phải. Sau: trái, phải, nút.' },
    { h: 'Vì sao bộ nhớ là O(h)?', tag: 'Tốc độ', p: 'Số lời gọi còn dở cùng lúc bằng độ sâu đang đứng, nhiều nhất là chiều cao cây.' },
    { h: 'Cây tìm kiếm nhị phân', tag: 'Khái niệm', p: 'Mọi nút bên trái nhỏ hơn, mọi nút bên phải lớn hơn. Tính cả nhánh, không chỉ con trực tiếp.' },
  ],
  ex: [
    m.dien('dung', 'nut === null', ['nut.trai === null', 'kq.length === 0', 'nut.gt === 0'], 'Chỗ trống là điểm dừng. Kiểm tra `nut.trai` sẽ lỗi khi chính `nut` là null.'),
    m.dien('trai', 'nut.trai', ['nut.phai', 'nut', 'kq'], 'Thứ tự giữa đi bên trái trước.'),
    m.dien('ghi', 'nut.gt', ['nut', 'nut.trai', 'kq'], 'Ghi giá trị của nút.'),
    m.dien('phai', 'nut.phai, kq', ['nut.phai', 'nut.trai, kq', 'kq'], 'Phải truyền cùng danh sách `kq`. Không truyền thì con ghi vào danh sách mới rồi mất.'),
    m.hoiDong('trai', ['ghi', 'phai', 'dung'], 'Ghi nút chỉ sau khi bên trái xong.'),
    m.hoiDong('dung', ['het', 'phai', 'trai'], 'Không có dòng này thì đọc `null.trai` và báo lỗi.'),
    chon('Cây gốc 5, con trái 2, con phải 9. Duyệt trước (preorder) ra gì?', '5, 2, 9', ['2, 5, 9', '2, 9, 5', '9, 5, 2'], 'Ghi nút trước, rồi trái, rồi phải.'),
    chon('Cần tính tổng dung lượng của từng thư mục. Nên duyệt theo thứ tự nào?', 'Sau (postorder)', ['Trước (preorder)', 'Giữa (inorder)', 'Thứ tự nào cũng không được'], 'Phải biết dung lượng các con rồi mới cộng cho cha.'),
    chon('Làm sao lấy dãy tăng dần từ cây tìm kiếm nhị phân?', 'Duyệt giữa', ['Duyệt trước', 'Duyệt sau', 'Duyệt theo tầng'], 'Trái nhỏ hơn nút, nút nhỏ hơn phải.'),
    chon('Cây cân bằng có khoảng 1.000 nút. Tìm một giá trị trong cây tìm kiếm mất khoảng mấy bước?', '10', ['1.000', '500', '100'], 'Chiều cao khoảng log₂ 1.000, gần 10.'),
    { t: 'order', q: 'Cây gốc 8, con trái 3 (con 1 và 6), con phải 10. Chạm theo thứ tự duyệt giữa:', items: ['1', '3', '6', '8', '10'], e: 'Trái, nút, phải ở mọi nút.' },
  ],
});
