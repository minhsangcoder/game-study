// Bảng băm qua bài Two Sum.
import { baiThuatToan, chon, ghi, hang, ma, mang } from '../dung-bai';

const m = ma('two-sum.js', `
function haiSo(a, tong) {
  const daThay = new Map(); @tao
  for (let i = 0; i < a.length; i++) { @lap
    const can = tong - a[i]; @can
    if (daThay.has(can)) @hoi
      return [daThay.get(can), i]; @tra
    daThay.set(a[i], i); @ghi
  }
  return null; @het
}`, {
  tao: 'Tạo cuốn sổ trống, ghi “số nào đã thấy ở vị trí nào”.',
  lap: 'Đi qua mảng đúng một lần, từ trái sang phải.',
  can: 'Tính số còn thiếu để cộng với số hiện tại ra đúng tổng.',
  hoi: 'Hỏi sổ: số còn thiếu đã xuất hiện trước đó chưa? Bảng băm trả lời gần như tức thì.',
  tra: 'Có rồi thì trả về vị trí của số đó và vị trí hiện tại.',
  ghi: 'Chưa có thì ghi số hiện tại vào sổ, để các số sau tìm tới.',
  het: 'Đi hết mảng mà không có cặp nào.',
});

function run(a: number[], tong: number) {
  const g = ghi(m), so = new Map<number, number>();
  const ve = (i?: number, kia?: number, xong = false) => [
    mang(a, { tone: { ...(i !== undefined && { [i]: xong ? 'xong' : 'xet' }), ...(kia !== undefined && { [kia]: 'xong' }) }, ptr: i === undefined ? {} : { i } }),
    hang('Sổ daThay (số → vị trí)', [...so].map(([k, v]) => `${k} → ${v}`), kia === undefined ? undefined : { [[...so.keys()].indexOf(a[kia])]: 'xong' }),
  ];
  g.buoc('tao', `Tìm hai số có tổng **${tong}**. Sổ đang trống.`, ve(), { tong });
  for (let i = 0; i < a.length; i++) {
    const can = tong - a[i];
    g.buoc('can', `Đang ở số ${a[i]}. Cần thêm ${tong} - ${a[i]} = **${can}**.`, ve(i), { tong, i, can });
    const kia = so.get(can);
    if (kia !== undefined) {
      g.buoc('hoi', `Sổ có số ${can}, nằm ở ô ${kia}.`, ve(i, kia), { tong, i, can });
      g.buoc('tra', `${a[kia]} + ${a[i]} = ${tong}. Trả về **[${kia}, ${i}]**.`, ve(i, kia, true), { tong, i, can });
      return { steps: g.steps, kq: [kia, i] };
    }
    g.buoc('hoi', `Sổ chưa có số ${can}.`, ve(i), { tong, i, can });
    so.set(a[i], i);
    g.buoc('ghi', `Ghi vào sổ: số ${a[i]} ở ô ${i}.`, ve(i), { tong, i, can });
  }
  g.buoc('het', 'Hết mảng mà không có cặp nào. Trả về **null**.', ve(), { tong });
  return { steps: g.steps, kq: null };
}

