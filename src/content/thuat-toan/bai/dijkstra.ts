// Dijkstra: đường rẻ nhất trên đồ thị có trọng số.
import { baiThuatToan, chon, ghi, ma } from '../dung-bai';
import type { GraphView, Tone } from '../../types';

type Ke = Record<string, [string, number][]>;

const m = ma('dijkstra.js', `
function dijkstra(ke, dau) {
  const gia = {}, xong = new Set();
  for (const x in ke) gia[x] = Infinity; @vocuc
  gia[dau] = 0; @dau
  while (true) {
    let gan = null; @tim
    for (const x in gia)
      if (!xong.has(x) && (gan === null || gia[x] < gia[gan])) gan = x; @gan
    if (gan === null || gia[gan] === Infinity) return gia; @het
    xong.add(gan); @chot
    for (const [y, phi] of ke[gan]) { @quanh
      const moi = gia[gan] + phi; @moi
      if (moi < gia[y]) gia[y] = moi; @re
    }
  }
}`, {
  vocuc: 'Chưa biết đường tới đâu nên giá tạm thời của mọi điểm là vô cực.',
  dau: 'Đứng tại chỗ thì không tốn gì.',
  tim: 'Chuẩn bị tìm điểm chưa chốt có giá nhỏ nhất.',
  gan: 'Giữ lại điểm chưa chốt nào rẻ hơn điểm đang giữ.',
  het: 'Không còn điểm nào, hoặc các điểm còn lại không tới được: xong.',
  chot: 'Chốt điểm rẻ nhất. Từ giờ giá của nó không đổi nữa.',
  quanh: 'Xem từng đường đi ra từ điểm vừa chốt.',
  moi: 'Giá nếu đi vòng qua điểm vừa chốt.',
  re: 'Rẻ hơn giá đang ghi thì cập nhật.',
});

const VI: Record<string, [number, number]> = { A: [36, 90], B: [130, 30], C: [130, 150], D: [235, 30], E: [235, 150], F: [325, 90] };

function run(ke: Ke, dau: string) {
  const g = ghi(m), gia: Record<string, number> = {}, xong = new Set<string>(), tu: Record<string, string> = {};
  const ten = Object.keys(ke), so = (x: number) => (x === Infinity ? '∞' : `${x}`);
  const canh = ten.flatMap(a => ke[a].filter(([b]) => a < b || !ke[b].some(([c]) => c === a)).map(([b, t]) => ({ a, b, t })));
  const ve = (nay?: string, kia?: string, tone: Tone = 'chon'): GraphView[] => [{ k: 'do-thi', h: 205, nodes: ten.map(x => ({ id: x, x: VI[x][0], y: VI[x][1], t: x, sub: so(gia[x]), tone: x === nay ? 'xet' : x === kia ? tone : xong.has(x) ? 'xong' : undefined })), edges: canh.map(e => ({ ...e, tone: nay && kia && ((e.a === nay && e.b === kia) || (e.b === nay && e.a === kia)) ? tone : tu[e.a] === e.b || tu[e.b] === e.a ? ('xong' as const) : undefined })) }];
  for (const x of ten) gia[x] = Infinity;
  gia[dau] = 0;
  g.buoc('dau', `Xuất phát từ ${dau}. Số dưới mỗi điểm là giá rẻ nhất biết tới lúc này.`, ve());
  while (true) {
    let gan: string | null = null;
    for (const x of ten) if (!xong.has(x) && (gan === null || gia[x] < gia[gan])) gan = x;
    if (gan === null || gia[gan] === Infinity) break;
    g.buoc('gan', `Trong các điểm chưa chốt, **${gan}** rẻ nhất với giá ${gia[gan]}.`, ve(gan), { gan, gia: gia[gan] });
    xong.add(gan);
    const con = ke[gan].filter(([y]) => !xong.has(y));
    if (!con.length) g.buoc('chot', `Chốt ${gan}. Quanh nó không còn điểm nào chưa chốt.`, ve(gan), { gan });
    for (const [y, phi] of con) {
      const moi = gia[gan] + phi, cu = gia[y];
      if (moi < cu) { gia[y] = moi; tu[y] = gan; g.buoc('re', `Tới ${y} qua ${gan}: ${gia[gan]} + ${phi} = **${moi}**, rẻ hơn ${so(cu)}. Cập nhật.`, ve(gan, y), { gan, y, moi }); }
      else g.buoc('moi', `Tới ${y} qua ${gan}: ${gia[gan]} + ${phi} = ${moi}, không rẻ hơn ${cu}. Giữ nguyên.`, ve(gan, y, 'sai'), { gan, y, moi });
    }
  }
  g.buoc('het', `Mọi điểm tới được đã chốt. Đường xanh là đường rẻ nhất từ ${dau}.`, ve());
  return { steps: g.steps, kq: gia };
}

