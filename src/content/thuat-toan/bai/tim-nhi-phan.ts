// Tìm kiếm nhị phân.
import { baiThuatToan, chon, ghi, ma, mang } from '../dung-bai';
import type { Tone } from '../../types';

const m = ma('tim-nhi-phan.js', `
function timNhiPhan(a, can) {
  let trai = 0, phai = a.length - 1; @dau
  while (trai <= phai) { @lap
    const giua = Math.floor((trai + phai) / 2); @giua
    if (a[giua] === can) return giua; @dung
    if (a[giua] < can) trai = giua + 1; @len
    else phai = giua - 1; @xuong
  }
  return -1; @het
}`, {
  dau: 'Lúc đầu số cần tìm có thể nằm ở bất cứ đâu, nên vùng tìm là cả mảng.',
  lap: 'Còn tìm chừng nào vùng tìm còn ít nhất một phần tử. Dấu `<=` để không bỏ sót lúc chỉ còn đúng một ô.',
  giua: 'Lấy vị trí chính giữa vùng tìm, làm tròn xuống.',
  dung: 'Trúng số cần tìm thì trả về vị trí ngay.',
  len: 'Số ở giữa nhỏ hơn, nên nó và mọi số bên trái đều quá nhỏ. Bỏ hết, chỉ tìm bên phải.',
  xuong: 'Số ở giữa lớn hơn, nên nó và mọi số bên phải đều quá lớn. Bỏ hết, chỉ tìm bên trái.',
  het: 'Vùng tìm rỗng mà chưa trúng nghĩa là mảng không có số đó.',
});

function run(a: number[], can: number) {
  const g = ghi(m);
  let trai = 0, phai = a.length - 1;
  const ve = (giua?: number, tone: Tone = 'xet') => {
    const t: Record<number, Tone> = {};
    a.forEach((_, i) => { if (i < trai || i > phai) t[i] = 'bo'; });
    if (giua !== undefined) t[giua] = tone;
    return [mang(a, { tone: t, ptr: { ...(trai < a.length && { trai }), ...(phai >= 0 && { phai }), ...(giua !== undefined && { giua }) } })];
  };
  g.buoc('dau', `Tìm số **${can}**. Vùng tìm là cả ${a.length} phần tử.`, ve(), { can, trai, phai });
  while (trai <= phai) {
    const giua = Math.floor((trai + phai) / 2);
    g.buoc('giua', `Còn ${phai - trai + 1} phần tử. Ô chính giữa là ô ${giua}, chứa số ${a[giua]}.`, ve(giua), { can, trai, phai, giua });
    if (a[giua] === can) {
      g.buoc('dung', `${a[giua]} đúng là số cần tìm. Trả về vị trí **${giua}**.`, ve(giua, 'xong'), { can, trai, phai, giua });
      return { steps: g.steps, kq: giua };
    }
    if (a[giua] < can) { trai = giua + 1; g.buoc('len', `${a[giua]} < ${can}: bỏ nửa trái, kể cả ô giữa.`, ve(), { can, trai, phai }); }
    else { phai = giua - 1; g.buoc('xuong', `${a[giua]} > ${can}: bỏ nửa phải, kể cả ô giữa.`, ve(), { can, trai, phai }); }
  }
  g.buoc('het', `Vùng tìm đã rỗng. Mảng không có số ${can}, trả về **-1**.`, ve(), { can, trai, phai });
  return { steps: g.steps, kq: -1 };
}

