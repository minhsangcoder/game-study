// Sắp xếp nổi bọt.
import { baiThuatToan, chon, ghi, ma, mang } from '../dung-bai';
import type { Tone } from '../../types';

const m = ma('noi-bot.js', `
function noiBot(a) {
  for (let cuoi = a.length - 1; cuoi > 0; cuoi--) { @luot
    let daDoi = false; @co
    for (let i = 0; i < cuoi; i++) { @lap
      if (a[i] > a[i + 1]) { @so
        [a[i], a[i + 1]] = [a[i + 1], a[i]]; @doi
        daDoi = true; @danh
      }
    }
    if (!daDoi) break; @dung
  }
  return a; @het
}`, {
  luot: 'Mỗi lượt đưa số lớn nhất còn lại về đúng chỗ ở ô `cuoi`, nên lượt sau ngắn hơn một ô.',
  co: 'Đánh dấu: lượt này chưa đổi chỗ lần nào.',
  lap: 'Đi qua từng cặp đứng cạnh nhau trong phần chưa sắp xếp.',
  so: 'Số bên trái lớn hơn số bên phải là sai thứ tự.',
  doi: 'Đổi chỗ hai số đứng cạnh nhau.',
  danh: 'Ghi nhớ là lượt này có đổi chỗ.',
  dung: 'Đi hết một lượt mà không đổi chỗ lần nào nghĩa là mảng đã đúng thứ tự, dừng sớm.',
  het: 'Trả về mảng đã sắp xếp.',
});

function run(goc: number[]) {
  const g = ghi(m), a = [...goc], ids = a.map((_, i) => i);
  let xong = a.length;
  const ve = (i?: number, tone: Tone = 'xet') => { const t: Record<number, Tone> = {}; a.forEach((_, j) => { if (j >= xong) t[j] = 'xong'; }); if (i !== undefined) t[i] = t[i + 1] = tone; return [mang(a, { ids: [...ids], tone: t, cot: true })]; };
  for (let cuoi = a.length - 1; cuoi > 0; cuoi--) {
    let doi = false;
    g.buoc('luot', `Lượt ${a.length - cuoi}: đưa số lớn nhất của ${cuoi + 1} ô đầu về ô ${cuoi}.`, ve(), { cuoi });
    for (let i = 0; i < cuoi; i++) {
      if (a[i] > a[i + 1]) {
        g.buoc('so', `${a[i]} > ${a[i + 1]}: sai thứ tự.`, ve(i, 'sai'), { cuoi, i });
        [a[i], a[i + 1]] = [a[i + 1], a[i]]; [ids[i], ids[i + 1]] = [ids[i + 1], ids[i]]; doi = true;
        g.buoc('doi', `Đổi chỗ ${a[i + 1]} và ${a[i]}.`, ve(i, 'chon'), { cuoi, i });
      } else g.buoc('so', `${a[i]} ≤ ${a[i + 1]}: đúng thứ tự, giữ nguyên.`, ve(i), { cuoi, i });
    }
    xong = cuoi;
    if (!doi) { xong = 0; g.buoc('dung', 'Cả lượt không đổi chỗ lần nào, mảng đã xong. Dừng sớm.', ve(), { cuoi }); break; }
  }
  xong = 0;
  g.buoc('het', `Xong: [${a.join(', ')}].`, ve());
  return { steps: g.steps, kq: a };
}