const haiChieu = (ds: [string, string, number][]): Ke => { const k: Ke = {}; for (const [a, b, t] of ds) { (k[a] ??= []).push([b, t]); (k[b] ??= []).push([a, t]); } return Object.fromEntries(Object.entries(k).sort()); };

export default baiThuatToan({
  intro: 'App bản đồ không chọn đường ít ngã rẽ nhất mà chọn đường nhanh nhất. Đi ba đoạn đường vắng có thể nhanh hơn một đoạn kẹt xe. Dijkstra là thuật toán nền cho kiểu câu hỏi này.',
  tu: [
    { t: 'Trọng số', n: 'Con số gắn với mỗi cạnh, như chi phí, độ dài hoặc sức chứa.', dung: 'Dijkstra đòi mọi trọng số không âm.', vd: 'Trên bản đồ, trọng số là số km hoặc số phút của mỗi đoạn đường.', loi: 'Dùng trọng số âm, ví dụ “được giảm giá”, rồi nhận kết quả sai.', src: ['wGraph'] },
    { t: 'Thuật toán Dijkstra', n: 'Tìm đường ngắn nhất từ một điểm tới mọi điểm khác, mỗi lần chốt điểm gần nhất chưa chốt.', dung: 'Lưu thêm điểm đứng trước để in lại được đường đi.', vd: 'Edsger Dijkstra, nhà khoa học máy tính người Hà Lan, mô tả thuật toán này năm 1959.', loi: 'Chốt một điểm ngay khi thấy nó lần đầu, thay vì khi lấy nó ra.', src: ['cpDij'] },
    { t: 'Nới (relax)', n: 'Thử xem đi vòng qua điểm vừa chốt có ngắn hơn đường đang biết không, ngắn hơn thì cập nhật.', dung: 'Viết một dòng: nếu `d[u] + w < d[v]` thì `d[v] = d[u] + w`.', vd: 'Đang biết tới B mất 10. Qua A mất 3, từ A tới B mất 4, vậy sửa B thành 7.', loi: 'Cập nhật khoảng cách mà quên cập nhật điểm đứng trước.', src: ['cpDij'] },
    { t: 'Hàng đợi ưu tiên', n: 'Hàng đợi mà cái có mức ưu tiên cao nhất được lấy ra trước, không theo thứ tự vào.', dung: 'Dijkstra lấy điểm có khoảng cách nhỏ nhất. Gặp bản ghi cũ thì bỏ qua.', vd: 'Dùng đống nhị phân thì thêm và lấy đều tốn O(log n).', loi: 'Quên rằng `heapq` của Python lấy số nhỏ nhất trước.', src: ['wPq'] },
  ],
  baiToan: ['Cho các điểm nối nhau bằng đường có **giá** (thời gian, tiền, độ dài), không giá nào âm. Tìm giá rẻ nhất từ một điểm tới **mọi** điểm khác.'],
  vao: [['A–B giá 4, A–C giá 1, C–B giá 2', 'A: 0, C: 1, B: 3', 'Tới B qua C chỉ tốn 1 + 2 = 3, rẻ hơn đi thẳng 4']],
  file: 'dijkstra.js', ma: m,
  algo: { fn: 'dijkstra', run, data: [{ t: '6 điểm', args: [haiChieu([['A', 'B', 4], ['A', 'C', 1], ['B', 'C', 2], ['B', 'D', 5], ['C', 'E', 8], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 3]]), 'A'] }, { t: '4 điểm', args: [haiChieu([['A', 'B', 2], ['A', 'C', 7], ['B', 'C', 3], ['B', 'D', 8], ['C', 'D', 1]]), 'A'] }] },
  yTuong: ['Ghi giá tạm thời cho mọi điểm: điểm đầu là 0, còn lại là vô cực.', 'Chọn điểm **chưa chốt có giá nhỏ nhất** và chốt nó.', 'Thử đi qua điểm vừa chốt tới các điểm bên cạnh. Rẻ hơn thì cập nhật.', 'Lặp tới khi chốt hết.'],
  hoi: ['Vì sao điểm rẻ nhất trong các điểm chưa chốt được phép chốt ngay?', 'Đường nào khác tới nó cũng phải qua một điểm đắt hơn, mà giá không âm nên không thể rẻ lại', ['Vì nó gần nhất trên hình', 'Vì nó có ít cạnh nhất', 'Vì đã chạy đủ số vòng'], 'Đây cũng là lý do Dijkstra sai khi có giá âm.'],
  tocDo: [['Bản đơn giản ở trên', 'O(V²)', 'Mỗi vòng dò mọi điểm để tìm điểm rẻ nhất'], ['Dùng heap', 'O((V + E) log V)', 'Heap đưa ra điểm rẻ nhất trong O(log V)'], ['Bộ nhớ', 'O(V)', 'Bảng giá và tập đã chốt, chưa tính đồ thị']],
  nen: 'Đường có giá khác nhau và **không âm**: thời gian, khoảng cách, phí.',
  khong: 'Mọi bước tốn như nhau: BFS đơn giản và nhanh hơn. Có giá âm: dùng Bellman-Ford.',
  apDung: ['Tìm đường trong app bản đồ (thực tế có thêm nhiều cách tăng tốc).', 'Giao thức định tuyến OSPF trong mạng máy tính.', 'Quái trong game tránh đầm lầy vì ô đó tốn nhiều công đi hơn.'],
  sau: [
    { k: 'h', t: 'Bản dùng heap' },
    { k: 'p', t: 'Phần chậm là dò tìm điểm rẻ nhất. **Heap** là cây gần đầy đủ cất trong mảng, cha luôn nhỏ hơn con, nên số nhỏ nhất nằm ở ô 0. Thêm và lấy ra đều O(log n). JavaScript không có sẵn heap nên khi phỏng vấn, hãy hỏi có được giả sử là có không.' },
    { k: 'ma', n: 'heap.js', l: ['class Heap {', '  a = [];', '  them(x) {                                   // x = [giá, điểm]', '    const a = this.a;', '    let i = a.push(x) - 1;', '    while (i > 0) {                           // nổi lên khi nhỏ hơn cha', '      const cha = (i - 1) >> 1;', '      if (a[cha][0] <= a[i][0]) break;', '      [a[cha], a[i]] = [a[i], a[cha]];', '      i = cha;', '    }', '  }', '  lay() {', '    const a = this.a, dau = a[0], cuoi = a.pop();', '    if (a.length) {', '      a[0] = cuoi;', '      for (let i = 0; ;) {                    // chìm xuống khi lớn hơn con', '        let n = i;', '        for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && a[c][0] < a[n][0]) n = c;', '        if (n === i) break;', '        [a[n], a[i]] = [a[i], a[n]];', '        i = n;', '      }', '    }', '    return dau;', '  }', '}', '', 'function dijkstraHeap(ke, dau) {', '  const gia = Object.fromEntries(Object.keys(ke).map(x => [x, Infinity])), h = new Heap();', '  gia[dau] = 0; h.them([0, dau]);', '  while (h.a.length) {', '    const [d, x] = h.lay();', '    if (d > gia[x]) continue;                 // bản ghi cũ, đã có giá rẻ hơn', '    for (const [y, phi] of ke[x])', '      if (d + phi < gia[y]) { gia[y] = d + phi; h.them([gia[y], y]); }', '  }', '  return gia;', '}'] },
    { k: 'h', t: 'Vì sao giá âm làm hỏng Dijkstra' },
    { k: 'p', t: 'A–B giá 2, A–C giá 5, và C–B giá -4 (một chiều). Dijkstra chốt B với giá 2. Nhưng A → C → B chỉ tốn 1. Bellman-Ford chịu được giá âm: xét lại mọi cạnh V - 1 lần, tốn O(V × E), và phát hiện được cả vòng có tổng âm.' },
    { k: 'bang', head: ['Tình huống', 'Dùng'], rows: [['Mọi bước tốn như nhau', 'BFS'], ['Giá không âm', 'Dijkstra'], ['Biết đích, có ước lượng khoảng cách', 'A*'], ['Có giá âm', 'Bellman-Ford'], ['Mọi cặp điểm, đồ thị nhỏ', 'Floyd-Warshall, O(V³)']] },
    { k: 'nho', t: 'Cần vẽ đường đi thì mỗi lần cập nhật giá, ghi thêm “tới y từ gan”, rồi lần ngược từ đích, giống bài BFS.' },
  ],
  loi: ['Dùng khi có giá âm.', 'Quên bỏ qua bản ghi cũ trong heap.', 'Trả về ngay khi **thấy** đích thay vì khi **chốt** đích.'],
  noi: '“Các đoạn có giá khác nhau và không âm nên em dùng Dijkstra. Mỗi bước chốt điểm có giá tạm nhỏ nhất rồi nới các điểm bên cạnh. Với heap là O((V + E) log V). Nếu mọi giá bằng nhau em đổi về BFS.”',
  baiLC: [['743. Network Delay Time', 'Dijkstra tới mọi điểm, lấy giá lớn nhất'], ['1631. Path With Minimum Effort', 'Giá là chênh lệch lớn nhất trên đường'], ['787. Cheapest Flights Within K Stops', 'Giới hạn số chặng, hợp với Bellman-Ford'], ['1514. Path with Maximum Probability', 'Nhân xác suất, tìm lớn nhất']],
  lam: ['Vẽ đồ thị 4 điểm ở trên, chạy tay và ghi bảng giá sau mỗi lần chốt.', 'Sửa hàm để trả về cả đường đi từ điểm đầu tới một đích.'],
  dap: { h: 'Đáp án câu trả về đường đi', l: ['function duongRe(ke, dau, dich) {', '  const gia = {}, tu = {}, con = new Set(Object.keys(ke));', '  for (const x of con) gia[x] = Infinity;', '  gia[dau] = 0;', '  while (con.size) {', '    const x = [...con].reduce((a, b) => (gia[b] < gia[a] ? b : a));', '    if (gia[x] === Infinity) return null;', '    if (x === dich) break;', '    con.delete(x);', '    for (const [y, phi] of ke[x])', '      if (gia[x] + phi < gia[y]) { gia[y] = gia[x] + phi; tu[y] = x; }', '  }', '  const duong = [dich];', '  while (duong[0] !== dau) duong.unshift(tu[duong[0]]);', '  return duong;', '}', "duongRe({ A: [['B', 4], ['C', 1]], B: [], C: [['B', 2]] }, 'A', 'B');   // ['A', 'C', 'B']"] },
  nho: ['Chốt điểm chưa chốt có giá tạm nhỏ nhất, rồi thử đi qua nó.', 'Chỉ đúng khi **không có giá âm**.', 'O(V²) với mảng, O((V + E) log V) với heap.', 'Giá bằng nhau thì dùng BFS cho gọn.', 'Cần đường đi thì lưu điểm đứng trước.'],
  notes: [
    { h: 'Mỗi vòng làm gì?', tag: 'Ý tưởng', p: 'Chốt điểm rẻ nhất chưa chốt, rồi xem đi qua nó có rẻ hơn cho các điểm bên cạnh không.' },
    { h: 'Khi nào Dijkstra sai?', tag: 'Giới hạn', p: 'Khi có đường giá âm. Lúc đó dùng Bellman-Ford.' },
    { h: 'Heap giúp gì?', tag: 'Tốc độ', p: 'Lấy điểm rẻ nhất trong O(log V) thay vì dò cả danh sách.' },
  ],
  ex: [
    m.dien('dau', '0', ['Infinity', '1', '-1'], 'Từ điểm đầu tới chính nó không tốn gì.'),
    m.dien('vocuc', 'Infinity', ['0', '-1', 'null'], 'Phải là giá lớn hơn mọi đường thật, để đường đầu tiên tìm được luôn rẻ hơn.'),
    m.dien('moi', 'gia[gan] + phi', ['gia[y] + phi', 'phi', 'gia[gan]'], 'Giá tới điểm vừa chốt cộng đoạn đường đi tiếp.'),
    m.dien('re', 'moi < gia[y]', ['moi > gia[y]', 'phi < moi', 'gia[y] === 0'], 'Chỉ cập nhật khi tìm được đường rẻ hơn.'),
    m.hoiDong('chot', ['re', 'gan', 'quanh'], 'Điểm đã chốt không cần xét lại.'),
    m.hoiDong('re', ['moi', 'chot', 'vocuc'], 'Bước này thường gọi là nới cạnh (relax).'),
    chon('A–B giá 7, A–C giá 2, C–B giá 3. Giá rẻ nhất từ A tới B?', '5', ['7', '2', '12'], 'Đi qua C: 2 + 3 = 5, rẻ hơn đi thẳng 7.'),
    chon('Đồ thị nào **không** dùng Dijkstra được?', 'Có đoạn đường giá -3', ['Có đường một chiều', 'Có điểm không tới được', 'Có hai đường bằng giá nhau'], 'Giá âm có thể làm điểm đã chốt rẻ hơn sau đó.'),
    chon('Bản đồ ô vuông, mỗi bước tốn đúng 1. Dùng gì gọn nhất?', 'BFS', ['Dijkstra với heap', 'Bellman-Ford', 'Floyd-Warshall'], 'Dijkstra cũng đúng nhưng thừa công quản lý heap.'),
    chon('Điểm chốt đầu tiên luôn là điểm nào?', 'Điểm xuất phát', ['Điểm đích', 'Điểm có nhiều cạnh nhất', 'Điểm gần đích nhất'], 'Giá của nó là 0, nhỏ nhất.'),
    { t: 'order', q: 'Xếp các bước của Dijkstra:', items: ['Đặt giá điểm đầu là 0, còn lại vô cực', 'Chọn điểm chưa chốt rẻ nhất', 'Chốt điểm đó', 'Cập nhật giá các điểm bên cạnh', 'Lặp lại tới khi chốt hết'], e: 'Chốt xong mới dùng nó để cập nhật điểm khác.' },
  ],
  src: ['neetcode', 'visualgo', 'cpalgo'],
});
