// Gam trưởng: công thức và cách dựng từ nốt bất kỳ.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Đàn có 12 nốt mỗi quãng tám, sao bài hát chỉ dùng chừng 7 nốt mà không lạc? Vì 7 nốt đó được chọn theo một công thức.',
  src: ['wMaj', 'omt', 'wKey'],
  tu: [
    { t: 'Gam, âm giai (scale)', n: 'Các nốt của bài xếp theo thứ tự từ thấp lên cao.', dung: 'Chọn gam trước, viết giai điệu sau: ít lạc nốt hơn hẳn.', vd: 'Gam Đô trưởng là bảy phím trắng từ Đô tới Si.', loi: 'Nghĩ giai điệu phải chạy đúng thứ tự gam. Gam là bộ nốt, xếp thế nào tùy bạn.', src: ['wMaj'] },
    { t: 'Chủ âm (tonic)', n: 'Nốt đầu của gam, chỗ bài nghe “về tới nhà”.', dung: 'Nghe nốt cuối bài để đoán giọng.', vd: 'Bài giọng Sol trưởng thường kết ở nốt Sol.', loi: 'Lấy nốt đầu tiên của bài làm chủ âm. Nhiều bài mở đầu bằng nốt khác.', src: ['wMaj'] },
    { t: 'Giọng, tông (key)', n: 'Bài đang lấy nốt nào làm nhà và dùng gam nào.', dung: '“Bài này tông gì?” là hỏi chủ âm và trưởng hay thứ.', vd: '“Someone Like You” của Adele ở giọng La trưởng.', loi: 'Lẫn tông với độ cao của giọng hát. Hai người hát cùng tông vẫn có thể cách nhau một quãng tám.', src: ['wKey', 'wIV'] },
  ],
  lecture: [
    { k: 'h', t: 'Gam là bộ nốt của bài hát' },
    { k: 'p', t: 'Đàn có 12 nốt trong mỗi quãng tám, nhưng một bài hát thường chỉ dùng khoảng **7 nốt** hợp với nhau. Bộ nốt đó xếp theo thứ tự từ thấp lên cao gọi là **gam** (hay âm giai).' },
    { k: 'p', t: 'Nốt bắt đầu gam gọi là **chủ âm**, là “nhà” của bài. Câu cuối bài thường về chủ âm nên nghe trọn vẹn. Bài dùng gam Đô trưởng thì nói bài đó ở **giọng Đô trưởng**, hoặc **tông C**.' },
    {
      k: 'nghe',
      items: [{ t: 'Câu chưa về nhà', seq: [60, 64, 67, 65, 64, 62], gap: 0.45 }, { t: 'Câu đã về nhà', seq: [60, 64, 67, 65, 62, 60], gap: 0.45 }],
      note: 'Câu đầu dừng ở Rê, nghe như còn dang dở. Câu sau dừng ở Đô, nghe như đã xong.',
    },
    { k: 'vd', h: 'Dễ hình dung', t: ['Gam như bảng màu của một bức tranh. Họa sĩ có thể có 12 màu, nhưng mỗi bức chỉ chọn 7 màu hợp nhau.'] },
    { k: 'h', t: 'Công thức gam trưởng' },
    { k: 'p', t: 'Gam trưởng nào cũng theo đúng một công thức khoảng cách:' },
    { k: 'p', t: '**Cung – Cung – Nửa – Cung – Cung – Cung – Nửa**' },
    { k: 'p', t: 'Bắt đầu từ Đô, công thức này rơi đúng vào toàn bộ phím trắng, vì Mi – Fa và Si – Đô sẵn là nửa cung.' },
    { k: 'dan', from: 60, to: 72, hl: [60, 62, 64, 65, 67, 69, 71, 72], note: 'Gam Đô trưởng.' },
    {
      k: 'khuong',
      items: [{ t: 'Gam Đô trưởng đi lên', s: { v: 'C4=1 D4=2 E4=3 F4=4 G4=5 A4=6 B4=7 C5=1', heads: true, bpm: 130 } }],
      note: 'Các con số là thứ tự nốt trong gam, gọi là bậc. Nửa cung nằm giữa bậc 3 và 4, bậc 7 và 1.',
    },
    { k: 'nho', t: 'Công thức đọc nhanh: **1 1 ½ 1 1 1 ½**. Hoặc chỉ nhớ: nửa cung ở **3-4** và **7-8**.' },
    { k: 'h', t: 'Dựng gam từ nốt khác' },
    { k: 'p', t: 'Bắt đầu từ nốt khác, phải thêm dấu hóa để giữ đúng công thức. Thử với **Sol trưởng**:' },
    { k: 'list', items: [
      'Sol, La (cung), Si (cung), Đô (nửa cung), Rê (cung), Mi (cung): tới đây đều đúng.',
      'Bậc 7 phải cách Mi **một cung**. Mi lên Fa chỉ có nửa cung, nên phải nâng thành **Fa♯**.',
      'Fa♯ lên Sol là nửa cung, đúng công thức.',
    ] },
    {
      k: 'khuong',
      items: [
        { t: 'Sol trưởng', s: { v: 'G4 A4 B4 C5 D5 E5 F#5 G5', heads: true, names: true, bpm: 130 } },
        { t: 'Fa trưởng', s: { v: 'F4 G4 A4 Bb4 C5 D5 E5 F5', heads: true, names: true, bpm: 130 } },
      ],
      note: 'Sol trưởng cần một dấu thăng. Fa trưởng cần một dấu giáng.',
    },
    { k: 'nho', kind: 'luu-y', t: 'Mỗi gam phải có **đủ bảy tên nốt, mỗi tên một lần**. Vì vậy Fa trưởng viết Si♭ chứ không viết La♯, dù cùng một phím. Viết La♯ thì gam có hai nốt La mà không có Si.' },
    {
      k: 'bang',
      head: ['Gam trưởng', 'Các nốt'],
      rows: [
        ['Đô (C)', 'C D E F G A B'],
        ['Sol (G)', 'G A B C D E F♯'],
        ['Rê (D)', 'D E F♯ G A B C♯'],
        ['Fa (F)', 'F G A B♭ C D E'],
        ['Si♭ (Bb)', 'B♭ C D E♭ F G A'],
      ],
      play: [
        [60, 62, 64, 65, 67, 69, 71, 72],
        [55, 57, 59, 60, 62, 64, 66, 67],
        [62, 64, 66, 67, 69, 71, 73, 74],
        [53, 55, 57, 58, 60, 62, 64, 65],
        [58, 60, 62, 63, 65, 67, 69, 70],
      ],
    },
    {
      k: 'hoi',
      q: 'Từ bậc 3 lên bậc 4 của gam trưởng là bao nhiêu?',
      o: ['Một cung', 'Cung rưỡi', 'Tùy gam', 'Nửa cung'],
      a: 3,
      e: 'Gam trưởng nào cũng có nửa cung ở 3-4 và 7-8.',
    },
    { k: 'lam', h: 'Làm thử', steps: ['Tự dựng gam **La trưởng** ra giấy theo công thức.', 'Đáp án: La Si Đô♯ Rê Mi Fa♯ Sol♯.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Cách kiểm tra gam vừa dựng' },
      {
        k: 'list',
        items: [
          'Viết bảy tên nốt liên tiếp từ chủ âm, chưa ghi dấu.',
          'Đếm nửa cung giữa từng cặp, so với 2 2 1 2 2 2 1.',
          'Cặp nào hụt thì thêm ♯, cặp nào dư thì thêm ♭.',
          'Đọc lại: mỗi tên nốt đúng một lần, và chỉ có một loại dấu.',
        ],
        num: true,
      },
      { k: 'vd', h: 'Dựng Si♭ trưởng', t: ['Si♭ Đô Rê: 2, 2. Đúng.', 'Rê lên Mi là 2, cần 1: hạ Mi xuống Mi♭.', 'Mi♭ Fa Sol La Si♭: 2, 2, 2, 1. Xong, có hai dấu giáng.'] },
      { k: 'h', t: 'Còn nhiều gam khác' },
      { k: 'p', t: 'Trưởng và thứ gặp nhiều nhất, nhưng không phải tất cả. Đổi một nốt của gam trưởng hoặc thứ là ra màu khác:' },
      {
        k: 'bang',
        head: ['Gam', 'Khác ở đâu', 'Từ Đô'],
        rows: [
          ['Lydian', 'trưởng, bậc 4 nâng', 'Đô Rê Mi Fa♯ Sol La Si'],
          ['Mixolydian', 'trưởng, bậc 7 hạ', 'Đô Rê Mi Fa Sol La Si♭'],
          ['Dorian', 'thứ, bậc 6 nâng', 'Đô Rê Mi♭ Fa Sol La Si♭'],
          ['Phrygian', 'thứ, bậc 2 hạ', 'Đô Rê♭ Mi♭ Fa Sol La♭ Si♭'],
        ],
        play: [[60, 62, 64, 66, 67, 69, 71, 72], [60, 62, 64, 65, 67, 69, 70, 72], [60, 62, 63, 65, 67, 69, 70, 72], [60, 61, 63, 65, 67, 68, 70, 72]],
      },
      { k: 'nho', kind: 'luu-y', t: '“Scarborough Fair” và “Drunken Sailor” là hai giai điệu kiểu Dorian.' },
    ] },
  ],
  nho: [
    'Gam trưởng: **1 1 ½ 1 1 1 ½** (nửa cung ở bậc 3-4 và 7-8).',
    'Đủ bảy tên nốt, mỗi tên một lần.',
    'Chủ âm là nốt “nhà”, bài thường kết ở đó.',
  ],
  notes: [
    { h: '1 1 ½ 1 1 1 ½', tag: 'Công thức', p: 'Gam trưởng. Nửa cung ở 3-4 và 7-8.' },
    { h: 'Đủ bảy tên', tag: 'Kiểm tra', p: 'Mỗi tên nốt đúng một lần.' },
    { h: 'Chủ âm là nhà', tag: 'Khái niệm', p: 'Bài thường kết ở đó.' },
  ],
  ex: [
    { t: 'mc', q: 'Công thức gam trưởng là gì? (C là cung, N là nửa cung)', o: ['C C N C C C N', 'C N C C N C C', 'C C C N C C N', 'N C C C N C C'], a: 0, e: 'Nửa cung nằm ở bậc 3-4 và 7-8.' },
    { t: 'mc', q: 'Gam Sol trưởng có nốt nào mang dấu hóa?', o: ['Fa♯', 'Đô♯', 'Si♭', 'Không có'], a: 0, e: 'Sol La Si Đô Rê Mi Fa♯ Sol.' },
    { t: 'mc', q: 'Vì sao gam Fa trưởng viết Si♭ mà không viết La♯?', o: ['Mỗi tên nốt chỉ xuất hiện một lần trong gam', 'Vì Si♭ cao hơn La♯', 'Vì dấu giáng dễ đọc hơn', 'Viết thế nào cũng được'], a: 0, e: 'Gam cần đủ bảy tên: Fa Sol La Si Đô Rê Mi.' },
    { t: 'dan', q: 'Bấm nốt bậc 3 của gam Rê trưởng.', from: 60, to: 74, a: [6], e: 'Rê, Mi, Fa♯. Từ Mi lên một cung là Fa♯.' },
    { t: 'dan', q: 'Bấm nốt bậc 7 của gam Đô trưởng.', from: 60, to: 71, a: [11], e: 'Bậc 7 là Si, chỉ cách chủ âm nửa cung.' },
    { t: 'mc', q: 'Chủ âm là gì?', o: ['Nốt đầu của gam, “nhà” của bài', 'Nốt cao nhất bài', 'Nốt hát to nhất', 'Nốt bị thăng'], a: 0, e: 'Câu kết thường về chủ âm để nghe trọn vẹn.' },
    { t: 'mc', q: 'Nghe câu nhạc ở giọng Đô trưởng. Nó đã “về nhà” chưa?', o: ['Chưa, dừng ở Si', 'Rồi, dừng ở Đô'], a: 0, e: 'Dừng ở bậc 7 nghe rất lửng, muốn lên Đô.', play: [67, 65, 64, 62, 60, 59], gap: 0.45 },
    { t: 'mc', q: 'Nghe gam này. Đây là âm giai gì?', o: ['Trưởng', 'Thứ tự nhiên', 'Thứ hòa âm', 'Ngũ cung thứ'], a: 0, e: 'Đô Rê Mi Fa Sol La Si Đô: gam Đô trưởng, nghe sáng.', play: [60, 62, 64, 65, 67, 69, 71, 72], gap: 0.35 },
    { t: 'mc', q: 'Gam La trưởng có mấy dấu thăng?', o: ['2', '1', '3', '4'], a: 2, e: 'Đô♯, Fa♯, Sol♯.' },
    { t: 'mc', q: 'Gam Lydian khác gam trưởng ở đâu?', o: ['Bậc 7 hạ nửa cung', 'Bậc 3 hạ nửa cung', 'Bậc 4 nâng nửa cung', 'Bậc 2 hạ nửa cung'], a: 2, e: 'Từ Đô: có Fa♯ thay cho Fa.' },
  ],
};

export default unit;
