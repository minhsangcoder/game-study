// Kadane: đoạn liên tiếp có tổng lớn nhất.
import { baiThuatToan, chon, ghi, ma, mang } from '../dung-bai';
import type { Tone } from '../../types';

const m = ma('kadane.js', `
function tongLonNhat(a) {
  let dang = a[0], max = a[0]; @dau
  for (let i = 1; i < a.length; i++) { @lap
    dang = Math.max(a[i], dang + a[i]); @chon
    max = Math.max(max, dang); @max
  }
  return max; @het
}`, {
  dau: '`dang` là tổng tốt nhất của đoạn **kết thúc ở ô hiện tại**. `max` là kỷ lục.',
  lap: 'Đi qua từng số, mỗi số một lần.',
  chon: 'Chọn một trong hai: nối số này vào đoạn cũ, hoặc bỏ đoạn cũ và bắt đầu lại từ số này.',
  max: 'So đoạn hiện tại với kỷ lục.',
  het: 'Trả về tổng lớn nhất từng gặp.',
});

function run(a: number[]) {
  const g = ghi(m);
  let dang = a[0], max = a[0], tu = 0, tot = [0, 0];
  const ve = (i: number, tone: Tone) => { const t: Record<number, Tone> = {}; for (let j = tot[0]; j <= tot[1]; j++) t[j] = 'xong'; for (let j = tu; j <= i; j++) t[j] = 'chon'; t[i] = tone; return [mang(a, { tone: t, ptr: { i } })]; };
  g.buoc('dau', `Bắt đầu với số ${a[0]}.`, ve(0, 'chon'), { dang, max });
  for (let i = 1; i < a.length; i++) {
    const noi = dang + a[i], moi = a[i] > noi;
    if (moi) tu = i;
    g.buoc('chon', `Nối tiếp: ${dang} + (${a[i]}) = ${noi}. Bắt đầu lại: ${a[i]}. Chọn **${moi ? 'bắt đầu lại' : 'nối tiếp'}**.`, ve(i, 'xet'), { dang: Math.max(a[i], noi), max });
    dang = Math.max(a[i], noi);
    if (dang > max) { max = dang; tot = [tu, i]; g.buoc('max', `${dang} là kỷ lục mới.`, ve(i, 'chon'), { dang, max }); }
    else g.buoc('max', `${dang} chưa hơn kỷ lục ${max}.`, ve(i, 'chon'), { dang, max });
  }
  tu = a.length; 
  g.buoc('het', `Đoạn tốt nhất là [${a.slice(tot[0], tot[1] + 1).join(', ')}], tổng **${max}**.`, [mang(a, { tone: Object.fromEntries(a.map((_, j) => [j, j >= tot[0] && j <= tot[1] ? 'xong' : 'bo'])) })], { max });
  return { steps: g.steps, kq: max };
}

