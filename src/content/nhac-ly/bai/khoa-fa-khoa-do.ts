// Khóa Fa, khóa Đô và cách hai khuông piano gặp nhau.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Tay trái đàn piano đọc khác tay phải. Không phải để làm khó bạn, mà để nốt trầm nằm gọn trong năm dòng.',
  src: ['wClef', 'wStaff', 'omt'],
  tu: [
    { t: 'Khóa Fa (bass clef)', n: 'Khóa có hai dấu chấm kẹp dòng 4, cho biết dòng đó là Fa 3.', dung: 'Đọc tay trái piano, bass, cello, giọng nam trầm.', vd: 'Bản nhạc piano đặt khóa Fa ở khuông dưới.', loi: 'Đọc nhầm như khóa Sol, ra lệch hai tên nốt.', src: ['wClef'] },
    { t: 'Khóa Đô (C clef)', n: 'Khóa có chỗ thắt ở giữa chỉ vào dòng của Đô giữa. Đặt ở dòng nào thì dòng đó là Đô.', dung: 'Khóa alto đặt ở dòng 3, khóa tenor đặt ở dòng 4.', vd: 'Đàn viola viết ở khóa alto. Cello, bassoon và trombone dùng khóa tenor khi lên cao.', loi: 'Nghĩ khóa Đô luôn ở một dòng cố định.', src: ['wClef'] },
    { t: 'Đại khuông (grand staff)', n: 'Hai khuông nối nhau bằng ngoặc: trên khóa Sol, dưới khóa Fa.', dung: 'Dùng cho đàn hai tay như piano, harp.', vd: 'Đô giữa nằm đúng giữa hai khuông, viết ở khuông nào cũng được.', loi: 'Tưởng Đô ở trên và Đô ở dưới là hai phím khác nhau.', src: ['wStaff'] },
  ],
  lecture: [
    { k: 'h', t: 'Vì sao cần nhiều khóa?' },
    { k: 'p', t: 'Khuông chỉ có 5 dòng, vừa đủ cho khoảng 11 nốt. Nếu viết tiếng bass trầm bằng khóa Sol thì phải thêm rất nhiều dòng kẻ phụ, nhìn rối mắt. Đổi sang khóa khác, các nốt trầm lại nằm gọn trong khuông.' },
    {
      k: 'khuong',
      items: [
        { t: 'Viết bằng khóa Sol', s: { v: 'C3 E3 G3', heads: true, names: true } },
        { t: 'Viết bằng khóa Fa', s: { v: 'C3 E3 G3', clef: 'fa', heads: true, names: true } },
      ],
      note: 'Ba nốt giống hệt nhau, nghe như nhau. Khóa Fa đọc dễ hơn hẳn.',
    },
    { k: 'vd', h: 'Dễ hình dung', t: ['Khóa nhạc như bản đồ phóng to từng vùng. Khóa Sol phóng to vùng cao, khóa Fa phóng to vùng trầm, khóa Đô phóng to vùng giữa.'] },
    { k: 'h', t: 'Khóa Fa' },
    { k: 'p', t: '**Khóa Fa** có hai dấu chấm kẹp **dòng 4**. Nốt trên dòng đó là **Fa** (F3).' },
    { k: 'p', t: 'Dùng cho: tay trái piano, bass, cello, trombone, giọng nam trầm.' },
    { k: 'khuong', items: [
      { t: 'Trên dòng', s: { v: 'G2 B2 D3 F3 A3', clef: 'fa', heads: true, names: true } },
      { t: 'Trong khe', s: { v: 'A2 C3 E3 G3', clef: 'fa', heads: true, names: true } },
    ] },
    { k: 'nho', t: 'Khóa Fa, trên dòng: **Sol Si Rê Fa La**. Trong khe: **La Đô Mi Sol**. Mẹo nhanh nếu đã thuộc khóa Sol: cứ đọc như khóa Sol rồi **tiến thêm 2 tên nốt**. Dòng 1 khóa Sol là Mi, tiến 2 tên thành Sol, đúng là dòng 1 của khóa Fa.' },
    { k: 'h', t: 'Hai khuông gặp nhau ở Đô giữa' },
    { k: 'p', t: 'Bản nhạc piano có hai khuông đi cùng nhau: khuông trên khóa Sol cho tay phải, khuông dưới khóa Fa cho tay trái. **Đô giữa** nằm ngay ở giữa hai khuông: dưới khóa Sol một dòng kẻ phụ, và trên khóa Fa cũng một dòng kẻ phụ. Đó là cùng một phím.' },
    { k: 'khuong', items: [
      { t: 'Đô giữa ở khóa Sol', s: { v: 'C4', heads: true, names: true } },
      { t: 'Đô giữa ở khóa Fa', s: { v: 'C4', clef: 'fa', heads: true, names: true } },
    ] },
    { k: 'h', t: 'Khóa Đô' },
    { k: 'p', t: '**Khóa Đô** nhìn như chữ B có hai vòng cung. Chỗ hai vòng gặp nhau chỉ vào dòng của **Đô giữa** (C4). Điều đặc biệt là khóa này đặt được ở các dòng khác nhau. Ngày nay còn gặp hai kiểu:' },
    { k: 'list', items: [
      '**Khóa Đô dòng 3** (khóa alto): Đô giữa nằm ở dòng chính giữa. Dùng cho đàn **viola**.',
      '**Khóa Đô dòng 4** (khóa tenor): Đô giữa nằm ở dòng 4. Dùng khi **cello, trombone, bassoon** chơi lên cao.',
    ] },
    {
      k: 'khuong',
      items: [
        { t: 'Khóa Đô dòng 3', s: { v: 'F3 A3 C4 E4 G4', clef: 'alto', heads: true, names: true } },
        { t: 'Khóa Đô dòng 4', s: { v: 'D3 F3 A3 C4 E4', clef: 'tenor', heads: true, names: true } },
      ],
      note: 'Các nốt nằm trên năm dòng. Tìm nốt Đô ở chỗ hai vòng cung gặp nhau.',
    },
    { k: 'nho', kind: 'luu-y', t: 'Không cần thuộc khóa Đô nếu bạn chỉ hát, chơi piano, guitar hay làm beat. Biết cách tìm Đô giữa là đủ để không bỡ ngỡ khi gặp.' },
    {
      k: 'bang',
      head: ['Khóa', 'Mốc', 'Ai dùng'],
      rows: [
        ['Sol', 'dòng 2 = Sol 4', 'giọng hát, violin, sáo, guitar, tay phải piano'],
        ['Fa', 'dòng 4 = Fa 3', 'bass, cello, giọng nam trầm, tay trái piano'],
        ['Đô dòng 3', 'dòng 3 = Đô 4', 'viola'],
        ['Đô dòng 4', 'dòng 4 = Đô 4', 'cello, trombone, bassoon khi lên cao'],
      ],
    },
    {
      k: 'hoi',
      q: 'Bè bass trầm nên viết ở khóa nào?',
      o: ['Khóa Sol', 'Khóa Đô dòng 3', 'Khóa nào cũng như nhau', 'Khóa Fa'],
      a: 3,
      e: 'Khóa Fa để nốt trầm nằm gọn trong khuông.',
    },
    { k: 'them', b: [
      { k: 'h', t: 'Cùng một phím, ba cách viết' },
      {
        k: 'khuong',
        items: [
          { t: 'Khóa Sol', s: { v: 'C4:1 |', clef: 'sol' } },
          { t: 'Khóa Fa', s: { v: 'C4:1 |', clef: 'fa' } },
          { t: 'Khóa Đô dòng 3', s: { v: 'C4:1 |', clef: 'alto' } },
        ],
        note: 'Ba nốt này đều là Đô giữa.',
      },
      { k: 'h', t: 'Mốc nào cho khóa Fa?' },
      { k: 'p', t: 'Nhớ ba mốc là đọc được gần hết: **Đô 3** ở khe 2, **Fa 3** ở dòng 4, **Đô giữa** ở dòng kẻ phụ trên khuông. Nốt khác thì đếm từ mốc gần nhất.' },
      { k: 'khuong', items: [{ t: 'Đô 3 – Fa 3 – Đô 4', s: { v: 'C3 F3 C4', clef: 'fa', heads: true, names: true } }] },
      { k: 'nho', kind: 'luu-y', t: 'Chuyển từ khóa Sol sang khóa Fa mà cứ “cộng hai tên” trong đầu thì đọc được nhưng chậm. Dùng nó để kiểm tra lúc mới học, rồi chuyển sang nhớ mốc.' },
    ] },
  ],
  nho: [
    'Khóa Fa: dòng 4 là **Fa 3**. Dòng: Sol Si Rê Fa La. Khe: La Đô Mi Sol.',
    'Khóa Đô: chỗ thắt chỉ vào **Đô giữa**. Dòng 3 cho viola, dòng 4 cho cello, trombone lên cao.',
    'Đô giữa nằm ở dòng kẻ phụ giữa hai khuông của đàn piano.',
  ],
  notes: [
    { h: 'Fa ở dòng 4', tag: 'Mốc', p: 'Hai dấu chấm của khóa Fa kẹp đúng dòng 4.' },
    { h: 'Dòng: Sol Si Rê Fa La', tag: 'Phải thuộc', p: 'Năm dòng khóa Fa, từ dưới lên. Khe: La Đô Mi Sol.' },
    { h: 'Khóa Đô chỉ vào Đô giữa', tag: 'Khái niệm', p: 'Chỗ thắt nằm ở dòng nào thì dòng đó là C4.' },
  ],
  ex: [
    { t: 'mc', q: 'Khóa Fa đánh dấu dòng nào là nốt Fa?', o: ['Dòng 4', 'Dòng 2', 'Dòng 3', 'Dòng 1'], a: 0, e: 'Hai dấu chấm của khóa Fa kẹp dòng 4.' },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Rê', 'Si', 'Fa', 'Đô'], a: 0, e: 'Khóa Fa, dòng 3: Sol, Si, Rê, Fa, La.', score: { v: 'D3', clef: 'fa', heads: true } },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Đô', 'La', 'Mi', 'Fa'], a: 0, e: 'Khóa Fa, khe 2: La, Đô, Mi, Sol.', score: { v: 'C3', clef: 'fa', heads: true } },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Đô', 'Si', 'Sol', 'Mi'], a: 0, e: 'Chỗ hai vòng cung của khóa Đô gặp nhau luôn là Đô giữa.', score: { v: 'C4', clef: 'alto', heads: true } },
    { t: 'mc', q: 'Đàn nào thường viết bằng khóa Đô dòng 3?', o: ['Viola', 'Guitar', 'Sáo', 'Trống'], a: 0, e: 'Khóa Đô dòng 3 còn gọi là khóa alto, dùng cho viola.' },
    { t: 'mc', q: 'Vì sao tiếng bass không viết ở khóa Sol?', o: ['Phải thêm quá nhiều dòng kẻ phụ', 'Vì bass không có cao độ', 'Vì khóa Sol chỉ dành cho hát', 'Vì sẽ nghe cao hơn'], a: 0, e: 'Khóa chỉ đổi cách viết cho dễ đọc, không đổi âm nghe được.' },
    { t: 'mc', q: 'Đô giữa trên khuông khóa Fa nằm ở đâu?', o: ['Dòng kẻ phụ thứ nhất phía trên khuông', 'Dòng kẻ phụ phía dưới khuông', 'Dòng 1', 'Khe 3'], a: 0, e: 'Khóa Fa: dòng 5 là La, sát trên là Si, rồi Đô trên dòng kẻ phụ.' },
    { t: 'mc', q: 'Khóa Fa (Bass) dùng cho gì?', o: ['Bass và tay trái piano', 'Giai điệu và giọng nữ cao', 'Trống', 'Chỉ dùng cho guitar'], a: 0, e: 'Khóa Sol cho giai điệu, khóa Fa cho bass và tay trái.' },
    { t: 'mc', q: 'Dòng 1 của khóa Fa là nốt gì?', o: ['Mi', 'Fa', 'Sol', 'La'], a: 2, e: 'Năm dòng khóa Fa: Sol Si Rê Fa La.' },
    { t: 'mc', q: 'Đây là nốt gì (khóa Fa)?', o: ['Mi', 'La', 'Si', 'Đô'], a: 3, e: 'Khe 2 của khóa Fa là Đô 3.', score: { v: 'C3', clef: 'fa', heads: true } },
    { t: 'mc', q: 'Đây là nốt gì (khóa alto)?', o: ['Đô', 'Si', 'Sol', 'Fa'], a: 0, e: 'Khóa Đô dòng 3: dòng giữa là Đô giữa.', score: { v: 'C4', clef: 'alto', heads: true } },
  ],
};

export default unit;