export default baiThuatToan({
  intro: 'Bạn mở từ điển giấy tìm chữ “M”: lật vào giữa, thấy chữ “K”, thế là bỏ hẳn nửa trước. Tìm kiếm nhị phân làm đúng như vậy với một mảng đã sắp xếp.',
  tu: [
    { t: 'Tìm nhị phân', n: 'Tìm trong dãy đã sắp xếp bằng cách mỗi lần bỏ đi một nửa.', dung: 'Hỏi trước: dữ liệu đã sắp xếp chưa? Chưa thì phải sắp xếp, hoặc dùng cách khác.', vd: 'Dãy 1.000.000 số chỉ cần khoảng 20 lần so sánh, vì 2 mũ 20 lớn hơn một triệu.', loi: 'Dùng trên dãy chưa sắp xếp: không báo lỗi, chỉ trả lời sai.', src: ['cpBin'] },
    { t: 'Tìm lần lượt', n: 'Xem từng phần tử từ đầu tới cuối, tốn O(n).', dung: 'Dãy ngắn, hoặc chỉ tìm một lần trên dãy chưa sắp xếp thì cách này là đủ.', vd: 'Tìm một tên trong danh sách 10 người thì cứ đọc từ trên xuống.', loi: 'Sắp xếp cả dãy chỉ để tìm đúng một lần.', src: ['cpBin'] },
    { t: 'Điều luôn đúng trong vòng lặp (bất biến)', n: 'Một câu luôn đúng ở mỗi vòng lặp, dùng để chắc rằng code không sai.', dung: 'Viết ra thành ghi chú ngay trên vòng lặp, rồi kiểm tra từng dòng có giữ nó không.', vd: 'Với tìm nhị phân: “nếu số cần tìm có trong dãy thì nó nằm giữa trái và phải”.', loi: 'Tính giữa bằng `(l + r) / 2` ở ngôn ngữ có số nguyên giới hạn. Lỗi tràn số này nằm trong JDK của Java khoảng 9 năm.', src: ['cpBin'] },
  ],
  baiToan: ['Cho mảng số **đã sắp xếp tăng dần** và một số cần tìm. Trả về vị trí của số đó, hoặc -1 nếu không có.'],
  vao: [['[2, 5, 8, 12, 16, 23, 38, 56], tìm 23', '5', 'Số 23 nằm ở ô số 5 (đếm từ 0)'], ['[2, 5, 8, 12], tìm 7', '-1', 'Không có số 7']],
  file: 'tim-nhi-phan.js', ma: m,
  algo: { fn: 'timNhiPhan', run, data: [{ t: 'Tìm 23', args: [[2, 5, 8, 12, 16, 23, 38, 56], 23] }, { t: 'Tìm 2 (ở đầu)', args: [[2, 5, 8, 12, 16, 23, 38, 56], 2] }, { t: 'Tìm 40 (không có)', args: [[2, 5, 8, 12, 16, 23, 38, 56], 40] }] },
  yTuong: ['Giữ một vùng tìm từ `trai` tới `phai`. Số cần tìm, nếu có, luôn nằm trong vùng này.', 'So số ở chính giữa với số cần tìm.', 'Vì mảng đã sắp xếp, một lần so là đủ để bỏ hẳn một nửa.', 'Lặp lại tới khi trúng hoặc vùng tìm rỗng.'],
  hoi: ['Mảng có 1.000 phần tử. Cần nhiều nhất khoảng mấy lần so ô giữa?', '10', ['500', '100', '1.000'], '1.000 → 500 → 250 → … → 1. Chia đôi khoảng 10 lần là hết, vì 2 mũ 10 là 1.024.'],
  tocDo: [['Thời gian, xấu nhất', 'O(log n)', 'Mỗi vòng bỏ đi một nửa'], ['Thời gian, tốt nhất', 'O(1)', 'Trúng ngay ô giữa đầu tiên'], ['Bộ nhớ', 'O(1)', 'Chỉ dùng ba biến']],
  nen: 'Dữ liệu đã sắp xếp và lấy được phần tử theo vị trí. Hoặc khi câu trả lời có dạng “từ mức này trở lên thì được”.',
  khong: 'Dữ liệu chưa sắp xếp mà chỉ tìm một lần: sắp xếp tốn O(n log n), dò thẳng O(n) còn rẻ hơn. Danh sách liên kết cũng không hợp vì không nhảy thẳng vào giữa được.',
  apDung: ['Chỉ mục (index) của cơ sở dữ liệu cũng tìm bằng cách loại dần các nhánh.', '`git bisect` tìm commit gây lỗi: thử commit ở giữa, rồi bỏ một nửa lịch sử.', 'Tìm giá bán thấp nhất mà vẫn có lãi, tốc độ tải thấp nhất mà video vẫn kịp phát.'],
  sau: [
    { k: 'h', t: 'Biến thể: tìm vị trí đầu tiên' },
    { k: 'p', t: 'Mảng có số trùng, ví dụ [1, 3, 3, 3, 7], và bạn cần số 3 **đầu tiên**. Bản thường có thể trả về số 3 ở giữa. Bản dưới đây tìm ô đầu tiên có giá trị lớn hơn hoặc bằng `can`, thường gọi là lower bound.' },
    { k: 'ma', n: 'vi-tri-dau.js', l: ['function viTriDau(a, can) {', '  let trai = 0, phai = a.length;       // phai nằm ngoài mảng', '  while (trai < phai) {', '    const giua = Math.floor((trai + phai) / 2);', '    if (a[giua] < can) trai = giua + 1;', '    else phai = giua;                  // giữ lại ô giữa, nó có thể là đáp án', '  }', '  return trai;', '}', 'viTriDau([1, 3, 3, 3, 7], 3);          // 1'] },
    { k: 'h', t: 'Tìm nhị phân trên câu trả lời' },
    { k: 'p', t: 'Không cần có mảng. Ví dụ: có 11 thùng sách nặng khác nhau, phải chở hết trong 5 chuyến, hỏi xe cần tải trọng nhỏ nhất bao nhiêu. Tải trọng càng lớn càng dễ chở hết, nên các mức tải xếp thành dãy “không, không, không, được, được”. Ta tìm chữ “được” đầu tiên bằng đúng hàm lower bound ở trên, chỉ thay phép so bằng một hàm thử.' },
    { k: 'nho', t: 'Với ngôn ngữ có số nguyên giới hạn như Java, C++, `trai + phai` có thể tràn số. Viết `trai + (phai - trai) / 2` để tránh. JavaScript không gặp lỗi này ở cỡ mảng bình thường.' },
  ],
  loi: ['Viết `trai < phai` thì bỏ sót khi vùng tìm còn một ô.', 'Viết `trai = giua` thay vì `giua + 1` thì có lúc lặp mãi.', 'Quên hỏi lại mảng đã sắp xếp chưa.'],
  noi: '“Mảng đã sắp xếp nên em dùng tìm kiếm nhị phân. Em giữ hai đầu trai và phai, mỗi bước so phần tử giữa rồi bỏ một nửa. Thời gian O(log n), bộ nhớ O(1). Em sẽ thử với mảng rỗng, mảng một phần tử và trường hợp không tìm thấy.”',
  baiLC: [['704. Binary Search', 'Đúng bài này'], ['35. Search Insert Position', 'Trả về chỗ nên chèn, dùng lower bound'], ['33. Search in Rotated Sorted Array', 'Mảng bị xoay, mỗi bước xem nửa nào còn thứ tự'], ['875. Koko Eating Bananas', 'Tìm nhị phân trên câu trả lời']],
  lam: ['Che code, tự viết lại từ đầu rồi thử với `[]`, `[5]` và số không có trong mảng.', 'Viết hàm đếm một số xuất hiện mấy lần trong mảng đã sắp xếp, vẫn O(log n).'],
  dap: { h: 'Đáp án câu đếm số lần xuất hiện', l: ['// Chỗ đầu tiên >= can + 1 trừ đi chỗ đầu tiên >= can (mảng số nguyên)', 'const dem = (a, can) => viTriDau(a, can + 1) - viTriDau(a, can);', 'dem([1, 3, 3, 3, 7], 3);   // 3'] },
  nho: ['Điều kiện bắt buộc: dữ liệu **đã sắp xếp**, hoặc có dạng “từ đây trở đi đều đúng”.', 'O(log n): một triệu phần tử chỉ mất khoảng 20 bước.', 'Dùng `trai <= phai` thì phải đi với `giua + 1` và `giua - 1`.', 'Có số trùng hoặc cần chỗ chèn: dùng bản lower bound.', 'Luôn thử mảng rỗng, một phần tử, và số không có.'],
  notes: [
    { h: 'Vì sao bỏ được một nửa?', tag: 'Ý tưởng', p: 'Mảng đã sắp xếp. Ô giữa nhỏ hơn số cần tìm thì mọi ô bên trái cũng nhỏ hơn.' },
    { h: 'Vì sao là `<=`?', tag: 'Lỗi hay gặp', p: 'Khi `trai` bằng `phai` vẫn còn một ô chưa xem. Dùng `<` sẽ bỏ sót ô đó.' },
    { h: 'O(log n) nghĩa là gì?', tag: 'Tốc độ', p: 'Dữ liệu gấp đôi chỉ thêm một bước.' },
  ],
  ex: [
    m.dien('lap', 'trai <= phai', ['trai < phai', 'trai >= phai', 'giua <= phai'], 'Vùng tìm còn một ô (trai bằng phai) vẫn phải xem, nên cần dấu `<=`.'),
    m.dien('len', 'giua + 1', ['giua', 'giua - 1', 'phai + 1'], 'Ô giữa đã xem rồi nên bỏ luôn. Nếu gán bằng giua, vòng lặp có thể không bao giờ dừng.'),
    m.dien('giua', '(trai + phai) / 2', ['a.length / 2', '(phai - trai) / 2', 'trai + phai'], 'Phải là giữa vùng đang tìm, không phải giữa cả mảng.'),
    m.dien('het', '-1', ['0', 'giua', 'trai'], 'Số 0 là một vị trí thật trong mảng, nên người ta quy ước -1 là không tìm thấy.'),
    m.hoiDong('xuong', ['len', 'giua', 'het'], 'Số ở giữa quá lớn thì mọi số bên phải nó còn lớn hơn.'),
    m.hoiDong('lap', ['dau', 'dung', 'xuong'], 'Đây là điều kiện để vòng lặp chạy tiếp.'),
    chon('Trường hợp nào **không** dùng thẳng tìm kiếm nhị phân được?', 'Danh sách đơn hàng xếp lộn xộn, tìm theo giá tiền', ['Danh sách điểm đã xếp tăng dần', 'Từ điển xếp theo bảng chữ cái', 'Nhật ký xếp theo thời gian, tìm theo giờ'], 'Chưa sắp xếp theo giá thì một lần so không loại được nửa nào.'),
    chon('Tìm 16 trong [2, 5, 8, 12, 16, 23, 38, 56]. Ô giữa đầu tiên là số nào?', '12', ['16', '8', '23'], 'trai = 0, phai = 7, nên giua = 3 (làm tròn xuống). Ô số 3 chứa 12.'),
    chon('Mảng tăng từ 1.000 lên 2.000 phần tử. Số bước xấu nhất tăng thế nào?', 'Thêm khoảng 1 bước', ['Gấp đôi', 'Thêm 1.000 bước', 'Không đổi chút nào'], 'Thêm một lần chia đôi là về lại 1.000.'),
    chon('Cần tìm commit đầu tiên làm hỏng app trong 500 commit. Cách nhanh nhất?', 'Thử commit ở giữa, rồi bỏ một nửa', ['Thử lần lượt từ commit mới nhất', 'Đọc lại cả 500 commit', 'Thử ngẫu nhiên'], 'Các commit có dạng “tốt, tốt, hỏng, hỏng”. `git bisect` tìm trong khoảng 9 lần thử.'),
    { t: 'order', q: 'Xếp các việc trong một vòng lặp theo đúng thứ tự:', items: ['Kiểm tra vùng tìm còn phần tử', 'Tính ô giữa', 'So ô giữa với số cần tìm', 'Bỏ một nửa vùng tìm'], e: 'Rồi quay lại kiểm tra vùng tìm.' },
  ],
});
