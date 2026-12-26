// Nghe ra quãng, thuận nghịch, đảo quãng, hát bè.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Biết quãng 4 có năm nửa cung chưa giúp bạn hát đúng. Nghe và nhận ra nó mới giúp. Cách nhanh nhất là mượn bài đã thuộc.',
  src: ['wRec', 'wInt', 'musicca'],
  tu: [
    { t: 'Thuận và nghịch (consonance, dissonance)', n: 'Thuận là nghe êm, nghịch là nghe căng, muốn đi tiếp.', dung: 'Xen nghịch rồi thuận để câu nhạc có căng, có thả.', vd: 'Quãng 5 đúng nghe êm, quãng 2 thứ nghe gắt.', loi: 'Coi nghịch là sai nốt.', src: ['wInt', 'wTritone'] },
    { t: 'Đảo quãng (inversion)', n: 'Đưa nốt dưới lên một quãng tám. Con số cũ và mới cộng lại bằng 9.', dung: 'Đổi bè cao thành bè thấp mà giữ tên nốt.', vd: 'Quãng 3 trưởng đảo thành quãng 6 thứ. Quãng đúng đảo vẫn là đúng.', loi: 'Cộng ra 8. Phải là 9, vì nốt ở giữa được đếm hai lần.', src: ['wInt'] },
    { t: 'Nhận quãng bằng bài hát', n: 'Gắn mỗi quãng với hai nốt đầu của một bài quen.', dung: 'Nghe một quãng lạ, thử hát thầm bài nào khớp.', vd: '“My Bonnie” là 6 trưởng, “Over the Rainbow” là quãng 8, “Take On Me” có quãng 7 trưởng.', loi: 'Lấy bài mình chỉ nhớ mang máng. Hát sai bài mẫu là sai luôn quãng.', src: ['wRec', 'musicca'] },
  ],
  lecture: [
    { k: 'h', t: 'Nhớ quãng bằng bài quen' },
    { k: 'p', t: 'Đếm trên giấy là một chuyện, **nghe rồi hát lại được** mới giúp bạn hát chuẩn. Cách nhanh nhất là gắn mỗi quãng với hai nốt đầu của một giai điệu đã thuộc.' },
    {
      k: 'bang',
      head: ['Quãng (đi lên)', 'Giai điệu quen'],
      rows: [
        ['2 trưởng', 'Kìa con bướm vàng: “Kìa con”'],
        ['3 thứ', 'Greensleeves: hai nốt đầu'],
        ['3 trưởng', 'When the Saints Go Marching In: “Oh when”'],
        ['4 đúng', 'Here Comes the Bride: “Here comes”'],
        ['5 đúng', 'Twinkle Twinkle: từ “twinkle” thứ nhất sang “twinkle” thứ hai'],
        ['6 trưởng', 'My Bonnie: “My Bon-”'],
        ['8 đúng', 'Happy Birthday, câu ba: “Happy **birth**-”'],
      ],
      play: [[60, 62], [69, 72], [60, 64], [55, 60], [60, 67], [55, 64], [55, 67]],
    },
    { k: 'hoi', q: 'Đảo quãng 2 trưởng được quãng gì?', o: ['7 trưởng', '6 thứ', '2 thứ', '7 thứ'], a: 3, e: '9 − 2 = 7, trưởng đổi thành thứ.' },
    { k: 'lam', h: 'Làm thử', steps: [
      'Chọn 3 quãng trước: 2 trưởng, 3 trưởng, 5 đúng.',
      'Bấm nghe, hát lại bằng “la”, rồi tự hát từ một nốt khác bất kỳ.',
      'Thuộc 3 quãng này rồi mới thêm quãng mới.',
    ] },
    { k: 'h', t: 'Thuận và nghịch' },
    { k: 'p', t: 'Khi hai nốt vang cùng lúc, có cặp nghe êm, có cặp nghe gắt:' },
    { k: 'list', items: [
      '**Thuận hoàn toàn**: 1, 4, 5, 8 đúng. Rất êm nhưng hơi “rỗng”.',
      '**Thuận không hoàn toàn**: 3 và 6 (trưởng, thứ). Êm và đầy, là màu của hát bè.',
      '**Nghịch**: 2 và 7, cùng các quãng tăng, giảm. Căng, muốn đi tiếp.',
    ] },
    { k: 'nghe', items: [
      { t: '5 đúng', seq: [[60, 67]] },
      { t: '3 trưởng', seq: [[60, 64]] },
      { t: '6 trưởng', seq: [[60, 69]] },
      { t: '2 thứ', seq: [[60, 61]] },
      { t: '7 trưởng', seq: [[60, 71]] },
    ] },
    { k: 'nho', kind: 'luu-y', t: 'Nghịch không có nghĩa là sai hay dở. Thiếu quãng nghịch thì bài nhạc nhạt. Chúng tạo căng để lúc về quãng thuận nghe đã hơn.' },
    { k: 'h', t: 'Đảo quãng' },
    { k: 'p', t: 'Lấy nốt dưới đưa lên một quãng tám, quãng bị **lật ngược**. Đô – Mi thành Mi – Đô. Hai quy tắc:' },
    { k: 'list', items: [
      'Hai con số **cộng lại bằng 9**: quãng 3 đảo thành quãng 6, quãng 4 thành quãng 5.',
      'Tính chất đổi chỗ: **trưởng thành thứ**, **tăng thành giảm**, riêng **đúng vẫn là đúng**.',
    ] },
    {
      k: 'bang',
      head: ['Quãng gốc', 'Đảo thành', 'Ví dụ'],
      rows: [
        ['2 trưởng', '7 thứ', 'Đô Rê → Rê Đô'],
        ['3 trưởng', '6 thứ', 'Đô Mi → Mi Đô'],
        ['3 thứ', '6 trưởng', 'La Đô → Đô La'],
        ['4 đúng', '5 đúng', 'Đô Fa → Fa Đô'],
        ['4 tăng', '5 giảm', 'Fa Si → Si Fa'],
      ],
      play: [[60, 62, 62, 72], [60, 64, 64, 72], [57, 60, 60, 69], [60, 65, 65, 72], [65, 71, 71, 77]],
    },
    { k: 'vd', h: 'Dễ hình dung', t: [
      'Tổng hai quãng luôn vừa đủ một quãng tám (12 nửa cung), như hai mảnh ghép kín một cái hộp. 3 trưởng là 4 nửa cung, phần còn lại là 8 nửa cung, đúng bằng 6 thứ.',
    ] },
    { k: 'nho', t: '**Cộng lại bằng 9.** Gặp quãng 6, 7 rộng khó đếm thì đảo lại thành quãng 3, 2 cho dễ.' },
    { k: 'h', t: 'Dùng để hát bè' },
    { k: 'p', t: 'Bè phổ biến nhất trong nhạc trẻ là hát **cao hơn giai điệu một quãng 3** (có lúc trưởng, có lúc thứ, tùy nốt trong gam). Đảo lại, hát **thấp hơn một quãng 6** cũng ra cùng tên nốt, hợp khi bè cao quá sức bạn.' },
    { k: 'nghe', items: [
      { t: 'Giai điệu', seq: [60, 62, 64, 65, 64, 62, 60], gap: 0.5 },
      { t: 'Thêm bè quãng 3 trên', seq: [[60, 64], [62, 65], [64, 67], [65, 69], [64, 67], [62, 65], [60, 64]], gap: 0.5 },
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Thêm bài để nhớ quãng' },
      {
        k: 'bang',
        head: ['Quãng', 'Đi lên', 'Đi xuống'],
        rows: [
          ['2 thứ', 'Isn’t She Lovely', 'Für Elise'],
          ['2 trưởng', 'Silent Night (Đêm Thánh vô cùng)', 'Yesterday'],
          ['3 thứ', 'Smoke on the Water', 'Hey Jude'],
          ['3 trưởng', 'When the Saints Go Marching In', 'Summertime'],
          ['4 đúng', 'Amazing Grace', 'Eine kleine Nachtmusik'],
          ['ba cung', 'The Simpsons, Maria', '–'],
          ['5 đúng', 'Scarborough Fair', 'The Flintstones'],
          ['6 trưởng', 'My Bonnie', '–'],
          ['7 thứ', 'Somewhere (West Side Story)', '–'],
          ['8 đúng', 'Over the Rainbow', '–'],
        ],
      },
      { k: 'p', t: 'Danh sách này gom từ hai trang ghi ở mục Nguồn. Chọn bài bạn thật sự thuộc, bỏ các bài còn lại.' },
      { k: 'h', t: 'Vì sao bè quãng 3 lúc trưởng lúc thứ?' },
      { k: 'p', t: 'Hát bè quãng 3 trong giọng Đô trưởng thì chỉ dùng nốt của gam: Đô ghép Mi (trưởng), Rê ghép Fa (thứ), Mi ghép Sol (thứ). Nếu giữ cứng 4 nửa cung cho mọi nốt thì Rê ghép Fa♯, lạc khỏi giọng.' },
      { k: 'nghe', items: [
        { t: 'Theo gam, nghe hợp', seq: [[60, 64], [62, 65], [64, 67], [62, 65], [60, 64]], gap: 0.5 },
        { t: 'Luôn 3 trưởng, nghe lạc', seq: [[60, 64], [62, 66], [64, 68], [62, 66], [60, 64]], gap: 0.5 },
      ] },
      { k: 'nho', kind: 'luu-y', t: 'Bè đúng nhạc lý chưa chắc hợp mọi chỗ. Gặp nốt nghe gắt với hợp âm đang vang thì đổi nốt bè sang nốt của hợp âm.' },
    ] },
  ],
  nho: [
    '**Đảo quãng**: hai con số cộng lại bằng 9, trưởng ↔ thứ, tăng ↔ giảm, đúng giữ nguyên. Tổng 12 nửa cung.',
    'Hát bè: quãng 3 trên, hoặc quãng 6 dưới.',
    'Gắn mỗi quãng với một bài đã thuộc, tập 2 trưởng, 3 trưởng, 5 đúng trước.',
  ],
  notes: [
    { h: 'Cộng lại bằng 9', tag: 'Quy tắc', p: 'Trưởng đổi thành thứ, tăng đổi thành giảm, đúng giữ nguyên.' },
    { h: 'Ba quãng đầu tiên', tag: 'Bắt đầu', p: 'Tập 2 trưởng, 3 trưởng, 5 đúng trước.' },
    { h: 'Bè quãng 3', tag: 'Dùng thật', p: 'Cao hơn giai điệu quãng 3, hoặc thấp hơn quãng 6.' },
  ],
  ex: [
    { t: 'mc', q: 'Nghe quãng này. Đây là quãng gì?', o: ['5 đúng', '3 trưởng', '8 đúng', '2 trưởng'], a: 0, e: 'Đô – Sol, giống “Twinkle Twinkle”.', play: [60, 67], gap: 0.7 },
    { t: 'mc', q: 'Nghe quãng này. Đây là quãng gì?', o: ['8 đúng', '5 đúng', '4 đúng', '6 trưởng'], a: 0, e: 'Rê – Rê cao, cùng tên nốt.', play: [62, 74], gap: 0.7 },
    { t: 'mc', q: 'Nghe quãng này. Đây là quãng gì?', o: ['3 trưởng', '2 trưởng', '5 đúng', '8 đúng'], a: 0, e: 'Fa – La, 4 nửa cung.', play: [65, 69], gap: 0.7 },
    { t: 'mc', q: 'Nghe hai nốt cùng lúc. Thuận hay nghịch?', o: ['Nghịch', 'Thuận'], a: 0, e: 'Đó là quãng 2 thứ, nghe gắt.', play: [[64, 65]] },
    { t: 'mc', q: 'Nghe hai nốt cùng lúc. Thuận hay nghịch?', o: ['Thuận', 'Nghịch'], a: 0, e: 'Đó là quãng 6 trưởng, êm và đầy.', play: [[60, 69]] },
    { t: 'mc', q: 'Đảo quãng 3 trưởng được quãng gì?', o: ['6 thứ', '6 trưởng', '5 đúng', '7 thứ'], a: 0, e: '9 trừ 3 bằng 6, trưởng đổi thành thứ.' },
    { t: 'mc', q: 'Đảo quãng 4 đúng được quãng gì?', o: ['5 đúng', '5 giảm', '4 đúng', '6 thứ'], a: 0, e: '9 trừ 4 bằng 5, đúng vẫn là đúng.' },
    { t: 'mc', q: 'Bè quãng 3 phía trên quá cao. Hát thay bằng gì mà vẫn giữ tên nốt của bè?', o: ['Thấp hơn giai điệu một quãng 6', 'Thấp hơn giai điệu một quãng 3', 'Cao hơn một quãng 6', 'Trùng giai điệu'], a: 0, e: 'Hạ bè xuống một quãng tám: quãng 3 trên thành quãng 6 dưới.' },
    { t: 'mc', q: 'Hai nốt đầu “Kìa con bướm vàng” (Đô → Rê) là quãng gì?', o: ['Quãng 2 trưởng', 'Quãng 2 thứ', 'Quãng 3 thứ', 'Đồng âm'], a: 0, e: 'Đô → Rê cách 2 nửa cung: quãng 2 trưởng.' },
    { t: 'mc', q: 'Quãng nào nghe nghịch (căng, muốn giải quyết)?', o: ['Quãng 2 thứ', 'Quãng 3 trưởng', 'Quãng 5 đúng', 'Quãng 8'], a: 0, e: 'Nghịch: 2 thứ, 7 trưởng, tritone. Thuận: 3, 6, 5 đúng, 8.' },
    { t: 'mc', q: 'Trong giọng Đô trưởng, nốt bè cao hơn Rê một quãng 3 là gì?', o: ['Fa♯', 'Mi', 'Fa', 'Sol'], a: 2, e: 'Chỉ dùng nốt trong gam: Rê Mi Fa.' },
  ],
};

export default unit;
