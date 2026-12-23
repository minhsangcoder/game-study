// Quay lui: liệt kê mọi tập con.
import { baiThuatToan, chon, ghi, hang, ma } from '../dung-bai';
import type { GraphView, Tone } from '../../types';

const m = ma('tap-con.js', `
function tapCon(a) {
  const kq = [], dang = []; @tao
  function thu(i) {
    if (i === a.length) { @het
      kq.push([...dang]); @ghi
      return;
    }
    dang.push(a[i]); @chon
    thu(i + 1); @di
    dang.pop(); @bo
    thu(i + 1); @di2
  }
  thu(0); @goi
  return kq; @tra
}`, {
  tao: '`kq` chứa các tập đã tìm được, `dang` là tập đang ghép dở.',
  het: 'Đã quyết định xong cho mọi món.',
  ghi: 'Ghi lại một **bản sao** của tập đang có. Ghi thẳng `dang` thì về sau nó đổi, mọi kết quả đổi theo.',
  chon: 'Lựa chọn 1: lấy món thứ i.',
  di: 'Đi tiếp với món sau, trong khi vẫn cầm món này.',
  bo: 'Quay lui: bỏ món vừa lấy ra, trả mọi thứ về như trước khi chọn.',
  di2: 'Lựa chọn 2: không lấy món i, đi tiếp với món sau.',
  goi: 'Bắt đầu từ món đầu tiên.',
  tra: 'Trả về mọi tập con.',
});

function run(a: string[]) {
  const g = ghi(m), n = a.length, kq: string[][] = [], dang: string[] = [], qua = new Set<string>(['']);
  const nodes: GraphView['nodes'] = [], edges: GraphView['edges'] = [];
  // Mã nút là chuỗi quyết định: 1 là lấy, 0 là bỏ.
  const dat = (ma0: string, x: number, rong: number) => { const d = ma0.length; nodes.push({ id: ma0 || 'goc', x, y: 22 + d * 58, t: d === n ? '' : a[d] }); if (d < n) for (const [k, s] of [['1', -1], ['0', 1]] as const) { edges.push({ a: ma0 || 'goc', b: ma0 + k }); dat(ma0 + k, x + s * rong, rong / 2); } };
  dat('', 180, 90);
  const ve = (nay: string, tone: Tone = 'xet') => {
    const tren = (id: string) => { const x = id === 'goc' ? '' : id; return nay.startsWith(x); };
    return [
      { k: 'do-thi', h: 22 + n * 58 + 24, r: 16, nodes: nodes.map(x => { const id = x.id === 'goc' ? '' : x.id; return { ...x, tone: id === nay ? tone : tren(x.id) ? ('chon' as const) : qua.has(id) ? ('xong' as const) : undefined, t: id.length === n && qua.has(id) ? '✓' : x.t }; }), edges: edges.map(e => ({ ...e, tone: tren(e.b) ? ('chon' as const) : qua.has(e.b) ? ('xong' as const) : undefined })) } satisfies GraphView,
      hang('dang', dang, Object.fromEntries(dang.map((_, i) => [i, 'chon' as const]))), hang('kq', kq.map(x => `{${x.join(',')}}`)),
    ];
  };
  const thu = (i: number, id: string) => {
    qua.add(id);
    if (i === n) { kq.push([...dang]); g.buoc('ghi', `Hết món. Ghi lại tập **{${dang.join(', ')}}**.`, ve(id, 'xong'), { i }); return; }
    dang.push(a[i]);
    g.buoc('chon', `Lấy **${a[i]}** (nhánh trái), rồi xét món sau.`, ve(id), { i });
    thu(i + 1, id + '1');
    dang.pop();
    g.buoc('bo', `Quay lui: bỏ **${a[i]}** ra, rồi đi nhánh phải là không lấy ${a[i]}.`, ve(id, 'sai'), { i });
    thu(i + 1, id + '0');
  };
  g.buoc('goi', `Mỗi món có hai lựa chọn: lấy (trái) hoặc không lấy (phải).`, ve(''), { i: 0 });
  thu(0, '');
  g.buoc('tra', `Đã thử hết. Có **${kq.length}** tập con.`, ve('x'));
  return { steps: g.steps, kq };
}

