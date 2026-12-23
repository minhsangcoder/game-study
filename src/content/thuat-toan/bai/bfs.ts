// BFS trên lưới: đường ngắn nhất.
import { baiThuatToan, chon, ghi, hang, ma } from '../dung-bai';
import type { GridView, Tone } from '../../types';

const m = ma('bfs.js', `
const HUONG = [[-1, 0], [0, 1], [1, 0], [0, -1]]; @huong
function soBuoc(luoi, [h0, c0], [h1, c1]) {
  const xa = luoi.map(hang => hang.map(() => -1)); @xa
  xa[h0][c0] = 0; @dau
  const cho = [[h0, c0]]; @cho
  while (cho.length > 0) { @lap
    const [h, c] = cho.shift(); @lay
    if (h === h1 && c === c1) return xa[h][c]; @toi
    for (const [dh, dc] of HUONG) { @quanh
      const nh = h + dh, nc = c + dc;
      if (luoi[nh]?.[nc] !== 0) continue; @tuong
      if (xa[nh][nc] !== -1) continue; @cu
      xa[nh][nc] = xa[h][c] + 1; @ghi
      cho.push([nh, nc]); @them
    }
  }
  return -1; @het
}`, {
  huong: 'Bốn hướng đi: lên, phải, xuống, trái.',
  xa: 'Bảng ghi số bước tới từng ô. -1 nghĩa là chưa tới.',
  dau: 'Điểm xuất phát cách chính nó 0 bước.',
  cho: 'Hàng đợi chứa các ô đã tới nhưng chưa xem các ô quanh nó.',
  lap: 'Còn ô trong hàng đợi thì còn lan tiếp.',
  lay: 'Lấy ô **vào hàng sớm nhất**. Nhờ vậy ô gần luôn được xử lý trước ô xa.',
  toi: 'Tới đích thì số bước đang ghi chắc chắn là ngắn nhất.',
  quanh: 'Xem bốn ô bên cạnh.',
  tuong: 'Bỏ qua tường và ô ngoài bản đồ.',
  cu: 'Bỏ qua ô đã tới, vì lần tới trước không thể xa hơn lần này.',
  ghi: 'Ô mới xa hơn ô hiện tại đúng một bước.',
  them: 'Xếp ô mới vào cuối hàng đợi.',
  het: 'Hết ô để lan mà chưa tới đích: không có đường.',
});

function run(luoi: number[][], [h0, c0]: number[], [h1, c1]: number[]) {
  const g = ghi(m), xa = luoi.map(r => r.map(() => -1)), cho: number[][] = [[h0, c0]], cha = new Map<string, string>();
  xa[h0][c0] = 0;
  const ve = (nay?: number[], moi: number[][] = [], duong: string[] = []) => [
    { k: 'luoi', a: luoi.map((r, h) => r.map((x, c) => (x ? '' : h === h1 && c === c1 && xa[h][c] < 0 ? 'Đ' : xa[h][c] < 0 ? '' : xa[h][c]))), tone: luoi.map((r, h) => r.map((x, c): Tone | undefined => (x ? 'tuong' : duong.includes(`${h},${c}`) ? 'xong' : nay && nay[0] === h && nay[1] === c ? 'xet' : moi.some(o => o[0] === h && o[1] === c) || cho.some(o => o[0] === h && o[1] === c) ? 'chon' : xa[h][c] >= 0 ? 'bo' : undefined))) } satisfies GridView,
    hang('Hàng đợi (lấy từ bên trái)', cho.map(o => o.join(','))),
  ];
  g.buoc('cho', 'Bắt đầu ở ô số 0. Ô Đ là đích, ô xám là tường.', ve());
  while (cho.length) {
    const [h, c] = cho.shift()!;
    g.buoc('lay', `Lấy ô (${h}, ${c}) ra, cách xuất phát ${xa[h][c]} bước.`, ve([h, c]), { h, c });
    if (h === h1 && c === c1) {
      const duong: string[] = [];
      for (let o: string | undefined = `${h},${c}`; o; o = cha.get(o)) duong.push(o);
      g.buoc('toi', `Tới đích. Ngắn nhất là **${xa[h][c]}** bước.`, ve(undefined, [], duong), { h, c });
      return { steps: g.steps, kq: xa[h][c] };
    }
    const moi: number[][] = [];
    for (const [dh, dc] of [[-1, 0], [0, 1], [1, 0], [0, -1]]) { const nh = h + dh, nc = c + dc; if (luoi[nh]?.[nc] !== 0 || xa[nh][nc] !== -1) continue; xa[nh][nc] = xa[h][c] + 1; cho.push([nh, nc]); cha.set(`${nh},${nc}`, `${h},${c}`); moi.push([nh, nc]); }
    if (moi.length) g.buoc('them', `Thêm ${moi.length} ô mới quanh nó vào cuối hàng, ghi số **${xa[h][c] + 1}**.`, ve([h, c], moi), { h, c });
    else g.buoc('cu', 'Quanh nó chỉ có tường hoặc ô đã tới. Không thêm gì.', ve([h, c]), { h, c });
  }
  g.buoc('het', 'Hàng đợi trống mà chưa tới đích. Trả về **-1**.', ve());
  return { steps: g.steps, kq: -1 };
}

