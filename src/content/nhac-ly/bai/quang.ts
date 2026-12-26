// Quãng: đếm tên nốt giữa hai nốt.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bạn chuyển tông một bài, mọi nốt đều đổi mà ai cũng nhận ra bài đó. Thứ không đổi chính là quãng.',
  src: ['wInt', 'wTrans', 'omt'],
  tu: [
    { t: 'Quãng (interval)', n: 'Khoảng cách về độ cao giữa hai nốt.', dung: 'Gọi bằng con số: đếm tên nốt, tính cả hai đầu.', vd: 'Si lên Rê là quãng 3: Si, Đô, Rê.', loi: 'Không đếm nốt đầu, thành ra thiếu một.', src: ['wInt'] },
    { t: 'Quãng giai điệu và quãng hòa âm', n: 'Giai điệu: hai nốt vang lần lượt. Hòa âm: hai nốt vang cùng lúc.', dung: 'Hát một mình là quãng giai điệu, hai người hát bè là quãng hòa âm.', vd: 'Hai nốt đầu của một câu hát là quãng giai điệu. Ba nốt trong một hợp âm là các quãng hòa âm.', loi: 'Nghĩ là hai loại quãng khác tên. Đô với Mi vẫn là quãng 3, vang kiểu nào cũng vậy.', src: ['wInt'] },
    { t: 'Dịch giọng (transposition)', n: 'Dời mọi nốt lên hoặc xuống cùng một quãng.', dung: 'Đổi tông cho vừa giọng người hát.', vd: 'Đô Mi Sol dời lên 4 nửa cung thành Mi Sol♯ Si.', loi: 'Chỉ dời tên nốt mà quên dấu hóa, nên quãng bị đổi.', src: ['wTrans'] },
  ],
  lecture: [
    { k: 'h', t: 'Quãng là gì?' },
    { k: 'p', t: '**Quãng** là khoảng cách về độ cao giữa hai nốt. Một giai điệu thật ra là một chuỗi quãng nối nhau: lên một chút, nhảy xa, rồi đi xuống.' },
    { k: 'p', t: 'Khi bạn chuyển tông một bài cho vừa giọng, mọi nốt đều đổi nhưng **các quãng giữ nguyên**, nên người nghe vẫn nhận ra bài đó.' },
    {
      k: 'nghe',
      items: [
        { t: 'Câu nhạc ở tông Đô', seq: [60, 60, 67, 67, 69, 69, 67], gap: 0.42 },
        { t: 'Vẫn câu đó, lên tông Mi', seq: [64, 64, 71, 71, 73, 73, 71], gap: 0.42 },
      ],
      note: 'Khác nốt, cùng quãng, nên vẫn là một giai điệu.',
    },
    { k: 'h', t: 'Đếm con số của quãng' },
    { k: 'p', t: 'Đếm **tên nốt** từ nốt dưới lên nốt trên, **tính cả hai đầu**:' },
    { k: 'list', items: [
      'Đô lên Mi: Đô, Rê, Mi là 3 tên, nên là **quãng 3**.',
      'Đô lên Sol: Đô, Rê, Mi, Fa, Sol là 5 tên, nên là **quãng 5**.',
      'Hai nốt cùng độ cao là **quãng 1** (đồng âm).',
    ] },
    {
      k: 'khuong',
      items: [{ t: 'Từ quãng 1 tới quãng 8', s: { v: 'C4+C4=1 C4+D4=2 C4+E4=3 C4+F4=4 C4+G4=5 C4+A4=6 C4+B4=7 C4+C5=8', heads: true } }],
      note: 'Bấm vào từng cặp nốt để nghe.',
    },
    { k: 'nho', kind: 'luu-y', t: 'Phải tính **cả nốt đầu**. Đô lên Rê là quãng 2, không phải quãng 1. Vì vậy cộng hai quãng 3 lại ra quãng 5, không phải quãng 6 (nốt ở giữa bị đếm hai lần).' },
    { k: 'vd', h: 'Dễ hình dung', t: ['Giống đếm tầng nhà: từ tầng 1 lên tầng 3 bạn đi qua 3 tầng, dù chỉ leo 2 cầu thang.'] },
    { k: 'h', t: 'Nhìn nhanh trên khuông' },
    { k: 'p', t: 'Trên khuông không cần đếm tên, chỉ cần nhìn vị trí:' },
    { k: 'list', items: ['**Dòng với dòng**, hoặc khe với khe: quãng **lẻ** (3, 5, 7).', '**Dòng với khe**: quãng **chẵn** (2, 4, 6, 8).'] },
    { k: 'khuong', items: [
      { t: 'Quãng lẻ: 3, 5, 7', s: { v: 'E4+G4=3 E4+B4=5 E4+D5=7', heads: true } },
      { t: 'Quãng chẵn: 2, 4, 6, 8', s: { v: 'E4+F4=2 E4+A4=4 E4+C5=6 E4+E5=8', heads: true } },
    ] },
    {
      k: 'bang',
      head: ['Cách vang', 'Tên', 'Gặp ở đâu'],
      rows: [['Hai nốt nối tiếp', 'quãng giai điệu', 'câu hát'], ['Hai nốt cùng lúc', 'quãng hòa âm', 'hát bè, hợp âm']],
    },
    { k: 'nghe', items: [{ t: 'Quãng 3, nối tiếp', seq: [60, 64], gap: 0.6 }, { t: 'Quãng 3, cùng lúc', seq: [[60, 64]] }] },
    { k: 'nho', t: '**Đếm tên, tính cả hai đầu.** Dấu thăng, giáng chưa làm đổi con số: Đô lên Mi♭ vẫn là quãng 3. Khác nhau ra sao thì học ở bài sau.' },
    { k: 'hoi', q: 'Fa lên Đô là quãng mấy?', o: ['4', '3', '6', '5'], a: 3, e: 'Fa Sol La Si Đô: 5 tên.' },
    { k: 'lam', h: 'Làm thử', steps: ['Lấy câu đầu của “Kìa con bướm vàng” (Đô Rê Mi Đô) và gọi tên từng quãng: lên 2, lên 2, xuống 3.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Quãng rộng hơn quãng tám' },
      { k: 'p', t: 'Quãng vượt quá quãng tám gọi là **quãng ghép**. Trừ đi 7 là ra quãng đơn tương ứng: quãng 9 là quãng 2 cộng một quãng tám, quãng 10 là quãng 3 cộng một quãng tám. Chữ “add9” trong hợp âm Cadd9 chính là quãng 9: nốt Rê ở tầng trên.' },
      {
        k: 'nghe',
        items: [{ t: 'Quãng 2: Đô – Rê', seq: [60, 62, [60, 62]], gap: 0.7 }, { t: 'Quãng 9: Đô – Rê cao', seq: [60, 74, [60, 74]], gap: 0.7 }],
        note: 'Cùng tên nốt, quãng 9 nghe thoáng hơn vì hai nốt xa nhau.',
      },
      { k: 'h', t: 'Quãng và chuyện hát lệch' },
      { k: 'p', t: 'Khi hát không có nhạc đệm, ít ai nhớ đúng độ cao tuyệt đối. Thứ bạn giữ là **quãng** từ nốt này sang nốt kế. Hụt một quãng ở giữa câu thì cả phần sau lệch theo, dù các quãng sau đều đúng.' },
      { k: 'nho', kind: 'luu-y', t: 'Đếm quãng thì đếm **tên nốt**, không đếm phím. Đếm phím là đếm nửa cung, học ở bài sau.' },
    ] },
  ],
  nho: [
    'Con số của quãng = đếm tên nốt, tính cả hai đầu. Dấu hóa không đổi con số.',
    'Dòng với dòng (khe với khe): quãng lẻ. Dòng với khe: quãng chẵn.',
    'Quãng 3 + quãng 3 = quãng 5.',
    'Nối tiếp là quãng giai điệu, cùng lúc là quãng hòa âm.',
  ],
  notes: [
    { h: 'Đếm cả hai đầu', tag: 'Cách làm', p: 'Đô lên Mi: Đô, Rê, Mi là quãng 3.' },
    { h: 'Dòng với dòng là lẻ', tag: 'Mẹo', p: 'Dòng với khe là chẵn.' },
    { h: 'Quãng giữ nguyên khi đổi tông', tag: 'Vì sao học', p: 'Nhờ vậy bài hát vẫn nhận ra được.' },
  ],
  ex: [
    { t: 'mc', q: 'Rê lên La là quãng mấy?', o: ['5', '4', '6', '3'], a: 0, e: 'Rê, Mi, Fa, Sol, La: 5 tên.' },
    { t: 'mc', q: 'Mi lên Sol là quãng mấy?', o: ['3', '2', '4', '5'], a: 0, e: 'Mi, Fa, Sol: 3 tên.' },
    { t: 'mc', q: 'Quãng này là quãng mấy?', o: ['4', '3', '5', '6'], a: 0, e: 'Sol, La, Si, Đô: 4 tên. Nốt dưới ở dòng, nốt trên ở khe nên là quãng chẵn.', score: { v: 'G4+C5', heads: true } },
    { t: 'mc', q: 'Quãng này là quãng mấy?', o: ['3', '2', '4', '5'], a: 0, e: 'Fa, Sol, La. Khe với khe kế bên là quãng 3.', score: { v: 'F4+A4', heads: true } },
    { t: 'mc', q: 'Hai nốt cùng nằm trên dòng thì quãng của chúng là?', o: ['Số lẻ', 'Số chẵn', 'Luôn là quãng 3', 'Không biết được'], a: 0, e: 'Dòng với dòng: 3, 5, 7.' },
    { t: 'mc', q: 'Chồng hai quãng 3 lên nhau được quãng mấy?', o: ['5', '6', '4', '7'], a: 0, e: 'Đô Mi rồi Mi Sol: từ Đô tới Sol là quãng 5.' },
    { t: 'mc', q: 'Chuyển tông một bài lên cao hơn thì cái gì giữ nguyên?', o: ['Các quãng giữa những nốt', 'Tên các nốt', 'Tần số các nốt', 'Không có gì'], a: 0, e: 'Mọi nốt cùng dời một khoảng nên quãng không đổi.' },
    { t: 'mc', q: 'La lên Fa (đi lên) là quãng mấy?', o: ['5', '7', '4', '6'], a: 3, e: 'La Si Đô Rê Mi Fa: 6 tên.' },
    { t: 'mc', q: 'Quãng 9 là gì?', o: ['Chín nửa cung', 'Quãng 2 cộng một quãng tám', 'Quãng 3 cộng một quãng tám', 'Ba quãng 3'], a: 1, e: 'Trừ 7 ra quãng đơn: 9 − 7 = 2.' },
    { t: 'mc', q: 'Đô lên Mi♭ là quãng mấy?', o: ['2', '4', '2 rưỡi', '3'], a: 3, e: 'Đô, Rê, Mi: ba tên. Dấu giáng không đổi con số.' },
  ],
};

export default unit;
