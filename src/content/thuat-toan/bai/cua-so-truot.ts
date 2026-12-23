// Cửa sổ trượt: chuỗi con dài nhất không lặp ký tự.
import { baiThuatToan, chon, ghi, hang, ma, mang } from '../dung-bai';
import type { Tone } from '../../types';

const m = ma('cua-so-truot.js', `
function daiNhat(s) {
  const co = new Set(); @tao
  let trai = 0, dai = 0; @dau
  for (let phai = 0; phai < s.length; phai++) { @lap
    while (co.has(s[phai])) { @trung
      co.delete(s[trai]); @bo
      trai++; @thu
    }
    co.add(s[phai]); @them
    dai = Math.max(dai, phai - trai + 1); @ghi
  }
  return dai; @het
}`, {
  tao: 'Tập các ký tự đang nằm trong cửa sổ.',
  dau: 'Cửa sổ bắt đầu ở ô 0, và chưa có kỷ lục nào.',
  lap: 'Mỗi vòng kéo mép phải của cửa sổ thêm một ô.',
  trung: 'Ký tự mới đã có trong cửa sổ, nên phải thu mép trái cho tới khi hết trùng.',
  bo: 'Bỏ ký tự ở mép trái ra khỏi tập.',
  thu: 'Dời mép trái sang phải một ô.',
  them: 'Hết trùng rồi, đưa ký tự mới vào tập.',
  ghi: 'Độ dài cửa sổ là phai - trai + 1. Giữ lại số lớn nhất từng gặp.',
  het: 'Trả về độ dài lớn nhất.',
});

function run(s: string) {
  const g = ghi(m), a = [...s], co = new Set<string>();
  let trai = 0, dai = 0, phai = -1;
  const ve = (sai = false, moi = false) => {
    const t: Record<number, Tone> = {};
    a.forEach((_, i) => { if (i < trai) t[i] = 'bo'; else if (i <= phai) t[i] = 'chon'; });
    if (phai >= 0) t[phai] = sai ? 'sai' : moi ? 'chon' : 'xet';
    if (sai) t[a.indexOf(a[phai], trai)] = 'sai';
    return [mang(a, { tone: t, ptr: phai < 0 ? { trai } : { trai, phai } }), hang('Tập co', [...co])];
  };
  g.buoc('dau', 'Cửa sổ chưa có gì.', ve(), { trai, dai });
  for (phai = 0; phai < a.length; phai++) {
    const c = a[phai];
    g.buoc('lap', `Kéo mép phải tới ký tự **${c}**.`, ve(co.has(c)), { trai, phai, dai });
    while (co.has(c)) {
      const bo = a[trai];
      g.buoc('trung', `**${c}** đã có trong cửa sổ, phải thu mép trái.`, ve(true), { trai, phai, dai });
      co.delete(bo); trai++;
      g.buoc('thu', `Bỏ **${bo}** ra, mép trái sang ô ${trai}.`, ve(co.has(c)), { trai, phai, dai });
    }
    co.add(c);
    const cu = dai; dai = Math.max(dai, phai - trai + 1);
    g.buoc('ghi', `Cửa sổ “${s.slice(trai, phai + 1)}” dài ${phai - trai + 1}. ${dai > cu ? 'Kỷ lục mới!' : `Kỷ lục vẫn là ${dai}.`}`, ve(false, true), { trai, phai, dai });
  }
  phai--;
  g.buoc('het', `Hết chuỗi. Dài nhất là **${dai}**.`, ve(false, true), { trai, dai });
  return { steps: g.steps, kq: dai };
}

