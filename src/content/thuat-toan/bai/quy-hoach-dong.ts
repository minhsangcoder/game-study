// Quy hoạch động qua bài đổi tiền.
import { baiThuatToan, chon, ghi, ma, mang } from '../dung-bai';
import type { Tone } from '../../types';

const m = ma('doi-tien.js', `
function itTo(menhGia, tien) {
  const it = Array(tien + 1).fill(Infinity); @bang
  it[0] = 0; @goc
  for (let t = 1; t <= tien; t++) { @lap
    for (const to of menhGia) { @to
      if (to > t) continue; @lon
      it[t] = Math.min(it[t], it[t - to] + 1); @chon
    }
  }
  return it[tien] === Infinity ? -1 : it[tien]; @het
}`, {
  bang: 'Bảng `it`: ô t sẽ ghi số tờ ít nhất để trả t đồng. Chưa biết thì ghi vô cực.',
  goc: 'Trả 0 đồng cần 0 tờ. Đây là câu trả lời có sẵn để mọi ô khác dựa vào.',
  lap: 'Tính từ số tiền nhỏ lên lớn, để lúc cần thì ô nhỏ hơn đã có.',
  to: 'Thử từng mệnh giá làm **tờ cuối cùng**.',
  lon: 'Tờ lớn hơn số tiền cần trả thì bỏ qua.',
  chon: 'Dùng tờ này thì còn lại t - to đồng, mà ô đó đã tính rồi. Cộng thêm 1 tờ và giữ số nhỏ hơn.',
  het: 'Vẫn là vô cực nghĩa là không trả được.',
});

function run(menhGia: number[], tien: number) {
  const g = ghi(m), it: number[] = Array(tien + 1).fill(Infinity), tu: number[] = [];
  const ve = (t?: number, k?: number, tone: Tone = 'chon') => [mang(it.map(x => (x === Infinity ? '∞' : x)), { t: 'it (chỉ số là số tiền)', tone: { ...Object.fromEntries(it.map((x, i) => [i, x !== Infinity && (t === undefined || i < t) ? 'xong' : undefined]).filter(x => x[1])), ...(t !== undefined && { [t]: 'xet' as const }), ...(k !== undefined && { [k]: tone }) }, ptr: { ...(t !== undefined && { t }) } })];
  it[0] = 0;
  g.buoc('goc', `Có các tờ ${menhGia.join(', ')}. Cần trả **${tien}**. Trả 0 đồng cần 0 tờ.`, ve(), { tien });
  for (let t = 1; t <= tien; t++) for (const to of menhGia) {
    if (to > t) { g.buoc('lon', `Trả ${t} đồng: tờ ${to} quá lớn, bỏ qua.`, ve(t), { t, to }); continue; }
    const cu = it[t], moi = it[t - to] + 1, hon = moi < cu;
    if (hon) { it[t] = moi; tu[t] = to; }
    g.buoc('chon', moi === Infinity ? `Trả ${t} đồng, tờ cuối là ${to}: ô ${t - to} chưa trả được, bỏ qua.` : `Trả ${t} đồng, tờ cuối là ${to}: ô ${t - to} cần ${it[t - to]} tờ, thêm 1 thành **${moi}**. ${hon ? 'Tốt hơn, ghi lại.' : `Không hơn ${cu}, giữ nguyên.`}`, ve(t, t - to), { t, to });
  }
  const kq = it[tien] === Infinity ? -1 : it[tien], cach: number[] = [];
  if (kq >= 0) for (let t = tien; t > 0; t -= tu[t]) cach.push(tu[t]);
  g.buoc('het', kq < 0 ? `Ô ${tien} vẫn là vô cực: không trả được, trả về **-1**.` : `Trả ${tien} cần ít nhất **${kq}** tờ: ${cach.join(' + ')}.`, ve(undefined, tien, kq < 0 ? 'sai' : 'xet'), { tien });
  return { steps: g.steps, kq };
}