export default baiThuatToan({
  intro: 'Cửa hàng ghi lãi lỗ mỗi ngày: có ngày lãi, có ngày lỗ. Chuỗi ngày liền nhau nào lãi nhiều nhất? Nếu tổng tính tới hôm qua đang âm, kéo nó theo chỉ làm hôm nay tệ hơn.',
  tu: [
    { t: 'Bài toán dãy con lớn nhất', n: 'Tìm đoạn liền nhau có tổng lớn nhất.', dung: 'Chỉ khó khi có cả số âm và số dương. Toàn số không âm thì lấy cả dãy.', vd: 'Dãy −2, 1, −3, 4, −1, 2, 1, −5, 4 có đoạn tốt nhất là 4, −1, 2, 1, tổng 6.', loi: 'Quên hỏi có được chọn đoạn rỗng không.', src: ['wKad', 'cpKad'] },
    { t: 'Thuật toán Kadane', n: 'Đi một lượt, luôn giữ tổng của đoạn tốt nhất kết thúc ở vị trí hiện tại.', dung: 'Phần đang cộng dồn mà âm thì bỏ, bắt đầu lại từ số tiếp theo.', vd: 'Theo Wikipedia, Jay Kadane nghĩ ra cách này trong khoảng một phút khi nghe trình bày bài toán. Trước đó đã có cách O(n²) và O(n log n).', loi: 'Đặt kết quả ban đầu bằng 0, nên dãy toàn số âm trả về sai.', src: ['wKad', 'cpKad'] },
    { t: 'Cấu trúc con tối ưu', n: 'Lời giải tốt nhất của bài lớn được ghép từ lời giải tốt nhất của bài nhỏ.', dung: 'Thấy dấu hiệu này thì nghĩ tới quy hoạch động.', vd: 'Đoạn tốt nhất kết thúc ở vị trí i lấy từ đoạn tốt nhất kết thúc ở i − 1. Vì vậy Kadane được coi là ví dụ đơn giản của quy hoạch động.', loi: 'Lẫn “tốt nhất kết thúc ở đây” với “tốt nhất từ trước tới giờ”.', src: ['wKad', 'wDp'] },
  ],
  baiToan: ['Cho mảng số có thể âm. Tìm **tổng lớn nhất của một đoạn liên tiếp** có ít nhất một phần tử.'],
  vao: [['[-2, 1, -3, 4, -1, 2, 1, -5, 4]', '6', 'Đoạn [4, -1, 2, 1]'], ['[-3, -1, -2]', '-1', 'Toàn số âm thì lấy số ít âm nhất']],
  file: 'kadane.js', ma: m,
  algo: { fn: 'tongLonNhat', run, data: [{ t: 'Có âm có dương', args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]] }, { t: 'Toàn số âm', args: [[-3, -1, -2]] }] },
  yTuong: ['Hỏi ở từng ô: đoạn tốt nhất **kết thúc tại đây** có tổng bao nhiêu?', 'Chỉ có hai lựa chọn: nối vào đoạn tốt nhất kết thúc ở ô trước, hoặc bắt đầu mới.', 'Đoạn trước có tổng âm thì bắt đầu mới luôn lợi hơn.', 'Đáp án là số lớn nhất trong các đoạn đó.'],
  hoi: ['Tổng đoạn đang có là -3, số kế tiếp là 4. Nên làm gì?', 'Bỏ đoạn cũ, bắt đầu lại từ số 4', ['Nối tiếp để được 1', 'Bỏ qua số 4', 'Dừng thuật toán'], 'Bắt đầu lại được 4, nối tiếp chỉ được 1.'],
  tocDo: [['Thời gian', 'O(n)', 'Đi qua mảng một lần'], ['Bộ nhớ', 'O(1)', 'Hai biến `dang` và `max`'], ['Thử mọi đoạn', 'O(n²)', 'Mỗi cặp đầu cuối một lần tính']],
  nen: 'Tìm đoạn liên tiếp có tổng lớn nhất hoặc nhỏ nhất, nhất là khi mảng có số âm.',
  khong: 'Được chọn các số rời nhau: chỉ cần cộng mọi số dương. Mảng không có số âm thì đáp án là cả mảng.',
  apDung: ['Giai đoạn lãi nhiều nhất trong sổ lãi lỗ.', 'Mua một lần, bán một lần sao cho lời nhất: chạy Kadane trên mảng chênh lệch giá từng ngày.', 'Tìm đoạn nhật ký có mức tăng tải mạnh nhất.'],
  sau: [
    { k: 'h', t: 'Đây chính là quy hoạch động' },
    { k: 'p', t: 'Gọi `f(i)` là tổng lớn nhất của đoạn kết thúc ở ô i. Công thức: `f(i) = max(a[i], f(i-1) + a[i])`. Vì `f(i)` chỉ cần `f(i-1)`, ta không phải lưu cả bảng mà giữ một biến `dang` là đủ.' },
    { k: 'h', t: 'Trả về cả vị trí của đoạn' },
    { k: 'ma', n: 'kadane-vi-tri.js', l: ['function doanLonNhat(a) {', '  let dang = a[0], max = a[0], tu = 0, tot = [0, 0];', '  for (let i = 1; i < a.length; i++) {', '    if (dang < 0) { dang = a[i]; tu = i; }   // đoạn cũ âm: bỏ', '    else dang += a[i];', '    if (dang > max) { max = dang; tot = [tu, i]; }', '  }', '  return { max, tot };', '}', 'doanLonNhat([-2, 1, -3, 4, -1, 2, 1]);   // { max: 6, tot: [3, 6] }'] },
    { k: 'h', t: 'Biến thể: tích lớn nhất' },
    { k: 'p', t: 'Với phép nhân, số âm có thể biến tích nhỏ nhất thành lớn nhất. Vì vậy phải giữ **cả** tích lớn nhất và nhỏ nhất kết thúc ở ô trước. Ví dụ [2, 3, -2, -4]: tích nhỏ nhất tới -2 là -12, nhân với -4 thành 48.' },
  ],
  loi: ['Khởi tạo `max = 0`: sai khi mảng toàn số âm.', 'Trả về `dang` thay vì `max`.', 'Nhầm với bài chọn các số rời nhau.'],
  noi: '“Em xét đoạn tốt nhất kết thúc ở từng ô. Nếu tổng trước đó âm thì bắt đầu lại, không thì nối tiếp. Em giữ kỷ lục trong lúc đi. O(n) thời gian, O(1) bộ nhớ. Em khởi tạo bằng phần tử đầu để đúng cả khi mảng toàn số âm.”',
  baiLC: [['53. Maximum Subarray', 'Đúng bài này'], ['121. Best Time to Buy and Sell Stock', 'Kadane trên chênh lệch giá'], ['152. Maximum Product Subarray', 'Giữ cả lớn nhất và nhỏ nhất'], ['918. Maximum Sum Circular Subarray', 'Mảng nối vòng']],
  lam: ['Chạy tay với [3, -4, 5, -1, 2] và ghi `dang`, `max` sau mỗi bước.', 'Cho giá sách theo ngày [7, 1, 5, 3, 6, 4], mua một lần rồi bán một lần. Lời nhiều nhất bao nhiêu?'],
  dap: { h: 'Đáp án câu mua bán', l: ['function loiNhat(gia) {', '  let reNhat = Infinity, loi = 0;', '  for (const g of gia) {', '    reNhat = Math.min(reNhat, g);', '    loi = Math.max(loi, g - reNhat);', '  }', '  return loi;', '}', 'loiNhat([7, 1, 5, 3, 6, 4]);   // 5: mua 1, bán 6'] },
  nho: ['Mỗi ô hỏi một câu: **nối tiếp hay bắt đầu lại**?', '`dang = max(a[i], dang + a[i])`, rồi `max = max(max, dang)`.', 'Khởi tạo bằng `a[0]`, không phải 0.', 'O(n) thời gian, O(1) bộ nhớ.', 'Là quy hoạch động rút gọn còn một biến.'],
  notes: [
    { h: 'Khi nào bắt đầu lại?', tag: 'Ý tưởng', p: 'Khi tổng đoạn đang có là số âm. Kéo nó theo chỉ làm giảm tổng.' },
    { h: 'Vì sao không đặt max = 0?', tag: 'Lỗi hay gặp', p: 'Mảng toàn số âm sẽ trả về 0, trong khi không đoạn nào có tổng 0.' },
    { h: '`dang` khác `max` thế nào?', tag: 'Biến', p: '`dang` là đoạn kết thúc ở ô hiện tại. `max` là đoạn tốt nhất từ trước tới giờ.' },
  ],
  ex: [
    m.dien('chon', 'dang + a[i]', ['max + a[i]', 'dang - a[i]', 'a[i - 1]'], 'Nối tiếp nghĩa là lấy tổng đoạn đang có cộng thêm số này.'),
    m.dien('dau', 'max = a[0]', ['max = 0', 'max = Infinity', 'max = a.length'], 'Đặt 0 sẽ sai khi mảng toàn số âm.'),
    m.dien('max', 'max, dang', ['max, a[i]', 'dang, a[i]', '0, dang'], 'So kỷ lục với tổng của đoạn đang có.'),
    m.dien('lap', 'let i = 1', ['let i = 0', 'let i = 2', 'let i = a.length'], 'Ô 0 đã dùng để khởi tạo. Bắt đầu từ 0 sẽ cộng nó hai lần.'),
    m.hoiDong('chon', ['max', 'dau', 'het'], 'Đây là dòng quan trọng nhất của Kadane.'),
    m.hoiDong('max', ['chon', 'lap', 'het'], 'Đoạn tốt nhất có thể kết thúc ở giữa mảng, nên phải ghi lại.'),
    chon('Mảng [3, -4, 5, -1, 2]. Kết quả?', '6', ['5', '9', '10'], 'Đoạn [5, -1, 2] có tổng 6.'),
    chon('Mảng [-5, -2, -9]. Kết quả?', '-2', ['0', '-16', '-5'], 'Đoạn phải có ít nhất một phần tử, nên lấy số ít âm nhất.'),
    chon('Mảng toàn số dương thì đáp án là gì?', 'Tổng cả mảng', ['Số lớn nhất', 'Hai số cuối', 'Số đầu tiên'], 'Nối thêm số dương luôn làm tổng tăng.'),
    chon('Trường hợp nào nên dùng Kadane?', 'Tìm chuỗi ngày liền nhau có tổng lãi cao nhất', ['Tìm 5 ngày bất kỳ có lãi cao nhất', 'Tìm ngày lãi cao nhất', 'Sắp xếp các ngày theo lãi'], 'Cần đoạn liền nhau, và lãi có thể âm.'),
    chon('Kadane tốn bao nhiêu bộ nhớ thêm?', 'O(1)', ['O(n)', 'O(n²)', 'O(log n)'], 'Chỉ hai biến.'),
  ],
});
