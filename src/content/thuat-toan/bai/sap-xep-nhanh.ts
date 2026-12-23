// Sắp xếp nhanh (quick sort), cách chia Lomuto.
import { baiThuatToan, chon, ghi, ma, mang } from '../dung-bai';
import type { Tone } from '../../types';

const m = ma('sap-xep-nhanh.js', `
function sapXepNhanh(a, dau = 0, cuoi = a.length - 1) {
  if (dau >= cuoi) return a; @dung
  const chot = a[cuoi]; @chot
  let cho = dau; @cho
  for (let i = dau; i < cuoi; i++) { @lap
    if (a[i] < chot) { @so
      [a[i], a[cho]] = [a[cho], a[i]]; @doi
      cho++; @tang
    }
  }
  [a[cho], a[cuoi]] = [a[cuoi], a[cho]]; @dat
  sapXepNhanh(a, dau, cho - 1); @trai
  return sapXepNhanh(a, cho + 1, cuoi); @phai
}`, {
  dung: 'Đoạn có không hoặc một phần tử thì không cần làm gì.',
  chot: 'Chọn số cuối đoạn làm chốt để so.',
  cho: '`cho` là chỗ sẽ đặt số nhỏ hơn chốt tiếp theo. Mọi ô trước `cho` đều nhỏ hơn chốt.',
  lap: 'Xem từng số trong đoạn, trừ chốt.',
  so: 'Chỉ quan tâm số nhỏ hơn chốt.',
  doi: 'Đưa số nhỏ về phía trước, vào ô `cho`.',
  tang: 'Phần nhỏ hơn chốt dài thêm một ô.',
  dat: 'Đặt chốt vào giữa: bên trái toàn số nhỏ hơn, bên phải toàn số lớn hơn hoặc bằng. Chốt đã ở đúng chỗ cuối cùng.',
  trai: 'Làm tương tự với phần bên trái chốt.',
  phai: 'Làm tương tự với phần bên phải chốt.',
});

function run(goc: number[]) {
  const g = ghi(m), a = [...goc], ids = a.map((_, i) => i), chac = new Set<number>();
  const doiCho = (x: number, y: number) => { [a[x], a[y]] = [a[y], a[x]]; [ids[x], ids[y]] = [ids[y], ids[x]]; };
  const xep = (dau: number, cuoi: number) => {
    const ve = (them: Record<number, Tone> = {}, ptr: Record<string, number> = {}) => { const t: Record<number, Tone> = {}; a.forEach((_, i) => { t[i] = chac.has(i) ? 'xong' : 'bo'; if (!chac.has(i) && i >= dau && i <= cuoi) delete t[i]; }); return [mang(a, { ids: [...ids], cot: true, tone: { ...t, ...them }, ptr })]; };
    if (dau >= cuoi) { if (dau === cuoi) { chac.add(dau); g.buoc('dung', `Đoạn chỉ có số ${a[dau]}, đã đúng chỗ.`, ve(), { dau, cuoi }); } return; }
    const chot = a[cuoi]; let cho = dau;
    g.buoc('chot', `Xét ô ${dau} tới ${cuoi}. Chọn số cuối **${chot}** làm chốt.`, ve({ [cuoi]: 'chon' }, { cho }), { dau, cuoi, chot });
    for (let i = dau; i < cuoi; i++) {
      if (a[i] < chot) {
        const x = a[i]; doiCho(i, cho);
        g.buoc('doi', i === cho ? `${x} < ${chot}: nằm sẵn ở phần nhỏ.` : `${x} < ${chot}: đổi về ô ${cho}, vào phần nhỏ.`, ve({ [cuoi]: 'chon', [cho]: 'xet' }, { cho, i }), { chot, cho, i });
        cho++;
      } else g.buoc('so', `${a[i]} ≥ ${chot}: để yên.`, ve({ [cuoi]: 'chon', [i]: 'xet' }, { cho, i }), { chot, cho, i });
    }
    doiCho(cho, cuoi); chac.add(cho);
    g.buoc('dat', `Đặt chốt ${chot} vào ô ${cho}. Nó đã ở đúng chỗ, không phải động tới nữa.`, ve({}, { cho }), { chot, cho });
    xep(dau, cho - 1); xep(cho + 1, cuoi);
  };
  xep(0, a.length - 1);
  g.buoc('phai', `Không còn đoạn nào. Xong: [${a.join(', ')}].`, [mang(a, { ids: [...ids], cot: true, tone: Object.fromEntries(a.map((_, i) => [i, 'xong'])) })]);
  return { steps: g.steps, kq: a };
}

