// DFS trên lưới: đếm số đảo.
import { baiThuatToan, chon, ghi, hang, ma } from '../dung-bai';
import type { GridView, Tone } from '../../types';

const m = ma('dem-dao.js', `
function demDao(luoi) {
  let dao = 0; @dau
  function loang(h, c) {
    if (luoi[h]?.[c] !== 1) return; @dung
    luoi[h][c] = 2; @danh
    loang(h - 1, c); @tren
    loang(h, c + 1); @phai
    loang(h + 1, c); @duoi
    loang(h, c - 1); @trai
  }
  for (let h = 0; h < luoi.length; h++)
    for (let c = 0; c < luoi[0].length; c++) @quet
      if (luoi[h][c] === 1) { @moi
        dao++; @cong
        loang(h, c); @goi
      }
  return dao; @het
}`, {
  dau: 'Chưa thấy đảo nào.',
  dung: 'Ra ngoài bản đồ, gặp nước, hoặc ô đã đi qua thì quay lại.',
  danh: 'Đánh dấu ô đất này đã đi qua để không đếm hai lần.',
  tren: 'Đi tiếp lên trên. Hàm sẽ đi hết hướng này rồi mới thử hướng kế.',
  phai: 'Thử sang phải.',
  duoi: 'Thử xuống dưới.',
  trai: 'Thử sang trái.',
  quet: 'Quét từng ô của bản đồ.',
  moi: 'Gặp ô đất chưa ai đi qua nghĩa là một đảo mới.',
  cong: 'Đếm thêm một đảo.',
  goi: 'Đi hết cả đảo này, đánh dấu mọi ô của nó.',
  het: 'Trả về số đảo.',
});

function run(goc: number[][]) {
  const g = ghi(m), a = goc.map(r => [...r]), goi: string[] = [];
  let dao = 0;
  const chu = a.map(r => r.map(() => ''));
  const ve = (h?: number, c?: number, tone: Tone = 'xet') => [
    { k: 'luoi', a: chu.map(r => [...r]), tone: a.map((r, i) => r.map((x, j): Tone | undefined => (i === h && j === c ? tone : x === 0 ? 'tuong' : x === 2 ? (goi.includes(`${i},${j}`) ? 'chon' : 'xong') : undefined))) } satisfies GridView,
    hang('Đang loang dở (ngăn xếp lời gọi)', goi),
  ];
  const loang = (h: number, c: number) => {
    if (a[h]?.[c] !== 1) return;
    a[h][c] = 2; chu[h][c] = `${dao}`; goi.push(`${h},${c}`);
    g.buoc('danh', `Đánh dấu ô hàng ${h}, cột ${c} thuộc đảo ${dao}.`, ve(h, c), { dao, h, c });
    for (const [nhan, ten, dh, dc] of [['tren', 'lên trên', -1, 0], ['phai', 'sang phải', 0, 1], ['duoi', 'xuống dưới', 1, 0], ['trai', 'sang trái', 0, -1]] as const)
      if (a[h + dh]?.[c + dc] === 1) { g.buoc(nhan, `Từ (${h}, ${c}) đi ${ten}: có đất chưa đi qua.`, ve(h + dh, c + dc, 'chon'), { dao, h, c }); loang(h + dh, c + dc); }
    goi.pop();
    g.buoc('dung', `Quanh ô (${h}, ${c}) không còn đất mới. Quay lại.`, ve(h, c, 'xong'), { dao, h, c });
  };
  g.buoc('dau', 'Ô sáng là đất, ô xám là nước. Bắt đầu quét từ góc trên bên trái.', ve(), { dao });
  a.forEach((r, h) => r.forEach((_, c) => {
    if (a[h][c] !== 1) return;
    dao++;
    g.buoc('cong', `Quét tới (${h}, ${c}): đất chưa ai đi qua. Đây là đảo thứ **${dao}**.`, ve(h, c), { dao, h, c });
    loang(h, c);
  }));
  g.buoc('het', `Quét xong bản đồ. Có **${dao}** đảo.`, ve(), { dao });
  return { steps: g.steps, kq: dao };
}

