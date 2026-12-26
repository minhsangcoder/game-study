// Hợp âm ba: dựng, đọc ký hiệu, trưởng thứ giảm tăng.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Nhìn lời bài hát thấy chữ C, Am, F, G phía trên. Mỗi chữ đó là ba nốt vang cùng lúc, và bạn tự dựng được cả ba.',
  src: ['wTri', 'omtLead', 'hac'],
  tu: [
    { t: 'Hợp âm ba (triad)', n: 'Ba nốt xếp chồng theo quãng 3: gốc, ba, năm.', dung: 'Đệm hát, dựng vòng hợp âm.', vd: 'Đô Mi Sol là Đô trưởng.', loi: 'Chọn ba nốt bất kỳ rồi gọi là hợp âm ba. Ba nốt phải chồng được thành các quãng 3.', src: ['wTri'] },
    { t: 'Nốt gốc (root)', n: 'Nốt đặt tên cho hợp âm.', dung: 'Bass thường đánh nốt này.', vd: 'Nốt gốc của Am là La.', loi: 'Nghĩ nốt thấp nhất luôn là nốt gốc. Khi đảo thế thì không phải.', src: ['wTri', 'omtLead'] },
    { t: 'Ký hiệu hợp âm (lead sheet symbols)', n: 'Chữ và số ghi trên lời hát để biết đánh hợp âm nào.', dung: 'Chữ hoa một mình là trưởng, thêm m là thứ, thêm số 7 là hợp âm bảy.', vd: 'C, Cm, C7, Cmaj7, Csus4 là năm hợp âm khác nhau dựng từ Đô.', loi: 'Đọc nhầm m (thứ) với M hoặc maj (trưởng).', src: ['omtLead'] },
    { t: 'Hợp âm giảm (diminished)', n: 'Hai quãng 3 thứ chồng nhau: 3 + 3 nửa cung.', dung: 'Làm hợp âm nối, tạo căng ngắn rồi đi tiếp.', vd: 'Si Rê Fa là hợp âm bậc bảy của Đô trưởng.', loi: 'Dừng lại lâu ở hợp âm giảm khiến câu nhạc bị treo.', src: ['wTri'] },
  ],
  lecture: [
    { k: 'h', t: 'Dựng hợp âm từ quãng 3' },
    { k: 'p', t: '**Hợp âm** là từ ba nốt trở lên vang cùng lúc. Loại cơ bản nhất là **hợp âm ba**: lấy một nốt trong gam, **bỏ một nốt, lấy một nốt**, rồi lại bỏ một, lấy một.' },
    { k: 'p', t: 'Từ Đô: lấy **Đô**, bỏ Rê, lấy **Mi**, bỏ Fa, lấy **Sol**. Ta có hợp âm Đô trưởng.' },
    { k: 'dan', from: 60, to: 71, hl: [60, 64, 67], note: 'Hợp âm Đô trưởng (C): Đô Mi Sol.' },
    {
      k: 'khuong',
      items: [{ t: 'Từng nốt rồi cùng lúc', s: { v: 'C4=nốt_gốc E4=nốt_ba G4=nốt_năm C4+E4+G4:2=hợp_âm', bpm: 80 } }],
      note: 'Trên khuông, ba nốt xếp như người tuyết: cùng ở trên dòng, hoặc cùng ở trong khe.',
    },
    { k: 'vd', h: 'Dễ hình dung', t: ['Nốt gốc là móng nhà, đặt tên cho hợp âm. Nốt năm là cột, giữ vững. Nốt ba là màu sơn, quyết định sáng hay tối.'] },
    { k: 'h', t: 'Bốn loại hợp âm ba' },
    { k: 'p', t: 'Đếm nửa cung từ nốt gốc lên nốt ba, rồi từ nốt ba lên nốt năm:' },
    {
      k: 'bang',
      head: ['Loại', 'Ký hiệu', 'Công thức', 'Ví dụ', 'Cảm giác'],
      rows: [
        ['Trưởng', 'C', '4 + 3', 'Đô Mi Sol', 'sáng'],
        ['Thứ', 'Cm', '3 + 4', 'Đô Mi♭ Sol', 'trầm'],
        ['Giảm', 'Cdim, C°', '3 + 3', 'Đô Mi♭ Sol♭', 'căng, hồi hộp'],
        ['Tăng', 'Caug, C+', '4 + 4', 'Đô Mi Sol♯', 'lơ lửng, lạ'],
      ],
      play: [[[60, 64, 67]], [[60, 63, 67]], [[60, 63, 66]], [[60, 64, 68]]],
    },
    { k: 'nho', t: 'Trưởng **4-3**, thứ **3-4**. Hạ **nốt ba** của hợp âm trưởng nửa cung là thành thứ. Nốt gốc và nốt năm giữ nguyên.' },
    { k: 'nghe', items: [{ t: 'C rồi Cm', seq: [[60, 64, 67], [60, 63, 67]], gap: 1.3 }, { t: 'G rồi Gm', seq: [[55, 59, 62], [55, 58, 62]], gap: 1.3 }] },
    { k: 'h', t: 'Đọc ký hiệu' },
    { k: 'p', t: 'Trên web hợp âm:' },
    { k: 'list', items: [
      'Chữ cái đứng một mình là **trưởng**: C, F, G.',
      'Có chữ **m** nhỏ là **thứ**: Am, Dm, Em.',
      'Dấu hóa đi liền chữ cái: **F♯m** là Fa thăng thứ, **B♭** là Si giáng trưởng.',
    ] },
    { k: 'nho', kind: 'luu-y', t: '**m** thường là thứ, còn **M** hoa hay **maj** là trưởng. Cm7 và CM7 là hai hợp âm khác hẳn nhau.' },
    {
      k: 'bang',
      head: ['Hợp âm hay gặp', 'Các nốt'],
      rows: [['C', 'Đô Mi Sol'], ['Dm', 'Rê Fa La'], ['Em', 'Mi Sol Si'], ['F', 'Fa La Đô'], ['G', 'Sol Si Rê'], ['Am', 'La Đô Mi']],
      play: [[[60, 64, 67]], [[62, 65, 69]], [[64, 67, 71]], [[53, 57, 60]], [[55, 59, 62]], [[57, 60, 64]]],
    },
    {
      k: 'hoi',
      q: 'Hợp âm Dm gồm những nốt nào?',
      o: ['Rê Fa♯ La', 'Rê Mi La', 'Rê Sol La', 'Rê Fa La'],
      a: 3,
      e: 'Thứ: 3 rồi 4 nửa cung. Rê lên Fa 3, Fa lên La 4.',
    },
    { k: 'lam', h: 'Làm thử', steps: ['Tự dựng hợp âm **D** (Rê trưởng) bằng công thức 4 + 3.', 'Đáp án: Rê Fa♯ La.', 'Rồi hạ nốt ba để ra Dm: Rê Fa La.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Ba nốt gốc đủ đệm một bài' },
      { k: 'p', t: 'Ba hợp âm trưởng dựng trên bậc 1, 4 và 5 của giọng gọi là ba hợp âm chính. Ở Đô trưởng là C, F, G. Ghép lại, ba hợp âm này có đủ cả bảy nốt của gam, nên đệm được rất nhiều bài đơn giản.' },
      { k: 'nghe', items: [{ t: 'C – F – G – C', seq: [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67], [48, 60, 64, 67]], gap: 0.9 }] },
      { k: 'h', t: 'Hai nốt có phải hợp âm không?' },
      { k: 'p', t: 'Guitar rock hay đánh **power chord**: chỉ nốt gốc và nốt năm, ghi C5. Không có nốt ba nên không trưởng, không thứ. Vì thế nó đi được với cả hai.' },
      {
        k: 'nghe',
        items: [
          { t: 'C5: chỉ gốc và năm', seq: [[48, 55, 60]], gap: 1.2 },
          { t: 'C: có Mi', seq: [[48, 55, 60, 64]], gap: 1.2 },
          { t: 'Cm: có Mi♭', seq: [[48, 55, 60, 63]], gap: 1.2 },
        ],
        note: 'Nghe nút đầu rồi hát thêm Mi hoặc Mi♭: chính bạn quyết định nó sáng hay tối.',
      },
      { k: 'nho', kind: 'luu-y', t: 'Khi dựng hợp âm bằng tay thấp quá Đô 3, ba nốt sát nhau nghe đục. Đưa nốt ba lên một quãng tám.' },
    ] },
  ],
  nho: [
    'Nốt ba quyết định trưởng hay thứ.',
    'm là thứ, M hoặc maj là trưởng.',
    'Trưởng 4-3, thứ 3-4, giảm 3-3, tăng 4-4 nửa cung.',
  ],
  notes: [
    { h: 'Trưởng 4-3, thứ 3-4', tag: 'Công thức', p: 'Giảm 3-3, tăng 4-4 (đếm nửa cung).' },
    { h: 'Nốt ba là màu', tag: 'Cốt lõi', p: 'Hạ nốt ba nửa cung là trưởng thành thứ.' },
    { h: 'm và M', tag: 'Hay nhầm', p: 'm là thứ, M hoặc maj là trưởng.' },
  ],
  ex: [
    { t: 'mc', q: 'Hợp âm C gồm những nốt nào?', o: ['Đô Mi Sol', 'Đô Mi♭ Sol', 'Đô Fa La', 'Đô Mi Sol♯'], a: 0, e: 'Gốc Đô, +4 là Mi, +3 là Sol.' },
    { t: 'mc', q: 'Hợp âm Am gồm những nốt nào?', o: ['La Đô Mi', 'La Đô♯ Mi', 'La Rê Fa', 'La Đô Mi♭'], a: 0, e: 'La, +3 là Đô, +4 là Mi.' },
    { t: 'dan', q: 'Bấm nốt ba của hợp âm G (Sol trưởng).', from: 55, to: 71, a: [11], e: 'G là Sol Si Rê, nốt ba là Si.' },
    { t: 'dan', q: 'Bấm nốt ba của hợp âm D (Rê trưởng).', from: 60, to: 71, a: [6], e: 'Rê + 4 nửa cung là Fa♯.' },
    { t: 'mc', q: 'Muốn đổi hợp âm trưởng thành thứ thì làm gì?', o: ['Hạ nốt ba nửa cung', 'Hạ nốt gốc nửa cung', 'Nâng nốt năm nửa cung', 'Bỏ nốt ba'], a: 0, e: 'Từ 4 + 3 thành 3 + 4.' },
    { t: 'mc', q: 'Nghe hợp âm. Trưởng hay thứ?', o: ['Trưởng', 'Thứ'], a: 0, e: 'Rê Fa♯ La là D.', play: [[62, 66, 69]] },
    { t: 'mc', q: 'Nghe hợp âm. Trưởng hay thứ?', o: ['Thứ', 'Trưởng'], a: 0, e: 'Mi Sol Si là Em.', play: [[64, 67, 71]] },
    { t: 'mc', q: 'Đây là hợp âm gì?', o: ['F', 'Am', 'C', 'Dm'], a: 0, e: 'Fa La Đô, cả ba nằm trong khe: Fa trưởng.', score: { v: 'F4+A4+C5:1' } },
    { t: 'mc', q: 'Hợp âm trưởng gồm các nốt cách gốc bao nhiêu nửa cung?', o: ['0 4 7', '0 3 7', '0 3 6', '0 4 8'], a: 0, e: 'Trưởng 0 4 7, thứ 0 3 7, giảm 0 3 6, tăng 0 4 8.' },
    { t: 'mc', q: 'Nghe hợp âm này. Đây là loại gì?', o: ['Trưởng', 'Thứ', 'Tăng', 'Giảm'], a: 3, e: 'Đô Mi♭ Sol♭: 3 + 3 nửa cung, nghe căng.', play: [[60, 63, 66]] },
    { t: 'mc', q: 'Power chord C5 thiếu nốt nào nên không trưởng, không thứ?', o: ['Nốt gốc', 'Nốt năm', 'Nốt ba', 'Nốt bảy'], a: 2, e: 'Chỉ có gốc và năm.' },
  ],
};

export default unit;