export default baiThuatToan({
  intro: 'Thầy thể dục muốn xếp lớp theo chiều cao: chỉ một bạn làm mốc, ai thấp hơn đứng bên trái, ai cao hơn đứng bên phải. Bạn làm mốc đã đứng đúng chỗ. Rồi làm lại với từng bên.',
  tu: [
    { t: 'Sắp xếp nhanh', n: 'Chọn một số làm mốc, đưa số nhỏ sang một bên và số lớn sang bên kia, rồi làm tiếp với từng bên.', dung: 'Hợp khi muốn nhanh và ít tốn bộ nhớ, không cần giữ thứ tự các số bằng nhau.', vd: 'Tony Hoare nghĩ ra năm 1959, công bố năm 1961.', loi: 'Nghĩ nó luôn là O(n log n). Xấu nhất vẫn là O(n²).', src: ['wQuick'] },
    { t: 'Chốt (pivot)', n: 'Số được chọn làm mốc để chia.', dung: 'Chọn ngẫu nhiên, hoặc lấy số ở giữa trong ba số đầu, giữa, cuối.', vd: 'Luôn lấy số cuối làm chốt mà dãy đã xếp sẵn thì mỗi lần chỉ bớt được một số.', loi: 'Nghĩ chọn chốt dở thì kết quả sai. Nó chỉ làm chậm.', src: ['wQuick'] },
    { t: 'Phân hoạch (partition)', n: 'Bước đưa các số về đúng bên của chốt.', dung: 'Nhiều số trùng nhau thì chia ba phần: nhỏ hơn, bằng, lớn hơn.', vd: 'Cách Lomuto dùng một vị trí, dễ viết. Cách Hoare dùng hai vị trí đi vào giữa, đổi chỗ ít hơn khoảng ba lần.', loi: 'Dùng cách Lomuto cho dãy toàn số bằng nhau, thành O(n²).', src: ['wQuick'] },
  ],
  baiToan: ['Sắp xếp mảng tăng dần **ngay trong mảng**, không tạo mảng phụ.'],
  vao: [['[6, 3, 8, 1, 7, 5]', '[1, 3, 5, 6, 7, 8]', 'Tăng dần']],
  file: 'sap-xep-nhanh.js', ma: m,
  algo: { fn: 'sapXepNhanh', run, data: [{ t: 'Lộn xộn', args: [[6, 3, 8, 1, 7, 5]] }, { t: 'Đã xếp sẵn (xấu nhất)', args: [[1, 2, 3, 4, 5]] }] },
  yTuong: ['Chọn một số làm **chốt**.', 'Chia đoạn: số nhỏ hơn chốt dồn sang trái, phần còn lại ở bên phải.', 'Đặt chốt vào giữa. Chốt đã đứng đúng chỗ cuối cùng.', 'Làm lại với phần trái và phần phải.'],
  hoi: ['Sau một lần chia, điều gì chắc chắn đúng?', 'Chốt đã nằm đúng vị trí cuối cùng của nó', ['Nửa trái đã sắp xếp', 'Cả mảng đã sắp xếp', 'Chốt nằm chính giữa mảng'], 'Mọi số nhỏ hơn ở bên trái, mọi số lớn hơn hoặc bằng ở bên phải, nên chốt không phải đổi chỗ nữa.'],
  tocDo: [['Trung bình', 'O(n log n)', 'Chốt chia đoạn thành hai phần tương đối đều'], ['Xấu nhất', 'O(n²)', 'Chốt luôn là số lớn nhất hoặc nhỏ nhất'], ['Bộ nhớ', 'O(log n) trung bình', 'Ngăn xếp của các lần gọi đệ quy']],
  nen: 'Sắp xếp mảng trong RAM, cần tiết kiệm bộ nhớ, không cần giữ thứ tự của phần tử bằng nhau.',
  khong: 'Cần chắc chắn không bao giờ chậm, hoặc cần ổn định: chọn sắp xếp trộn.',
  apDung: ['`qsort` và `sort` trong nhiều thư viện chuẩn dùng biến thể của quick sort.', 'Tìm số lớn thứ k mà không cần xếp cả mảng (quickselect).', 'Chia mảng thành ba nhóm theo điều kiện, ví dụ bài Sort Colors.'],
  sau: [
    { k: 'h', t: 'Tránh trường hợp xấu nhất' },
    { k: 'p', t: 'Mở lại phần chạy thử với dữ liệu “Đã xếp sẵn”: chốt luôn là số lớn nhất, mỗi lần chia chỉ bớt được một số, thành O(n²). Hai cách tránh: chọn chốt **ngẫu nhiên**, hoặc lấy số đứng giữa trong ba số đầu, giữa, cuối.' },
    { k: 'ma', n: 'chot-ngau-nhien.js', l: ['// Thêm hai dòng này trước khi lấy chốt', 'const r = dau + Math.floor(Math.random() * (cuoi - dau + 1));', '[a[r], a[cuoi]] = [a[cuoi], a[r]];'] },
    { k: 'h', t: 'Quickselect: tìm số nhỏ thứ k' },
    { k: 'p', t: 'Sau khi chia, chốt nằm ở ô `cho`. Nếu `cho` bằng k thì xong. Không thì chỉ đi tiếp vào **một** bên. Trung bình O(n), vì mỗi lần bỏ được một phần lớn của mảng.' },
    { k: 'ma', n: 'quickselect.js', l: ['function nhoThuK(a, k) {                 // k đếm từ 0', '  let dau = 0, cuoi = a.length - 1;', '  while (true) {', '    const chot = a[cuoi];', '    let cho = dau;', '    for (let i = dau; i < cuoi; i++)', '      if (a[i] < chot) { [a[i], a[cho]] = [a[cho], a[i]]; cho++; }', '    [a[cho], a[cuoi]] = [a[cuoi], a[cho]];', '    if (cho === k) return a[k];', '    if (cho < k) dau = cho + 1; else cuoi = cho - 1;', '  }', '}', 'nhoThuK([6, 3, 8, 1, 7, 5], 2);        // 5'] },
    { k: 'bang', head: ['', 'Quick sort', 'Merge sort'], rows: [['Trung bình', 'O(n log n)', 'O(n log n)'], ['Xấu nhất', 'O(n²)', 'O(n log n)'], ['Bộ nhớ thêm', 'O(log n)', 'O(n)'], ['Ổn định', 'Không', 'Có']] },
  ],
  loi: ['Gọi đệ quy với cả ô chốt (`cho` thay vì `cho - 1`) có thể lặp mãi.', 'Quên đặt chốt vào giữa sau vòng lặp.', 'Nói “quick sort luôn O(n log n)”: phải nêu trường hợp xấu nhất.'],
  noi: '“Em chọn chốt, chia mảng thành phần nhỏ hơn và phần còn lại, rồi đệ quy hai bên. Trung bình O(n log n), xấu nhất O(n²) khi chốt lệch hẳn, nên em chọn chốt ngẫu nhiên. Nó sắp xếp tại chỗ nhưng không ổn định.”',
  baiLC: [['912. Sort an Array', 'Cài đặt, nhớ chọn chốt ngẫu nhiên'], ['215. Kth Largest Element in an Array', 'Quickselect'], ['75. Sort Colors', 'Chia ba nhóm trong một lượt']],
  lam: ['Chạy tay một lần chia với [4, 9, 2, 7, 5], chốt là 5.', 'Viết hàm dồn mọi số chẵn về đầu mảng, dùng đúng ý tưởng biến `cho`.'],
  dap: { h: 'Đáp án câu dồn số chẵn', l: ['function chanTruoc(a) {', '  let cho = 0;', '  for (let i = 0; i < a.length; i++)', '    if (a[i] % 2 === 0) { [a[i], a[cho]] = [a[cho], a[i]]; cho++; }', '  return a;', '}', 'chanTruoc([3, 8, 5, 2]);   // [8, 2, 5, 3]'] },
  nho: ['Chọn chốt, chia hai bên, đệ quy từng bên.', 'Sau mỗi lần chia, chốt nằm đúng chỗ cuối cùng.', 'Trung bình O(n log n), xấu nhất O(n²). Chọn chốt ngẫu nhiên để tránh.', 'Tại chỗ, nhưng **không ổn định**.', 'Chỉ cần số thứ k thì dùng quickselect, trung bình O(n).'],
  notes: [
    { h: 'Chốt làm gì?', tag: 'Ý tưởng', p: 'Làm mốc để chia: nhỏ hơn sang trái, phần còn lại sang phải.' },
    { h: 'Khi nào thành O(n²)?', tag: 'Tốc độ', p: 'Khi chốt luôn là số lớn nhất hoặc nhỏ nhất, ví dụ mảng đã xếp sẵn mà lấy số cuối làm chốt.' },
    { h: 'Quick hay merge?', tag: 'So sánh', p: 'Quick đỡ tốn bộ nhớ. Merge ổn định và không có trường hợp xấu.' },
  ],
  ex: [
    m.dien('dung', 'dau >= cuoi', ['dau === 0', 'cuoi === a.length', 'dau < cuoi'], 'Đoạn rỗng hoặc một phần tử thì dừng.'),
    m.dien('so', 'a[i] < chot', ['a[i] > chot', 'i < cho', 'a[cho] < chot'], 'Dồn các số nhỏ hơn chốt về phía trước.'),
    m.dien('trai', 'cho - 1', ['cho', 'cuoi', 'cho + 1'], 'Chốt ở ô cho đã đúng chỗ, không đưa vào đoạn trái.'),
    m.dien('phai', 'cho + 1', ['cho', 'dau', 'cho - 1'], 'Đoạn phải bắt đầu ngay sau chốt.'),
    m.hoiDong('dat', ['doi', 'chot', 'trai'], 'Đây là lúc chốt về đúng chỗ.'),
    m.hoiDong('cho', ['lap', 'tang', 'dung'], 'Hiểu biến này là hiểu cả cách chia.'),
    chon('Chia [4, 9, 2, 7, 5] với chốt 5. Chốt nằm ở ô mấy?', 'Ô 2', ['Ô 4', 'Ô 0', 'Ô 3'], 'Có hai số nhỏ hơn 5 là 4 và 2, nên chốt đứng ở ô 2.'),
    chon('Mảng đã xếp sẵn, luôn lấy số cuối làm chốt. Tốc độ ra sao?', 'O(n²)', ['O(n)', 'O(log n)', 'O(n log n)'], 'Mỗi lần chia chỉ bớt được một phần tử.'),
    chon('Cách đơn giản để tránh trường hợp xấu nhất?', 'Chọn chốt ngẫu nhiên', ['Luôn chọn số đầu', 'Chạy hai lần', 'Dùng mảng phụ'], 'Khó có dữ liệu nào làm chốt ngẫu nhiên lệch mãi.'),
    chon('Chỉ cần tìm điểm cao thứ 10 trong 1 triệu điểm. Nên dùng gì?', 'Quickselect', ['Nổi bọt', 'Quick sort cả mảng rồi lấy', 'Tìm nhị phân'], 'Chỉ đi vào một bên sau mỗi lần chia, trung bình O(n).'),
    chon('Cần giữ thứ tự ngày của các đơn cùng khách. Chọn cách nào?', 'Sắp xếp trộn', ['Quick sort', 'Quickselect', 'Cách nào cũng giữ'], 'Quick sort đổi chỗ xa nên không ổn định.'),
  ],
});