export default baiThuatToan({
  intro: 'Công cụ đổ màu trong Paint: bấm vào một điểm, màu lan ra khắp vùng cùng màu nối liền nhau. DFS làm việc đó, và đếm số lần phải bấm là đếm được số vùng.',
  tu: [
    { t: 'Đồ thị', n: 'Tập các đỉnh và các cạnh nối chúng.', dung: 'Đọc đề, tự hỏi: cái gì là đỉnh, khi nào hai đỉnh nối nhau?', vd: 'Người trong bữa tiệc là đỉnh, hai người bắt tay thì có cạnh. Bắt tay là hai chiều, còn nợ tiền là một chiều.', loi: 'Chỉ lưu một chiều cho đồ thị hai chiều.', src: ['wGraph'] },
    { t: 'Đi sâu trước (DFS)', n: 'Đi sâu hết mức có thể, hết đường thì quay lại chỗ rẽ gần nhất.', dung: 'Dùng khi cần xem hết: đếm vùng, tìm vòng lặp.', vd: 'Đi mê cung: cứ đi tới, gặp ngõ cụt thì lùi lại ngã rẽ trước.', loi: 'Dùng DFS để tìm đường ít bước nhất. Việc đó của BFS.', src: ['cpDfs'] },
    { t: 'Tô loang (flood fill)', n: 'Từ một ô, tìm tất cả các ô nối liền có cùng giá trị.', dung: 'Mỗi ô của lưới là một đỉnh, bốn ô kề là hàng xóm.', vd: 'Đếm số hòn đảo trên bản đồ: gặp ô đất chưa đánh dấu thì tô cả đảo, đếm thêm một.', loi: 'Quên kiểm tra ra ngoài lưới.', src: ['usFf'] },
  ],
  baiToan: ['Bản đồ là một lưới, `1` là đất và `0` là nước. Các ô đất chạm nhau theo **trên, dưới, trái, phải** thuộc cùng một đảo. Đếm số đảo.'],
  vao: [['Hai cụm đất cách nhau bởi nước', '2', 'Chạm chéo góc không tính là nối nhau']],
  file: 'dem-dao.js', ma: m,
  algo: { fn: 'demDao', run, data: [{ t: '3 đảo', args: [[[1, 1, 0, 0, 1], [0, 1, 0, 0, 1], [0, 0, 1, 0, 0]]] }, { t: '1 đảo ngoằn ngoèo', args: [[[1, 1, 1, 0], [0, 0, 1, 0], [1, 1, 1, 0]]] }] },
  yTuong: ['Quét từng ô. Gặp đất chưa đánh dấu là gặp đảo mới.', 'Từ ô đó đi sâu theo một hướng tới khi hết đường, rồi lùi lại thử hướng khác.', 'Đánh dấu mọi ô đi qua, nên lúc quét tiếp không đếm lại đảo cũ.'],
  hoi: ['Nếu không đánh dấu ô đã đi qua thì sao?', 'Hai ô cạnh nhau gọi qua gọi lại mãi, tràn ngăn xếp', ['Đếm thiếu một đảo', 'Chạy chậm gấp đôi rồi vẫn đúng', 'Không ảnh hưởng'], 'Ô A gọi ô B, ô B lại gọi ô A, không bao giờ dừng.'],
  tocDo: [['Thời gian', 'O(hàng × cột)', 'Mỗi ô được đánh dấu nhiều nhất một lần, xem từ 4 phía'], ['Bộ nhớ', 'O(hàng × cột)', 'Xấu nhất cả bản đồ là một đảo dài, đệ quy sâu bằng số ô']],
  nen: 'Hỏi có đi tới được không, đếm số vùng, tìm vòng lặp, xếp thứ tự việc phụ thuộc nhau.',
  khong: 'Hỏi đường **ngắn nhất**: DFS tìm ra một đường, không chắc là ngắn nhất. Dùng BFS.',
  apDung: ['Đổ màu một vùng trong app vẽ.', 'Kiểm tra các module import nhau thành vòng tròn.', 'Trong game: tìm các viên gạch cùng màu nối liền để nổ.'],
  sau: [
    { k: 'h', t: 'DFS trên đồ thị nói chung' },
    { k: 'p', t: 'Lưới chỉ là một kiểu đồ thị. Với đồ thị thường, thay “bốn hướng” bằng danh sách kề, và dùng Set để nhớ nơi đã qua.' },
    { k: 'ma', n: 'dfs-do-thi.js', l: ['function diDuoc(ke, tu, toi, daQua = new Set()) {', '  if (tu === toi) return true;', '  daQua.add(tu);', '  for (const x of ke[tu])', '    if (!daQua.has(x) && diDuoc(ke, x, toi, daQua)) return true;', '  return false;', '}', "diDuoc({ A: ['B'], B: ['C'], C: [], D: ['A'] }, 'A', 'D');   // false"] },
    { k: 'h', t: 'Phát hiện vòng và sắp thứ tự (topological sort)' },
    { k: 'p', t: 'Môn B cần học A trước, môn C cần B trước. Tô ba màu: trắng là chưa xem, xám là đang xem dở, đen là xong. Đang đi mà gặp lại nút **xám** là có vòng phụ thuộc. Ghi nút lúc nó chuyển đen rồi đảo ngược thì được thứ tự học đúng.' },
    { k: 'ma', n: 'thu-tu-hoc.js', l: ['function thuTu(truoc) {                    // truoc[mon] = các môn phải học trước', '  const mau = {}, kq = [];', '  function tham(x) {', "    if (mau[x] === 'xam') return false;   // gặp lại nút đang dở: có vòng", "    if (mau[x] === 'den') return true;", "    mau[x] = 'xam';", '    for (const y of truoc[x]) if (!tham(y)) return false;', "    mau[x] = 'den';", '    kq.push(x);                            // mọi môn cần trước đã nằm trong kq', '    return true;', '  }', '  return Object.keys(truoc).every(tham) ? kq : null;', '}', "thuTu({ C: ['B'], B: ['A'], A: [] });     // ['A', 'B', 'C']"] },
    { k: 'bang', head: ['', 'DFS', 'BFS'], rows: [['Cách đi', 'Sâu hết một hướng rồi lùi', 'Lan đều từng vòng'], ['Cấu trúc dùng', 'Ngăn xếp hoặc đệ quy', 'Hàng đợi'], ['Đường ngắn nhất', 'Không', 'Có, khi mỗi bước tốn như nhau'], ['Hợp với', 'Đếm vùng, vòng lặp, thứ tự phụ thuộc', 'Đường ngắn nhất, theo tầng']] },
  ],
  loi: ['Quên đánh dấu, hoặc đánh dấu sau khi gọi đệ quy.', 'Kiểm tra ranh giới sai nên đọc ra ngoài lưới.', 'Sửa thẳng lưới của người ta mà không hỏi: hãy nói rõ, hoặc dùng mảng đánh dấu riêng.'],
  noi: '“Em quét từng ô, gặp đất mới thì tăng số đảo và dùng DFS đánh dấu hết đảo đó. Mỗi ô chỉ được đánh dấu một lần nên là O(hàng × cột). Lưới rất lớn thì em dùng ngăn xếp riêng để tránh tràn đệ quy.”',
  baiLC: [['200. Number of Islands', 'Đúng bài này'], ['695. Max Area of Island', 'Hàm loang trả về diện tích'], ['733. Flood Fill', 'Đổ màu'], ['207. Course Schedule', 'Phát hiện vòng'], ['133. Clone Graph', 'DFS kèm bảng băm nút đã chép']],
  lam: ['Sửa hàm để tính cả các ô chạm chéo là nối nhau.', 'Viết hàm trả về diện tích đảo lớn nhất.'],
  dap: { h: 'Đáp án câu đảo lớn nhất', l: ['function daoLonNhat(luoi) {', '  const loang = (h, c) => {', '    if (luoi[h]?.[c] !== 1) return 0;', '    luoi[h][c] = 2;', '    return 1 + loang(h - 1, c) + loang(h, c + 1) + loang(h + 1, c) + loang(h, c - 1);', '  };', '  let max = 0;', '  luoi.forEach((r, h) => r.forEach((_, c) => { max = Math.max(max, loang(h, c)); }));', '  return max;', '}', 'daoLonNhat([[1, 1, 0], [0, 1, 0], [1, 0, 1]]);   // 3'] },
  nho: ['Đi sâu hết một hướng, cụt đường thì lùi lại.', '**Đánh dấu ngay khi tới**, trước khi đi tiếp.', 'Đếm vùng: mỗi lần gặp ô mới chưa đánh dấu là một vùng.', 'DFS không đảm bảo đường ngắn nhất.', 'Tìm vòng phụ thuộc: gặp lại nút đang xem dở.'],
  notes: [
    { h: 'DFS đi thế nào?', tag: 'Ý tưởng', p: 'Theo một hướng tới khi hết đường, rồi quay lại ngã rẽ gần nhất.' },
    { h: 'Đánh dấu lúc nào?', tag: 'Lỗi hay gặp', p: 'Ngay khi đặt chân tới ô, trước khi gọi đệ quy sang ô bên cạnh.' },
    { h: 'DFS hay BFS?', tag: 'So sánh', p: 'Đếm vùng, tìm vòng: DFS. Đường ngắn nhất: BFS.' },
  ],
  ex: [
    m.dien('dung', 'luoi[h]?.[c] !== 1', ['luoi[h]?.[c] === 1', 'h === c', 'dao === 0'], 'Nước (0), đã đi qua (2) và ngoài bản đồ (undefined) đều khác 1.'),
    m.dien('danh', '2', ['1', 'dao + 1', '0'], 'Đổi thành số khác 0 và 1 để biết ô này đã đi qua.'),
    m.dien('phai', 'c + 1', ['c - 1', 'c', 'h + 1'], 'Sang phải là tăng cột, giữ nguyên hàng.'),
    m.dien('cong', 'dao++', ['dao--', 'dao = 1', 'h++'], 'Mỗi lần gặp đất chưa đánh dấu là một đảo mới.'),
    m.hoiDong('danh', ['goi', 'dung', 'cong'], 'Thiếu dòng này thì đệ quy không dừng.'),
    m.hoiDong('dung', ['danh', 'tren', 'het'], 'Một phép so xử lý cả ba trường hợp nhờ `?.`.'),
    chon('Lưới [[1, 0], [0, 1]] có mấy đảo?', '2', ['1', '4', '0'], 'Hai ô chạm chéo góc, không tính là nối nhau.'),
    chon('Bài nào **không** nên dùng DFS?', 'Tìm số bước ít nhất ra khỏi mê cung', ['Kiểm tra mê cung có lối ra không', 'Đếm số phòng tách biệt', 'Tìm import vòng tròn'], 'DFS có thể tìm ra đường dài trước. Ít bước nhất thì dùng BFS.'),
    chon('Đang duyệt sâu mà gặp lại nút đang xem dở. Điều đó nói lên gì?', 'Đồ thị có vòng', ['Đồ thị rỗng', 'Đã tìm được đường ngắn nhất', 'Hết nút để đi'], 'Từ nút đó đi một hồi lại về chính nó.'),
    chon('Lưới 1.000 × 1.000 toàn đất, bản đệ quy có thể gặp lỗi gì?', 'Tràn ngăn xếp lời gọi', ['Đếm sai số đảo', 'Lưới bị xoay', 'Không có lỗi nào'], 'Đệ quy có thể sâu tới một triệu lời gọi. Dùng ngăn xếp tự quản lý hoặc BFS.'),
    { t: 'order', q: 'Xếp các việc khi đếm đảo:', items: ['Quét tới một ô đất chưa đánh dấu', 'Tăng số đảo', 'Đánh dấu ô đó', 'Loang sang bốn ô bên cạnh', 'Quét tiếp các ô còn lại'], e: 'Đánh dấu trước, loang sau.' },
  ],
});