export default baiThuatToan({
  intro: 'Bạn tính 1 + 1 + 1 + 1 + 1 ra 5. Thêm một số 1 nữa, bạn trả lời ngay là 6 mà không đếm lại từ đầu, vì đã nhớ kết quả cũ. Quy hoạch động là nhớ câu trả lời của bài nhỏ để ghép ra bài lớn.',
  tu: [
    { t: 'Quy hoạch động', n: 'Chia bài toán thành các bài nhỏ, mỗi bài nhỏ chỉ giải một lần rồi lưu kết quả.', dung: 'Viết bằng lời trước: `dp[i]` nghĩa là gì? Rồi mới tìm công thức.', vd: 'Richard Bellman phát triển cách này trong thập niên 1950.', loi: 'Viết công thức khi chưa nói rõ được `dp[i]` là gì.', src: ['cpDp', 'wDp'] },
    { t: 'Bài toán con trùng nhau', n: 'Cùng một bài nhỏ xuất hiện nhiều lần khi giải bài lớn.', dung: 'Vẽ cây gọi hàm cho một ví dụ nhỏ, thấy nhánh lặp lại là dùng được.', vd: 'Tính số Fibonacci thứ 29 bằng đệ quy thường cần hơn một triệu lần gọi. Lưu kết quả lại thì chỉ còn 57.', loi: 'Lưu kết quả cho bài toán không có gì lặp, tốn bộ nhớ vô ích.', src: ['cpDp', 'wDp'] },
    { t: 'Từ trên xuống và từ dưới lên', n: 'Từ trên xuống: đệ quy và lưu kết quả. Từ dưới lên: giải bài nhỏ nhất trước, điền dần vào bảng.', dung: 'Mới học thì bắt đầu bằng đệ quy có lưu, chạy đúng rồi mới chuyển sang bảng.', vd: 'Fibonacci từ dưới lên chỉ cần nhớ hai số gần nhất.', loi: 'Điền bảng sai thứ tự, dùng ô chưa được tính.', src: ['cpDp', 'wDp'] },
  ],
  baiToan: ['Có vài mệnh giá tiền, mỗi loại dùng bao nhiêu tờ cũng được. Trả đúng một số tiền bằng **ít tờ nhất**. Không trả được thì trả về -1.'],
  vao: [['Tờ 1, 3, 4, trả 6', '2', '3 + 3. Lấy tờ lớn trước (4 + 1 + 1) lại tốn 3 tờ'], ['Tờ 2, 4, trả 5', '-1', 'Toàn số chẵn, không ghép ra số lẻ']],
  file: 'doi-tien.js', ma: m,
  algo: { fn: 'itTo', run, data: [{ t: 'Tờ 1, 3, 4, trả 6', args: [[1, 3, 4], 6] }, { t: 'Tờ 2, 5, trả 7', args: [[2, 5], 7] }, { t: 'Không trả được', args: [[2, 4], 5] }] },
  yTuong: ['**Đặt câu hỏi nhỏ:** `it[t]` là số tờ ít nhất để trả t đồng.', '**Tìm công thức:** thử từng tờ làm tờ cuối. Phần còn lại là `it[t - to]`, đã biết.', '**Điểm xuất phát:** `it[0] = 0`.', '**Thứ tự tính:** từ nhỏ tới lớn. Đáp án ở ô cuối.'],
  hoi: ['Vì sao không cứ lấy tờ lớn nhất trước cho nhanh?', 'Với một số bộ mệnh giá, cách đó không ra ít tờ nhất', ['Vì tờ lớn khó đổi', 'Vì chạy chậm hơn', 'Lấy tờ lớn trước luôn đúng'], 'Tờ 1, 3, 4 và số 6: tham lam ra 4 + 1 + 1, còn tốt nhất là 3 + 3.'],
  tocDo: [['Thời gian', 'O(tiền × số mệnh giá)', 'Mỗi ô thử hết các tờ'], ['Bộ nhớ', 'O(tiền)', 'Bảng có tiền + 1 ô'], ['Đệ quy không nhớ', 'Tăng theo hàm mũ', 'Cùng một số tiền bị tính lại rất nhiều lần']],
  nen: 'Bài hỏi **ít nhất, nhiều nhất, bao nhiêu cách, có được không**, và lời giải lớn ghép từ lời giải nhỏ hơn cùng kiểu.',
  khong: 'Các bài con không lặp lại (dùng chia để trị), hoặc phải liệt kê từng cách một (dùng quay lui).',
  apDung: ['`git diff` tìm phần giống nhau dài nhất giữa hai file, họ hàng của quy hoạch động.', 'Gợi ý sửa chính tả: số lần sửa ít nhất để biến từ này thành từ kia.', 'Trong game: chọn đồ mang theo có giá trị cao nhất mà không quá cân nặng.'],
  sau: [
    { k: 'h', t: 'Từ đệ quy tới bảng: ba bước' },
    { k: 'p', t: 'Bí công thức thì viết đệ quy trước. Bài leo cầu thang: mỗi lần bước 1 hoặc 2 bậc, có mấy cách lên bậc n? Bước cuối đi từ bậc n - 1 hoặc n - 2, nên `cach(n) = cach(n-1) + cach(n-2)`.' },
    { k: 'ma', n: 'leo-thang.js', l: ['// 1. Đệ quy thẳng: đúng nhưng tính lại rất nhiều', 'const c1 = n => (n <= 1 ? 1 : c1(n - 1) + c1(n - 2));', '', '// 2. Thêm trí nhớ (từ trên xuống): mỗi n chỉ tính một lần', 'const nho = new Map();', 'function c2(n) {', '  if (n <= 1) return 1;', '  if (!nho.has(n)) nho.set(n, c2(n - 1) + c2(n - 2));', '  return nho.get(n);', '}', '', '// 3. Bảng từ dưới lên, chỉ giữ hai ô cuối', 'function c3(n) {', '  let truoc = 1, nay = 1;', '  for (let i = 2; i <= n; i++) [truoc, nay] = [nay, truoc + nay];', '  return nay;', '}', 'c3(5);   // 8'] },
    { k: 'h', t: 'Các dạng hay gặp' },
    { k: 'bang', head: ['Dạng', 'Ô của bảng nghĩa là', 'Công thức'], rows: [['Nhà kề nhau (House Robber)', 'Nhiều tiền nhất xét tới nhà i', 'max(bỏ nhà i, lấy nhà i + kết quả tới i-2)'], ['Ba lô 0/1', 'Giá trị cao nhất với cân nặng w', 'max(không lấy món, lấy món + phần w - nặng)'], ['Dãy con tăng dài nhất', 'Dài nhất kết thúc ở ô i', '1 + lớn nhất trong các ô j đứng trước có a[j] < a[i]'], ['Hai chuỗi (LCS, sửa chữ)', 'Kết quả của i chữ đầu và j chữ đầu', 'Dựa vào ô trái, ô trên, ô chéo']] },
    { k: 'ma', n: 'ba-lo.js', l: ['// Mỗi món chỉ được lấy một lần', 'function baLo(mon, suc) {', '  const tot = Array(suc + 1).fill(0);', '  for (const { nang, gia } of mon)', '    for (let w = suc; w >= nang; w--)          // đi ngược để không lấy một món hai lần', '      tot[w] = Math.max(tot[w], tot[w - nang] + gia);', '  return tot[suc];', '}', 'baLo([{ nang: 1, gia: 15 }, { nang: 3, gia: 20 }, { nang: 4, gia: 30 }], 4);   // 35'] },
    { k: 'nho', t: 'Vòng trong đi **ngược** thì mỗi món dùng một lần. Đi **xuôi** thì dùng được nhiều lần, giống bài đổi tiền. Chỉ khác chiều đi mà ra hai bài khác nhau.' },
    { k: 'h', t: 'Đếm số cách đổi tiền' },
    { k: 'p', t: 'Hỏi có mấy cách ghép thay vì ít tờ nhất: đổi `min` thành phép cộng, `cach[0] = 1`, và để vòng lặp mệnh giá ở **ngoài** để 1 + 3 và 3 + 1 chỉ tính một lần.' },
  ],
  loi: ['Quên ô xuất phát `it[0] = 0`.', 'Bảng thiếu một ô: phải là `tien + 1`.', 'Quên trường hợp không trả được.'],
  noi: '“Em định nghĩa it[t] là số tờ ít nhất để trả t. Tờ cuối là to thì it[t] = it[t - to] + 1, lấy nhỏ nhất. Gốc là it[0] = 0. Tổng O(tiền × số mệnh giá). Tham lam sai với bộ 1, 3, 4 khi trả 6.”',
  baiLC: [['322. Coin Change', 'Đúng bài này'], ['70. Climbing Stairs', 'Bài nhập môn'], ['198. House Robber', 'Lấy hoặc bỏ'], ['300. Longest Increasing Subsequence', 'Dãy con tăng dài nhất'], ['1143. Longest Common Subsequence', 'Bảng hai chiều']],
  lam: ['Điền bảng `it` bằng tay cho tờ 1, 5, 7 và số 10.', 'Dãy nhà có tiền [2, 7, 9, 3, 1], không được lấy hai nhà kề nhau. Nhiều nhất được bao nhiêu?'],
  dap: { h: 'Đáp án cả hai câu', l: ['// Câu 1: ô 0..10 là 0 1 2 3 4 1 2 1 2 3 2, đáp án 2 (5 + 5)', '', 'function nhaKe(a) {', '  let boQua = 0, lay = 0;                  // tốt nhất khi không lấy, khi lấy nhà vừa xét', '  for (const x of a) [boQua, lay] = [Math.max(boQua, lay), boQua + x];', '  return Math.max(boQua, lay);', '}', 'nhaKe([2, 7, 9, 3, 1]);   // 12: 2 + 9 + 1'] },
  nho: ['Bốn bước: ô nghĩa là gì, công thức, điểm xuất phát, thứ tự tính.', 'Dấu hiệu: ít nhất, nhiều nhất, bao nhiêu cách, và bài con lặp lại.', 'Bí thì viết đệ quy trước rồi thêm trí nhớ.', 'Tham lam không luôn đúng. Hãy tìm phản ví dụ.', 'Ba lô: đi ngược là mỗi món một lần, đi xuôi là dùng nhiều lần.'],
  notes: [
    { h: 'Bốn bước làm bài', tag: 'Cách làm', p: 'Định nghĩa ô, viết công thức, điền ô gốc, chọn thứ tự tính.' },
    { h: 'Dấu hiệu nhận bài', tag: 'Dấu hiệu', p: 'Hỏi ít nhất, nhiều nhất, bao nhiêu cách, và bài con lặp đi lặp lại.' },
    { h: 'Tham lam sai khi nào?', tag: 'So sánh', p: 'Khi lựa chọn tốt nhất trước mắt làm phần còn lại tệ đi. Ví dụ tờ 1, 3, 4 và số 6.' },
  ],
  ex: [
    m.dien('goc', '0;', ['1;', 'Infinity;', 'tien;'], 'Trả 0 đồng không cần tờ nào.'),
    m.dien('bang', 'tien + 1', ['tien', 'menhGia.length', 'tien - 1'], 'Cần đủ các ô từ 0 tới tien.'),
    m.dien('chon', 'it[t - to] + 1', ['it[t] + 1', 'it[to] + 1', 'it[t - 1]'], 'Phần còn lại sau khi dùng tờ này, cộng thêm chính tờ này.'),
    m.dien('lon', 'to > t', ['to < t', 't > tien', 'it[t] === 0'], 'Tờ lớn hơn số tiền thì t - to âm, không có ô nào.'),
    m.hoiDong('chon', ['goc', 'to', 'lap'], 'Đây là công thức của cả bài.'),
    m.hoiDong('goc', ['bang', 'het', 'lon'], 'Thiếu dòng này thì mọi ô mãi là vô cực.'),
    chon('Tờ 1, 3, 4. Biết it[2] = 2, it[3] = 1, it[5] = 2. Tính it[6]?', '2', ['3', '1', '6'], 'Nhỏ nhất của it[5] + 1 = 3, it[3] + 1 = 2, it[2] + 1 = 3.'),
    chon('Câu hỏi nào hợp với quy hoạch động nhất?', 'Có bao nhiêu cách leo 30 bậc, mỗi lần 1 hoặc 2 bậc', ['In ra mọi cách xếp 5 người', 'Tìm một tên trong danh bạ đã xếp', 'Kiểm tra ngoặc đúng'], 'Hỏi số cách, và bài con lặp lại rất nhiều.'),
    chon('Đệ quy tính Fibonacci chậm vì sao?', 'Cùng một số bị tính lại nhiều lần', ['Vì phép cộng chậm', 'Vì kết quả là số lớn', 'Vì thiếu điểm dừng'], 'Nhớ kết quả lại thì mỗi số chỉ tính một lần.'),
    chon('Leo 4 bậc, mỗi lần 1 hoặc 2 bậc. Có mấy cách?', '5', ['4', '3', '8'], 'cach(4) = cach(3) + cach(2) = 3 + 2.'),
    { t: 'order', q: 'Xếp các bước giải một bài quy hoạch động:', items: ['Định nghĩa mỗi ô nghĩa là gì', 'Viết công thức từ các ô nhỏ hơn', 'Điền ô xuất phát', 'Tính các ô theo thứ tự', 'Đọc đáp án'], e: 'Định nghĩa ô rõ ràng thì công thức tự hiện ra.' },
  ],
});
