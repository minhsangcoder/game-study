// Thế đảo, hợp âm bảy, sus, add.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Cùng vòng C G Am F mà người ta đệm nghe mượt, bạn đệm nghe giật. Khác nhau thường chỉ ở chỗ đặt nốt nào xuống dưới.',
  src: ['omtInv', 'omt7', 'omtLead', 'wSus', 'wSlash', 'wMaj7', 'wDom7'],
  tu: [
    { t: 'Thế đảo (inversion)', n: 'Hợp âm có nốt thấp nhất không phải nốt gốc.', dung: 'Chọn thế gần hợp âm trước để tay ít phải nhảy.', vd: 'C/E: Mi ở dưới cùng. Vòng G – D/F♯ – Em cho bass đi xuống từng bậc.', loi: 'Đọc C/E thành hai hợp âm C rồi E.', src: ['omtInv', 'wSlash'] },
    { t: 'Hợp âm bảy át (dominant seventh)', n: 'Hợp âm trưởng thêm quãng 7 thứ, ghi số 7: G7.', dung: 'Đặt trước hợp âm chủ để kéo về.', vd: '“I Saw Her Standing There” của The Beatles dùng hợp âm bảy át ngay cho hợp âm chủ.', loi: 'Nghĩ C7 và Cmaj7 là một. C7 có Si♭, Cmaj7 có Si.', src: ['wDom7', 'omt7'] },
    { t: 'Hợp âm bảy trưởng (major seventh)', n: 'Hợp âm trưởng thêm quãng 7 trưởng, ghi maj7.', dung: 'Tạo màu mơ màng, dùng cho hợp âm I và IV.', vd: 'Bản Gymnopédie số 1 của Erik Satie mở đầu bằng hai hợp âm bảy trưởng thay nhau.', loi: 'Đặt giai điệu ngay nốt gốc sát trên nốt bảy, hai nốt cách nửa cung nghe gắt.', src: ['wMaj7'] },
    { t: 'Hợp âm sus', n: 'Thay nốt ba bằng nốt bốn (sus4) hoặc nốt hai (sus2).', dung: 'Chơi trước rồi thả về hợp âm thường.', vd: 'Đoạn mở đầu “Pinball Wizard” của The Who.', loi: 'Giữ cả nốt ba. Như vậy là add4, không còn treo.', src: ['wSus'] },
  ],
  lecture: [
    { k: 'h', t: 'Thế đảo' },
    { k: 'p', t: 'Hợp âm C là Đô Mi Sol, xếp theo thứ tự nào thì vẫn là C. Nốt **thấp nhất** quyết định **thế** của hợp âm:' },
    { k: 'list', items: ['**Thế gốc**: Đô ở dưới cùng.', '**Đảo 1**: Mi (nốt ba) ở dưới cùng. Viết **C/E**.', '**Đảo 2**: Sol (nốt năm) ở dưới cùng. Viết **C/G**.'] },
    { k: 'khuong', items: [{ t: 'Nghe ba thế', s: { v: 'C4+E4+G4:2=C E4+G4+C5:2=C/E G4+C5+E5:1=C/G', bpm: 80 } }] },
    { k: 'nho', t: 'Đọc **C/E** là “C trên E”: hợp âm C, tay trái hoặc bass đánh nốt Mi. Chữ sau dấu gạch chỉ là nốt trầm, không phải hợp âm thứ hai.' },
    { k: 'h', t: 'Vì sao cần thế đảo?' },
    { k: 'p', t: 'Dùng toàn thế gốc thì tay phải nhảy xa, nghe giật cục. Dùng thế đảo thì mỗi nốt chỉ nhích một chút sang hợp âm kế, nghe liền như một dàn bè.' },
    {
      k: 'nghe',
      items: [
        { t: 'Toàn thế gốc', seq: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], gap: 1.1 },
        { t: 'Có thế đảo', seq: [[60, 64, 67], [59, 62, 67], [60, 64, 69], [60, 65, 69]], gap: 1.1 },
      ],
      note: 'Cùng vòng C, G, Am, F. Nút sau các nốt đi rất gần nhau.',
    },
    { k: 'vd', h: 'Dễ hình dung', t: ['Ba người đổi chỗ trên ghế: thế gốc là cả ba cùng đứng dậy chạy sang ghế khác, thế đảo là mỗi người chỉ nhích một ghế.'] },
    { k: 'h', t: 'Hợp âm bảy' },
    { k: 'p', t: 'Chồng thêm một quãng 3 nữa lên hợp âm ba thì có **hợp âm bảy**, gồm 4 nốt. Có ba loại nên thuộc:' },
    {
      k: 'bang',
      head: ['Tên', 'Ký hiệu', 'Cách dựng', 'Ví dụ', 'Màu'],
      rows: [
        ['Bảy át', 'G7', 'trưởng + quãng 7 thứ', 'Sol Si Rê Fa', 'căng, muốn về C'],
        ['Bảy trưởng', 'Cmaj7, CM7', 'trưởng + quãng 7 trưởng', 'Đô Mi Sol Si', 'mơ màng, lo-fi, R&B'],
        ['Bảy thứ', 'Am7', 'thứ + quãng 7 thứ', 'La Đô Mi Sol', 'mềm, buồn nhẹ'],
      ],
      play: [[[55, 59, 62, 65]], [[60, 64, 67, 71]], [[57, 60, 64, 67]]],
    },
    { k: 'nghe', items: [{ t: 'G7 về C', seq: [[55, 59, 62, 65], [60, 64, 67]], gap: 1.2 }, { t: 'Cmaj7, Am7', seq: [[60, 64, 67, 71], [57, 60, 64, 67]], gap: 1.4 }] },
    { k: 'nho', kind: 'luu-y', t: '**C7** và **Cmaj7** khác nhau: C7 có Si♭, Cmaj7 có Si. Chơi lẫn hai cái này là nghe sai ngay.' },
    { k: 'h', t: 'Sus và add' },
    { k: 'list', items: [
      '**sus4**: thay nốt ba bằng nốt bốn. Csus4 là Đô Fa Sol. Nghe treo lơ lửng, thường về lại C.',
      '**sus2**: thay nốt ba bằng nốt hai. Csus2 là Đô Rê Sol. Nghe thoáng, rộng.',
      '**add9**: giữ nguyên hợp âm ba, thêm nốt chín (là nốt hai ở quãng tám trên). Cadd9 là Đô Mi Sol Rê.',
    ] },
    { k: 'nghe', items: [{ t: 'Csus4 về C', seq: [[60, 65, 67], [60, 64, 67]], gap: 1.1 }, { t: 'Csus2', seq: [[60, 62, 67]] }, { t: 'Cadd9', seq: [[60, 64, 67, 74]] }] },
    { k: 'hoi', q: 'Bản nhạc ghi F/C. Bass đánh nốt gì?', o: ['Fa', 'Đô', 'La', 'Sol'], a: 1, e: 'Chữ sau dấu gạch là nốt trầm.' },
    { k: 'lam', h: 'Làm thử', steps: ['Gặp hợp âm phức tạp khi đệm hát, bạn có thể **giản lược**: Cmaj7 đánh C, Am7 đánh Am, C/E đánh C.', 'Vẫn đúng, chỉ bớt màu.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Bảng ký hiệu mở rộng' },
      {
        k: 'bang',
        head: ['Ký hiệu', 'Các nốt', 'Màu (gợi ý)'],
        rows: [
          ['Cmaj7', 'Đô Mi Sol Si', 'mơ màng'],
          ['Cm7', 'Đô Mi♭ Sol Si♭', 'mềm'],
          ['C7', 'Đô Mi Sol Si♭', 'muốn đi tiếp'],
          ['Cm7♭5', 'Đô Mi♭ Sol♭ Si♭', 'căng, dẫn trong giọng thứ'],
          ['Cadd9', 'Đô Mi Sol Rê', 'trưởng nhưng lấp lánh'],
          ['Cm9', 'Đô Mi♭ Sol Si♭ Rê', 'dày, hiện đại'],
        ],
        play: [[[60, 64, 67, 71]], [[60, 63, 67, 70]], [[60, 64, 67, 70]], [[60, 63, 66, 70]], [[60, 64, 67, 74]], [[60, 63, 67, 70, 74]]],
      },
      { k: 'nho', kind: 'luu-y', t: 'Cột màu là gợi ý do bài tự tổng hợp, không có nguồn.' },
      { k: 'h', t: 'Nối hợp âm cho mượt (voice leading)' },
      {
        k: 'list',
        items: [
          'Tìm nốt chung của hai hợp âm, giữ nguyên nốt đó.',
          'Các nốt còn lại đi tới nốt **gần nhất** của hợp âm sau.',
          'Bass đi riêng, thường đánh nốt gốc.',
        ],
        num: true,
      },
      { k: 'vd', h: 'C sang Am', t: ['Chung Đô và Mi: giữ nguyên.', 'Chỉ có Sol nhích lên La. Một ngón tay di chuyển.'] },
      { k: 'h', t: 'Bass đi xuống từng bậc' },
      {
        k: 'nghe',
        items: [
          { t: 'G – D/F♯ – Em – D', seq: [[43, 59, 62, 67], [42, 57, 62, 66], [40, 59, 64, 67], [38, 57, 62, 66]], gap: 0.9 },
          { t: 'Am – Am/G – Dm/F – E', seq: [[45, 60, 64, 69], [43, 60, 64, 69], [41, 57, 62, 69], [40, 56, 59, 64]], gap: 0.9 },
        ],
        note: 'Nghe nốt thấp nhất: mỗi lần chỉ xuống một bậc.',
      },
    ] },
  ],
  nho: [
    'Đảo 1: nốt ba ở dưới (C/E). Đảo 2: nốt năm ở dưới (C/G). Dùng để các bè đi gần nhau.',
    'V7 về I là lực kéo mạnh nhất.',
    'C7 có Si♭, Cmaj7 có Si. sus thay nốt ba, add thêm nốt.',
  ],
  notes: [
    { h: 'Chữ sau dấu gạch là bass', tag: 'Cách đọc', p: 'C/E là hợp âm C, nốt trầm Mi.' },
    { h: '7 và maj7', tag: 'Hay nhầm', p: 'C7 có Si♭, Cmaj7 có Si.' },
    { h: 'Nhích, đừng nhảy', tag: 'Cách làm', p: 'Giữ nốt chung, nốt còn lại đi tới nốt gần nhất.' },
  ],
  ex: [
    { t: 'mc', q: 'C/E nghĩa là gì?', o: ['Hợp âm C với nốt trầm là Mi', 'Hợp âm C rồi tới hợp âm E', 'C hoặc E đều được', 'Nốt Đô và nốt Mi'], a: 0, e: 'Sau dấu gạch là nốt trầm.' },
    { t: 'mc', q: 'Hợp âm C thế đảo 2 có nốt nào dưới cùng?', o: ['Sol', 'Mi', 'Đô', 'Si'], a: 0, e: 'Đảo 2 là nốt năm ở dưới cùng.' },
    { t: 'mc', q: 'G7 gồm những nốt nào?', o: ['Sol Si Rê Fa', 'Sol Si Rê Fa♯', 'Sol Si♭ Rê Fa', 'Sol Đô Rê Fa'], a: 0, e: 'Sol trưởng thêm quãng 7 thứ là Fa.' },
    { t: 'mc', q: 'Cmaj7 khác C7 ở nốt nào?', o: ['Cmaj7 có Si, C7 có Si♭', 'Cmaj7 có Mi, C7 có Mi♭', 'Cmaj7 không có Sol', 'Không khác nhau'], a: 0, e: 'maj7 dùng quãng 7 trưởng, 7 dùng quãng 7 thứ.' },
    { t: 'mc', q: 'Dsus4 thiếu nốt nào so với D?', o: ['Nốt ba (Fa♯)', 'Nốt gốc (Rê)', 'Nốt năm (La)', 'Không thiếu'], a: 0, e: 'sus4 thay nốt ba bằng nốt bốn (Sol).' },
    { t: 'mc', q: 'Nghe hợp âm. Yên hay đang căng, muốn đi tiếp?', o: ['Căng, muốn đi tiếp', 'Yên'], a: 0, e: 'Đó là G7, muốn về C.', play: [[55, 59, 62, 65]] },
    { t: 'mc', q: 'Vì sao người đệm đàn hay dùng thế đảo?', o: ['Để các nốt đi gần nhau, nghe liền', 'Để đổi tên hợp âm', 'Để chơi to hơn', 'Để đổi giọng của bài'], a: 0, e: 'Tên hợp âm giữ nguyên, chỉ thứ tự nốt thay đổi.' },
    { t: 'mc', q: 'Thế đảo 1 của hợp âm C là gì?', o: ['Mi – Sol – Đô', 'Sol – Đô – Mi', 'Đô – Mi – Sol', 'Đô – Sol – Mi'], a: 0, e: 'Đảo 1: bậc 3 ở dưới. Đảo 2: bậc 5 ở dưới.' },
    { t: 'mc', q: 'Từ C sang Am, giữ nốt chung thì mấy nốt phải di chuyển?', o: ['1', '2', '3', '0'], a: 0, e: 'Đô và Mi giữ nguyên, Sol lên La.' },
    { t: 'mc', q: 'Csus2 gồm những nốt nào?', o: ['Đô Rê Sol', 'Đô Mi Sol', 'Đô Fa Sol', 'Đô Rê Mi Sol'], a: 0, e: 'Nốt hai thay cho nốt ba.' },
    { t: 'mc', q: 'Cadd9 khác Csus2 ở đâu?', o: ['Cadd9 không có Sol', 'Hai cái là một', 'Cadd9 vẫn giữ nốt ba (Mi)', 'Cadd9 có Si♭'], a: 2, e: 'add là thêm, sus là thay.' },
  ],
};

export default unit;
