// Gam thứ, ba dạng gam thứ, giọng song song và cùng tên.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Cùng bảy phím trắng, kết ở Đô thì nghe sáng, kết ở La thì nghe trầm. Không đổi nốt nào, chỉ đổi nhà.',
  src: ['wMin', 'wRelKey', 'hac'],
  tu: [
    { t: 'Giọng song song (relative key)', n: 'Giọng trưởng và giọng thứ dùng chung bộ nốt, khác chủ âm.', dung: 'Từ trưởng đi xuống 3 nửa cung là ra thứ song song.', vd: 'Đô trưởng và La thứ. Sol trưởng và Mi thứ.', loi: 'Lẫn với giọng cùng tên. Tiếng Anh “parallel key” là **cùng tên**, không phải song song.', src: ['wRelKey'] },
    { t: 'Giọng cùng tên (parallel key)', n: 'Giọng trưởng và giọng thứ có cùng chủ âm, khác bộ nốt.', dung: 'Mượn hợp âm của giọng thứ cùng tên để đổi màu.', vd: 'Đô trưởng và Đô thứ.', loi: 'Dịch “parallel” thành “song song” rồi tìm sai giọng.', src: ['wRelKey'] },
    { t: 'Thứ hòa thanh (harmonic minor)', n: 'Gam thứ tự nhiên có bậc 7 nâng nửa cung.', dung: 'Dùng khi muốn kéo về chủ âm mạnh hơn, đi với hợp âm E hoặc E7 ở giọng La thứ.', vd: 'Bài “Go Down Moses” dùng gam này.', loi: 'Nâng bậc 7 trong mọi nốt của bài. Nhiều bài chỉ nâng ở câu kết.', src: ['wMin'] },
    { t: 'Thứ giai điệu (melodic minor)', n: 'Gam thứ nâng cả bậc 6 và 7 khi đi lên, đi xuống thì như thứ tự nhiên.', dung: 'Giúp giai điệu đi lên mượt, không bị khoảng hở 3 nửa cung.', vd: '“Sorry Seems to Be the Hardest Word” của Elton John có dùng.', loi: 'Nâng cả lúc đi xuống khi bài không ghi vậy.', src: ['wMin'] },
  ],
  lecture: [
    { k: 'h', t: 'Công thức gam thứ tự nhiên' },
    { k: 'p', t: 'Gam thứ cũng có 7 nốt nhưng theo công thức khác:' },
    { k: 'p', t: '**Cung – Nửa – Cung – Cung – Nửa – Cung – Cung**' },
    { k: 'p', t: 'Bắt đầu từ **La**, công thức này lại rơi đúng vào toàn phím trắng: La Si Đô Rê Mi Fa Sol La.' },
    { k: 'khuong', items: [{ t: 'La thứ tự nhiên', s: { v: 'A3 B3 C4 D4 E4 F4 G4 A4', heads: true, names: true, bpm: 130 } }] },
    {
      k: 'nghe',
      items: [{ t: 'Đô trưởng', seq: [60, 62, 64, 65, 67, 69, 71, 72], gap: 0.4 }, { t: 'Đô thứ', seq: [60, 62, 63, 65, 67, 68, 70, 72], gap: 0.4 }],
      note: 'Cùng chủ âm Đô. Gam thứ hạ bậc 3, 6, 7 xuống nửa cung.',
    },
    { k: 'nho', t: 'So với gam trưởng cùng chủ âm, gam thứ tự nhiên **hạ bậc 3, 6, 7**. Quan trọng nhất là **bậc 3**: nó quyết định nghe sáng hay tối.' },
    { k: 'nho', kind: 'luu-y', t: '“Trưởng vui, thứ buồn” chỉ là khuynh hướng. Tempo, nhịp, lời hát cũng quyết định cảm xúc. Rất nhiều bài nhạc nhảy sôi động viết ở giọng thứ.' },
    { k: 'h', t: 'Giọng song song' },
    { k: 'p', t: '**Đô trưởng** và **La thứ** dùng chung đúng 7 nốt, chỉ khác chủ âm. Hai giọng như vậy là **hai giọng song song**.' },
    { k: 'p', t: 'Từ giọng trưởng, tìm giọng thứ song song bằng cách **đi xuống 3 nửa cung** (quãng 3 thứ): Đô xuống La, Sol xuống Mi, Fa xuống Rê.' },
    {
      k: 'bang',
      head: ['Giọng trưởng', 'Thứ song song', 'Dấu hóa chung'],
      rows: [
        ['Đô (C)', 'La thứ (Am)', 'không có'],
        ['Sol (G)', 'Mi thứ (Em)', 'Fa♯'],
        ['Rê (D)', 'Si thứ (Bm)', 'Fa♯, Đô♯'],
        ['Fa (F)', 'Rê thứ (Dm)', 'Si♭'],
        ['Si♭ (Bb)', 'Sol thứ (Gm)', 'Si♭, Mi♭'],
      ],
    },
    { k: 'vd', h: 'Dễ hình dung', t: ['Hai anh em ở chung một căn nhà, dùng chung đồ đạc, nhưng mỗi người coi một phòng là phòng của mình.'] },
    { k: 'h', t: 'Phân biệt hai giọng song song' },
    { k: 'p', t: 'Giọng **cùng tên** thì khác: Đô trưởng và Đô thứ cùng chủ âm nhưng khác bộ nốt.' },
    { k: 'p', t: 'Vậy bài có 7 nốt trắng là Đô trưởng hay La thứ? Nhìn **nốt kết bài** và **hợp âm kết bài**: về Đô (C) là Đô trưởng, về La (Am) là La thứ.' },
    { k: 'h', t: 'Ba dạng gam thứ' },
    { k: 'p', t: 'Gam thứ tự nhiên có bậc 7 cách chủ âm **một cung**, nên lực “kéo về nhà” yếu. Người ta chỉnh lại:' },
    { k: 'list', items: [
      '**Thứ hòa thanh**: nâng **bậc 7**. La thứ có **Sol♯**. Giữa bậc 6 và 7 hở ra 3 nửa cung, nghe rất đặc trưng.',
      '**Thứ giai điệu**: đi lên nâng **bậc 6 và 7** (Fa♯, Sol♯), đi xuống trở lại như thứ tự nhiên.',
    ] },
    { k: 'khuong', items: [
      { t: 'Tự nhiên', s: { v: 'A3 B3 C4 D4 E4 F4 G4 A4', heads: true, names: true, bpm: 130 } },
      { t: 'Hòa thanh', s: { v: 'A3 B3 C4 D4 E4 F4 G#4 A4', heads: true, names: true, bpm: 130 } },
      { t: 'Giai điệu (đi lên)', s: { v: 'A3 B3 C4 D4 E4 F#4 G#4 A4', heads: true, names: true, bpm: 130 } },
    ] },
    { k: 'p', t: 'Trong nhạc trẻ, dấu hiệu của thứ hòa thanh là hợp âm **E hoặc E7** trong bài La thứ. Nốt Sol♯ của nó chính là bậc 7 được nâng.' },
    {
      k: 'hoi',
      q: 'Giọng thứ song song của Rê trưởng là gì?',
      o: ['Si thứ', 'Rê thứ', 'La thứ', 'Fa♯ thứ'],
      a: 0,
      e: 'Rê đi xuống 3 nửa cung là Si.',
    },
    { k: 'lam', h: 'Làm thử', steps: ['Hát “Kìa con bướm vàng” bình thường: Đô Rê Mi Đô.', 'Rồi hạ Mi xuống Mi♭: Đô Rê Mi♭ Đô.', 'Chỉ một nốt đổi mà bài đã sang màu khác.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Giọng của vài bài Việt' },
      {
        k: 'bang',
        head: ['Giọng', 'Bài', 'Ghi chú'],
        rows: [
          ['La thứ', 'Bạc phận, Lạc trôi, Waiting for you', 'song song với Đô trưởng'],
          ['Đô trưởng', 'Nơi này có anh, Ngày đầu tiên', 'cùng bảy nốt trắng với La thứ'],
          ['Đô thứ', 'See tình', 'cùng tên với Đô trưởng, có ba dấu giáng'],
          ['Sol trưởng', 'Hơn cả yêu, Em gái mưa', 'song song với Mi thứ'],
        ],
        play: [
          [[57, 60, 64], 57, 59, 60, 62, 64, 65, 67, 69],
          [[60, 64, 67], 60, 62, 64, 65, 67, 69, 71, 72],
          [[60, 63, 67], 60, 62, 63, 65, 67, 68, 70, 72],
          [[55, 59, 62], 55, 57, 59, 60, 62, 64, 66, 67],
        ],
      },
      { k: 'p', t: 'Nút nghe chỉ phát hợp âm chủ và gam, không phát bài hát. Tông và hợp âm ghi theo sheet phổ biến trên Hợp Âm Chuẩn. Bản thu gốc có thể khác tông, và người soạn sheet cũng có thể ghi khác nhau.' },
      { k: 'h', t: 'Vì sao tông trên mạng hay lệch với bản thu?' },
      { k: 'p', t: 'Sheet guitar thường ghi thế bấm dễ (thế Đô, thế La thứ) rồi kẹp capo cho lên đúng tông. Ca sĩ hát live cũng hay hạ tông. Muốn chắc, bật bản gốc, dò trên đàn nốt nghe yên nhất ở cuối điệp khúc: đó là chủ âm.' },
      { k: 'nho', kind: 'luu-y', t: 'Bài giọng thứ vẫn có thể vui: “See tình” là một ví dụ.' },
    ] },
  ],
  nho: [
    'Công thức tự nhiên: 1 ½ 1 1 ½ 1 1.',
    'Song song: cùng bộ nốt, thứ thấp hơn trưởng 3 nửa cung (C và Am). Cùng tên: cùng chủ âm (C và Cm).',
    'Phân biệt trưởng hay thứ song song: nhìn nốt và hợp âm kết.',
  ],
  notes: [
    { h: 'Xuống 3 nửa cung', tag: 'Cách làm', p: 'Từ giọng trưởng ra giọng thứ song song: C ra Am, G ra Em.' },
    { h: 'Hạ bậc 3, 6, 7', tag: 'Công thức', p: 'Từ gam trưởng ra gam thứ tự nhiên cùng chủ âm.' },
    { h: 'Relative và parallel', tag: 'Hay nhầm', p: 'Relative là song song (chung nốt), parallel là cùng tên (chung chủ âm).' },
  ],
  ex: [
    { t: 'mc', q: 'Giọng thứ song song của Đô trưởng là?', o: ['La thứ', 'Đô thứ', 'Mi thứ', 'Rê thứ'], a: 0, e: 'Đi xuống 3 nửa cung từ Đô là La.' },
    { t: 'mc', q: 'Giọng thứ song song của Sol trưởng là?', o: ['Mi thứ', 'Sol thứ', 'Si thứ', 'La thứ'], a: 0, e: 'Sol xuống 3 nửa cung là Mi, cùng có Fa♯.' },
    { t: 'mc', q: 'So với Đô trưởng, Đô thứ tự nhiên hạ những bậc nào?', o: ['3, 6, 7', '2, 5', '4, 5', 'Tất cả'], a: 0, e: 'Mi, La, Si thành Mi♭, La♭, Si♭.' },
    { t: 'mc', q: 'Nghe gam này. Trưởng hay thứ?', o: ['Thứ', 'Trưởng'], a: 0, e: 'Rê thứ tự nhiên: Rê Mi Fa Sol La Si♭ Đô Rê.', play: [62, 64, 65, 67, 69, 70, 72, 74], gap: 0.4 },
    { t: 'mc', q: 'Nghe gam này. Trưởng hay thứ?', o: ['Trưởng', 'Thứ'], a: 0, e: 'Fa trưởng: Fa Sol La Si♭ Đô Rê Mi Fa.', play: [65, 67, 69, 70, 72, 74, 76, 77], gap: 0.4 },
    { t: 'mc', q: 'La thứ hòa thanh nâng nốt nào?', o: ['Sol thành Sol♯', 'Fa thành Fa♯', 'Đô thành Đô♯', 'Rê thành Rê♯'], a: 0, e: 'Nâng bậc 7 để có lực kéo về La.' },
    { t: 'mc', q: 'Bài chỉ dùng phím trắng, câu cuối và hợp âm cuối đều về La thứ (Am). Bài ở giọng nào?', o: ['La thứ', 'Đô trưởng', 'La trưởng', 'Không xác định được'], a: 0, e: 'Hai giọng song song phân biệt bằng nơi bài “về nhà”.' },
    { t: 'mc', q: 'Dorian là gì?', o: ['Âm giai thứ có bậc 6 nâng lên', 'Âm giai trưởng có bậc 4 nâng lên', 'Âm giai thứ có bậc 2 hạ xuống', 'Âm giai trưởng có bậc 7 hạ xuống'], a: 0, e: 'Dorian buồn nhưng “cool”: funk, house, lo-fi. Bậc 4 nâng là Lydian.' },
    { t: 'dan', q: 'Bấm chủ âm của giọng thứ song song với Rê trưởng.', from: 60, to: 71, a: [11], e: 'Rê trưởng và Si thứ dùng chung hai dấu thăng.' },
    { t: 'mc', q: '“Parallel key” của Đô trưởng là giọng nào?', o: ['La thứ', 'Sol trưởng', 'Đô thứ', 'Fa trưởng'], a: 2, e: 'Parallel là cùng tên. Song song là relative: La thứ.' },
  ],
};

export default unit;