export default baiThuatToan({
  intro: 'Nhìn qua cửa sổ tàu hỏa, cảnh mới vào ở một bên và cảnh cũ trôi ra ở bên kia. Bạn không cần ngắm lại toàn bộ khung cảnh sau mỗi mét. Cửa sổ trượt xử lý các đoạn liên tiếp đúng theo cách đó.',
  tu: [
    { t: 'Cửa sổ trượt', n: 'Một đoạn liền nhau di chuyển từ trái sang phải trên dãy.', dung: 'Mỗi lần dời, thêm phần tử mới vào và bỏ phần tử cũ ra, không tính lại cả đoạn.', vd: 'Tổng 3 ngày liền: từ ngày 1–3 sang 2–4, lấy tổng cũ trừ ngày 1 cộng ngày 4.', loi: 'Tính lại tổng từ đầu ở mỗi vị trí.', src: ['usSw'] },
    { t: 'Dãy con liền nhau (subarray)', n: 'Các phần tử đứng cạnh nhau trong dãy, không nhảy cóc.', dung: 'Đọc kỹ đề: có chữ “liên tiếp” thì mới dùng cửa sổ trượt.', vd: 'Trong dãy 5, 2, 9, 1 thì `2, 9` là dãy con liền nhau, còn `5, 9` thì không.', loi: 'Nhầm với dãy con được phép bỏ bớt phần tử ở giữa.', src: ['wKad'] },
    { t: 'Cửa sổ co giãn', n: 'Cửa sổ không cố định độ dài: kéo dài bên phải, vượt điều kiện thì thu bên trái.', dung: 'Viết rõ điều kiện hợp lệ của cửa sổ trước khi viết code.', vd: 'Đọc được nhiều sách liên tiếp nhất trong t phút: thêm sách tới khi quá giờ thì bỏ bớt cuốn đầu.', loi: 'Dùng `if` thay vì `while` khi cần thu nhiều bước.', src: ['us2p'] },
  ],
  baiToan: ['Cho một chuỗi. Tìm độ dài của **đoạn liên tiếp dài nhất** không có ký tự nào lặp lại.'],
  vao: [['“abcabcbb”', '3', 'Đoạn “abc”'], ['“bbbb”', '1', 'Đoạn “b”'], ['“pwwkew”', '3', 'Đoạn “wke”. “pwke” không tính vì không liền nhau']],
  file: 'cua-so-truot.js', ma: m,
  algo: { fn: 'daiNhat', run, data: [{ t: 'abcabd', args: ['abcabd'] }, { t: 'pwwkew', args: ['pwwkew'] }, { t: 'bbb', args: ['bbb'] }] },
  yTuong: ['Giữ một cửa sổ từ `trai` tới `phai`, trong đó không ký tự nào lặp.', 'Kéo mép phải để nhận thêm ký tự.', 'Nếu bị trùng, thu mép trái cho tới khi hết trùng.', 'Sau mỗi lần kéo, ghi lại độ dài lớn nhất.'],
  hoi: ['Có vòng `while` nằm trong vòng `for`, vì sao vẫn là O(n)?', 'Mỗi ký tự chỉ vào cửa sổ một lần và ra nhiều nhất một lần', ['Vì vòng while chỉ chạy đúng một lần', 'Vì Set tự sắp xếp', 'Thật ra là O(n²)'], 'Mép trái chỉ đi tới, không bao giờ lùi. Cả hai mép cộng lại đi nhiều nhất 2n bước.'],
  tocDo: [['Thời gian', 'O(n)', 'Mỗi mép đi qua chuỗi nhiều nhất một lần'], ['Bộ nhớ', 'O(k)', 'k là số ký tự khác nhau trong cửa sổ'], ['Thử mọi đoạn', 'O(n²) trở lên', 'Có khoảng n²/2 đoạn']],
  nen: 'Bài hỏi về **đoạn liên tiếp** dài nhất, ngắn nhất, hoặc tổng lớn nhất của k phần tử liền nhau.',
  khong: 'Các phần tử được chọn không cần liền nhau. Hoặc bài tính tổng mà mảng có số âm: kéo thêm chưa chắc làm tổng tăng.',
  apDung: ['Doanh thu trung bình 7 ngày gần nhất.', 'Giới hạn số request trong 60 giây gần nhất (rate limit).', 'Tìm đoạn nhật ký ngắn nhất chứa đủ các lỗi cần xem.'],
  sau: [
    { k: 'h', t: 'Hai kiểu cửa sổ' },
    { k: 'p', t: '**Cửa sổ cỡ cố định:** thêm một phần tử bên phải thì bỏ đúng một phần tử bên trái. **Cửa sổ co giãn:** kéo phải tới khi vi phạm (hoặc đạt) điều kiện, rồi thu trái.' },
    { k: 'ma', n: 'hai-kieu.js', l: ['// Cỡ cố định: tổng lớn nhất của k số liền nhau', 'function tongK(a, k) {', '  let s = 0;', '  for (let i = 0; i < k; i++) s += a[i];', '  let max = s;', '  for (let i = k; i < a.length; i++) {', '    s += a[i] - a[i - k];               // thêm số mới, bỏ số cũ', '    max = Math.max(max, s);', '  }', '  return max;', '}', 'tongK([2, 1, 5, 1, 3, 2], 3);           // 9', '', '// Co giãn, tìm ngắn nhất: đoạn ngắn nhất có tổng >= can (số dương)', 'function nganNhat(a, can) {', '  let trai = 0, s = 0, min = Infinity;', '  for (let phai = 0; phai < a.length; phai++) {', '    s += a[phai];', '    while (s >= can) {                  // đang đạt thì thử thu lại', '      min = Math.min(min, phai - trai + 1);', '      s -= a[trai++];', '    }', '  }', '  return min === Infinity ? 0 : min;', '}', 'nganNhat([2, 3, 1, 2, 4, 3], 7);        // 2'] },
    { k: 'so', badH: 'Tìm dài nhất', goodH: 'Tìm ngắn nhất', bad: 'Thu mép trái khi cửa sổ **vi phạm**, rồi ghi kết quả **sau** vòng while.', good: 'Thu mép trái khi cửa sổ **đang đạt**, và ghi kết quả **trong** vòng while.' },
    { k: 'nho', t: 'Muốn nhảy nhanh hơn, thay Set bằng Map ghi vị trí cuối cùng của mỗi ký tự: gặp trùng thì đặt `trai` ngay sau vị trí đó, khỏi thu từng ô. Vẫn là O(n), nhưng ít bước hơn.' },
  ],
  loi: ['Tính độ dài thiếu `+ 1`.', 'Dùng `if` thay cho `while`: thu một ô chưa chắc hết trùng.', 'Thêm ký tự mới vào tập trước khi bỏ ký tự trùng.'],
  noi: '“Đề hỏi đoạn liên tiếp nên em nghĩ tới cửa sổ trượt. Em kéo mép phải, khi gặp ký tự trùng thì thu mép trái. Mỗi ký tự vào và ra nhiều nhất một lần nên tổng là O(n).”',
  baiLC: [['3. Longest Substring Without Repeating Characters', 'Đúng bài này'], ['209. Minimum Size Subarray Sum', 'Tìm đoạn ngắn nhất'], ['76. Minimum Window Substring', 'Cửa sổ phải chứa đủ các chữ cho trước, mức khó'], ['567. Permutation in String', 'Cửa sổ cỡ cố định, so số lần xuất hiện']],
  lam: ['Chạy tay với “dvdf” và ghi lại `trai`, `phai`, `dai` sau mỗi bước.', 'Sửa hàm để trả về chính đoạn dài nhất, không chỉ độ dài.'],
  dap: { h: 'Đáp án câu trả về đoạn dài nhất', l: ['function doanDaiNhat(s) {', '  const co = new Set();', "  let trai = 0, tot = '';", '  for (let phai = 0; phai < s.length; phai++) {', '    while (co.has(s[phai])) co.delete(s[trai++]);', '    co.add(s[phai]);', '    if (phai - trai + 1 > tot.length) tot = s.slice(trai, phai + 1);', '  }', '  return tot;', '}', "doanDaiNhat('dvdf');   // 'vdf'"] },
  nho: ['Dấu hiệu: “đoạn liên tiếp”, “chuỗi con”, “k phần tử liền nhau”.', 'Kéo phải để nhận thêm, thu trái khi vi phạm.', 'Tìm dài nhất thì ghi kết quả sau while, tìm ngắn nhất thì ghi trong while.', 'Độ dài cửa sổ là `phai - trai + 1`.', 'O(n), vì mỗi mép chỉ đi tới.'],
  notes: [
    { h: 'Khi nào thu mép trái?', tag: 'Ý tưởng', p: 'Khi cửa sổ vi phạm điều kiện. Thu tới khi hợp lệ trở lại, nên phải dùng `while`.' },
    { h: 'Vì sao O(n)?', tag: 'Tốc độ', p: 'Mỗi phần tử vào cửa sổ một lần và ra nhiều nhất một lần.' },
    { h: 'Dấu hiệu nhận bài', tag: 'Dấu hiệu', p: 'Đề nói tới đoạn **liên tiếp** và hỏi dài nhất, ngắn nhất hoặc lớn nhất.' },
  ],
  ex: [
    m.dien('trung', 'co.has(s[phai])', ['co.has(s[trai])', 'trai < phai', 'co.size > 0'], 'Còn trùng với ký tự mới thì còn phải thu.'),
    m.dien('bo', 's[trai]', ['s[phai]', 'trai', 's[trai + 1]'], 'Ký tự rời cửa sổ là ký tự ở mép trái.'),
    m.dien('ghi', 'phai - trai + 1', ['phai - trai', 'phai + trai', 'co.size + 1'], 'Từ ô 2 tới ô 4 có 3 ô: 4 - 2 + 1.'),
    m.dien('them', 'co.add', ['co.delete', 'co.has', 'co.clear'], 'Ký tự mới giờ đã nằm trong cửa sổ.'),
    m.hoiDong('trung', ['lap', 'them', 'ghi'], 'Cửa sổ chỉ hợp lệ khi không có ký tự lặp.'),
    m.hoiDong('ghi', ['het', 'thu', 'dau'], 'Mỗi lần cửa sổ hợp lệ lại, ta so với kỷ lục.'),
    chon('Chuỗi “abba”. Hàm trả về mấy?', '2', ['3', '4', '1'], 'Đoạn “ab” hoặc “ba”. Gặp chữ b thứ hai, cửa sổ phải thu tới sau chữ b đầu.'),
    chon('Bài nào hợp với cửa sổ trượt?', 'Tổng doanh thu lớn nhất của 7 ngày liền nhau', ['Tổng doanh thu lớn nhất của 7 ngày bất kỳ', 'Tìm khách mua nhiều nhất', 'Sắp xếp đơn theo ngày'], 'Từ khóa là “liền nhau”. 7 ngày bất kỳ thì chỉ cần lấy 7 ngày lớn nhất.'),
    chon('Vì sao thu mép trái phải dùng `while` chứ không phải `if`?', 'Bỏ một ký tự chưa chắc đã hết trùng', ['Vì `if` chạy chậm hơn', 'Vì Set không dùng được trong `if`', 'Để hàm trả về sớm'], 'Với “abcb”, phải bỏ cả a và b.'),
    chon('Cửa sổ cỡ 3 trên [2, 1, 5, 1, 3]. Tổng đang là 2 + 1 + 5 = 8. Bước sau tính thế nào cho nhanh?', '8 + 1 - 2 = 7', ['Cộng lại 1 + 5 + 1', '8 + 1 = 9', '8 - 5 = 3'], 'Thêm số mới, bỏ số cũ. Khỏi cộng lại cả cửa sổ.'),
    { t: 'order', q: 'Xếp các việc khi mép phải gặp ký tự bị trùng:', items: ['Thấy ký tự mới đã có trong tập', 'Bỏ ký tự ở mép trái, dời mép trái', 'Lặp tới khi hết trùng', 'Thêm ký tự mới vào tập', 'So độ dài với kỷ lục'], e: 'Dọn chỗ trước, thêm vào sau, rồi mới đo.' },
  ],
});