export default baiThuatToan({
  intro: 'Đứng trong mê cung, tới ngã rẽ bạn chọn một lối. Cụt đường thì lùi về đúng ngã rẽ đó và thử lối kia. Quay lui là thử có hệ thống: chọn, đi tiếp, rồi bỏ chọn.',
  tu: [
    { t: 'Quay lui', n: 'Dựng lời giải từng bước, thấy bước này không thể thành thì bỏ và thử bước khác.', dung: 'Viết theo ba nhịp: chọn, đi tiếp, bỏ chọn.', vd: 'Giải Sudoku: điền thử một số, bí thì xóa đi thử số khác. D. H. Lehmer đặt tên “backtrack” trong thập niên 1950.', loi: 'Quên bỏ chọn, bước sau bị lẫn dữ liệu của bước trước.', src: ['wBack'] },
    { t: 'Cắt nhánh', n: 'Bỏ luôn cả một nhánh khi biết chắc nó không ra lời giải.', dung: 'Kiểm tra càng sớm càng tốt, vì cắt gần gốc thì bỏ được nhiều nhất.', vd: 'Tổng đã vượt mục tiêu mà các số còn lại đều dương thì dừng, không cần thử tiếp.', loi: 'Chỉ kiểm tra ở bước cuối cùng, thành ra thử hết mọi cách.', src: ['wBack'] },
    { t: 'Bài toán tám quân hậu', n: 'Đặt tám quân hậu lên bàn cờ sao cho không quân nào ăn được quân nào.', dung: 'Đặt từng hàng một. Mỗi hàng chỉ thử các cột còn an toàn.', vd: 'Hai quân đầu đã ăn nhau thì bỏ ngay, không cần đặt sáu quân còn lại.', loi: 'Quên kiểm tra đường chéo.', src: ['wBack'] },
  ],
  baiToan: ['Cho một danh sách các món khác nhau. Liệt kê **mọi cách chọn** một số món, kể cả không chọn món nào.'],
  vao: [['[A, B]', '[A, B], [A], [B], []', '2 món, mỗi món lấy hoặc không: 2 × 2 = 4 cách']],
  file: 'tap-con.js', ma: m,
  algo: { fn: 'tapCon', run, data: [{ t: '3 món', args: [['A', 'B', 'C']] }, { t: '2 món', args: [['A', 'B']] }] },
  yTuong: ['Coi việc chọn là một cái cây: mỗi tầng quyết định một món.', '**Chọn** một nhánh, ghi vào `dang`.', '**Đi tiếp** xuống tầng dưới bằng đệ quy.', '**Bỏ chọn** khi quay về, để nhánh kế bắt đầu với trạng thái sạch.'],
  hoi: ['Vì sao phải ghi `[...dang]` chứ không phải `dang`?', 'Vì `dang` là cùng một mảng, sẽ bị sửa tiếp sau đó', ['Vì chạy nhanh hơn', 'Vì `push` không nhận mảng', 'Để sắp xếp kết quả'], 'Ghi thẳng `dang` thì cuối cùng mọi kết quả đều là mảng rỗng.'],
  tocDo: [['Thời gian', 'O(n × 2ⁿ)', 'Có 2ⁿ tập con, chép mỗi tập tốn tới n'], ['Bộ nhớ, không tính kết quả', 'O(n)', 'Đệ quy sâu n tầng'], ['20 món', 'Hơn 1 triệu tập', '2 mũ 20 là 1.048.576']],
  nen: 'Cần liệt kê **tất cả** cách ghép, xếp, chia; hoặc tìm một cách thỏa nhiều điều kiện (Sudoku, xếp hậu). Số món nhỏ.',
  khong: 'Chỉ hỏi **có bao nhiêu cách** hoặc **tốt nhất là bao nhiêu**: thường quy hoạch động nhanh hơn nhiều.',
  apDung: ['Giải Sudoku, ô chữ.', 'Sinh mọi tổ hợp màu, cỡ của một sản phẩm.', 'Xếp lịch khi có nhiều ràng buộc và ít việc.'],
  sau: [
    { k: 'h', t: 'Khung chung của quay lui' },
    { k: 'ma', n: 'khung.js', l: ['function thu(trangThai) {', '  if (xongRoi(trangThai)) { ghiLai(trangThai); return; }', '  for (const luaChon of cacLuaChon(trangThai)) {', '    if (!hopLe(luaChon)) continue;      // cắt nhánh', '    chon(luaChon);', '    thu(trangThai);', '    boChon(luaChon);', '  }', '}'] },
    { k: 'h', t: 'Ba dạng hay gặp' },
    { k: 'ma', n: 'ba-dang.js', l: ['// Hoán vị: mọi thứ tự xếp', 'function hoanVi(a) {', '  const kq = [], dang = [], dung = new Set();', '  (function thu() {', '    if (dang.length === a.length) { kq.push([...dang]); return; }', '    for (const x of a) {', '      if (dung.has(x)) continue;', '      dung.add(x); dang.push(x);', '      thu();', '      dang.pop(); dung.delete(x);', '    }', '  })();', '  return kq;', '}', 'hoanVi([1, 2, 3]).length;             // 6', '', '// Tổng bằng đích, được dùng lại số', 'function tongBang(a, dich) {', '  const kq = [], dang = [];', '  (function thu(tu, con) {', '    if (con === 0) { kq.push([...dang]); return; }', '    for (let i = tu; i < a.length; i++) {', '      if (a[i] > con) continue;       // cắt nhánh: vượt đích', '      dang.push(a[i]);', '      thu(i, con - a[i]);             // truyền i: được dùng lại số này', '      dang.pop();', '    }', '  })(0, dich);', '  return kq;', '}', 'tongBang([2, 3, 6, 7], 7);            // [[2, 2, 3], [7]]'] },
    { k: 'p', t: 'Biến `tu` trong dạng thứ hai để tránh trùng: chỉ xét các số từ vị trí hiện tại trở đi, nên không có cả [2, 2, 3] và [3, 2, 2].' },
    { k: 'h', t: 'Cắt nhánh là linh hồn' },
    { k: 'p', t: 'Xếp 8 quân hậu lên bàn cờ sao cho không quân nào ăn nhau. Đặt mỗi hàng một quân thì có 8⁸, hơn 16 triệu cách. Nhưng cột hoặc đường chéo đã bị chiếm thì bỏ cả nhánh ngay, nên thực tế chỉ xem một phần rất nhỏ.' },
    { k: 'bang', head: ['Dạng', 'Số kết quả', 'Ví dụ n = 10'], rows: [['Tập con', '2ⁿ', '1.024'], ['Hoán vị', 'n!', '3.628.800'], ['Chọn k trong n', 'n! / (k! (n-k)!)', 'k = 3: 120']] },
  ],
  loi: ['Quên bỏ chọn sau khi đệ quy.', 'Ghi `dang` mà không chép.', 'Quên cắt nhánh nên quá giờ.'],
  noi: '“Đề yêu cầu liệt kê tất cả nên em dùng quay lui: chọn, đệ quy, bỏ chọn. Có 2ⁿ tập con nên O(n × 2ⁿ) là không tránh được. Nếu có điều kiện, em cắt nhánh sớm.”',
  baiLC: [['78. Subsets', 'Đúng bài này'], ['46. Permutations', 'Hoán vị'], ['39. Combination Sum', 'Tổng bằng đích, dùng lại số'], ['51. N-Queens', 'Xếp hậu, mức khó'], ['79. Word Search', 'Quay lui trên lưới']],
  lam: ['Vẽ cây lựa chọn cho [1, 2, 3] và khoanh các lần quay lui.', 'Viết hàm sinh mọi cách đặt ngoặc đúng với n cặp. n = 3 có 5 cách.'],
  dap: { h: 'Đáp án câu sinh ngoặc', l: ['function sinhNgoac(n) {', '  const kq = [];', '  (function thu(s, mo, dong) {', '    if (s.length === 2 * n) { kq.push(s); return; }', "    if (mo < n) thu(s + '(', mo + 1, dong);", "    if (dong < mo) thu(s + ')', mo, dong + 1);   // chỉ đóng khi còn ngoặc mở", "  })('', 0, 0);", '  return kq;', '}', 'sinhNgoac(3).length;   // 5'] },
  nho: ['Ba bước: **chọn, thử, bỏ chọn**.', 'Chép kết quả bằng `[...dang]`.', 'Tập con 2ⁿ, hoán vị n!. Chỉ dùng khi n nhỏ.', 'Cắt nhánh càng sớm càng nhanh.', 'Tránh trùng bằng cách chỉ xét từ vị trí hiện tại trở đi.', 'Chỉ cần đếm hoặc tối ưu: nghĩ tới quy hoạch động.'],
  notes: [
    { h: 'Ba bước của quay lui', tag: 'Ý tưởng', p: 'Chọn, đi tiếp, bỏ chọn. Bỏ chọn để nhánh sau bắt đầu sạch.' },
    { h: 'Cắt nhánh là gì?', tag: 'Tối ưu', p: 'Thấy chắc chắn không ra kết quả thì dừng nhánh đó ngay, không đi tiếp xuống.' },
    { h: 'Quay lui hay quy hoạch động?', tag: 'So sánh', p: 'Liệt kê hết: quay lui. Chỉ hỏi số cách hoặc giá trị tốt nhất: quy hoạch động.' },
  ],
  ex: [
    m.dien('het', 'i === a.length', ['i === 0', 'dang.length === 0', 'kq.length === i'], 'Đã xét hết các món thì ghi kết quả.'),
    m.dien('ghi', '[...dang]', ['dang', 'a', 'kq'], 'Phải ghi bản sao vì dang còn thay đổi.'),
    m.dien('bo', 'dang.pop()', ['dang.push(a[i])', 'kq.pop()', 'dang.shift()'], 'Bỏ đúng món vừa thêm, nằm ở cuối mảng.'),
    m.dien('di2', 'i + 1', ['i', 'i - 1', '0'], 'Truyền i thì xét mãi một món, đệ quy không dừng.'),
    m.hoiDong('bo', ['chon', 'ghi', 'goi'], 'Đây là dòng làm nên cái tên “quay lui”.'),
    m.hoiDong('chon', ['bo', 'di2', 'het'], 'Lấy món này rồi mới đi xuống nhánh trái.'),
    chon('Có 5 món. Có bao nhiêu tập con?', '32', ['25', '10', '120'], '2 mũ 5 là 32, tính cả tập rỗng.'),
    chon('Bài nào hợp với quay lui nhất?', 'Liệt kê mọi cách xếp chỗ ngồi cho 6 người', ['Đếm số cách leo 50 bậc thang', 'Tìm số lớn nhất trong mảng', 'Tìm đường ngắn nhất trong mê cung'], 'Cần đủ mọi cách, và 6! chỉ là 720. Leo thang chỉ hỏi số cách nên hợp với quy hoạch động.'),
    chon('Đang ghép tổng bằng 7 mà tổng đã là 9 (các số đều dương). Nên làm gì?', 'Dừng nhánh này ngay', ['Thêm số nữa xem sao', 'Ghi lại rồi lọc sau', 'Chạy lại từ đầu'], 'Thêm số dương chỉ làm tổng lớn hơn. Đó là cắt nhánh.'),
    chon('Quên dòng `dang.pop()`. Kết quả ra sao?', 'Món cũ dính vào các tập sau, kết quả sai', ['Báo lỗi cú pháp', 'Chỉ chạy chậm hơn', 'Vẫn đúng'], 'Nhánh “không lấy” vẫn cầm món đó.'),
    { t: 'order', q: 'Xếp các việc ở một ngã rẽ:', items: ['Lấy món thứ i', 'Đệ quy với món sau', 'Bỏ món thứ i ra', 'Đệ quy với món sau, không có món i'], e: 'Hai lần đệ quy ứng với hai nhánh của cây.' },
  ],
});