export default baiThuatToan({
  intro: 'Xếp hàng theo chiều cao mà mỗi người chỉ được so với người đứng cạnh: cao hơn thì đổi chỗ. Đi hết hàng một lượt, người cao nhất chắc chắn về cuối hàng, như bọt khí nổi lên mặt nước.',
  tu: [
    { t: 'Sắp xếp nổi bọt', n: 'Đi qua dãy nhiều lượt, thấy hai số cạnh nhau sai thứ tự thì đổi chỗ.', dung: 'Dùng để học cách nghĩ. Làm thật thì dùng hàm sắp xếp có sẵn.', vd: 'Donald Knuth viết rằng nó gần như chẳng có gì đáng dùng, ngoài cái tên dễ nhớ.', loi: 'Mang vào sản phẩm thật với danh sách dài.', src: ['wBubble'] },
    { t: 'Sắp xếp ổn định', n: 'Hai phần tử bằng nhau vẫn giữ thứ tự ban đầu.', dung: 'Cần khi sắp xếp theo nhiều tiêu chí, lần lượt từng cái.', vd: 'Xếp học sinh theo tên, rồi xếp ổn định theo lớp: trong mỗi lớp, tên vẫn theo thứ tự.', loi: 'So bằng `>=` thay vì `>` là mất tính ổn định.', src: ['wSort', 'wBubble'] },
    { t: 'Dừng sớm', n: 'Một lượt đi qua mà không đổi chỗ lần nào thì dãy đã xong, dừng luôn.', dung: 'Đặt một biến ghi lại có đổi chỗ hay không ở mỗi lượt.', vd: 'Dãy đã xếp sẵn thì chỉ cần đi một lượt.', loi: 'Quên đặt lại biến này ở đầu mỗi lượt.', src: ['wBubble'] },
  ],
  baiToan: ['Sắp xếp một mảng số theo thứ tự tăng dần, chỉ dùng phép so và đổi chỗ hai số đứng cạnh nhau.'],
  vao: [['[5, 2, 8, 1, 4]', '[1, 2, 4, 5, 8]', 'Tăng dần']],
  file: 'noi-bot.js', ma: m,
  algo: { fn: 'noiBot', run, data: [{ t: 'Lộn xộn', args: [[5, 2, 8, 1, 4]] }, { t: 'Gần đúng thứ tự', args: [[1, 2, 5, 4, 8]] }, { t: 'Ngược hẳn', args: [[8, 5, 4, 2, 1]] }] },
  yTuong: ['So từng cặp đứng cạnh nhau, sai thứ tự thì đổi chỗ.', 'Hết lượt đầu, số lớn nhất nằm ở cuối. Hết lượt hai, số lớn thứ nhì nằm ngay trước nó.', 'Lượt nào không đổi chỗ lần nào thì dừng.'],
  hoi: ['Sau đúng một lượt đi từ trái sang phải, điều gì chắc chắn đúng?', 'Số lớn nhất đã nằm ở ô cuối', ['Cả mảng đã sắp xếp', 'Số nhỏ nhất đã nằm ở ô đầu', 'Nửa mảng đã sắp xếp'], 'Số lớn nhất thắng mọi cặp so nên bị đẩy tới cuối. Số nhỏ nhất chỉ lùi được một ô mỗi lượt.'],
  tocDo: [['Xấu nhất, trung bình', 'O(n²)', 'Khoảng n²/2 lần so'], ['Tốt nhất', 'O(n)', 'Mảng đã đúng thứ tự, một lượt là dừng'], ['Bộ nhớ', 'O(1)', 'Đổi chỗ ngay trong mảng']],
  nen: 'Học về sắp xếp, mảng rất ngắn, hoặc mảng gần như đã đúng thứ tự.',
  khong: 'Dữ liệu thật từ vài nghìn phần tử trở lên. Hãy dùng `sort` có sẵn của ngôn ngữ.',
  apDung: ['Hầu như không dùng trong sản phẩm, nhưng hay được hỏi để xem bạn hiểu vòng lặp và Big-O.', 'Ý tưởng “một lượt không đổi gì thì dừng” dùng lại được ở nhiều chỗ khác.'],
  sau: [
    { k: 'h', t: 'So với hai người anh em' },
    { k: 'bang', head: ['Thuật toán', 'Cách làm', 'Điểm mạnh'], rows: [['Nổi bọt', 'Đổi chỗ cặp đứng cạnh', 'Dễ hiểu, dừng sớm được'], ['Chọn (selection)', 'Tìm số nhỏ nhất, đặt vào đầu phần còn lại', 'Đổi chỗ ít, nhiều nhất n - 1 lần'], ['Chèn (insertion)', 'Lấy từng số, chèn vào đúng chỗ ở phần đã xếp', 'Rất nhanh khi mảng ngắn hoặc gần đúng thứ tự']] },
    { k: 'ma', n: 'chen.js', l: ['function sapXepChen(a) {', '  for (let i = 1; i < a.length; i++) {', '    const x = a[i];', '    let j = i - 1;', '    while (j >= 0 && a[j] > x) {', '      a[j + 1] = a[j];       // đẩy số lớn sang phải', '      j--;', '    }', '    a[j + 1] = x;', '  }', '  return a;', '}', 'sapXepChen([5, 2, 8, 1, 4]);   // [1, 2, 4, 5, 8]'] },
    { k: 'p', t: 'Sắp xếp chèn không chỉ để học: nhiều thư viện dùng nó cho các đoạn ngắn bên trong một thuật toán lớn hơn, ví dụ Timsort.' },
    { k: 'h', t: 'Ổn định là gì?' },
    { k: 'p', t: 'Một cách sắp xếp là **ổn định** nếu hai phần tử bằng nhau giữ nguyên thứ tự ban đầu. Ví dụ đơn hàng đã xếp theo ngày, giờ xếp theo khách: đơn của cùng một khách vẫn theo ngày. Nổi bọt ổn định vì chỉ đổi khi `>`; viết `>=` thì mất tính ổn định.' },
  ],
  loi: ['Vòng trong chạy tới `a.length` nên đọc ra ngoài mảng.', 'Quên dừng sớm, nên mất O(n) ở trường hợp tốt nhất.', 'Viết `>=` làm mất tính ổn định.'],
  noi: '“Nổi bọt so từng cặp cạnh nhau, mỗi lượt đưa số lớn nhất về cuối. Trung bình O(n²) nên em không dùng cho dữ liệu lớn; em sẽ chọn sắp xếp trộn hoặc hàm sort có sẵn, đều O(n log n).”',
  baiLC: [['912. Sort an Array', 'Nổi bọt sẽ quá giờ, cần O(n log n)'], ['283. Move Zeroes', 'Dồn số 0 về cuối, giữ thứ tự'], ['147. Insertion Sort List', 'Sắp xếp chèn trên danh sách liên kết']],
  lam: ['Đếm số lần so và số lần đổi chỗ với [5, 2, 8, 1, 4], rồi với mảng đã sắp xếp.', 'Sửa hàm để sắp xếp danh sách sách theo giá, `{ ten, gia }`.'],
  dap: { h: 'Đáp án câu sắp xếp sách', l: ['function xepSach(ds, truoc) {', '  for (let cuoi = ds.length - 1; cuoi > 0; cuoi--)', '    for (let i = 0; i < cuoi; i++)', '      if (truoc(ds[i], ds[i + 1]) > 0) [ds[i], ds[i + 1]] = [ds[i + 1], ds[i]];', '  return ds;', '}', 'xepSach(kho, (x, y) => x.gia - y.gia);'] },
  nho: ['So cặp cạnh nhau, sai thì đổi. Mỗi lượt chốt được một số ở cuối.', 'O(n²) trung bình và xấu nhất, O(n) khi đã đúng thứ tự nhờ cờ `daDoi`.', 'Sắp xếp tại chỗ, bộ nhớ O(1), và ổn định.', 'Trong sản phẩm thật, dùng `sort` có sẵn.', 'Mảng ngắn hoặc gần đúng thứ tự: sắp xếp chèn tốt hơn.'],
  notes: [
    { h: 'Sau k lượt thì sao?', tag: 'Ý tưởng', p: 'k số lớn nhất đã nằm đúng chỗ ở cuối mảng.' },
    { h: 'Cờ `daDoi` để làm gì?', tag: 'Tối ưu', p: 'Một lượt không đổi chỗ nghĩa là đã xong, dừng luôn.' },
    { h: 'Sắp xếp ổn định', tag: 'Khái niệm', p: 'Hai phần tử bằng nhau giữ nguyên thứ tự trước sau.' },
  ],
  ex: [
    m.dien('so', 'a[i] > a[i + 1]', ['a[i] < a[i + 1]', 'i > cuoi', 'a[i] === a[cuoi]'], 'Tăng dần thì số trái không được lớn hơn số phải.'),
    m.dien('lap', 'i < cuoi', ['i < a.length', 'i <= cuoi', 'i < 1'], 'Vòng trong đọc a[i + 1], nên i phải dừng trước ô cuoi.'),
    m.dien('dung', '!daDoi', ['daDoi', 'cuoi === 0', 'a[0] > a[1]'], 'Không đổi chỗ lần nào thì mới được dừng.'),
    m.dien('doi', '[a[i + 1], a[i]]', ['[a[i], a[i + 1]]', '[i + 1, i]', '[a[i], a[i]]'], 'Hai giá trị được gán ngược lại cho nhau.'),
    m.hoiDong('luot', ['lap', 'dung', 'so'], 'Phần đuôi đã đúng chỗ nên không cần xét lại.'),
    m.hoiDong('dung', ['co', 'danh', 'luot'], 'Nhờ dòng này, mảng đã sắp xếp chỉ tốn O(n).'),
    chon('[5, 2, 8, 1, 4] sau lượt đầu tiên thành gì?', '[2, 5, 1, 4, 8]', ['[1, 2, 4, 5, 8]', '[2, 5, 8, 1, 4]', '[1, 5, 2, 4, 8]'], 'Đổi 5 với 2, giữ 5 và 8, đổi 8 với 1, đổi 8 với 4.'),
    chon('Cần xếp 200.000 đơn hàng theo ngày. Nên làm gì?', 'Dùng `sort` có sẵn với hàm so sánh', ['Nổi bọt cho dễ hiểu', 'Hai vòng lặp tự viết', 'Không thể sắp xếp ngần ấy'], 'O(n²) với 200.000 phần tử là khoảng 20 tỷ lần so.'),
    chon('Trường hợp nào nổi bọt (có dừng sớm) chạy nhanh nhất?', 'Mảng đã đúng thứ tự', ['Mảng ngược hẳn', 'Mảng xáo ngẫu nhiên', 'Lúc nào cũng như nhau'], 'Một lượt không đổi chỗ là dừng.'),
    chon('Đơn hàng đã xếp theo ngày, giờ xếp theo khách mà vẫn muốn giữ thứ tự ngày. Cần gì?', 'Cách sắp xếp ổn định', ['Cách sắp xếp nhanh nhất', 'Tìm nhị phân', 'Xếp hai lần theo khách'], 'Ổn định nghĩa là phần tử bằng nhau giữ thứ tự cũ.'),
    { t: 'order', q: 'Sắp xếp các việc trong một lượt nổi bọt:', items: ['Đặt cờ daDoi về false', 'So từng cặp đứng cạnh', 'Sai thứ tự thì đổi chỗ, bật cờ', 'Hết lượt mà cờ chưa bật thì dừng'], e: 'Cờ phải đặt lại ở đầu mỗi lượt.' },
  ],
});
