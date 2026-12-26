// Từ một vòng lặp thành cả bài: các đoạn, năng lượng, chuyển đoạn.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bạn có một vòng lặp tám ô nhịp nghe rất đã, rồi kẹt luôn ở đó. Chỗ này nhiều người kẹt, và lối ra dễ hơn bạn tưởng.',
  src: ['wStruct', 'wDrop', 'wArr', 'aStruct', 'wFill'],
  tu: [
    { t: 'Lời, điệp khúc (verse, chorus)', n: 'Lời kể chuyện, chữ đổi mỗi lần. Điệp khúc mang ý chính và hook, lặp lại gần như nguyên.', dung: 'Lời thưa, điệp khúc đầy.', vd: '“The Boys Are Back in Town” của Thin Lizzy lặp một câu ở điệp khúc theo kiểu hỏi đáp.', loi: 'Lời đã đầy sẵn, tới điệp khúc không còn gì để thêm.', src: ['wStruct'] },
    { t: 'Chuẩn bị (pre-chorus)', n: 'Đoạn nối lời với điệp khúc, làm người nghe chờ.', dung: 'Thường 4 hoặc 8 ô nhịp, căng dần.', vd: 'Bỏ bass ở đoạn này, điệp khúc trả lại thì nghe nặng hẳn.', loi: 'Kéo dài quá, sự chờ thành sốt ruột.', src: ['wStruct'] },
    { t: 'Cầu nối (bridge)', n: 'Đoạn khác hẳn phần còn lại, thường sau điệp khúc thứ hai.', dung: 'Đổi hợp âm, đổi nhạc cụ hoặc bỏ gần hết trống.', vd: '“Take Me Home, Country Roads” có cầu nối, “You Are the Sunshine of My Life” thì không.', loi: 'Nghĩ bài nào cũng phải có.', src: ['wStruct'] },
    { t: 'Drop', n: 'Chỗ nhịp hoặc bass đổi đột ngột sau một quãng dồn lên. Thường là chỗ to nhất của bài nhạc điện tử.', dung: 'Trước drop: dồn trống, tăng dần, rồi ngừng một nhịp.', vd: '“We Found Love” của Rihanna và Calvin Harris (2011).', loi: 'Dồn rất căng mà drop không to hơn đoạn trước.', src: ['wDrop'] },
  ],
  lecture: [
    { k: 'h', t: 'Vòng lặp của bạn chính là điệp khúc' },
    { k: 'p', t: 'Đoạn đầy đủ nhất mà bạn vừa làm là **điệp khúc**. Các đoạn khác là điệp khúc **bớt đi**. Bạn không phải viết thêm, bạn chép ra rồi xóa bớt.' },
    { k: 'vd', h: 'Dễ hình dung', t: [
      'Một căn phòng bật đủ đèn là điệp khúc. Tắt đèn trần, chừa đèn bàn là đoạn lời. Chỉ còn ánh sáng ngoài cửa sổ là mở đầu. Vẫn căn phòng đó, bạn chỉ bật tắt công tắc.',
    ] },
    { k: 'h', t: 'Các đoạn và việc của chúng' },
    {
      k: 'bang',
      head: ['Đoạn', 'Hay dài', 'Việc của nó', 'Để lại gì'],
      rows: [
        ['Mở đầu (intro)', '4 hoặc 8 ô', 'Kéo người nghe vào', 'Một hai nhạc cụ'],
        ['Lời (verse)', '8 hoặc 16 ô', 'Kể chuyện', 'Trống nhẹ, bass, đàn'],
        ['Chuẩn bị (pre-chorus)', '4 hoặc 8 ô', 'Căng dần', 'Bỏ bass hoặc bỏ kick'],
        ['Điệp khúc (chorus)', '8 hoặc 16 ô', 'Đầy nhất, nhớ nhất', 'Tất cả'],
        ['Cầu nối (bridge)', '4 hoặc 8 ô', 'Đổi không khí', 'Vài nhạc cụ, hợp âm khác'],
        ['Kết (outro)', '4 đến 8 ô', 'Hạ xuống', 'Chỉ đàn, hoặc nhỏ dần'],
      ],
    },
    { k: 'nho', kind: 'luu-y', t: 'Độ dài trong bảng là khoảng hay gặp, bài tự tổng hợp. Đoạn nhạc pop thường dài bội số của 4 ô nhịp.' },
    {
      k: 'phoi',
      items: [
        { t: 'Lời (3 nhạc cụ)', bpm: 100, bars: 4, minor: true, prog: 'Am F C G', lv: 1, voices: [['drum', 'trong-dance', 'pop', { vol: 62 }], ['bass', 'bass-tong-hop', 'pop', { vol: 58 }], ['chord', 'pluck', 'nhay', { vol: 58, rev: 25 }]] },
        { t: 'Chuẩn bị (căng dần)', bpm: 100, bars: 4, minor: true, prog: 'Dm Em F G', lv: 2, voices: [['drum', 'trong-dance', 'pop', { vol: 60 }], ['chord', 'pluck', 'nhay', { vol: 58, rev: 25 }], ['chord', 'pad', 'giu', { vol: 58, rev: 35 }]] },
        { t: 'Điệp khúc (đầy)', bpm: 100, bars: 4, minor: true, prog: 'F G Em Am', lv: 3, voices: [
          ['drum', 'trong-dance', 'pop', { vol: 64 }],
          ['bass', 'bass-tong-hop', 'pop', { vol: 60 }],
          ['chord', 'piano', 'lech', { vol: 58 }],
          ['chord', 'pad', 'giu', { vol: 56, rev: 35 }],
          ['lead', 'lead', 'nhun', { vol: 60, rev: 25, echo: 20 }],
        ] },
      ],
      note: 'Bấm lần lượt. Đoạn chuẩn bị bỏ bass để điệp khúc vào nghe nặng hẳn.',
    },
    { k: 'h', t: 'Đường năng lượng' },
    { k: 'p', t: 'Cho mỗi đoạn một điểm từ 1 đến 10. Đường nên **có lên có xuống**, ví dụ 2, 4, 6, 8, 5, 6, 8, 3, 10, 2. Ngay trước điệp khúc cuối là chỗ **thấp**. Có thấp thì cao mới thấy cao.' },
    { k: 'h', t: 'Bảy cách chuyển đoạn' },
    {
      k: 'list',
      items: [
        '**Câu dồn trống** ở phách cuối.',
        '**Im bặt** nửa ô hoặc một ô trước điệp khúc. Tốn không đồng nào mà rất mạnh.',
        '**Bỏ bass** ở đoạn chuẩn bị, trả lại ở điệp khúc.',
        '**Crash** ở phách đầu đoạn mới.',
        '**Tiếng dâng (riser)**: tiếng ồn hoặc nốt cao dần.',
        '**Đổi hợp âm cuối** thành bậc 5 để kéo sang.',
        '**Đổi nhạc cụ chính**: lời dùng guitar, điệp khúc sang piano.',
      ],
      num: true,
    },
    {
      k: 'hoi',
      q: 'Điệp khúc của bạn không bùng lên. Sửa ở đâu trước?',
      o: ['Thêm năm lớp vào điệp khúc', 'Bớt nhạc cụ ở đoạn trước nó', 'Tăng BPM ở điệp khúc', 'Làm điệp khúc dài gấp đôi'],
      a: 1,
      e: 'Điệp khúc to nhờ so với đoạn trước. Bớt đoạn trước dễ hơn thêm đoạn sau.',
    },
    { k: 'lam', h: 'Biến vòng lặp thành bài hai phút', steps: [
      'Chép vòng lặp ra cho đủ khoảng 48 ô nhịp.',
      'Đánh dấu: mở đầu 4, lời 8, chuẩn bị 4, điệp khúc 8, lời 8, chuẩn bị 4, điệp khúc 8, kết 4.',
      'Xóa bớt: mở đầu chỉ còn đàn; lời bỏ giai điệu; chuẩn bị bỏ bass.',
      'Thêm một câu dồn hoặc khoảng im trước mỗi điệp khúc.',
      'Nghe hết một lượt không đụng tay, ghi chỗ thấy chán. Chỗ đó thêm hoặc bớt đúng **một** thứ.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Bốn bộ khung' },
      {
        k: 'bang',
        head: ['Kiểu bài', 'Thứ tự'],
        rows: [
          ['Pop, ballad', 'Mở đầu, Lời 1, Chuẩn bị, Điệp khúc, Lời 2, Chuẩn bị, Điệp khúc, Cầu nối, Điệp khúc cuối, Kết'],
          ['Rap', 'Mở đầu 4 đến 8, Hook 8, Lời 16, Hook 8, Lời 16, Hook 8, Kết'],
          ['Video ngắn', 'Mở đầu 2 đến 4, Điệp khúc 8, Kết'],
          ['EDM', 'Mở đầu, Lời, Dồn (build), Bùng (drop), Lắng (break), Dồn, Bùng, Kết'],
        ],
      },
      { k: 'nho', kind: 'luu-y', t: 'Bảng này là gợi ý do bài tự tổng hợp, không có nguồn. Dùng làm điểm bắt đầu rồi chỉnh theo tai.' },
      { k: 'p', t: 'Sơ đồ hay được ghi bằng chữ: A là lời, B là điệp khúc, C là cầu nối. Khung **ABABCB** có trong “What’s Love Got to Do with It?” của Tina Turner và “Sharp Dressed Man” của ZZ Top.' },
      { k: 'h', t: 'Lần quay lại phải khác một chút' },
      { k: 'p', t: 'Lời hai giống lời một y hệt thì dễ nhàm. Thêm một thứ nhỏ: shaker, tiếng bè, câu đáp. Hoặc bớt một thứ: hai ô đầu bỏ trống. Điệp khúc cuối thì thêm một thứ mới hẳn.' },
      { k: 'h', t: 'Bớt là một cách phối' },
      { k: 'p', t: 'Mở điệp khúc, tắt lần lượt từng nhạc cụ. Tắt cái nào mà không thấy mất gì thì bỏ hẳn.' },
      { k: 'h', t: 'Khung nhạc điện tử' },
      { k: 'p', t: 'Mở đầu dài cho DJ trộn, rồi lắng, dồn, drop, lắng, dồn, drop, kết. Đoạn dồn thường có trống dồn nhanh dần và âm lượng tăng dần.' },
      { k: 'phoi', items: [
        { t: 'Dồn (chưa có kick)', bpm: 124, prog: 'Am F C G', minor: true, lv: 1, voices: [['drum', 'trong-dance', 'house', { vol: 40 }], ['chord', 'pad', 'giu', { vol: 66, rev: 35 }]] },
        { t: 'Drop', bpm: 124, prog: 'Am F C G', minor: true, lv: 3, voices: [
          ['drum', 'trong-dance', 'house', { vol: 70 }],
          ['bass', 'bass-tong-hop', 'ngoai', { vol: 76, duck: 50 }],
          ['chord', 'pad', 'giu', { vol: 62, rev: 25, duck: 60 }],
          ['lead', 'pluck', 'nhun', { vol: 62, rev: 25 }],
        ] },
      ] },
    ] },
  ],
  nho: [
    'Vòng lặp đầy đủ là **điệp khúc**. Các đoạn khác là điệp khúc bớt đi.',
    'Đoạn thường dài 4, 8 hoặc 16 ô nhịp.',
    'Trước chỗ cao phải có chỗ **thấp**.',
    'Điệp khúc yếu thì bớt đoạn trước, đừng thêm vào điệp khúc.',
    'Mỗi lần quay lại, đổi một thứ nhỏ.',
  ],
  hoiDap: [
    { q: 'Bài nên dài bao lâu?', b: [
      { k: 'p', t: 'Không có luật. Tính trước cho dễ: số ô nhịp nhân 240 chia BPM ra số giây. 76 ô ở 100 BPM là khoảng 3 phút. Bản cho video ngắn có khi chỉ cần 12 đến 16 ô.' },
    ] },
  ],
  notes: [
    { h: 'Chép rồi xóa', tag: 'Cách dựng bài', p: 'Nhanh hơn viết thêm từ đầu.' },
    { h: 'Thấp trước cao', tag: 'Năng lượng', p: 'Hạ xuống ngay trước điệp khúc cuối.' },
    { h: 'Im nửa ô', tag: 'Chuyển đoạn', p: 'Không tốn nhạc cụ nào.' },
  ],
  ex: [
    { t: 'mc', q: 'Loop đầy đủ bạn làm đầu tiên nên dùng làm gì?', o: ['Điệp khúc', 'Mở đầu', 'Kết', 'Cầu nối'], a: 0, e: 'Các đoạn khác là bản bớt đi.' },
    { t: 'mc', q: 'Ở 120 BPM, 8 ô nhịp 4/4 dài bao lâu?', o: ['16 giây', '8 giây', '32 giây', '24 giây'], a: 0, e: '240 chia 120 là 2 giây mỗi ô, nhân 8.' },
    { t: 'mc', q: 'Muốn điệp khúc cuối bùng nổ thì ngay trước đó nên làm gì?', o: ['Hạ năng lượng xuống thấp', 'Tăng dần to hết cỡ', 'Đổi BPM', 'Thêm thật nhiều nhạc cụ'], a: 0, e: 'Có tương phản mới thấy cao.' },
    { t: 'mc', q: 'Cách chuyển đoạn nào rẻ mà mạnh nhất?', o: ['Im bặt ngay trước điệp khúc', 'Thêm bass', 'Tăng vang cả bài', 'Lặp lại đoạn cũ'], a: 0, e: 'Khoảng lặng làm tai chờ đợi.' },
    { t: 'mc', q: 'Lời 2 nên thế nào so với lời 1?', o: ['Gần giống, thêm hoặc bớt một thứ nhỏ', 'Y hệt', 'Khác hẳn tông và tốc độ', 'Bỏ hẳn'], a: 0, e: 'Quen nhưng vẫn có cái mới.' },
    { t: 'mc', q: 'Vì sao tắt giai điệu ở đoạn Lời?', o: ['Để nhường chỗ cho giọng và điệp khúc vào nổi hơn', 'Vì hết nốt', 'Để bài ngắn lại', 'Vì giai điệu sai'], a: 0, e: 'Vắng trước thì đầy sau mới thấy.' },
    { t: 'mc', q: 'Điệp khúc cuối nên thế nào?', o: ['Thêm một thứ mới so với lần trước', 'Giống hệt', 'Nhỏ nhất bài', 'Chỉ còn trống'], a: 0, e: 'Cho người nghe thấy bài đang đi lên.' },
    { t: 'mc', q: 'Đoạn nào dâng lên, tạo chờ đợi ngay trước chorus?', o: ['Pre-chorus', 'Verse', 'Outro', 'Intro'], a: 0, e: 'Pre-chorus 4–8 ô, dẫn vào hook.' },
    { t: 'mc', q: 'Build-up trong EDM thường có gì?', o: ['Snare roll, riser, filter mở dần, pitch lên', 'Tắt hết nhạc 16 ô', 'Chỉ còn giọng hát', 'Kick + bass đầy đủ'], a: 0, e: 'Kick + bass + lead đầy đủ là drop.' },
    { t: 'mc', q: 'Trong sơ đồ ABABCB, chữ C thường là gì?', o: ['Điệp khúc', 'Mở đầu', 'Cầu nối', 'Kết'], a: 2, e: 'A là lời, B là điệp khúc, C là đoạn khác hẳn.' },
    { t: 'mc', q: 'Đoạn nào thường giữ nguyên chữ mỗi lần quay lại?', o: ['Điệp khúc', 'Lời', 'Mở đầu', 'Cầu nối'], a: 0, e: 'Lời kể tiếp câu chuyện nên đổi chữ, điệp khúc lặp lại ý chính.' },
  ],
};

export default unit;
