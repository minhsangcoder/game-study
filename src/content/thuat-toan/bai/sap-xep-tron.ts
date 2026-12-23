// Sắp xếp trộn (merge sort).
import { baiThuatToan, chon, ghi, hang, ma, mang } from '../dung-bai';
import type { Tone } from '../../types';

const m = ma('sap-xep-tron.js', `
function sapXepTron(a) {
  if (a.length <= 1) return a; @mot
  const giua = Math.floor(a.length / 2); @giua
  const trai = sapXepTron(a.slice(0, giua)); @trai
  const phai = sapXepTron(a.slice(giua)); @phai
  const kq = []; @kq
  let i = 0, j = 0;
  while (i < trai.length && j < phai.length) { @lap
    if (trai[i] <= phai[j]) kq.push(trai[i++]); @layt
    else kq.push(phai[j++]); @layp
  }
  return [...kq, ...trai.slice(i), ...phai.slice(j)]; @noi
}`, {
  mot: 'Mảng rỗng hoặc có một phần tử thì đã sắp xếp sẵn. Đây là điểm dừng của đệ quy.',
  giua: 'Tìm chỗ cắt đôi.',
  trai: 'Nhờ chính hàm này sắp xếp nửa trái.',
  phai: 'Nhờ chính hàm này sắp xếp nửa phải.',
  kq: 'Chuẩn bị mảng kết quả để trộn hai nửa.',
  lap: 'Trộn khi cả hai nửa vẫn còn phần tử.',
  layt: 'Số đầu bên trái nhỏ hơn hoặc bằng thì lấy nó. Dấu `<=` giữ cho cách sắp xếp ổn định.',
  layp: 'Ngược lại thì lấy số đầu bên phải.',
  noi: 'Một nửa đã hết, phần còn lại của nửa kia vốn đã đúng thứ tự nên nối thẳng vào cuối.',
});

function run(goc: number[]) {
  const g = ghi(m), a = [...goc], ids = a.map((_, i) => i);
  const ve = (l: number, r: number, tone: Tone, t: number[], p: number[], kq: number[]) => [
    mang(a, { t: 'Cả mảng', ids: [...ids], cot: true, tone: Object.fromEntries(a.map((_, i) => [i, i >= l && i < r ? tone : 'bo'])) }),
    hang('trai', t, t.length ? { 0: 'xet' } : undefined), hang('phai', p, p.length ? { 0: 'xet' } : undefined), hang('kq', kq, Object.fromEntries(kq.map((_, i) => [i, 'xong']))),
  ];
  const xep = (l: number, r: number): number[] => {
    if (r - l <= 1) { g.buoc('mot', `Đoạn [${a.slice(l, r).join(', ')}] chỉ có một số, coi như đã xếp.`, ve(l, r, 'xong', [], [], []), { doan: `${l}..${r - 1}` }); return a.slice(l, r); }
    const c = l + Math.floor((r - l) / 2);
    g.buoc('giua', `Cắt [${a.slice(l, r).join(', ')}] thành [${a.slice(l, c).join(', ')}] và [${a.slice(c, r).join(', ')}].`, ve(l, r, 'chon', a.slice(l, c), a.slice(c, r), []), { doan: `${l}..${r - 1}` });
    const t = xep(l, c), p = xep(c, r), ma0 = new Map(a.slice(l, r).map((v, k) => [v, ids[l + k]])), kq: number[] = [];
    let i = 0, j = 0;
    while (i < t.length && j < p.length) {
      const x = t[i], y = p[j], lay = x <= y;
      kq.push(lay ? t[i++] : p[j++]);
      g.buoc(lay ? 'layt' : 'layp', lay ? `${x} ≤ ${y}: lấy **${x}** từ nửa trái.` : `${x} > ${y}: lấy **${y}** từ nửa phải.`, ve(l, r, 'chon', t.slice(i), p.slice(j), kq), { i, j });
    }
    const du = [...t.slice(i), ...p.slice(j)];
    kq.push(...du);
    kq.forEach((v, k) => { a[l + k] = v; ids[l + k] = ma0.get(v)!; });
    g.buoc('noi', `Nối phần còn lại [${du.join(', ')}]. Đoạn này xong: [${kq.join(', ')}].`, ve(l, r, 'xong', [], [], kq), { i, j });
    return kq;
  };
  const kq = xep(0, a.length);
  return { steps: g.steps, kq };
}

