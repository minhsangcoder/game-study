// Hợp âm bảy, chín, add9, sus, thế đảo và kiểu đệm.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Cùng bốn hợp âm, có beat nghe như bài tập piano, có beat nghe như quán cà phê lúc nửa đêm. Khác nhau ở vài nốt thêm vào.',
  src: ['w7', 'wSus', 'wInv', 'wVoice', 'wLofi', 'wOst'],
  tu: [
    { t: 'Hợp âm bảy, chín', n: 'Hợp âm ba nốt cộng thêm nốt thứ bảy, rồi nốt thứ chín.', dung: 'Thêm vào khi hợp âm trơn nghe quá thẳng.', vd: 'Cmaj7 là Đô Mi Sol Si. C7 là Đô Mi Sol Si♭, nghe căng hơn.', loi: 'Nhầm Cmaj7 với C7. Một chữ “maj” đổi cả màu.', src: ['w7'] },
    { t: 'sus2, sus4', n: 'Thay nốt ba bằng nốt hai hoặc nốt bốn, nên không sáng không tối.', dung: 'Đặt trước hợp âm thường để trì hoãn rồi mới thả.', vd: 'Csus4 (Đô Fa Sol) rồi về C (Đô Mi Sol).', loi: 'Tưởng sus là thêm nốt. Nó **thay** nốt.', src: ['wSus'] },
    { t: 'Thế đảo, hợp âm có dấu gạch', n: 'Hợp âm có nốt thấp nhất không phải nốt gốc. Ghi sau dấu gạch là nốt bass.', dung: 'Dùng để bass đi từng bậc.', vd: 'C, G/B, Am: bass đi Đô, Si, La.', loi: 'Đọc G/B thành “G hoặc B”.', src: ['wInv'] },
    { t: 'Riff', n: 'Câu nhạc ngắn lặp lại làm khung cho cả đoạn.', dung: 'Một kiểu đệm đặc biệt cũng có thể thành riff của bài.', vd: 'Đoạn guitar mở đầu “I Feel Fine” của The Beatles.', loi: 'Đổi riff ở mỗi ô nhịp, người nghe không kịp nhớ.', src: ['wOst'] },
  ],
  lecture: [
    { k: 'h', t: 'Thêm nốt là thêm màu' },
    { k: 'list', items: [
      '**Hợp âm bảy** (Am7, Cmaj7, G7): thêm nốt thứ bảy. Mềm, hơi jazz.',
      '**Hợp âm chín** (Am9, Cmaj9): thêm nốt nữa. Mơ màng, hay gặp trong lo-fi và R&B.',
      '**add9** (Cadd9): thêm nốt chín mà không có nốt bảy. Sáng, trong, hợp acoustic.',
      '**sus2, sus4**: thay nốt giữa, lơ lửng rồi mới thả về.',
    ] },
    {
      k: 'phoi',
      items: [
        { t: 'Trơn: F Em Dm C', bpm: 78, prog: 'F Em Dm C', swing: 40, voices: [['chord', 'dan-dien', 'lofi', { vol: 64, rev: 22, tone: 75 }], ['bass', 'bass-dung', 'giu', { vol: 62 }]] },
        { t: 'Bảy: Fmaj7 Em7 Dm7 Cmaj7', bpm: 78, prog: 'Fmaj7 Em7 Dm7 Cmaj7', swing: 40, voices: [['chord', 'dan-dien', 'lofi', { vol: 64, rev: 22, tone: 75 }], ['bass', 'bass-dung', 'giu', { vol: 62 }]] },
        { t: 'Chín: Fmaj9 Em7 Dm9 Cmaj9', bpm: 78, prog: 'Fmaj9 Em7 Dm9 Cmaj9', swing: 40, voices: [['chord', 'dan-dien', 'lofi', { vol: 64, rev: 22, tone: 75 }], ['bass', 'bass-dung', 'giu', { vol: 62 }]] },
      ],
      note: 'Cùng bốn gốc hợp âm. Chỉ thêm nốt mà đổi hẳn không khí.',
    },
    {
      k: 'nghe',
      items: [
        { t: 'C', seq: [[60, 64, 67]] },
        { t: 'Cmaj7', seq: [[60, 64, 67, 71]] },
        { t: 'C7', seq: [[60, 64, 67, 70]] },
        { t: 'Cadd9', seq: [[60, 64, 67, 74]] },
        { t: 'Csus4 rồi về C', seq: [[60, 65, 67], [60, 64, 67]], gap: 0.9 },
      ],
      note: 'Nghe từng hợp âm, chú ý nốt mới thêm vào.',
    },
    {
      k: 'bang',
      head: ['Muốn cảm giác', 'Thử'],
      rows: [
        ['Pop sáng, trong', 'add9, sus2'],
        ['Lo-fi, R&B', 'm7, maj7, m9, maj9'],
        ['Bolero, trữ tình', 'Giữ trơn, chỉ dùng 7 ở bậc 5 (E7, A7)'],
        ['Căng, gay cấn', 'dim, bậc 5 trưởng ở giọng thứ'],
        ['Rock', 'Hợp âm quãng năm (5), chỉ hai nốt'],
      ],
    },
    { k: 'nho', kind: 'luu-y', t: 'Bảng này là gợi ý do bài tự tổng hợp, không có nguồn. Dùng làm điểm bắt đầu rồi chỉnh theo tai.' },
    { k: 'h', t: 'Chuyển mà không nhảy' },
    { k: 'p', t: 'C là Đô Mi Sol, xếp thành Mi Sol Đô hay Sol Đô Mi vẫn là C. Từ C sang F, giữ nốt Đô và chỉ nhích hai nốt kia thì nghe mượt. Nhấc cả bàn tay nhảy lên thì giật.' },
    {
      k: 'nghe',
      items: [
        { t: 'Nhảy cả khối', seq: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]], gap: 0.8 },
        { t: 'Đi quãng ngắn', seq: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]], gap: 0.8 },
      ],
      note: 'Cùng bốn hợp âm C F G C.',
    },
    { k: 'h', t: 'Nốt trầm khác gốc' },
    { k: 'p', t: '**G/B** là hợp âm G nhưng bass chơi Si. Nhờ vậy bass bước xuống từng bậc: Đô, Si, La.' },
    {
      k: 'phoi',
      items: [
        { t: 'C G Am F', bpm: 74, prog: 'C G Am F', voices: [['chord', 'piano', 'phach', { vol: 62, rev: 24 }], ['bass', 'bass', 'giu', { vol: 70 }]] },
        { t: 'C G/B Am F', bpm: 74, prog: 'C G/B Am F', voices: [['chord', 'piano', 'phach', { vol: 62, rev: 24 }], ['bass', 'bass', 'giu', { vol: 70 }]] },
      ],
      note: 'Nghe riêng tiếng bass: bản sau bước xuống từng bậc.',
    },
    { k: 'h', t: 'Cùng hợp âm, bốn cách đệm' },
    { k: 'list', items: [
      '**Giữ dài**: phẳng lặng, dành chỗ cho lời. Hợp pad, dàn dây.',
      '**Rải**: từng nốt một. Hợp ballad, mở đầu.',
      '**Nhấn lệch phách**: có nhún. Hợp pop, house.',
      '**Quạt**: đầy, ấm. Hợp guitar.',
    ] },
    { k: 'phoi', items: [
      { t: 'Giữ dài', bpm: 90, prog: 'G D Em C', voices: [['chord', 'piano', 'giu', { vol: 66, rev: 22 }]] },
      { t: 'Rải', bpm: 90, prog: 'G D Em C', voices: [['chord', 'guitar-go', 'rai', { vol: 70, rev: 22 }]] },
      { t: 'Lệch phách', bpm: 90, prog: 'G D Em C', voices: [['chord', 'piano', 'lech', { vol: 66, rev: 18 }]] },
      { t: 'Quạt', bpm: 90, prog: 'G D Em C', voices: [['chord', 'guitar-thep', 'quat', { vol: 70, rev: 15 }]] },
    ] },
    {
      k: 'hoi',
      q: 'Muốn đoạn lời có nhiều chữ nghe thoáng, chọn kiểu đệm nào?',
      o: ['Quạt nhanh', 'Giữ dài', 'Rải 16 nốt mỗi ô', 'Đập đủ tám móc đơn'],
      a: 1,
      e: 'Đệm càng ít nhịp thì chữ càng rõ.',
    },
    { k: 'lam', h: 'Mặc áo mới cho vòng cũ', steps: [
      'Lấy vòng bốn hợp âm bạn tìm được ở bài trước.',
      'Thêm nốt bảy cho cả bốn hợp âm, nghe.',
      'Bỏ bớt, chỉ giữ hợp âm bảy ở chỗ nghe hay nhất.',
      'Thử đổi một nốt bass để bass đi từng bậc.',
      'Đổi kiểu đệm giữa đoạn lời và điệp khúc.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Hai nhạc cụ hợp âm thì chia việc' },
      { k: 'p', t: 'Đừng để piano và guitar cùng đập một kiểu ở cùng quãng. Cho một cái giữ dài, cái kia rải. Hoặc một cái chơi thấp, cái kia chơi cao. Tai sẽ nghe ra hai người chơi thay vì một đống lẫn lộn.' },
      {
        k: 'phoi',
        items: [
          { t: 'Cùng một kiểu', bpm: 90, prog: 'G D Em C', voices: [['chord', 'piano', 'phach', { vol: 64, rev: 18 }], ['chord', 'guitar-go', 'phach', { vol: 66, rev: 18 }]] },
          { t: 'Chia việc', bpm: 90, prog: 'G D Em C', voices: [['chord', 'piano', 'giu', { vol: 56, rev: 26, pan: -20 }], ['chord', 'guitar-go', 'rai', { vol: 68, rev: 18, pan: 20 }]] },
        ],
        note: 'Cùng hai nhạc cụ, cùng hợp âm.',
      },
      { k: 'h', t: 'Màu nhiều quá thì sao?' },
      { k: 'p', t: 'Hợp âm chín ở mọi chỗ làm vòng nào cũng nghe giống nhau. Giữ hợp âm trơn ở chỗ cần chắc, ví dụ đầu điệp khúc, rồi dùng màu ở chỗ cần mềm.' },
      { k: 'h', t: 'Bỏ bớt nốt' },
      { k: 'p', t: 'Có bass chơi nốt gốc rồi thì đàn có thể bỏ nốt gốc, chỉ giữ nốt ba, bảy, chín. Tiếng gọn hơn mà màu vẫn còn.' },
      {
        k: 'nghe',
        items: [{ t: 'Đủ nốt: Dm9', seq: [[50, 53, 57, 60, 64]] }, { t: 'Bỏ gốc và năm, có bass Rê', seq: [[38, 53, 60, 64]] }],
        note: 'Bản sau ít nốt hơn mà vẫn nhận ra màu.',
      },
    ] },
  ],
  nho: [
    'Bảy, chín: mềm, mơ màng. add9: sáng. sus: lơ lửng.',
    'Cmaj7 có Si, C7 có Si♭.',
    'G/B là hợp âm G, bass chơi Si.',
    'Thế đảo giúp các nốt đi quãng ngắn, nghe mượt.',
    'Hai nhạc cụ đệm thì một cái giữ dài, một cái rải.',
  ],
  hoiDap: [
    { q: 'Không biết bấm đàn, làm sao đặt được Dm9?', b: [
      { k: 'p', t: 'Đếm nửa cung trên bảng nốt từ nốt gốc: thứ là 0, 3, 7; thêm bảy là 10; thêm chín là 14. Dm9 thành Rê, Fa, La, Đô, Mi. Nhiều phần mềm có công cụ đặt sẵn cả hợp âm.' },
    ] },
  ],
  notes: [
    { h: 'Cmaj7 khác C7', tag: 'Dễ nhầm', p: 'Si và Si♭ cách nhau nửa cung, màu khác hẳn.' },
    { h: 'Chia việc', tag: 'Hai nhạc cụ đệm', p: 'Một giữ dài, một rải.' },
    { h: 'Dấu gạch', tag: 'Cách đọc', p: 'G/B: hợp âm G trên bass Si.' },
  ],
  ex: [
    { t: 'mc', q: 'Hợp âm nào là màu đặc trưng của lo-fi?', o: ['Dm9', 'C', 'E5', 'Bdim'], a: 0, e: 'Hợp âm bảy và chín tạo cảm giác mơ màng.' },
    { t: 'mc', q: 'G/B nghĩa là gì?', o: ['Hợp âm G, bass chơi Si', 'Chơi G rồi chơi B', 'G hoặc B', 'G giáng'], a: 0, e: 'Chữ sau dấu gạch là nốt trầm nhất.' },
    { t: 'mc', q: 'Thế đảo giúp gì?', o: ['Chuyển hợp âm mượt vì các nốt đi gần', 'Làm bài nhanh hơn', 'Đổi trưởng thành thứ', 'Tăng âm lượng'], a: 0, e: 'Giữ nốt chung, chỉ nhích nốt khác.' },
    { t: 'mc', q: 'sus4 nghe thế nào?', o: ['Lơ lửng, chưa vui chưa buồn', 'Rất buồn', 'Rất chói', 'Giống hệt hợp âm trưởng'], a: 0, e: 'Nốt giữa bị thay nên mất tính trưởng thứ.' },
    { t: 'mc', q: 'Piano và guitar cùng đệm thì nên làm gì?', o: ['Chia việc: một giữ dài, một rải', 'Chơi y hệt nhau', 'Cùng quãng, cùng to', 'Bỏ cả hai'], a: 0, e: 'Khác nhịp hoặc khác quãng thì không lẫn.' },
    { t: 'mc', q: 'Thêm nốt nào vào C để thành Cmaj7?', o: ['Si♭', 'Rê', 'Si', 'Fa'], a: 2, e: 'Đô Mi Sol Si. Si♭ thì thành C7.' },
    { t: 'mc', q: 'Cadd9 khác Cmaj9 ở chỗ nào?', o: ['Không có nốt ba', 'Không có nốt bảy', 'Không có nốt gốc', 'Thấp hơn một quãng tám'], a: 1, e: 'add9 chỉ thêm nốt chín, bỏ qua nốt bảy.' },
    { t: 'mc', q: 'Vòng C, G/B, Am: bass đi những nốt nào?', o: ['Đô, Si, La', 'Đô, Sol, La', 'Đô, Rê, Mi', 'Mi, Si, Đô'], a: 0, e: 'G/B có bass là Si nên bass đi xuống từng bậc.' },
    { t: 'mc', q: 'Kiểu đệm nào hợp với pad nhất?', o: ['Quạt', 'Ngắt ngắn', 'Giữ dài', 'Rền'], a: 2, e: 'Pad là tiếng kéo dài, hợp làm nền.' },
    { t: 'dan', q: 'Hợp âm nào nghe được? Bấm nốt làm C thành Csus4 (nốt thay cho Mi).', from: 60, to: 71, a: [5], e: 'sus4 thay Mi bằng Fa: Đô Fa Sol.', play: [[60, 64, 67], [60, 65, 67]], gap: 0.9 },
  ],
};

export default unit;
