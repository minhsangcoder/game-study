// Hóa biểu, vòng quãng 5, dịch giọng.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Nhìn mấy dấu ở đầu khuông là biết bài giọng gì, không cần nghe. Có hai mẹo, một cho thăng, một cho giáng.',
  src: ['wKey', 'wCof', 'wTrans', 'wMod', 'hac'],
  tu: [
    { t: 'Vòng quãng 5 (circle of fifths)', n: 'Mười hai giọng xếp thành vòng tròn, mỗi bước là một quãng 5 đúng.', dung: 'Theo chiều kim đồng hồ thêm một thăng, ngược lại thêm một giáng.', vd: 'Vòng hợp âm của “I Will Survive” và “Autumn Leaves” đi theo vòng này.', loi: 'Học thuộc cả vòng trước khi hiểu. Chỉ cần nhớ mỗi bước là quãng 5 rồi tự đếm.', src: ['wCof'] },
    { t: 'Chuyển giọng (modulation)', n: 'Bài đang ở giọng này thì sang giọng khác.', dung: 'Nâng nửa cung hoặc một cung ở điệp khúc cuối để bài bùng lên.', vd: '“Dynamite” của BTS lên giọng ở đoạn cuối.', loi: 'Lẫn với dịch giọng. Dịch giọng là đổi cả bài từ đầu.', src: ['wMod'] },
    { t: 'Dịch giọng (transpose)', n: 'Đổi cả bài lên hoặc xuống cùng một khoảng cho vừa tông.', dung: 'Karaoke bấm +2 là lên 2 nửa cung.', vd: 'Vòng C G Am F lên 2 nửa cung thành D A Bm G.', loi: 'Chỉ đổi hợp âm mà giữ nguyên giai điệu.', src: ['wTrans'] },
  ],
  lecture: [
    { k: 'h', t: 'Ghi một lần cho cả bài' },
    { k: 'p', t: 'Bài ở giọng Sol trưởng thì mọi nốt Fa đều là Fa♯. Thay vì ghi dấu ♯ trước từng nốt, người ta ghi **một lần ở đầu khuông**, ngay sau khóa nhạc. Nhóm dấu đó là **hóa biểu**.' },
    { k: 'p', t: 'Hóa biểu có hiệu lực cho **cả bài** và cho **mọi quãng tám** của nốt đó.' },
    {
      k: 'khuong',
      items: [
        { t: 'Dấu ghi từng nốt', s: { v: 'G4 B4 D5 F#5 | G5 F#5 D5 B4 |', time: '4/4' } },
        { t: 'Dùng hóa biểu', s: { v: 'G4 B4 D5 F#5 | G5 F#5 D5 B4 |', time: '4/4', key: 1 } },
      ],
      note: 'Hai cách viết, nghe hoàn toàn giống nhau.',
    },
    { k: 'h', t: 'Thứ tự các dấu' },
    { k: 'p', t: 'Dấu trong hóa biểu luôn xuất hiện theo thứ tự cố định, không bao giờ lộn xộn:' },
    { k: 'list', items: ['**Dấu thăng**: Fa, Đô, Sol, Rê, La, Mi, Si.', '**Dấu giáng**: Si, Mi, La, Rê, Sol, Đô, Fa. Đúng là thứ tự thăng đọc ngược lại.'] },
    { k: 'p', t: 'Có 1 dấu thăng thì chắc chắn là Fa♯. Có 2 dấu thì là Fa♯ và Đô♯.' },
    { k: 'khuong', items: [
      { t: '4 dấu thăng: Mi trưởng', s: { v: 'E4 F#4 G#4 A4 B4 C#5 D#5 E5', heads: true, key: 4, bpm: 130 } },
      { t: '3 dấu giáng: Mi♭ trưởng', s: { v: 'Eb4 F4 G4 Ab4 Bb4 C5 D5 Eb5', heads: true, key: -3, bpm: 130 } },
    ] },
    { k: 'h', t: 'Từ hóa biểu ra tên giọng' },
    { k: 'list', items: [
      '**Dấu thăng**: lấy dấu thăng **cuối cùng**, lên **nửa cung** là chủ âm trưởng. Ví dụ Fa♯, Đô♯: dấu cuối là Đô♯, lên nửa cung là **Rê trưởng**.',
      '**Dấu giáng**: dấu giáng **áp chót** chính là chủ âm trưởng. Ví dụ Si♭, Mi♭: áp chót là Si♭, vậy là **Si♭ trưởng**.',
      '**Không có dấu**: Đô trưởng. **Một dấu giáng**: Fa trưởng, phải học thuộc.',
      'Rồi kiểm tra nốt kết: nếu bài kết thấp hơn 3 nửa cung, đó là giọng **thứ** song song.',
    ] },
    {
      k: 'bang',
      head: ['Số dấu', 'Giọng trưởng (thứ), dấu thăng', 'Giọng trưởng (thứ), dấu giáng'],
      rows: [
        ['0', 'C (Am)', 'C (Am)'],
        ['1', 'G (Em)', 'F (Dm)'],
        ['2', 'D (Bm)', 'B♭ (Gm)'],
        ['3', 'A (F♯m)', 'E♭ (Cm)'],
        ['4', 'E (C♯m)', 'A♭ (Fm)'],
        ['5', 'B (G♯m)', 'D♭ (B♭m)'],
        ['6', 'F♯ (D♯m)', 'G♭ (E♭m)'],
      ],
    },
    { k: 'nho', t: 'Thăng: **dấu cuối, lên nửa cung**. Giáng: **dấu áp chót**.' },
    { k: 'h', t: 'Vòng quãng 5' },
    { k: 'p', t: 'Nhìn cột dấu thăng: C, G, D, A, E, B. Mỗi giọng cao hơn giọng trước **một quãng 5 đúng** và thêm đúng **một dấu thăng**. Đi ngược lại từ C: F, B♭, E♭, A♭... mỗi bước thêm một dấu giáng. Xếp thành hình tròn, ta có **vòng quãng 5**.' },
    { k: 'p', t: 'Hai giọng nằm cạnh nhau trên vòng chỉ khác nhau **một nốt**, nên chuyển qua lại rất mượt.' },
    { k: 'vd', h: 'Dễ hình dung', t: ['Như bản đồ các nhà hàng xóm: nhà sát vách thì đồ đạc gần giống hệt, nhà ở đầu kia vòng tròn thì khác gần hết.'] },
    { k: 'nho', kind: 'luu-y', t: 'Hóa biểu khác **dấu hóa bất thường** (chương Khuông nhạc): hóa biểu ở đầu khuông, hiệu lực cả bài; dấu bất thường ở giữa bài, chỉ tới hết ô nhịp. Gặp nốt có dấu ♮ là đang tạm bỏ hóa biểu ở ô đó.' },
    { k: 'h', t: 'Dịch giọng cho vừa tông' },
    { k: 'p', t: 'Chuyển bài sang giọng khác gọi là **dịch giọng** (transpose). Mọi nốt và hợp âm cùng dời một khoảng. Karaoke ghi “+2” là lên 2 nửa cung: bài giọng C thành D, hợp âm C G Am F thành D A Bm G.' },
    {
      k: 'hoi',
      q: 'Hóa biểu có ba dấu thăng Fa♯, Đô♯, Sol♯. Giọng trưởng nào?',
      o: ['Rê trưởng', 'Mi trưởng', 'La trưởng', 'Sol trưởng'],
      a: 2,
      e: 'Dấu cuối là Sol♯, lên nửa cung là La.',
    },
    { k: 'lam', h: 'Làm thử', steps: ['Lấy một bài bạn hay hát, xem tông ghi trên web hợp âm, rồi thử nói ra: giọng đó có mấy dấu, là những dấu gì?', 'Tra bảng để kiểm tra.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Bấm thử vòng quãng 5' },
      { k: 'lab', id: 'vong-quang-5' },
      { k: 'list', items: [
        'Hai giọng cạnh nhau chỉ khác **một nốt**.',
        'Ba ô liền nhau, ví dụ F, C, G, chính là IV, I, V của giọng ở giữa.',
        'Giọng thứ ở vòng trong dùng chung hóa biểu với giọng trưởng bên ngoài.',
      ] },
      { k: 'h', t: 'Nâng tông trong bài Việt' },
      { k: 'list', items: [
        '**Hơn cả yêu**: Sol trưởng lên La trưởng, tức một cung.',
        '**Đi về nhà**: Fa trưởng lên Sol trưởng, một cung.',
        '**Em gái mưa**, **Waiting for you**: lên nửa cung ở đoạn cuối.',
      ] },
      {
        k: 'nghe',
        items: [
          { t: 'Sol trưởng, rồi thẳng lên La trưởng', seq: [[55, 59, 62], [57, 60, 64], [54, 57, 62], [57, 61, 64], [57, 61, 64]], gap: 0.8 },
          { t: 'Có hợp âm E7 dẫn đường', seq: [[55, 59, 62], [57, 60, 64], [56, 59, 62, 64], [57, 61, 64], [57, 61, 64]], gap: 0.8 },
        ],
        note: 'Nút sau chèn hợp âm át của giọng mới, nghe được dẫn sang chứ không bị ném sang.',
      },
      { k: 'p', t: 'Tông và hợp âm ghi theo sheet phổ biến trên Hợp Âm Chuẩn. Bản thu gốc có thể khác tông, và người soạn sheet cũng có thể ghi khác nhau.' },
      { k: 'nho', kind: 'luu-y', t: 'Nâng tông xong mà ca sĩ với không tới thì vô ích. Thử hát nốt cao nhất ở tông mới trước khi quyết định.' },
    ] },
  ],
  nho: [
    'Thứ tự thăng: **F C G D A E B**. Giáng: **B E A D G C F**.',
    'Thăng: dấu cuối + nửa cung = chủ âm trưởng. Giáng: dấu áp chót = chủ âm trưởng. Một giáng là F.',
    'Thứ song song: thấp hơn 3 nửa cung.',
    '**Vòng quãng 5**: lên quãng 5 thêm một thăng, xuống quãng 5 thêm một giáng. Hai giọng kề nhau khác một nốt.',
  ],
  notes: [
    { h: 'Thăng: dấu cuối lên nửa cung', tag: 'Mẹo', p: 'Fa♯, Đô♯: dấu cuối Đô♯, vậy là Rê trưởng.' },
    { h: 'Giáng: dấu áp chót', tag: 'Mẹo', p: 'Si♭, Mi♭: áp chót Si♭, vậy là Si♭ trưởng. Một giáng là Fa.' },
    { h: 'Thứ tự thăng', tag: 'Phải thuộc', p: 'Fa Đô Sol Rê La Mi Si. Giáng thì đọc ngược lại.' },
  ],
  ex: [
    { t: 'mc', q: 'Hóa biểu này là giọng trưởng nào?', o: ['Rê trưởng', 'Sol trưởng', 'La trưởng', 'Si♭ trưởng'], a: 0, e: 'Hai dấu thăng Fa♯, Đô♯. Dấu cuối Đô♯, lên nửa cung là Rê.', score: { v: 'D4 F#4 A4', heads: true, key: 2 } },
    { t: 'mc', q: 'Hóa biểu này là giọng trưởng nào?', o: ['Fa trưởng', 'Si♭ trưởng', 'Sol trưởng', 'Đô trưởng'], a: 0, e: 'Một dấu giáng (Si♭) là Fa trưởng, trường hợp phải thuộc.', score: { v: 'F4 A4 C5', heads: true, key: -1 } },
    { t: 'mc', q: 'Hóa biểu này là giọng trưởng nào?', o: ['Mi♭ trưởng', 'La♭ trưởng', 'Si♭ trưởng', 'La trưởng'], a: 0, e: 'Ba dấu giáng Si♭, Mi♭, La♭. Áp chót là Mi♭.', score: { v: 'Eb4 G4 Bb4', heads: true, key: -3 } },
    { t: 'mc', q: 'Hóa biểu có 1 dấu thăng, bài kết ở nốt Mi. Giọng gì?', o: ['Mi thứ', 'Mi trưởng', 'Sol trưởng', 'Si thứ'], a: 0, e: 'Một thăng là Sol trưởng hoặc Mi thứ. Kết ở Mi nên là Mi thứ.' },
    { t: 'mc', q: 'Dấu thăng đầu tiên trong hóa biểu luôn là gì?', o: ['Fa♯', 'Đô♯', 'Sol♯', 'Si♯'], a: 0, e: 'Thứ tự: Fa Đô Sol Rê La Mi Si.' },
    { t: 'mc', q: 'Từ Đô trưởng đi lên một quãng 5 trên vòng quãng 5 là giọng nào?', o: ['Sol trưởng', 'Fa trưởng', 'La trưởng', 'Mi trưởng'], a: 0, e: 'Đô lên quãng 5 là Sol, thêm một dấu thăng.' },
    { t: 'mc', q: 'Bài giọng C, bấm +2 trên karaoke thì sang giọng nào?', o: ['D', 'E', 'B♭', 'C♯'], a: 0, e: 'Lên 2 nửa cung: C, C♯, D.' },
    { t: 'mc', q: 'Đi theo chiều kim đồng hồ trên vòng quãng 5, mỗi bước thì sao?', o: ['Lên một quãng 5 đúng và thêm một dấu thăng', 'Lên một quãng 4 và thêm một dấu giáng', 'Lên nửa cung', 'Bớt một dấu thăng'], a: 0, e: 'Chiều kim đồng hồ: thêm thăng. Ngược chiều: thêm giáng.' },
    { t: 'mc', q: 'Thứ tự dấu thăng bắt đầu bằng những nốt nào?', o: ['F♯ C♯ G♯', 'B♭ E♭ A♭', 'C♯ F♯ G♯', 'G♯ D♯ A♯'], a: 0, e: 'F♯ C♯ G♯ D♯ A♯ E♯ B♯. Dấu giáng thì ngược lại: B♭ E♭ A♭…' },
    { t: 'mc', q: 'Ba ô liền nhau F – C – G là gì của giọng Đô trưởng?', o: ['IV – I – V', 'I – IV – V', 'ii – V – I', 'vi – IV – I'], a: 0, e: 'Ô ở giữa là chủ âm, hai bên là hạ át và át.' },
    { t: 'mc', q: 'Bài đang ở Sol trưởng, đoạn cuối lên La trưởng. Gọi là gì?', o: ['Dịch giọng xuống nửa cung', 'Đảo phách', 'Chuyển giọng lên một cung', 'Đổi nhịp'], a: 2, e: 'Sol lên La là 2 nửa cung, đổi giữa bài là chuyển giọng.' },
  ],
};

export default unit;