export default baiThuatToan({
  intro: 'Hai người mỗi người cầm một chồng bài thi đã xếp theo điểm. Gộp thành một chồng rất dễ: nhìn hai tờ trên cùng, lấy tờ điểm thấp hơn, lặp lại. Sắp xếp trộn dùng đúng mẹo đó, và để có hai chồng đã xếp thì nó tự chia nhỏ mãi.',
  tu: [
    { t: 'Sắp xếp trộn', n: 'Chia dãy làm hai, sắp xếp từng nửa, rồi trộn hai nửa lại.', dung: 'Chọn khi cần ổn định, hoặc khi cần chắc chắn không bao giờ chậm tới O(n²).', vd: 'John von Neumann nghĩ ra năm 1945.', loi: 'Quên chép phần còn dư khi một nửa đã hết.', src: ['wMerge'] },
    { t: 'Chia để trị', n: 'Chia bài toán thành các phần nhỏ cùng loại, giải từng phần rồi ghép lại.', dung: 'Hỏi hai câu: chia thế nào, và ghép tốn bao nhiêu?', vd: 'Dãy 8 số chia thành 4 và 4, rồi 2 và 2, rồi từng số. Chỉ có 3 tầng chia.', loi: 'Chia lệch một bên gần hết, nên số tầng tăng vọt.', src: ['wMerge'] },
    { t: 'Bộ nhớ phụ', n: 'Chỗ trống cần thêm ngoài dữ liệu ban đầu.', dung: 'Dữ liệu rất lớn thì tính cả bộ nhớ, đừng chỉ tính thời gian.', vd: 'Trộn trên mảng thường cần thêm O(n). Trên danh sách liên kết chỉ cần nối lại các nút.', loi: 'Tạo mảng mới ở mỗi lần gọi mà không để ý.', src: ['wMerge', 'wSort'] },
  ],
  baiToan: ['Sắp xếp một mảng tăng dần trong O(n log n), **kể cả ở trường hợp xấu nhất**.'],
  vao: [['[6, 3, 8, 1, 5]', '[1, 3, 5, 6, 8]', 'Tăng dần']],
  file: 'sap-xep-tron.js', ma: m,
  algo: { fn: 'sapXepTron', run, data: [{ t: '5 số', args: [[6, 3, 8, 1, 5]] }, { t: '7 số', args: [[7, 2, 9, 4, 1, 8, 3]] }] },
  yTuong: ['**Chia:** cắt mảng làm đôi cho tới khi mỗi đoạn còn một số.', '**Trị:** đoạn một số thì đã sắp xếp sẵn.', '**Trộn:** gộp hai đoạn đã xếp bằng cách luôn lấy số nhỏ hơn ở đầu hai đoạn.'],
  hoi: ['Trộn hai mảng đã xếp, mỗi mảng 500 số, tốn khoảng bao nhiêu lần so?', 'Nhiều nhất 999', ['250.000', '10', '500.000'], 'Mỗi lần so lấy được ít nhất một số ra. Tổng 1.000 số nên nhiều nhất 999 lần so.'],
  tocDo: [['Thời gian, mọi trường hợp', 'O(n log n)', 'Có log n tầng chia, mỗi tầng trộn n số'], ['Bộ nhớ', 'O(n)', 'Cần mảng phụ để trộn'], ['Ổn định', 'Có', 'Bằng nhau thì lấy bên trái trước']],
  nen: 'Cần tốc độ chắc chắn, cần giữ thứ tự của phần tử bằng nhau, sắp xếp danh sách liên kết hoặc file quá lớn so với RAM.',
  khong: 'Bộ nhớ rất eo hẹp và cần sắp xếp ngay trong mảng: cân nhắc quick sort hoặc heap sort.',
  apDung: ['Gộp nhiều file nhật ký đã xếp theo thời gian thành một.', 'Sắp xếp dữ liệu lớn hơn RAM: xếp từng phần, ghi ra đĩa, rồi trộn (external sort).', 'Timsort, dùng trong Python và V8 (JavaScript), kết hợp trộn với sắp xếp chèn.'],
  sau: [
    { k: 'h', t: 'Vì sao là n log n' },
    { k: 'p', t: 'Với 8 số: tầng 1 trộn 4 cặp đoạn một số, tầng 2 trộn 2 cặp đoạn hai số, tầng 3 trộn 1 cặp đoạn bốn số. Tầng nào cũng đi qua đủ 8 số, và có 3 tầng vì 2 mũ 3 là 8. Tổng cộng 8 × 3 = 24. Với n số: n × log₂ n.' },
    { k: 'h', t: 'Đếm cặp ngược khi trộn' },
    { k: 'p', t: 'Cặp ngược là hai số đứng sai thứ tự: số lớn đứng trước số nhỏ. Số cặp ngược cho biết mảng lộn xộn đến đâu. Khi trộn, nếu lấy số bên phải trước thì mọi số còn lại ở bên trái đều lớn hơn nó, nên cộng thêm từng ấy cặp.' },
    { k: 'ma', n: 'cap-nguoc.js', l: ['function capNguoc(a) {', '  if (a.length <= 1) return [a, 0];', '  const giua = a.length >> 1;', '  const [t, x] = capNguoc(a.slice(0, giua)), [p, y] = capNguoc(a.slice(giua));', '  const kq = [];', '  let i = 0, j = 0, dem = x + y;', '  while (i < t.length && j < p.length) {', '    if (t[i] <= p[j]) kq.push(t[i++]);', '    else { kq.push(p[j++]); dem += t.length - i; }', '  }', '  return [[...kq, ...t.slice(i), ...p.slice(j)], dem];', '}', 'capNguoc([3, 1, 2])[1];   // 2: (3, 1) và (3, 2)'] },
    { k: 'h', t: 'Đệ quy: tin vào lời hứa' },
    { k: 'p', t: 'Đừng cố chạy hết đệ quy trong đầu. Chỉ cần kiểm tra ba điều: có điểm dừng, bài con nhỏ hơn bài gốc, và **nếu** hai nửa đã xếp đúng thì bước trộn cho ra kết quả đúng.' },
  ],
  loi: ['Quên điểm dừng nên đệ quy mãi, báo lỗi tràn ngăn xếp.', 'Quên nối phần còn lại sau vòng while.', 'Dùng `<` thay `<=` làm mất tính ổn định.'],
  noi: '“Em chia đôi mảng tới khi còn một phần tử, rồi trộn từng cặp đã xếp. Có log n tầng, mỗi tầng O(n), nên luôn là O(n log n). Đổi lại tốn O(n) bộ nhớ. Nó ổn định, khác với quick sort.”',
  baiLC: [['912. Sort an Array', 'Cài đặt thẳng'], ['88. Merge Sorted Array', 'Chỉ bước trộn, làm từ cuối mảng'], ['21. Merge Two Sorted Lists', 'Trộn hai danh sách liên kết'], ['148. Sort List', 'Sắp xếp trộn trên danh sách liên kết']],
  lam: ['Vẽ cây chia nhỏ của [4, 1, 3, 2], rồi viết kết quả trộn ở từng tầng.', 'Viết riêng hàm `tron(a, b)` cho hai mảng đã sắp xếp.'],
  dap: { h: 'Đáp án hàm trộn', l: ['function tron(a, b) {', '  const kq = [];', '  let i = 0, j = 0;', '  while (i < a.length || j < b.length) {', '    if (j === b.length || (i < a.length && a[i] <= b[j])) kq.push(a[i++]);', '    else kq.push(b[j++]);', '  }', '  return kq;', '}', 'tron([1, 4], [2, 3, 9]);   // [1, 2, 3, 4, 9]'] },
  nho: ['Chia đôi, xếp từng nửa, rồi trộn.', 'Luôn O(n log n), nhưng tốn O(n) bộ nhớ.', 'Ổn định nhờ dấu `<=`.', 'Bước trộn hai mảng đã xếp là O(n), và là câu hỏi riêng rất hay gặp.', 'Hợp với danh sách liên kết và dữ liệu lớn hơn RAM.'],
  notes: [
    { h: 'Ba bước của sắp xếp trộn', tag: 'Ý tưởng', p: 'Chia đôi, gọi lại chính mình cho từng nửa, trộn hai nửa đã xếp.' },
    { h: 'Vì sao có log n tầng?', tag: 'Tốc độ', p: 'Mỗi tầng cắt đôi. 1.000 phần tử cắt khoảng 10 lần là còn 1.' },
    { h: 'Trộn khác quick sort ở đâu?', tag: 'So sánh', p: 'Trộn luôn O(n log n) và ổn định, nhưng tốn thêm O(n) bộ nhớ.' },
  ],
  ex: [
    m.dien('mot', 'a.length <= 1', ['a.length === 0', 'a.length <= 2', 'a[0] <= a[1]'], 'Một phần tử cũng phải dừng, không thì cắt mãi không hết.'),
    m.dien('trai', 'a.slice(0, giua)', ['a.slice(giua)', 'a', 'a.slice(1, giua)'], 'Nửa trái từ ô 0 tới ngay trước ô giua.'),
    m.dien('layt', 'trai[i] <= phai[j]', ['trai[i] > phai[j]', 'i <= j', 'trai[j] <= phai[i]'], 'Lấy số nhỏ hơn. Bằng nhau thì ưu tiên bên trái để giữ ổn định.'),
    m.dien('noi', '...trai.slice(i), ...phai.slice(j)', ['...trai, ...phai', 'trai[i], phai[j]', '...a.slice(giua)'], 'Chỉ nối phần chưa lấy. Một trong hai phần này luôn rỗng.'),
    m.hoiDong('mot', ['kq', 'giua', 'noi'], 'Đệ quy nào cũng phải có điểm dừng.'),
    m.hoiDong('noi', ['lap', 'layp', 'trai'], 'Phần còn lại lớn hơn mọi số đã lấy, và vốn đã đúng thứ tự.'),
    chon('Trộn [2, 7] với [3, 5, 9]. Thứ tự lấy ra?', '2, 3, 5, 7, 9', ['2, 7, 3, 5, 9', '3, 5, 9, 2, 7', '2, 3, 7, 5, 9'], 'Luôn lấy số nhỏ hơn ở đầu hai mảng.'),
    chon('File nhật ký 50 GB, máy có 8 GB RAM. Sắp xếp thế nào?', 'Xếp từng phần vừa RAM, ghi ra đĩa, rồi trộn', ['Đọc hết vào mảng rồi sort', 'Nổi bọt trên đĩa', 'Không làm được'], 'Trộn chỉ cần nhìn đầu mỗi phần nên tốn rất ít RAM.'),
    chon('Điểm yếu chính của sắp xếp trộn trên mảng là gì?', 'Tốn thêm O(n) bộ nhớ', ['Xấu nhất là O(n²)', 'Không ổn định', 'Không dùng được với số âm'], 'Cần mảng phụ để trộn.'),
    chon('16 phần tử thì có mấy tầng trộn?', '4', ['16', '8', '2'], '16 → 8 → 4 → 2 → 1, và 2 mũ 4 là 16.'),
    { t: 'order', q: 'Xếp các bước của sắp xếp trộn:', items: ['Cắt mảng làm đôi', 'Sắp xếp nửa trái', 'Sắp xếp nửa phải', 'Trộn hai nửa'], e: 'Trộn chỉ đúng khi hai nửa đã xếp xong.' },
  ],
});
