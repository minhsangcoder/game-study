// Đảo ngược danh sách liên kết.
import { baiThuatToan, chon, ghi, ma } from '../dung-bai';
import type { GraphView, Tone } from '../../types';

interface Nut { gt: number; ke: Nut | null }

const m = ma('dao-danh-sach.js', `
function dao(dau) {
  let truoc = null; @truoc
  let nay = dau; @nay
  while (nay !== null) { @lap
    const sau = nay.ke; @sau
    nay.ke = truoc; @quay
    truoc = nay; @dich
    nay = sau; @toi
  }
  return truoc; @het
}`, {
  truoc: 'Phần đã đảo, lúc đầu chưa có gì.',
  nay: 'Nút đang xử lý, bắt đầu từ đầu danh sách.',
  lap: 'Làm tới khi hết nút.',
  sau: 'Cất nút kế tiếp lại **trước khi** đổi mũi tên. Không cất thì mất luôn phần còn lại của danh sách.',
  quay: 'Quay mũi tên của nút này về phía nút đứng trước nó.',
  dich: 'Phần đã đảo giờ bắt đầu từ nút này.',
  toi: 'Bước sang nút đã cất.',
  het: 'Khi `nay` là null, `truoc` đang ở nút cuối cũ, tức là đầu mới.',
});

function run(a: number[]) {
  const g = ghi(m), n = a.length, ke: (number | null)[] = a.map((_, i) => (i + 1 < n ? i + 1 : null));
  let truoc: number | null = null, nay: number | null = n ? 0 : null, sau: number | null = null;
  const ten = (i: number | null) => (i === null ? 'null' : a[i]);
  const ve = (coSau = false): GraphView[] => {
    const cach = 320 / Math.max(1, n - 1);
    const nhan = (i: number) => [truoc === i && 'truoc', nay === i && 'nay', coSau && sau === i && 'sau'].filter(Boolean).join(', ');
    const tone = (i: number): Tone | undefined => (nay === i ? 'xet' : truoc === i ? 'chon' : nay === null || i < nay ? 'xong' : undefined);
    return [{ k: 'do-thi', h: 105, nodes: a.map((v, i) => ({ id: `${i}`, x: 20 + i * cach + (n === 1 ? 160 : 0), y: 42, t: v, sub: nhan(i), tone: tone(i) })), edges: ke.flatMap((k, i) => (k === null ? [] : [{ a: `${i}`, b: `${k}`, mui: true, tone: k < i ? ('xong' as const) : undefined }])) }];
  };
  const v = () => ({ truoc: ten(truoc), nay: ten(nay) });
  g.buoc('nay', nay === null ? 'Danh sách rỗng.' : `Bắt đầu ở nút ${ten(nay)}. \`truoc\` là null.`, ve(), v());
  while (nay !== null) {
    sau = ke[nay];
    g.buoc('sau', `Cất nút kế tiếp: \`sau\` = **${ten(sau)}**.`, ve(true), { ...v(), sau: ten(sau) });
    ke[nay] = truoc;
    g.buoc('quay', `Quay mũi tên của nút ${ten(nay)} về ${truoc === null ? '**null**: nó sẽ là nút cuối' : `nút **${ten(truoc)}**`}.`, ve(true), { ...v(), sau: ten(sau) });
    truoc = nay; nay = sau;
    g.buoc('toi', `Dời cả hai biến lên một nút: \`truoc\` = ${ten(truoc)}, \`nay\` = ${ten(nay)}.`, ve(), v());
  }
  const kq: number[] = [];
  for (let i: number | null = truoc; i !== null; i = ke[i]) kq.push(a[i]);
  g.buoc('het', `Hết nút. Đầu mới là **${ten(truoc)}**: ${kq.join(' → ')}.`, ve(), v());
  return { steps: g.steps, kq };
}

