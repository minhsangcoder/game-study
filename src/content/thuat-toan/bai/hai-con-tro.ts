// Hai con trỏ trên mảng đã sắp xếp.
import { baiThuatToan, chon, ghi, ma, mang } from '../dung-bai';
import type { Tone } from '../../types';

const m = ma('hai-con-tro.js', `
function capTong(a, tong) {
  let trai = 0, phai = a.length - 1; @dau
  while (trai < phai) { @lap
    const s = a[trai] + a[phai]; @cong
    if (s === tong) return [trai, phai]; @dung
    if (s < tong) trai++; @len
    else phai--; @xuong
  }
  return null; @het
}`, {
  dau: 'Đặt một con trỏ ở số nhỏ nhất, một con trỏ ở số lớn nhất.',
  lap: 'Chạy tới khi hai con trỏ gặp nhau. Dùng `<` vì cần hai số khác nhau.',
  cong: 'Cộng hai số đang được trỏ tới.',
  dung: 'Đúng tổng thì trả về hai vị trí.',
  len: 'Tổng còn nhỏ. Muốn lớn hơn chỉ có cách dời con trỏ trái sang số lớn hơn.',
  xuong: 'Tổng quá lớn. Muốn nhỏ lại thì dời con trỏ phải sang số nhỏ hơn.',
  het: 'Hai con trỏ gặp nhau mà chưa thấy, nghĩa là không có cặp nào.',
});

function run(a: number[], tong: number) {
  const g = ghi(m);
  let trai = 0, phai = a.length - 1;
  const ve = (tone: Tone = 'xet') => { const t: Record<number, Tone> = {}; a.forEach((_, i) => { if (i < trai || i > phai) t[i] = 'bo'; }); t[trai] = t[phai] = tone; return [mang(a, { tone: t, ptr: { trai, phai } })]; };
  g.buoc('dau', `Tìm hai số có tổng **${tong}**. Bắt đầu từ hai đầu mảng.`, ve('chon'), { tong, trai, phai });
  while (trai < phai) {
    const s = a[trai] + a[phai], v = { tong, trai, phai, s };
    g.buoc('cong', `${a[trai]} + ${a[phai]} = **${s}**.`, ve(), v);
    if (s === tong) { g.buoc('dung', `Đúng tổng cần tìm. Trả về **[${trai}, ${phai}]**.`, ve('xong'), v); return { steps: g.steps, kq: [trai, phai] }; }
    if (s < tong) { const cu = a[trai]; trai++; g.buoc('len', `${s} < ${tong}: số ${cu} ghép với số lớn nhất còn lại vẫn thiếu, nên bỏ nó.`, ve('chon'), { tong, trai, phai }); }
    else { const cu = a[phai]; phai--; g.buoc('xuong', `${s} > ${tong}: số ${cu} ghép với số nhỏ nhất còn lại vẫn thừa, nên bỏ nó.`, ve('chon'), { tong, trai, phai }); }
  }
  g.buoc('het', 'Hai con trỏ gặp nhau. Không có cặp nào, trả về **null**.', ve('bo'), { tong, trai, phai });
  return { steps: g.steps, kq: null };
}

