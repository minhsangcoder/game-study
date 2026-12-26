// Bass chơi nốt gì, lúc nào, khóa với kick, và 808.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bass là lớp ít người để ý nhất, nhưng tắt nó đi thì ai cũng thấy bài rỗng. Tin vui: chỉ cần hai quy tắc là đặt được.',
  src: ['wBassl', 'w808', 'wComp', 'wDrill', 'wHouse', 'aBassL'],
  tu: [
    { t: 'Nốt gốc (root)', n: 'Nốt trùng tên với hợp âm.', dung: 'Bass chơi nốt này ở đầu mỗi hợp âm là luôn đúng.', vd: 'Hợp âm Am thì bass chơi La, F chơi Fa.', loi: 'Đổi hợp âm mà quên đổi bass, nghe chỏi ngay.', src: ['wBassl'] },
    { t: 'Bass đi bộ (walking bass)', n: 'Bass chơi đều mỗi phách một nốt, nối các hợp âm với nhau.', dung: 'Hợp jazz, blues, boom bap mộc.', vd: 'Hay gặp trong swing jazz. Nghe “Blue Seven” của Sonny Rollins.', loi: 'Đi bộ trong trap hay pop dày đặc, bass thành rối.', src: ['wBassl'] },
    { t: '808', n: 'Tiếng kick dài và trầm của trống máy Roland TR-808, chỉnh theo nốt để làm bass luôn.', dung: 'Mỗi lúc chỉ một nốt, đúng nốt của hợp âm.', vd: 'Rick Rubin phổ biến cách kéo dài tiếng kick 808 thành đường bass trong hip hop.', loi: 'Để nguyên một cao độ cho mọi hợp âm, cả beat nghe đục và lệch.', src: ['wBassl', 'w808'] },
    { t: 'Nén theo tiếng khác (sidechain)', n: 'Cho âm lượng lớp này tự thụt xuống khi lớp khác vang.', dung: 'Bass nhún xuống mỗi lần kick đánh, chừa chỗ cho kick.', vd: 'Kiểu “bơm” nghe rõ trong nhạc nhảy, khi cả bass và pad thụt theo kick.', loi: 'Đặt mạnh ở bài ballad, bass nghe giật.', src: ['wComp'] },
  ],
  lecture: [
    { k: 'h', t: 'Quy tắc 1: bass chơi nốt gốc' },
    { k: 'p', t: 'Hợp âm Am thì bass chơi La, F chơi Fa, C chơi Đô, G chơi Sol. Bốn nốt, bốn ô nhịp:' },
    { k: 'cuon', song: 'bass-goc', kind: 'bass', note: 'Đeo tai nghe để nghe rõ. Số sau tên nốt càng nhỏ thì càng trầm.' },
    { k: 'h', t: 'Quy tắc 2: bass đánh cùng lúc với trống cái' },
    { k: 'p', t: 'Hai tiếng trầm rơi cùng lúc thì dính vào nhau, nghe chắc. Lệch nhau thì phần trầm lùng bùng. Kick ở bước 1, 9, 11 thì bass thử ở bước 1 và 11.' },
    { k: 'cuon', song: 'bass-kick', kind: 'bass', note: 'Bấm nghe cả beat, để ý nốt bass thứ hai rơi trúng tiếng kick lệch.' },
    {
      k: 'phoi',
      items: [
        { t: 'Giữ dài', bpm: 100, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 64 }], ['bass', 'bass', 'giu', { vol: 76 }]] },
        { t: 'Khóa với kick', bpm: 100, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 64 }], ['bass', 'bass', 'pop', { vol: 76 }]] },
        { t: 'Đi bộ', bpm: 100, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 64 }], ['bass', 'bass-dung', 'di-bo', { vol: 76 }]] },
        { t: 'Funk', bpm: 100, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'funk', { vol: 62 }], ['bass', 'bass', 'funk', { vol: 76 }]] },
      ],
      note: 'Cùng hợp âm. Đeo tai nghe để nghe rõ bass.',
    },
    { k: 'vd', h: 'Dễ hình dung', t: ['Kick là bàn chân dậm xuống, bass là sàn gỗ kêu lên. Dậm và kêu cùng lúc thì nghe một cú chắc. Kêu trễ nửa nhịp thì tưởng sàn sắp gãy.'] },
    { k: 'h', t: 'Thêm chuyển động' },
    {
      k: 'bang',
      head: ['Thêm gì', 'Cách làm', 'Nghe như'],
      rows: [
        ['Quãng tám', 'Nốt cùng tên cao hơn 12 nửa cung, dài 1/8', 'Nảy, disco, funk'],
        ['Nốt năm', 'Nốt cao hơn nốt gốc 7 nửa cung', 'Đi lại, bolero, acoustic'],
        ['Nốt dẫn', 'Bước cuối của ô nhịp: một nốt sát ngay dưới hoặc trên nốt gốc kế tiếp', 'Kéo người nghe sang hợp âm sau'],
      ],
    },
    { k: 'p', t: '**Khoảng lặng cũng là nốt.** Cho bass tắt trước tiếng snare, tiếng “chát” sẽ nổi hẳn lên.' },
    { k: 'h', t: '808: vừa là kick vừa là bass' },
    { k: 'list', items: [
      '**808 phải đúng nốt của hợp âm.** Sai nốt là lỗi làm cả beat nghe lệch.',
      '**Mỗi lúc một nốt.** Nốt sau vào thì nốt trước phải tắt.',
      '**Trượt (slide)**: nốt này kéo dần sang nốt kia. Đây là nét riêng của drill Anh.',
    ] },
    { k: 'phoi', items: [
      { t: '808 trap', bpm: 140, prog: 'Am Am F E', minor: true, voices: [['drum', 'trong-808', 'trap', { vol: 66 }], ['bass', 'bass-808', '808', { vol: 76 }]] },
      { t: '808 trượt (drill)', bpm: 142, prog: 'Am Am F E', minor: true, voices: [['drum', 'trong-808', 'drill', { vol: 66 }], ['bass', 'bass-808', 'drill', { vol: 76 }]] },
    ] },
    {
      k: 'hoi',
      q: 'Hợp âm là F G Em Am. Bass an toàn nhất chơi những nốt nào?',
      o: ['Fa, Fa, Fa, Fa', 'La, Si, Sol, Đô', 'Đô, Rê, Si, Mi', 'Fa, Sol, Mi, La'],
      a: 3,
      e: 'Mỗi hợp âm một nốt gốc, trùng tên hợp âm.',
    },
    { k: 'lam', h: 'Khóa bass với kick', steps: [
      'Mở beat có trống và hợp âm của bạn.',
      'Đặt bốn nốt gốc, mỗi ô nhịp một nốt.',
      'Nhìn hàng kick, thêm một nốt bass trùng tiếng kick lệch.',
      'Rút ngắn nốt bass để nó tắt trước snare.',
      'Nghe bằng tai nghe, rồi nghe bằng loa điện thoại.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Bass theo thể loại' },
      {
        k: 'bang',
        head: ['Thể loại', 'Bass hay chơi'],
        rows: [
          ['Ballad', 'Gốc ở phách một và ba, nốt dẫn cuối ô'],
          ['Pop', 'Theo kick, đảo phách nhẹ'],
          ['House', 'Ngoài phách: kick đánh, bass trả lời'],
          ['Boom bap, jazz', 'Đi bộ, hoặc vài nốt có nghỉ'],
          ['Bolero, chachacha', 'Gốc và quãng năm thay nhau'],
          ['Trap, drill', '808 dài, trượt'],
        ],
      },
      { k: 'nho', kind: 'luu-y', t: 'Bảng này là gợi ý do bài tự tổng hợp, không có nguồn. Dùng làm điểm bắt đầu rồi chỉnh theo tai.' },
      { k: 'h', t: 'Kick và bass giành chỗ nhau' },
      { k: 'p', t: 'Cả hai đều ở vùng trầm, cộng lại dễ ù. Có ba cách:' },
      { k: 'list', items: [
        '**Chọn người giữ đáy.** Kick ngắn gọn thì bass được xuống sâu. Kick sâu và dài thì bass chơi cao hơn hoặc ngắn hơn.',
        '**Cho bass thụt xuống khi kick đánh** (sidechain). Nhẹ thì chỉ dọn chỗ, mạnh thì thành kiểu nhún của house.',
        '**Không cho nhạc cụ khác xuống vùng trầm.** Tay trái piano đánh thấp cùng lúc với bass là lỗi quen.',
      ] },
      {
        k: 'phoi',
        items: [
          { t: 'Bass thường', bpm: 124, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-dance', 'house', { vol: 66 }], ['bass', 'bass-tong-hop', 'moc8', { vol: 72 }]] },
          { t: 'Bass nhún theo kick', bpm: 124, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-dance', 'house', { vol: 66 }], ['bass', 'bass-tong-hop', 'moc8', { vol: 72, duck: 70 }]] },
        ],
        note: 'Bản sau bass thụt xuống mỗi lần kick đánh.',
      },
      { k: 'h', t: 'Bass trên loa điện thoại' },
      { k: 'p', t: 'Loa điện thoại phát tiếng trầm rất yếu. Bass biến mất trên điện thoại thì đổi sang tiếng bass nhiều bồi âm hơn, ví dụ bass điện tử hoặc 808 có chút rè. Tai nghe các bồi âm rồi tự đoán ra nốt trầm.' },
      { k: 'h', t: 'Chọn tiếng bass' },
      { k: 'list', items: [
        '**Bass điện**: hợp hầu hết mọi bài.',
        '**Bass đứng**: ấm, mộc. Lo-fi, jazz, acoustic.',
        '**808**: rất trầm, ngân dài. Trap, drill.',
        '**Bass điện tử**: dày, sáng. Nhạc nhảy, pop.',
      ] },
    ] },
  ],
  nho: [
    'Bass chơi **nốt gốc**, rơi **cùng lúc với kick**.',
    'Thêm quãng tám, nốt năm, nốt dẫn, mỗi lần một thứ.',
    '808 phải chỉnh đúng nốt, mỗi lúc một nốt.',
    'Kick và bass giành chỗ thì chọn một cái giữ đáy, hoặc dùng sidechain.',
    'Kiểm tra bass trên cả tai nghe lẫn loa điện thoại.',
  ],
  hoiDap: [
    { q: 'Bass có cần chơi suốt không?', b: [
      { k: 'p', t: 'Không. Bỏ bass ở mở đầu hoặc đoạn chuẩn bị rồi trả lại ở điệp khúc là một cách làm điệp khúc nặng hơn mà không tốn thêm nhạc cụ nào.' },
    ] },
  ],
  notes: [
    { h: 'Trùng tên hợp âm', tag: 'Nốt an toàn', p: 'Am chơi La, F chơi Fa.' },
    { h: 'Cùng lúc với kick', tag: 'Khóa', p: 'Dính vào nhau thì chắc, lệch thì lùng bùng.' },
    { h: '808 đúng nốt', tag: 'Lỗi hay gặp', p: 'Sai nốt là cả beat lệch.' },
  ],
  ex: [
    { t: 'mc', q: 'Bass nên đánh cùng chỗ với tiếng nào?', o: ['Trống cái', 'Chập', 'Snare', 'Shaker'], a: 0, e: 'Bass khóa với kick thì nền chắc.' },
    { t: 'mc', q: 'Hợp âm F thì bass an toàn nhất chơi nốt gì?', o: ['Fa', 'Đô', 'La', 'Si'], a: 0, e: 'Nốt gốc luôn đúng.' },
    { t: 'mc', q: 'Vì sao 808 phải chỉnh đúng nốt?', o: ['Vì nó ngân dài và có cao độ như bass', 'Vì nó quá to', 'Vì nó là tiếng vỗ tay', 'Không cần chỉnh'], a: 0, e: '808 trong trap làm luôn nhiệm vụ của bass.' },
    { t: 'mc', q: 'Sidechain bass theo kick để làm gì?', o: ['Bass nhường chỗ lúc kick đánh', 'Bass to hơn kick', 'Bass đổi tông', 'Bass có vang'], a: 0, e: 'Hai tiếng trầm không vang chồng lên nhau.' },
    { t: 'mc', q: 'Nốt dẫn nằm ở đâu?', o: ['Ngay trước khi đổi hợp âm', 'Đầu bài', 'Giữa điệp khúc', 'Chỉ ở cuối bài'], a: 0, e: 'Nó dắt tai sang nốt gốc của hợp âm sau.' },
    { t: 'mc', q: 'Phần trầm nghe lùng bùng thì kiểm tra gì trước?', o: ['Bass và trống cái có khớp nhau không', 'Tên bài', 'Số đoạn', 'Tiếng chập'], a: 0, e: 'Lệch nhau là lỗi hay gặp nhất.' },
    { t: 'mc', q: 'A1 và A2 khác nhau thế nào?', o: ['Cùng tên nốt, A2 cao hơn', 'A2 trầm hơn', 'Hai nốt khác tên', 'A2 to hơn'], a: 0, e: 'Số càng lớn càng cao.' },
    { t: 'mc', q: 'Chừa khoảng lặng trước trống lẫy để làm gì?', o: ['Để tiếng trống lẫy nổi lên', 'Để bài ngắn lại', 'Vì bass hết nốt', 'Để đổi tông'], a: 0, e: 'Lặng đúng chỗ làm tiếng sau mạnh hơn.' },
    { t: 'dan', q: 'Hợp âm Am, bấm nốt bass an toàn nhất.', from: 60, to: 71, a: [9], e: 'Nốt gốc của Am là La.' },
    { t: 'mc', q: 'Drill Anh nhận ra nhờ bass thế nào?', o: ['Bass đứng đi bộ', '808 trượt từ nốt này sang nốt kia', 'Không có bass', 'Bass chỉ chơi phách bốn'], a: 1, e: 'Các cú trượt 808 là nét riêng của drill Anh.' },
    { t: 'mc', q: 'Bass đi bộ là gì?', o: ['Mỗi phách một nốt đều, nối các hợp âm', 'Bass chỉ chơi nốt gốc', 'Bass trượt liên tục', 'Bass im ở điệp khúc'], a: 0, e: 'Hay gặp trong swing jazz và blues.' },
  ],
};

export default unit;