export default baiThuatToan({
  intro: 'Ném một viên sỏi xuống ao, sóng lan ra thành từng vòng tròn đều nhau. Chỗ nào gần thì sóng tới trước. BFS lan trên bản đồ đúng như sóng, nên lần đầu chạm đích luôn là đường ngắn nhất.',
  tu: [
    { t: 'Đi rộng trước (BFS)', n: 'Xem hết các đỉnh gần trước, rồi mới tới các đỉnh xa hơn.', dung: 'Dùng khi cần ít bước nhất và mọi bước tốn như nhau.', vd: 'Giống lửa cháy lan: mỗi nhịp, lửa lan sang mọi đỉnh kề.', loi: 'Dùng khi các đoạn đường dài ngắn khác nhau. Lúc đó cần Dijkstra.', src: ['cpBfs'] },
    { t: 'Hàng đợi (queue)', n: 'Nơi chứa mà cái vào trước được lấy ra trước.', dung: 'BFS lấy đỉnh ở đầu hàng, thêm các đỉnh kề vào cuối hàng.', vd: 'Giống xếp hàng mua vé: tới trước được mua trước.', loi: 'Lấy ở cuối thay vì đầu, thế là thành đi sâu.', src: ['cpBfs'] },
    { t: 'Đã ghé (visited)', n: 'Dấu ghi lại đỉnh nào đã được thêm vào hàng đợi.', dung: 'Đánh dấu ngay lúc thêm vào hàng, đừng đợi lúc lấy ra.', vd: 'Đồ thị có vòng A–B–C–A mà không đánh dấu thì đi mãi không dừng.', loi: 'Đánh dấu muộn, một đỉnh nằm trong hàng nhiều lần.', src: ['cpBfs'] },
  ],
  baiToan: ['Bản đồ là một lưới, `0` là đường đi, `1` là tường. Mỗi bước đi được một ô theo bốn hướng. Tìm **số bước ít nhất** từ điểm đầu tới đích, hoặc -1 nếu không tới được.'],
  vao: [['Lưới 3 × 4 có tường ở giữa', '5', 'Phải vòng qua tường'], ['Đích bị tường bao kín', '-1', 'Không có đường']],
  file: 'bfs.js', ma: m,
  algo: { fn: 'soBuoc', run, data: [{ t: 'Vòng qua tường', args: [[[0, 0, 0, 0], [0, 1, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0]], [0, 0], [3, 3]] }, { t: 'Không có đường', args: [[[0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 1, 0]], [0, 0], [0, 3]] }] },
  yTuong: ['Xếp điểm xuất phát vào **hàng đợi**.', 'Lấy ô đầu hàng ra, đưa các ô bên cạnh chưa tới vào cuối hàng, ghi số bước nhiều hơn một.', 'Ô vào trước ra trước, nên mọi ô cách 1 bước được xem xong trước ô cách 2 bước.', 'Lần đầu lấy đích ra khỏi hàng là đường ngắn nhất.'],
  hoi: ['Nếu lấy ô ở **cuối** hàng (`pop`) thay vì đầu hàng (`shift`), chuyện gì xảy ra?', 'Thành đi sâu, số bước không còn chắc là ngắn nhất', ['Nhanh hơn mà vẫn đúng', 'Báo lỗi ngay', 'Không khác gì'], 'Lấy ô mới nhất ra trước là ngăn xếp, tức là DFS.'],
  tocDo: [['Thời gian', 'O(hàng × cột)', 'Mỗi ô vào hàng đợi nhiều nhất một lần'], ['Bộ nhớ', 'O(hàng × cột)', 'Bảng số bước và hàng đợi'], ['Trên đồ thị', 'O(V + E)', 'V là số nút, E là số cạnh']],
  nen: 'Tìm đường hoặc số bước ít nhất khi **mỗi bước tốn như nhau**.',
  khong: 'Mỗi đoạn đường có giá khác nhau: dùng Dijkstra. Bản đồ lớn và biết vị trí đích: A* thường xem ít ô hơn.',
  apDung: ['Quái trong game tìm đường tới người chơi trên bản đồ ô vuông.', 'Bạn chung cấp mấy trong mạng xã hội.', 'Số lần đổi ít nhất để biến từ này thành từ khác, mỗi lần đổi một chữ cái.'],
  sau: [
    { k: 'h', t: 'Vẽ lại đường đi' },
    { k: 'p', t: 'Chỉ biết số bước thì chưa đủ cho quái di chuyển. Lưu thêm “tới ô này **từ ô nào**”, rồi lần ngược từ đích về.' },
    { k: 'ma', n: 'duong-di.js', l: ['function duongDi(luoi, dau, dich) {', '  const HUONG = [[-1, 0], [0, 1], [1, 0], [0, -1]];', '  const tu = new Map([[dau.join(), null]]), cho = [dau];', '  for (const [h, c] of cho) {               // for...of thấy cả ô thêm vào sau', '    if (h === dich[0] && c === dich[1]) break;', '    for (const [dh, dc] of HUONG) {', '      const o = [h + dh, c + dc];', '      if (luoi[o[0]]?.[o[1]] !== 0 || tu.has(o.join())) continue;', '      tu.set(o.join(), [h, c]);', '      cho.push(o);', '    }', '  }', '  if (!tu.has(dich.join())) return null;', '  const duong = [];', '  for (let o = dich; o; o = tu.get(o.join())) duong.unshift(o);', '  return duong;', '}', 'duongDi([[0, 0], [1, 0]], [0, 0], [1, 1]);   // [[0, 0], [0, 1], [1, 1]]'] },
    { k: 'nho', t: '`shift()` trên mảng dài phải dồn các phần tử còn lại, có thể chậm. Đi bằng một biến vị trí (hoặc `for...of` như trên) thì khỏi phải `shift`.' },
    { k: 'h', t: 'Nhiều điểm xuất phát' },
    { k: 'p', t: 'Cam hỏng lây sang cam bên cạnh sau mỗi phút, hỏi bao lâu thì hỏng hết. Đừng chạy BFS từ từng quả. Cho **mọi** quả hỏng vào hàng đợi ngay từ đầu với số bước 0, rồi lan một lượt.' },
    { k: 'h', t: 'Từ BFS lên A*' },
    { k: 'p', t: 'BFS lan đều cả về phía ngược đích. A* ưu tiên ô có **số bước đã đi + ước lượng còn lại** nhỏ nhất. Trên lưới bốn hướng, ước lượng hay dùng là khoảng cách Manhattan: số hàng lệch cộng số cột lệch. Ước lượng không được lớn hơn thực tế, nếu không đường tìm được có thể không ngắn nhất.' },
  ],
  loi: ['Đánh dấu lúc lấy ra thay vì lúc thêm vào: một ô vào hàng nhiều lần.', 'Nhầm hàng và cột: `luoi[h][c]`, hàng đứng trước.', 'Dùng BFS khi các đoạn đường có giá khác nhau.'],
  noi: '“Mỗi bước tốn như nhau nên em dùng BFS. Hàng đợi bảo đảm xử lý theo khoảng cách tăng dần, vì vậy lần đầu tới đích là ngắn nhất. Em đánh dấu lúc thêm vào hàng. O(số ô) thời gian và bộ nhớ.”',
  baiLC: [['1091. Shortest Path in Binary Matrix', 'Tám hướng'], ['994. Rotting Oranges', 'Nhiều điểm xuất phát'], ['102. Binary Tree Level Order Traversal', 'BFS theo tầng trên cây'], ['127. Word Ladder', 'Mỗi từ là một nút, mức khó']],
  lam: ['Vẽ lưới 4 × 4 có hai bức tường và điền số bước vào từng ô bằng tay.', 'Viết hàm tính số phút để cam hỏng hết (2 là hỏng, 1 là tươi, 0 là trống).'],
  dap: { h: 'Đáp án câu cam hỏng', l: ['function hongHet(luoi) {', '  let cho = [], tuoi = 0, phut = 0;', '  luoi.forEach((r, h) => r.forEach((x, c) => { if (x === 2) cho.push([h, c]); if (x === 1) tuoi++; }));', '  while (cho.length && tuoi) {', '    const sau = [];', '    for (const [h, c] of cho)', '      for (const [a, b] of [[h - 1, c], [h, c + 1], [h + 1, c], [h, c - 1]])', '        if (luoi[a]?.[b] === 1) { luoi[a][b] = 2; tuoi--; sau.push([a, b]); }', '    cho = sau; phut++;', '  }', '  return tuoi ? -1 : phut;', '}', 'hongHet([[2, 1, 1], [1, 1, 0], [0, 1, 1]]);   // 4'] },
  nho: ['Hàng đợi, vào trước ra trước, lan từng vòng.', 'Đúng là ngắn nhất **chỉ khi mỗi bước tốn như nhau**.', 'Đánh dấu lúc **thêm vào** hàng đợi.', 'Muốn vẽ đường thì nhớ ô cha rồi lần ngược.', 'Giá khác nhau: Dijkstra. Có ước lượng tới đích: A*.'],
  notes: [
    { h: 'Vì sao BFS cho đường ngắn nhất?', tag: 'Ý tưởng', p: 'Mọi ô cách k bước được xem xong trước ô cách k + 1 bước.' },
    { h: 'Khi nào đánh dấu?', tag: 'Lỗi hay gặp', p: 'Ngay lúc thêm vào hàng đợi, để một ô không vào hàng hai lần.' },
    { h: 'BFS, Dijkstra, A*', tag: 'So sánh', p: 'Bước như nhau: BFS. Giá khác nhau: Dijkstra. Biết đích ở đâu: A*.' },
  ],
  ex: [
    m.dien('lay', 'cho.shift()', ['cho.pop()', 'cho[0]', 'cho.push()'], 'Lấy ô vào sớm nhất và bỏ nó khỏi hàng. `cho[0]` chỉ xem chứ không lấy ra.'),
    m.dien('cu', '!== -1', ['=== -1', '=== 0', '> 1'], 'Khác -1 nghĩa là ô đã được ghi số bước.'),
    m.dien('ghi', 'xa[h][c] + 1', ['xa[h][c]', '1', 'xa[nh][nc] + 1'], 'Xa hơn ô hiện tại đúng một bước.'),
    m.dien('them', '[nh, nc]', ['[h, c]', '[dh, dc]', '[h1, c1]'], 'Thêm ô mới, không phải ô đang đứng.'),
    m.hoiDong('lay', ['them', 'dau', 'quanh'], 'Thứ tự này là lý do BFS tìm được đường ngắn nhất.'),
    m.hoiDong('cu', ['tuong', 'toi', 'het'], 'Lần tới đầu tiên đã là ngắn nhất rồi.'),
    chon('Trên bản đồ, đi qua đầm lầy tốn gấp 5 lần đường nhựa. Tìm đường nhanh nhất bằng gì?', 'Dijkstra', ['BFS', 'DFS', 'Tìm nhị phân'], 'BFS chỉ đếm số bước, không biết bước nào tốn hơn.'),
    chon('Vì sao BFS cần hàng đợi chứ không phải ngăn xếp?', 'Để xem các ô gần trước các ô xa', ['Để tiết kiệm bộ nhớ', 'Vì ngăn xếp không chứa được tọa độ', 'Để đi sâu hơn'], 'Vào trước ra trước giữ đúng thứ tự khoảng cách.'),
    chon('Nhiều đám cháy cùng lan trên bản đồ. Tính thời gian cháy hết thế nào?', 'Cho mọi đám cháy vào hàng đợi từ đầu rồi BFS một lượt', ['Chạy BFS riêng từng đám rồi cộng lại', 'DFS từ đám lớn nhất', 'Sắp xếp các đám cháy'], 'Coi như tất cả cùng cách điểm bắt đầu 0 bước.'),
    chon('Hàng đợi đã trống mà chưa gặp đích. Kết luận gì?', 'Không có đường tới đích', ['Phải chạy lại', 'Đích là điểm xuất phát', 'Đường dài hơn 100 bước'], 'Mọi ô tới được đều đã xem.'),
    { t: 'order', q: 'Xếp các việc của một vòng BFS:', items: ['Lấy ô đầu hàng đợi', 'Kiểm tra có phải đích không', 'Xem bốn ô bên cạnh', 'Ghi số bước cho ô chưa tới', 'Thêm ô đó vào cuối hàng'], e: 'Ghi số bước cũng là đánh dấu đã tới.' },
  ],
});