export default baiThuatToan({
  intro: 'Trò chơi truy tìm kho báu: mỗi mẩu giấy ghi chỗ của mẩu tiếp theo. Muốn đi ngược từ kho báu về đầu, bạn phải sửa từng mẩu để nó chỉ về mẩu trước. Sửa mà chưa nhớ mẩu kế tiếp ở đâu là lạc luôn.',
  tu: [
    { t: 'Danh sách liên kết', n: 'Chuỗi các nút, mỗi nút giữ dữ liệu và chỉ tới nút kế tiếp.', dung: 'Hợp khi hay thêm bớt ở chỗ đã biết. Cần lấy theo số thứ tự thì dùng mảng.', vd: 'Muốn tới phần tử thứ 100 phải đi qua 99 nút trước đó.', loi: 'Nghĩ nó luôn nhanh hơn mảng. Duyệt mảng thường nhanh hơn trên máy thật.', src: ['wLinked'] },
    { t: 'Nút (node)', n: 'Một mắt xích gồm dữ liệu và liên kết tới mắt xích sau.', dung: 'Vẽ ra giấy: ô vuông là nút, mũi tên là liên kết. Sửa từng mũi tên.', vd: '`{ giaTri: 1, sau: { giaTri: 2, sau: null } }`', loi: 'Đổi `sau` trước khi lưu lại nút kế tiếp, mất luôn phần đuôi.', src: ['wLinked'] },
    { t: 'Đầu danh sách (head)', n: 'Nút đầu tiên. Giữ được nó là giữ được cả danh sách.', dung: 'Sau khi đảo, nút cuối cũ trở thành đầu mới, nhớ trả về nút này.', vd: 'Đảo 1 → 2 → 3 thì đầu mới là 3.', loi: 'Trả về đầu cũ, chỉ còn đúng một phần tử.', src: ['wLinked'] },
  ],
  baiToan: ['**Danh sách liên kết** gồm các nút, mỗi nút giữ một giá trị (`gt`) và mũi tên tới nút kế tiếp (`ke`). Nút cuối trỏ tới `null`. Hãy đảo ngược danh sách mà không tạo nút mới.'],
  vao: [['1 → 2 → 3 → 4', '4 → 3 → 2 → 1', 'Mọi mũi tên quay ngược lại'], ['null', 'null', 'Danh sách rỗng']],
  file: 'dao-danh-sach.js', ma: m,
  algo: {
    fn: 'dao', run, data: [{ t: '4 nút', args: [[1, 2, 3, 4]] }, { t: '2 nút', args: [[7, 9]] }],
    goi: ((f: (d: Nut | null) => Nut | null, a: number[]) => { let d: Nut | null = null; for (const gt of [...a].reverse()) d = { gt, ke: d }; const r: number[] = []; for (let x = f(d); x; x = x.ke) r.push(x.gt); return r; }) as never,
  },
  yTuong: ['Giữ ba biến: `truoc` (phần đã đảo), `nay` (nút đang xử lý), `sau` (nút kế tiếp, cất tạm).', 'Với mỗi nút: cất nút kế, quay mũi tên về phía trước, dời hai biến lên.', 'Đi hết danh sách, `truoc` chính là đầu mới.'],
  hoi: ['Bỏ dòng `const sau = nay.ke` thì chuyện gì xảy ra?', 'Quay mũi tên xong là mất đường tới phần còn lại', ['Chạy chậm hơn', 'Danh sách tự sắp xếp', 'Không ảnh hưởng gì'], 'Mũi tên là cách duy nhất để tới nút kế. Ghi đè lên nó mà chưa cất thì không tìm lại được.'],
  tocDo: [['Thời gian', 'O(n)', 'Mỗi nút xử lý một lần'], ['Bộ nhớ', 'O(1)', 'Ba biến, không tạo nút mới'], ['Bản đệ quy', 'O(n) bộ nhớ', 'Mỗi nút một lần gọi hàm']],
  nen: 'Danh sách liên kết hợp khi hay thêm, xóa ở giữa mà đã có sẵn vị trí nút, hoặc làm hàng đợi, bộ nhớ đệm LRU.',
  khong: 'Cần lấy phần tử thứ i nhiều lần: mảng O(1), danh sách liên kết phải đi từ đầu, O(n).',
  apDung: ['Bộ nhớ đệm LRU: bảng băm kết hợp danh sách liên kết hai chiều.', 'Trong sản phẩm web hằng ngày bạn ít tự viết danh sách liên kết, nhưng phỏng vấn hỏi rất nhiều vì nó kiểm tra cách bạn xử lý con trỏ.'],
  sau: [
    { k: 'h', t: 'Bốn kỹ thuật danh sách liên kết phải biết' },
    { k: 'list', num: true, items: ['**Ba biến** để đổi mũi tên, như bài này.', '**Nhanh và chậm:** một con đi 2 bước, một con đi 1 bước. Khi con nhanh hết đường, con chậm ở giữa.', '**Nút giả ở đầu:** tạo một nút phụ trước đầu danh sách để khỏi viết riêng trường hợp xóa nút đầu.', '**Hai con trỏ cách nhau k nút:** tìm nút thứ k từ cuối trong một lượt.'] },
    { k: 'ma', n: 'co-vong.js', l: ['// Danh sách có chạy vòng tròn không? (Floyd)', 'function coVong(dau) {', '  let cham = dau, nhanh = dau;', '  while (nhanh && nhanh.ke) {', '    cham = cham.ke;', '    nhanh = nhanh.ke.ke;', '    if (cham === nhanh) return true;    // đuổi kịp nhau nghĩa là có vòng', '  }', '  return false;', '}', '', '// Xóa nút thứ k từ cuối, dùng nút giả', 'function xoaTuCuoi(dau, k) {', '  const gia = { ke: dau };', '  let nhanh = gia, cham = gia;', '  for (let i = 0; i <= k; i++) nhanh = nhanh.ke;', '  while (nhanh) { nhanh = nhanh.ke; cham = cham.ke; }', '  cham.ke = cham.ke.ke;', '  return gia.ke;', '}'] },
    { k: 'p', t: 'Vì sao hai con trỏ chắc chắn gặp nhau trong vòng? Khi cả hai đã vào vòng, mỗi bước khoảng cách giữa chúng giảm đúng một nút, nên không thể nhảy qua nhau.' },
    { k: 'h', t: 'Bản đệ quy' },
    { k: 'ma', n: 'dao-de-quy.js', l: ['function daoDeQuy(dau) {', '  if (!dau || !dau.ke) return dau;', '  const dauMoi = daoDeQuy(dau.ke);   // phần sau đã đảo xong', '  dau.ke.ke = dau;                   // nút kế quay về mình', '  dau.ke = null;', '  return dauMoi;', '}'] },
  ],
  loi: ['Quên cất `sau`.', 'Trả về `nay` (đang là null) hoặc `dau` cũ (giờ là nút cuối).', 'Dời `nay` trước khi dời `truoc`.'],
  noi: '“Em dùng ba biến: truoc, nay, sau. Mỗi bước em cất nút kế, quay mũi tên, rồi dời lên. O(n) thời gian, O(1) bộ nhớ. Em sẽ thử với danh sách rỗng và danh sách một nút.” Nên vẽ hình trong lúc nói.',
  baiLC: [['206. Reverse Linked List', 'Đúng bài này'], ['141. Linked List Cycle', 'Nhanh và chậm'], ['19. Remove Nth Node From End of List', 'Hai con trỏ cách nhau k, nút giả'], ['21. Merge Two Sorted Lists', 'Trộn, dùng nút giả'], ['146. LRU Cache', 'Bảng băm và danh sách hai chiều']],
  lam: ['Vẽ 3 → 5 → 8 ra giấy, chạy tay từng dòng và ghi ba biến.', 'Viết hàm tìm nút ở giữa danh sách chỉ với một lượt đi.'],
  dap: { h: 'Đáp án câu nút ở giữa', l: ['function nutGiua(dau) {', '  let cham = dau, nhanh = dau;', '  while (nhanh && nhanh.ke) { cham = cham.ke; nhanh = nhanh.ke.ke; }', '  return cham;', '}', '// 1 → 2 → 3 → 4 → 5 trả về nút 3'] },
  nho: ['Cất `sau`, quay mũi tên, dời `truoc`, dời `nay`. Đúng thứ tự này.', 'Trả về `truoc`.', 'O(n) thời gian, O(1) bộ nhớ.', 'Nhanh và chậm: tìm giữa, phát hiện vòng.', 'Nút giả ở đầu giúp bỏ các trường hợp đặc biệt.'],
  notes: [
    { h: 'Ba biến là gì?', tag: 'Ý tưởng', p: '`truoc` là phần đã đảo, `nay` là nút đang làm, `sau` là nút cất tạm.' },
    { h: 'Mảng hay danh sách liên kết?', tag: 'So sánh', p: 'Mảng lấy phần tử thứ i trong O(1). Danh sách liên kết thêm, xóa O(1) khi đã có nút.' },
    { h: 'Phát hiện vòng lặp', tag: 'Kỹ thuật', p: 'Con nhanh đi 2, con chậm đi 1. Gặp nhau là có vòng.' },
  ],
  ex: [
    m.dien('sau', 'nay.ke', ['truoc', 'dau', 'nay.gt'], 'Cất nút kế tiếp trước khi ghi đè mũi tên.'),
    m.dien('quay', 'truoc', ['sau', 'nay', 'dau'], 'Mũi tên quay về nút đứng trước.'),
    m.dien('toi', 'sau', ['nay.ke', 'truoc', 'null'], '`nay.ke` lúc này đã trỏ ngược lại, nên phải dùng nút đã cất.'),
    m.dien('het', 'truoc', ['nay', 'dau', 'null'], '`nay` là null, còn `dau` cũ giờ đã là nút cuối.'),
    m.hoiDong('quay', ['sau', 'dich', 'toi'], 'Đây là dòng duy nhất thật sự thay đổi danh sách.'),
    m.hoiDong('sau', ['truoc', 'quay', 'het'], 'Không có dòng này thì mất phần còn lại.'),
    { t: 'order', q: 'Xếp bốn việc trong một vòng lặp:', items: ['Cất nút kế tiếp', 'Quay mũi tên của nút hiện tại', 'Dời truoc tới nút hiện tại', 'Dời nay tới nút đã cất'], e: 'Đổi thứ tự là mất dữ liệu hoặc lặp mãi.' },
    chon('Lấy phần tử thứ 500 trong danh sách liên kết 1.000 nút tốn bao nhiêu?', 'Đi qua khoảng 500 nút, O(n)', ['Một bước, O(1)', 'Khoảng 10 bước, O(log n)', 'Phải sắp xếp trước'], 'Chỉ có mũi tên tới nút kế, không nhảy thẳng được.'),
    chon('Danh sách có vòng lặp không? Dùng cách nào không tốn bộ nhớ?', 'Hai con trỏ nhanh và chậm', ['Ghi mọi nút vào Set', 'Sắp xếp danh sách', 'Đếm số nút'], 'Set cũng đúng nhưng tốn O(n) bộ nhớ. Đếm nút thì không bao giờ dừng nếu có vòng.'),
    chon('Sau vòng lặp đầu tiên với 1 → 2 → 3, nút 1 trỏ tới đâu?', 'null', ['Nút 2', 'Nút 3', 'Chính nó'], 'Lúc đó `truoc` là null, và nút 1 sẽ là nút cuối.'),
    chon('Nút giả (dummy) ở đầu danh sách giúp gì?', 'Khỏi viết riêng trường hợp thêm, xóa nút đầu', ['Làm danh sách ngắn hơn', 'Chạy nhanh gấp đôi', 'Để danh sách tự sắp xếp'], 'Nút đầu thật giờ cũng có một nút đứng trước, như mọi nút khác.'),
  ],
});
