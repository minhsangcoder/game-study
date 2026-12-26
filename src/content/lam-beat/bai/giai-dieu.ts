// Viết giai điệu và hook: ít nốt, lặp lại, hỏi và đáp.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Tắt nhạc rồi mà bạn vẫn ngân nga, thứ còn lại trong đầu là hook. Nó thường ngắn hơn bạn nghĩ nhiều.',
  src: ['wHook', 'wCall', 'wPenta', 'wOst'],
  tu: [
    { t: 'Hook', n: 'Câu nhạc hoặc câu lời nổi bật, dễ nhớ nhất bài.', dung: 'Đặt ở điệp khúc, lặp nhiều lần, có thể đưa lên mở đầu.', vd: 'Trong “Be My Baby” của The Ronettes, hook là chính câu tựa bài.', loi: 'Viết hook dài và nhiều nốt, không ai hát lại được.', src: ['wHook'] },
    { t: 'Hỏi và đáp (call and response)', n: 'Một câu nêu ra, một câu trả lời, như hai người nói chuyện.', dung: 'Lời hát hỏi, nhạc cụ đáp ở chỗ ca sĩ nghỉ.', vd: 'Trong “Call Me Maybe” của Carly Rae Jepsen, violin đáp lại câu hát.', loi: 'Nhạc cụ hát đè lên lời, hai bên tranh nhau.', src: ['wCall'] },
    { t: 'Thang năm âm (pentatonic)', n: 'Thang chỉ có năm nốt trong một quãng tám.', dung: 'Chọn nốt trong thang này thì ít khi chỏi.', vd: 'La thứ năm âm: La Đô Rê Mi Sol.', loi: 'Nghĩ chỉ dân ca mới dùng. Blues, pop, rock dùng rất nhiều.', src: ['wPenta'] },
    { t: 'Mô típ (motif)', n: 'Ý nhạc rất ngắn, vài nốt, lặp lại và biến đổi.', dung: 'Nghĩ ra một mô típ rồi dùng nó suốt câu.', vd: '“Boléro” của Ravel xoay quanh một nhịp lặp lại suốt bài.', loi: 'Mỗi ô nhịp một ý mới.', src: ['wOst'] },
  ],
  lecture: [
    { k: 'h', t: 'Bốn quy tắc cho người mới' },
    { k: 'list', items: [
      '**Ít nốt.** Mỗi ô nhịp 3 đến 5 nốt là đủ.',
      '**Nốt dài đặt vào nốt của hợp âm.** Nốt ngắn lướt qua thì tự do hơn.',
      '**Đi từng bậc.** Thỉnh thoảng mới nhảy xa một lần.',
      '**Lặp lại.** Nghĩ một nhịp ngắn rồi dùng lại, chỉ đổi vài nốt.',
    ] },
    { k: 'h', t: 'Bắt đầu từ năm nốt' },
    { k: 'p', t: 'Trong bảy nốt của tông, bỏ hai nốt dễ chỏi thì còn năm nốt đi đâu cũng thuận.' },
    {
      k: 'dan',
      from: 57,
      to: 81,
      hl: [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81],
      note: 'Thang năm âm La thứ: La, Đô, Rê, Mi, Sol. Đô trưởng năm âm cũng là năm nốt này, chỉ khác nốt làm nhà.',
    },
    { k: 'h', t: 'Viết câu hỏi, rồi câu trả lời' },
    { k: 'p', t: 'Nhịp của câu là “dài, ngắn ngắn, dài”. **Câu hỏi** nằm ở ô 1 và 2, dừng ở La, một nốt của hợp âm F, nên nghe yên.' },
    { k: 'cuon', song: 'cau-hoi', kind: 'lead', bars: 2 },
    { k: 'p', t: '**Câu trả lời** ở ô 3 và 4 giữ y hệt nhịp, chỉ đổi vài nốt. Ô 3 mở đầu giống ô 1 nên người nghe nhận ra, rồi vọt lên Sol làm điểm nhấn. Ô 4 dừng ở Rê, còn lơ lửng, tai muốn nghe tiếp vòng sau.' },
    { k: 'cuon', song: 'cau-tra-loi', kind: 'lead' },
    { k: 'h', t: 'Năm bước viết hook' },
    {
      k: 'list',
      items: [
        '**Chọn 3 đến 5 nốt** trong thang năm âm.',
        '**Nghĩ nhịp trước, nốt sau.** Gõ tay một nhịp thấy vui, ví dụ “tá, ta tá, ta-ta”, rồi mới gắn nốt.',
        '**Viết một câu** 1 hoặc 2 ô nhịp.',
        '**Lặp lại, đổi phần đuôi.** Câu một và hai giống nhau, câu ba khác đi, câu bốn quay về: **A A B A**.',
        '**Chừa khoảng nghỉ.** Chỗ im cũng thuộc về giai điệu.',
      ],
      num: true,
    },
    {
      k: 'phoi',
      items: [
        { t: 'Câu bay bổng', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-dance', 'pop', { vol: 56 }],
          ['bass', 'bass', 'pop', { vol: 58 }],
          ['chord', 'pad', 'giu', { vol: 52, rev: 35 }],
          ['lead', 'piano', 'bay', { vol: 78, rev: 25 }],
        ] },
        { t: 'Câu nhún', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-dance', 'pop', { vol: 56 }],
          ['bass', 'bass', 'pop', { vol: 58 }],
          ['chord', 'pad', 'giu', { vol: 52, rev: 35 }],
          ['lead', 'pluck', 'nhun', { vol: 74, rev: 25, echo: 20 }],
        ] },
        { t: 'Rơi từng nốt', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-dance', 'pop', { vol: 56 }],
          ['bass', 'bass', 'pop', { vol: 58 }],
          ['chord', 'pad', 'giu', { vol: 52, rev: 35 }],
          ['lead', 'chuong-fm', 'roi', { vol: 72, rev: 30 }],
        ] },
        { t: 'Âm hưởng dân ca', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-dance', 'pop', { vol: 56 }],
          ['bass', 'bass', 'pop', { vol: 58 }],
          ['chord', 'pad', 'giu', { vol: 52, rev: 35 }],
          ['lead', 'sao', 'dan-ca', { vol: 70, rev: 40 }],
        ] },
      ],
      note: 'Bốn câu khác nhau trên cùng một nền.',
    },
    { k: 'nho', t: 'Thử hook bằng nhịp: gõ nó trên một nốt duy nhất. Vẫn nhận ra thì nhịp đã tốt.' },
    {
      k: 'hoi',
      q: 'Nốt đầu ô nhịp ngân hai phách, hợp âm đang là C. Nốt nào chắc chắn thuận?',
      o: ['Fa', 'Rê', 'Mi', 'Si'],
      a: 2,
      e: 'C là Đô Mi Sol. Nốt dài nên là một trong ba nốt này.',
    },
    { k: 'lam', h: 'Hát trước, đặt nốt sau', steps: [
      'Cho trống, bass, đàn chạy lặp. Ngân nga “la la” một câu ngắn, thu bằng điện thoại.',
      'Gõ nhịp của câu đó lên bàn, đặt đúng số nốt ấy lên bảng, tất cả trên một hàng.',
      'Dời từng nốt lên xuống cho giống câu bạn hát.',
      'Lặp câu đó, đổi hai nốt cuối ở lần hai.',
      'Tắt nhạc, đi làm việc khác mười phút. Còn ngân nga lại được thì giữ.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Hình dáng của giai điệu' },
      { k: 'p', t: 'Vẽ giai điệu thành một đường. Đường dễ nghe thường có lên có xuống và có một đỉnh rõ. Đi từng bước gần là chính, nhảy xa một lần để gây chú ý, nhảy lên xong thì bước xuống lại.' },
      { k: 'list', items: [
        'Kết câu ở **nốt gốc** nghe đã xong. Kết ở **nốt ba hoặc năm** nghe còn tiếp.',
        'Nốt cao nhất bài nên để dành cho điệp khúc, đặt ở chữ quan trọng.',
      ] },
      { k: 'h', t: 'Khi có người hát' },
      { k: 'p', t: 'Nhạc cụ đừng hát cùng lúc với lời. Chờ hết câu rồi chen vào vài nốt.' },
      { k: 'phoi', items: [
        { t: 'Chơi liên tục (dành cho đoạn không lời)', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-dance', 'pop', { vol: 56 }],
          ['bass', 'bass', 'pop', { vol: 58 }],
          ['chord', 'pad', 'giu', { vol: 52, rev: 35 }],
          ['lead', 'violin', 'bay', { vol: 66, rev: 40 }],
        ] },
        { t: 'Câu đáp (dành cho đoạn có lời)', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-dance', 'pop', { vol: 56 }],
          ['bass', 'bass', 'pop', { vol: 58 }],
          ['chord', 'pad', 'giu', { vol: 52, rev: 35 }],
          ['lead', 'violin', 'dap', { vol: 66, rev: 40 }],
        ] },
      ] },
      { k: 'h', t: 'Lời Việt và dấu' },
      { k: 'p', t: 'Tiếng Việt có thanh điệu, nên giai điệu cần thuận dấu: chữ dấu sắc thường hợp nốt đi lên hoặc cao, dấu huyền và nặng hợp nốt đi xuống hoặc thấp. Đặt chữ “mà” lên nốt nhảy cao, người nghe dễ nghe thành “má”. Viết xong hãy hát chậm từng câu để kiểm tra.' },
      { k: 'nho', kind: 'luu-y', t: 'Phần lời Việt là kinh nghiệm viết lời, bài tự tổng hợp, không có nguồn.' },
      { k: 'h', t: 'Nghe thấy sai thì sửa ở đâu?' },
      {
        k: 'bang',
        head: ['Nghe thấy', 'Hay do', 'Thử'],
        rows: [
          ['Chỏi', 'Nốt dài không thuộc hợp âm', 'Dời lên hoặc xuống tới nốt hợp âm gần nhất'],
          ['Lan man', 'Mỗi ô một nhịp khác nhau', 'Dùng lại nhịp của ô 1 cho cả bốn ô'],
          ['Rối', 'Quá nhiều nốt', 'Xóa một nửa, giữ nốt ở đầu phách'],
          ['Nhàm', 'Mọi nốt cùng dài, cùng cao', 'Thêm một nốt cao hẳn, hoặc một chỗ nghỉ'],
          ['Lẫn vào tiếng đàn', 'Cùng độ cao với hợp âm', 'Dời cả câu lên một quãng tám, hoặc đổi tiếng'],
        ],
      },
      { k: 'nho', kind: 'luu-y', t: 'Bảng này là gợi ý do bài tự tổng hợp, không có nguồn. Dùng làm điểm bắt đầu rồi chỉnh theo tai.' },
    ] },
  ],
  nho: [
    'Hook ngắn, ít nốt, **lặp lại**.',
    'Nghĩ **nhịp trước, nốt sau**.',
    'Nốt dài đặt vào nốt của hợp âm, nốt ngắn thì tự do.',
    'Câu trả lời giữ nhịp của câu hỏi, đổi vài nốt.',
    'Có người hát thì nhạc cụ chỉ đáp ở chỗ nghỉ.',
  ],
  hoiDap: [
    { q: 'Bí giai điệu thì làm gì?', b: [
      { k: 'p', t: 'Bốn cách: hát theo nền rồi thu lại; giữ nhịp đổi nốt hoặc giữ nốt đổi nhịp một câu đã có; đổi nhạc cụ khác; nghỉ rồi quay lại. Đừng chép giai điệu bài khác, dù chỉ một câu đặc trưng.' },
    ] },
  ],
  notes: [
    { h: 'Nhịp trước, nốt sau', tag: 'Cách viết', p: 'Gõ tay thấy vui rồi mới gắn nốt.' },
    { h: 'A A B A', tag: 'Khung câu', p: 'Lặp, đổi một lần, quay về.' },
    { h: 'Chừa chỗ thở', tag: 'Dễ quên', p: 'Câu nào cũng cần khoảng nghỉ.' },
  ],
  ex: [
    { t: 'mc', q: 'Hook hay thường thế nào?', o: ['Ngắn, ít nốt, lặp lại', 'Dài và nhiều nốt', 'Không bao giờ lặp', 'Luôn thật cao'], a: 0, e: 'Nhớ được là quan trọng nhất.' },
    { t: 'mc', q: 'Nốt dài nên chọn thế nào?', o: ['Nốt thuộc hợp âm đang vang', 'Nốt bất kỳ', 'Nốt cao nhất', 'Nốt ngoài tông'], a: 0, e: 'Nốt dài chói thì ai cũng nghe ra.' },
    { t: 'dan', q: 'Bấm một nốt thuộc thang năm âm La thứ.', from: 60, to: 71, a: [9, 0, 2, 4, 7], e: 'La, Đô, Rê, Mi, Sol.' },
    { t: 'mc', q: 'A A B A nghĩa là gì?', o: ['Câu, lặp lại, câu khác, quay về', 'Bốn câu khác hẳn nhau', 'Bốn câu y hệt nhau', 'Tên hợp âm'], a: 0, e: 'Lặp để nhớ, đổi để không chán.' },
    { t: 'mc', q: 'Lúc ca sĩ đang hát, giai điệu nhạc cụ nên làm gì?', o: ['Im hoặc chơi rất thưa, chờ hết câu rồi đáp', 'Chơi to hơn', 'Chơi y hệt giọng hát', 'Đổi tông'], a: 0, e: 'Hai giai điệu cùng lúc thì người nghe không biết nghe ai.' },
    { t: 'mc', q: 'Câu trả lời nên khác câu hỏi thế nào?', o: ['Giữ nhịp, đổi vài nốt', 'Khác hoàn toàn', 'Giống hệt từng nốt', 'Nhanh gấp đôi'], a: 0, e: 'Quen mà không chán.' },
    { t: 'mc', q: 'Giai điệu nghe rối thì làm gì trước?', o: ['Xóa bớt nốt', 'Thêm nhạc cụ', 'Tăng BPM', 'Thêm vang'], a: 0, e: 'Ba đến năm nốt mỗi ô nhịp là đủ.' },
    { t: 'mc', q: 'Cách dễ nhất để người nghe nhớ giai điệu?', o: ['Lặp lại một nhịp ngắn', 'Dùng thật nhiều nốt', 'Mỗi ô một kiểu', 'Hát thật cao'], a: 0, e: 'Lặp lại tạo ra trí nhớ.' },
    { t: 'mc', q: 'Nốt cao nhất bài nên nằm ở đâu?', o: ['Ở chorus, trên chữ “đắt” nhất', 'Ở intro', 'Ở verse 1', 'Ở outro'], a: 0, e: 'Chorus chứa điểm cao trào của bài.' },
    { t: 'mc', q: 'Chữ có dấu huyền, nặng nên đặt lên nốt thế nào?', o: ['Nốt đi xuống hoặc thấp', 'Nốt nhảy lên cao', 'Nốt cao nhất bài', 'Không ảnh hưởng gì'], a: 0, e: 'Giai điệu phải thuận dấu: đặt “mà” lên nốt nhảy cao dễ nghe thành “má”.' },
    { t: 'mc', q: 'Trong “Call Me Maybe”, thứ gì đáp lại câu hát?', o: ['Trống cái', 'Violin', 'Sáo', 'Một ca sĩ nam'], a: 1, e: 'Đây là ví dụ hỏi và đáp giữa lời và nhạc cụ.' },
    { t: 'mc', q: 'Thang La thứ năm âm gồm những nốt nào?', o: ['La Si Đô Rê Mi', 'La Đô Rê Mi Sol', 'La Đô Mi', 'La Si Đô♯ Mi Fa♯'], a: 1, e: 'Bỏ Si và Fa khỏi La thứ tự nhiên.' },
  ],
};

export default unit;