export default baiThuatToan({
  intro: 'Một hàng người xếp theo chiều cao, bạn cần chọn hai người có tổng chiều cao đúng 3 mét 30. Bắt đầu với người thấp nhất và người cao nhất: thiếu thì đổi người thấp, thừa thì đổi người cao.',
  tu: [
    { t: 'Hai con trỏ', n: 'Dùng hai vị trí di chuyển trên dãy để tìm cặp hoặc đoạn thỏa điều kiện mà không cần hai vòng lặp lồng nhau.', dung: 'Mỗi bước phải trả lời được: dời bên nào, và vì sao bỏ được các cặp còn lại?', vd: 'Tìm hai số có tổng bằng x trong dãy đã xếp: tổng nhỏ quá thì dời con trỏ trái sang phải.', loi: 'Dùng cách này cho dãy chưa sắp xếp khi tìm cặp có tổng cho trước.', src: ['us2p'] },
    { t: 'Tính đơn điệu', n: 'Đi một hướng thì giá trị chỉ tăng hoặc chỉ giảm, không lên xuống thất thường.', dung: 'Đây là điều kiện để dời con trỏ mà không sợ bỏ sót.', vd: 'Dãy đã xếp tăng: dời con trỏ trái sang phải thì tổng không bao giờ giảm.', loi: 'Có số âm mà vẫn nghĩ đoạn dài hơn thì tổng lớn hơn.', src: ['us2p'] },
    { t: 'Thời gian tuyến tính O(n)', n: 'Dữ liệu tăng gấp đôi thì thời gian cũng tăng khoảng gấp đôi.', dung: 'Đếm tổng số lần mỗi con trỏ di chuyển, đừng chỉ đếm số vòng lặp lồng nhau.', vd: 'Mỗi con trỏ đi tối đa n bước, nên tổng cộng vẫn là O(n).', loi: 'Thấy `while` nằm trong `for` là kết luận O(n²).', src: ['us2p', 'wBigO'] },
  ],
  baiToan: ['Cho mảng **đã sắp xếp tăng dần** và một tổng. Tìm vị trí hai số cộng lại bằng tổng đó, không dùng thêm bộ nhớ.'],
  vao: [['[1, 3, 4, 6, 8, 11], tổng 10', '[2, 3]', '4 + 6 = 10'], ['[1, 2, 3], tổng 10', 'null', 'Cặp lớn nhất chỉ được 5']],
  file: 'hai-con-tro.js', ma: m,
  algo: { fn: 'capTong', run, data: [{ t: 'Tổng 10', args: [[1, 3, 4, 6, 8, 11], 10] }, { t: 'Tổng 19', args: [[1, 3, 4, 6, 8, 11], 19] }, { t: 'Không có cặp', args: [[1, 3, 4, 6, 8, 11], 13] }] },
  yTuong: ['Hai con trỏ đứng ở hai đầu mảng đã sắp xếp.', 'Tổng nhỏ quá thì dời con trỏ trái sang phải, tổng lớn quá thì dời con trỏ phải sang trái.', 'Mỗi bước loại chắc chắn một số, nên nhiều nhất n bước là xong.'],
  hoi: ['Khi tổng nhỏ hơn đích, vì sao được phép bỏ hẳn số bên trái?', 'Nó ghép với số lớn nhất còn lại mà vẫn thiếu, thì ghép với số nào cũng thiếu', ['Vì nó là số lẻ', 'Vì nó đã được dùng một lần', 'Vì mảng sẽ tự sắp xếp lại'], 'Đây là lý do hai con trỏ cho kết quả đúng, và cũng là câu người phỏng vấn hay hỏi.'],
  tocDo: [['Thời gian', 'O(n)', 'Mỗi bước một con trỏ tiến một ô'], ['Bộ nhớ', 'O(1)', 'Chỉ có hai biến'], ['Nếu phải sắp xếp trước', 'O(n log n)', 'Phần sắp xếp chiếm nhiều nhất']],
  nen: 'Mảng đã sắp xếp cần tìm cặp, chuỗi cần so từ hai đầu, hoặc cần dồn phần tử ngay trong mảng.',
  khong: 'Mảng chưa sắp xếp và phải trả về vị trí gốc: sắp xếp làm mất vị trí. Lúc đó dùng bảng băm.',
  apDung: ['Kiểm tra chuỗi đối xứng như “level”.', 'Trộn hai danh sách đã sắp xếp thành một.', 'Dồn các số 0 về cuối mảng mà không tạo mảng mới.'],
  sau: [
    { k: 'h', t: 'Hai kiểu hai con trỏ' },
    { k: 'bang', head: ['Kiểu', 'Cách đi', 'Bài mẫu'], rows: [['Ngược chiều', 'Từ hai đầu dồn vào giữa', 'Tìm cặp, chuỗi đối xứng, chứa nhiều nước nhất'], ['Cùng chiều', 'Một con trỏ đọc, một con trỏ ghi', 'Bỏ phần tử trùng, dồn số 0'], ['Nhanh và chậm', 'Một con đi 1 bước, một con đi 2 bước', 'Danh sách liên kết có vòng lặp không']] },
    { k: 'ma', n: 'con-tro-cung-chieu.js', l: ['// Dồn số 0 về cuối, giữ thứ tự các số khác', 'function donSoKhong(a) {', '  let ghi = 0;                          // chỗ sẽ đặt số khác 0 tiếp theo', '  for (let doc = 0; doc < a.length; doc++)', '    if (a[doc] !== 0) {', '      [a[ghi], a[doc]] = [a[doc], a[ghi]];', '      ghi++;', '    }', '  return a;', '}', 'donSoKhong([0, 3, 0, 5, 7]);            // [3, 5, 7, 0, 0]'] },
    { k: 'h', t: 'Từ hai số lên ba số (3Sum)' },
    { k: 'p', t: 'Tìm mọi bộ ba có tổng bằng 0. Sắp xếp mảng, cố định số thứ nhất bằng một vòng lặp, rồi dùng hai con trỏ cho phần còn lại. Từ O(n³) xuống O(n²). Chỗ khó là bỏ bộ trùng: nếu số đang xét bằng số ngay trước nó thì bỏ qua.' },
    { k: 'ma', n: 'ba-so.js', l: ['function baSo(a) {', '  a.sort((x, y) => x - y);', '  const kq = [];', '  for (let i = 0; i < a.length - 2; i++) {', '    if (i > 0 && a[i] === a[i - 1]) continue;      // bỏ bộ trùng', '    let t = i + 1, p = a.length - 1;', '    while (t < p) {', '      const s = a[i] + a[t] + a[p];', '      if (s < 0) t++;', '      else if (s > 0) p--;', '      else {', '        kq.push([a[i], a[t++], a[p--]]);', '        while (t < p && a[t] === a[t - 1]) t++;', '      }', '    }', '  }', '  return kq;', '}', 'baSo([-1, 0, 1, 2, -1, -4]);   // [[-1, -1, 2], [-1, 0, 1]]'] },
  ],
  loi: ['Quên rằng mảng phải sắp xếp.', 'Dùng `<=` khiến một số ghép với chính nó.', '`a.sort()` không có hàm so sánh sẽ xếp số như chữ: 10 đứng trước 9.'],
  noi: '“Mảng đã sắp xếp nên em đặt hai con trỏ ở hai đầu. Tổng nhỏ thì tăng con trỏ trái, lớn thì giảm con trỏ phải. Mỗi bước loại được một số nên là O(n), không cần bộ nhớ thêm như cách dùng bảng băm.”',
  baiLC: [['167. Two Sum II', 'Đúng bài này, vị trí đếm từ 1'], ['125. Valid Palindrome', 'So ký tự ở hai đầu'], ['11. Container With Most Water', 'Dời bên thấp hơn'], ['15. 3Sum', 'Cố định một số, hai con trỏ cho hai số còn lại']],
  lam: ['Viết hàm kiểm tra chuỗi đối xứng bằng hai con trỏ, bỏ qua dấu cách và hoa thường.', 'Viết lại `donSoKhong` mà không nhìn code.'],
  dap: { h: 'Đáp án câu chuỗi đối xứng', l: ['function doiXung(s) {', "  const c = s.toLowerCase().replaceAll(' ', '');", '  let t = 0, p = c.length - 1;', '  while (t < p) if (c[t++] !== c[p--]) return false;', '  return true;', '}', "doiXung('Never odd or even');   // true"] },
  nho: ['Tìm cặp trong mảng **đã sắp xếp**: hai con trỏ từ hai đầu.', 'Nhỏ thì dời trái, lớn thì dời phải. Mỗi bước loại chắc chắn một số.', 'O(n) thời gian, O(1) bộ nhớ.', 'Cần vị trí gốc của mảng chưa sắp xếp thì dùng bảng băm.', 'Trong JavaScript, sắp xếp số phải viết `sort((x, y) => x - y)`.'],
  notes: [
    { h: 'Dời con trỏ nào?', tag: 'Ý tưởng', p: 'Tổng nhỏ hơn đích: dời trái để tăng. Tổng lớn hơn đích: dời phải để giảm.' },
    { h: 'Hơn bảng băm ở đâu?', tag: 'So sánh', p: 'Không tốn thêm bộ nhớ, nhưng cần mảng đã sắp xếp.' },
    { h: 'Ba kiểu hai con trỏ', tag: 'Biến thể', p: 'Ngược chiều, cùng chiều (đọc và ghi), nhanh và chậm.' },
  ],
  ex: [
    m.dien('dau', 'a.length - 1', ['a.length', '0', '1'], 'Ô cuối có vị trí bằng độ dài trừ 1.'),
    m.dien('lap', 'trai < phai', ['trai <= phai', 'trai > phai', 'trai !== 0'], 'Cần hai số khác nhau, nên dừng khi hai con trỏ gặp nhau.'),
    m.dien('len', 'trai++', ['trai--', 'phai++', 'phai--'], 'Muốn tổng lớn hơn thì lấy số lớn hơn ở bên trái.'),
    m.dien('cong', 'a[trai] + a[phai]', ['trai + phai', 'a[phai] - a[trai]', 'a[trai] + tong'], 'Cộng giá trị, không cộng vị trí.'),
    m.hoiDong('xuong', ['len', 'het', 'cong'], 'Dời con trỏ phải về bên trái là lấy số nhỏ hơn.'),
    m.hoiDong('dau', ['lap', 'dung', 'cong'], 'Hai đầu mảng là số nhỏ nhất và số lớn nhất.'),
    chon('Mảng [1, 3, 4, 6, 8, 11], tổng 10. Bước đầu 1 + 11 = 12. Làm gì tiếp?', 'Dời con trỏ phải về số 8', ['Dời con trỏ trái tới số 3', 'Dời cả hai', 'Trả về null'], '12 lớn hơn 10 nên cần số nhỏ hơn.'),
    chon('Bài nào hợp với hai con trỏ nhất?', 'Kiểm tra “racecar” đọc xuôi ngược có giống nhau', ['Đếm số lần xuất hiện của mỗi từ', 'Tìm đường ngắn nhất trong mê cung', 'Tìm số lớn nhất trong mảng chưa sắp xếp'], 'So ký tự đầu với ký tự cuối, rồi dồn vào giữa.'),
    chon('Mảng chưa sắp xếp, phải trả về vị trí gốc của hai số. Nên chọn cách nào?', 'Bảng băm', ['Sắp xếp rồi hai con trỏ', 'Tìm nhị phân', 'Hai vòng lặp là cách duy nhất'], 'Sắp xếp làm mất vị trí gốc.'),
    chon('Hai con trỏ tốn bao nhiêu bộ nhớ thêm?', 'O(1)', ['O(n)', 'O(n²)', 'O(log n)'], 'Chỉ hai biến vị trí.'),
    chon('`[10, 9, 1].sort()` trong JavaScript cho ra gì?', '[1, 10, 9]', ['[1, 9, 10]', '[10, 9, 1]', 'Báo lỗi'], 'Mặc định `sort` so như chữ, nên “10” đứng trước “9”. Hãy đưa vào hàm so sánh.'),
  ],
});