export default baiThuatToan({
  intro: 'Khách có thẻ quà tặng 100 nghìn và muốn mua đúng hai cuốn sách cho vừa hết thẻ. So từng cặp thì lâu. Nhớ lại những giá đã xem thì chỉ cần đi qua kệ một lần.',
  tu: [
    { t: 'Hàm băm', n: 'Hàm đổi khóa thành một con số, dùng làm vị trí trong bảng.', dung: 'Khóa phải không đổi trong lúc nằm trong bảng.', vd: 'Trong Python, chuỗi và số làm khóa của `dict` được, còn danh sách thì không.', loi: 'Dùng đối tượng làm khóa `Map` trong JavaScript rồi mong hai đối tượng giống nội dung là một.', src: ['wHash'] },
    { t: 'Va chạm (collision)', n: 'Hai khóa khác nhau rơi vào cùng một ô.', dung: 'Thư viện tự xử lý. Bạn chỉ cần nhớ nó là lý do trường hợp xấu nhất chậm.', vd: 'Một cách xử lý là mỗi ô giữ một danh sách. Cách khác là dò sang ô kế tiếp còn trống.', loi: 'Nghĩ va chạm làm mất dữ liệu.', src: ['wHash'] },
    { t: 'Hệ số tải (load factor)', n: 'Số phần tử chia cho số ô.', dung: 'Tự viết bảng băm thì tăng số ô khi hệ số vượt mức.', vd: '12 phần tử trong 16 ô là 0,75. Với cách dò ô trống, mức tối đa chấp nhận được là khoảng 0,6 đến 0,75.', loi: 'Để bảng đầy dần mà không mở rộng, tra cứu ngày càng chậm.', src: ['wHash'] },
  ],
  baiToan: ['Cho một mảng số và một tổng. Tìm **vị trí của hai số** cộng lại đúng bằng tổng đó. Đây là bài số 1 trên LeetCode, tên là Two Sum.'],
  vao: [['[11, 4, 7, 2, 15], tổng 9', '[2, 3]', '7 + 2 = 9'], ['[3, 3], tổng 6', '[0, 1]', 'Hai số bằng nhau ở hai ô khác nhau vẫn được']],
  file: 'two-sum.js', ma: m,
  algo: { fn: 'haiSo', run, data: [{ t: 'Tổng 9', args: [[11, 4, 7, 2, 15], 9] }, { t: 'Số trùng, tổng 6', args: [[3, 1, 3], 6] }, { t: 'Không có cặp', args: [[1, 2, 4], 10] }] },
  yTuong: ['Với mỗi số, ta biết ngay số còn thiếu là `tong - a[i]`.', 'Thay vì dò lại cả mảng để tìm số còn thiếu, hỏi một cuốn sổ ghi các số đã thấy.', 'Hỏi sổ **trước**, ghi vào sổ **sau**, để một số không ghép với chính nó.'],
  hoi: ['Vì sao phải hỏi sổ trước rồi mới ghi số hiện tại vào?', 'Để một số không tự ghép với chính nó', ['Để sổ nhỏ hơn', 'Để mảng được sắp xếp', 'Vì Map không cho ghi trước'], 'Tổng 6, đang ở số 3. Nếu ghi trước, sổ sẽ có số 3 và ta trả về cùng một ô hai lần.'],
  tocDo: [['Thời gian', 'O(n)', 'Mỗi số một lần hỏi, một lần ghi'], ['Bộ nhớ', 'O(n)', 'Sổ có thể chứa cả mảng'], ['So từng cặp', 'O(n²)', 'Hai vòng lặp lồng nhau, không tốn thêm bộ nhớ']],
  nen: 'Bài có câu hỏi “đã gặp chưa”, “xuất hiện mấy lần”, “cặp nào khớp nhau”.',
  khong: 'Cần dữ liệu theo thứ tự hoặc cần tìm số gần nhất: bảng băm không biết số nào đứng cạnh số nào.',
  apDung: ['Đếm số đơn theo từng khách, gộp dữ liệu theo mã.', 'Bộ nhớ đệm (cache): khóa là địa chỉ, giá trị là kết quả đã tính.', 'Loại dòng trùng khi nhập file Excel.'],
  sau: [
    { k: 'h', t: 'Bảng băm hoạt động thế nào' },
    { k: 'p', t: 'Bên trong là một mảng các ngăn. **Hàm băm** biến khóa thành số thứ tự ngăn, nên muốn tìm chỉ cần tính rồi mở đúng ngăn đó. Ví dụ có 8 ngăn và hàm băm lấy số dư khi chia 8: khóa 11 vào ngăn 3, khóa 15 vào ngăn 7.' },
    { k: 'p', t: 'Khóa 19 cũng dư 3, tức là **đụng độ** với khóa 11. Cách xử lý phổ biến: mỗi ngăn giữ một danh sách ngắn, hoặc tìm ngăn trống kế tiếp. Khi bảng quá đầy, nó tự mở rộng và xếp lại. Vì vậy ta nói O(1) là **trung bình**, còn xấu nhất là O(n).' },
    { k: 'h', t: 'Ba mẫu dùng bảng băm phải thuộc' },
    { k: 'ma', n: 'mau-bang-bam.js', l: ['// 1. Đã gặp chưa', 'const coTrung = a => new Set(a).size !== a.length;', '', '// 2. Đếm số lần', 'function dem(a) {', '  const so = new Map();', '  for (const x of a) so.set(x, (so.get(x) ?? 0) + 1);', '  return so;', '}', '', '// 3. Gom nhóm theo khóa: các từ cùng bộ chữ cái', 'function gomNhom(tu) {', '  const nhom = new Map();', "  for (const t of tu) {", "    const khoa = [...t].sort().join('');", '    if (!nhom.has(khoa)) nhom.set(khoa, []);', '    nhom.get(khoa).push(t);', '  }', '  return [...nhom.values()];', '}'] },
    { k: 'bang', head: ['Trong JavaScript', 'Khi nào dùng'], rows: [['`Map`', 'Khóa thuộc kiểu bất kỳ, thêm và xóa nhiều'], ['`Set`', 'Chỉ cần biết có hay không'], ['Object `{}`', 'Tên trường cố định, cần chuyển thành JSON']] },
    { k: 'nho', kind: 'luu-y', t: '`Map` so khóa là mảng hay object theo **địa chỉ**, không theo nội dung: `m.get([1, 2])` không tìm thấy khóa `[1, 2]` đã ghi. Hãy đổi thành chuỗi, ví dụ `"1,2"`.' },
  ],
  loi: ['Ghi vào sổ trước khi hỏi.', 'Viết `if (daThay.get(can))`: vị trí 0 bị coi là không có. Hãy dùng `has`.', 'Trả về hai giá trị trong khi đề hỏi hai vị trí.'],
  noi: '“Cách dễ nhất là so từng cặp, O(n²). Em đổi bộ nhớ lấy tốc độ: dùng bảng băm nhớ các số đã thấy, mỗi số chỉ hỏi số còn thiếu. Còn O(n) thời gian và O(n) bộ nhớ.”',
  baiLC: [['1. Two Sum', 'Đúng bài này'], ['217. Contains Duplicate', 'Chỉ cần Set'], ['242. Valid Anagram', 'Đếm chữ cái của hai từ'], ['49. Group Anagrams', 'Gom nhóm theo khóa']],
  lam: ['Viết bản O(n²) trước, rồi đổi sang bảng băm. Thử cả hai với mảng 50.000 số và so thời gian.', 'Viết hàm tìm ký tự đầu tiên chỉ xuất hiện một lần trong chuỗi, ví dụ “banana” ra “b”.'],
  dap: { h: 'Đáp án câu ký tự xuất hiện một lần', l: ['function kyTuDonDau(s) {', '  const so = new Map();', '  for (const c of s) so.set(c, (so.get(c) ?? 0) + 1);', '  for (const c of s) if (so.get(c) === 1) return c;', '  return null;', '}', "kyTuDonDau('banana');   // 'b'"] },
  nho: ['Dấu hiệu: “đã gặp chưa”, “đếm”, “ghép cặp”, “gom nhóm”.', 'Đổi bộ nhớ O(n) lấy thời gian: từ O(n²) xuống O(n).', 'Hỏi trước, ghi sau.', 'Dùng `has` để kiểm tra, đừng dựa vào giá trị vì 0 bị coi là sai.', 'O(1) là trung bình. Xấu nhất O(n) khi nhiều khóa đụng độ.'],
  notes: [
    { h: 'Two Sum giải thế nào?', tag: 'Ý tưởng', p: 'Mỗi số hỏi sổ xem `tong - số đó` đã xuất hiện chưa. Chưa thì ghi mình vào sổ.' },
    { h: 'Đổi gì lấy gì?', tag: 'Đánh đổi', p: 'Tốn thêm bộ nhớ O(n) để thời gian từ O(n²) xuống O(n).' },
    { h: 'Khi nào nghĩ tới bảng băm?', tag: 'Dấu hiệu', p: 'Khi thấy mình viết vòng lặp thứ hai chỉ để tìm hoặc đếm.' },
  ],
  ex: [
    m.dien('can', 'tong - a[i]', ['tong + a[i]', 'a[i] - tong', 'a[i + 1]'], 'Hai số cộng lại bằng tổng, nên số kia bằng tổng trừ số này.'),
    m.dien('hoi', 'has(can)', ['has(a[i])', 'has(i)', 'get(tong)'], 'Phải hỏi số còn thiếu, không phải số đang cầm.'),
    m.dien('ghi', 'a[i], i', ['i, a[i]', 'can, i', 'a[i], can'], 'Khóa là con số để tra, giá trị là vị trí để trả về.'),
    m.dien('tao', 'new Map()', ['[]', 'null', 'a.sort()'], 'Tra trong mảng phải dò O(n), tra trong Map trung bình O(1).'),
    m.hoiDong('can', ['ghi', 'hoi', 'tra'], 'Tính số còn thiếu trước, rồi mới đi hỏi sổ.'),
    m.hoiDong('ghi', ['tao', 'tra', 'can'], 'Các số đứng sau sẽ tìm thấy số này trong sổ.'),
    chon('Mảng [5, 1, 8, 4], tổng 12. Hàm trả về gì?', '[2, 3]', ['[8, 4]', '[3, 2]', '[0, 3]'], 'Tới số 4 (ô 3) cần 8, sổ ghi 8 ở ô 2. Hàm trả về vị trí, ô thấy trước đứng trước.'),
    chon('Bài nào hợp với bảng băm nhất?', 'Đếm mỗi từ xuất hiện mấy lần trong một bài báo', ['Tìm số nhỏ nhất lớn hơn 50', 'In danh sách theo thứ tự tăng dần', 'Tìm đường ngắn nhất trên bản đồ'], 'Đếm theo khóa là việc bảng băm làm tốt nhất.'),
    chon('Vì sao nói tra bảng băm là O(1) “trung bình”?', 'Nhiều khóa có thể rơi vào cùng một ngăn, lúc đó phải dò thêm', ['Vì máy tính có lúc chậm', 'Vì Map luôn dò cả bảng', 'Vì khóa phải là số'], 'Xấu nhất mọi khóa chung một ngăn, tra thành O(n).'),
    chon('`if (daThay.get(can))` sai ở trường hợp nào?', 'Khi số còn thiếu nằm ở ô 0', ['Khi mảng dài', 'Khi tổng là số chẵn', 'Khi số còn thiếu ở ô cuối'], '`get` trả về vị trí 0, mà 0 trong điều kiện if được coi là sai. Dùng `has`.'),
    { t: 'order', q: 'Xếp các việc làm với mỗi số:', items: ['Tính số còn thiếu', 'Hỏi sổ xem đã có số đó chưa', 'Có thì trả về hai vị trí', 'Chưa có thì ghi số hiện tại vào sổ'], e: 'Hỏi trước, ghi sau.' },
  ],
});
