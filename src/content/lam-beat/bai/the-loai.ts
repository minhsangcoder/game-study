// Công thức điểm bắt đầu cho mười thể loại, và ba bản mẫu mở ra xem.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Vì sao nghe hai giây là biết trap hay house? Vì mỗi thể loại có vài thói quen rất rõ về tốc độ, trống và bass.',
  src: ['wTrap', 'wDrill', 'wHouse', 'wBoom', 'wLofi', 'wBolero', 'wSwing', 'wFour'],
  tu: [
    { t: 'Boom bap', n: 'Kiểu hip hop bờ Đông nước Mỹ cuối thập niên 1980, đầu 1990: kick cứng, snare đanh, ít nhạc cụ.', dung: 'Trống to hơn mọi thứ, còn lại để thưa cho rap.', vd: 'DJ Premier và Pete Rock là hai producer tiêu biểu.', loi: 'Làm trống nhỏ và sạch quá, mất chất.', src: ['wBoom'] },
    { t: 'Lo-fi hip hop', n: 'Beat chậm, mờ, có tiếng xì của đĩa than, giai điệu piano hoặc guitar đơn giản.', dung: 'Trống mềm, hợp âm bảy và chín, ít lớp.', vd: 'Nujabes hay được gọi là người đặt nền cho dòng này, qua nhạc phim “Samurai Champloo”.', loi: 'Thêm tiếng đĩa than to át cả nhạc.', src: ['wLofi'] },
    { t: 'Trap', n: 'Hip hop dùng 808 trầm dài và chập chia rất nhanh.', dung: 'Viết quanh 140 BPM, vỗ tay phách ba.', vd: 'Lex Luger, Zaytoven và Metro Boomin là các producer tiêu biểu.', loi: 'Rền chập ở mọi chỗ.', src: ['wTrap'] },
    { t: 'Drill', n: 'Nhánh hip hop từ Chicago, bản Anh có 808 trượt và nhịp đảo phách hơn.', dung: 'Snare lệch chỗ, bass trượt giữa các nốt.', vd: 'BBC tả hàng chập của drill là nhảy cóc và đảo phách.', loi: 'Lấy mẫu trap rồi gọi là drill. Khác nhau ở chỗ snare và cách bass trượt.', src: ['wDrill'] },
    { t: 'House', n: 'Nhạc nhảy có kick đều bốn phách, khoảng 115 đến 130 BPM.', dung: 'Chập mở ở giữa phách, vỗ tay ở hai và bốn.', vd: 'Bass trầm là phần quan trọng của dòng này.', loi: 'Đặt bass trùng kick suốt, mất kiểu trả lời.', src: ['wHouse'] },
  ],
  lecture: [
    { k: 'h', t: 'Công thức là điểm bắt đầu' },
    { k: 'p', t: 'Làm đúng công thức vài lần cho quen tay, rồi phá **một** thứ để ra màu riêng. Bấm nghe từng thể loại trước khi đọc bảng.' },
    {
      k: 'phoi',
      items: [
        { t: 'Ballad 72', bpm: 72, prog: 'C G/B Am F', voices: [
          ['drum', 'trong-that', 'ballad', { vol: 60, rev: 22 }],
          ['bass', 'bass', 'ballad', { vol: 62 }],
          ['chord', 'piano', 'ballad', { vol: 64, rev: 24 }],
          ['lead', 'violin', 'dap', { vol: 56, rev: 40 }],
        ] },
        { t: 'Pop 100', bpm: 100, prog: 'Am F C G', minor: true, voices: [
          ['drum', 'trong-dance', 'pop', { vol: 64 }],
          ['bass', 'bass-tong-hop', 'pop', { vol: 62, duck: 30 }],
          ['chord', 'pluck', 'nhay', { vol: 60, rev: 25 }],
          ['chord', 'pad', 'giu', { vol: 46, rev: 35 }],
        ] },
        { t: 'Lo-fi 78', bpm: 78, prog: 'Dm9 G9 Cmaj7 Am7', swing: 50, vinyl: 40, voices: [
          ['drum', 'trong-lofi', 'lofi', { vol: 68 }],
          ['bass', 'bass-dung', 'nhun', { vol: 64 }],
          ['chord', 'dan-dien', 'lofi', { vol: 62, rev: 18, tone: 65 }],
        ] },
        { t: 'R&B 72', bpm: 72, prog: 'Fmaj9 Em7 Dm9 Cmaj7', swing: 25, voices: [['drum', 'trong-808', 'rnb', { vol: 62 }], ['bass', 'bass', 'rnb', { vol: 66 }], ['chord', 'dan-dien', 'rnb', { vol: 62, rev: 22 }]] },
      ],
      note: 'Nhóm chậm và vừa.',
    },
    {
      k: 'phoi',
      items: [
        { t: 'Trap 140', bpm: 140, prog: 'Am Am F E', minor: true, voices: [['drum', 'trong-808', 'trap', { vol: 66 }], ['bass', 'bass-808', '808', { vol: 74 }], ['lead', 'chuong-fm', 'chuong', { vol: 56, rev: 35 }]] },
        { t: 'Drill 142', bpm: 142, prog: 'Am Am F E', minor: true, voices: [['drum', 'trong-808', 'drill', { vol: 66 }], ['bass', 'bass-808', 'drill', { vol: 74 }], ['lead', 'piano', 'toi', { vol: 58, rev: 30 }]] },
        { t: 'Boom bap 90', bpm: 90, prog: 'Am7 Dm7', minor: true, swing: 40, bars: 4, voices: [
          ['drum', 'trong-that', 'boombap', { vol: 74 }],
          ['bass', 'bass-dung', 'boombap', { vol: 66 }],
          ['chord', 'piano', 'lofi', { vol: 52, tone: 60 }],
        ] },
        { t: 'House 124', bpm: 124, prog: 'Am7 Fmaj7', minor: true, bars: 4, voices: [
          ['drum', 'trong-dance', 'house', { vol: 68 }],
          ['bass', 'bass-tong-hop', 'ngoai', { vol: 72, duck: 40 }],
          ['chord', 'organ', 'house', { vol: 56, rev: 18 }],
        ] },
      ],
      note: 'Nhóm rap và nhạc nhảy.',
    },
    {
      k: 'phoi',
      items: [
        { t: 'Bolero 96', bpm: 96, prog: 'Am Dm E7 Am', minor: true, voices: [
          ['drum', 'trong-that', 'bolero', { vol: 58 }],
          ['bass', 'bass-dung', 'bolero', { vol: 64 }],
          ['chord', 'guitar-go', 'bolero', { vol: 66, rev: 18 }],
        ] },
        { t: 'Dân gian mới 92', bpm: 92, prog: 'Am G Am Em', minor: true, voices: [
          ['drum', 'trong-lofi', 'pop', { vol: 58 }],
          ['bass', 'bass', 'giu', { vol: 62 }],
          ['chord', 'pad', 'giu', { vol: 50, rev: 35 }],
          ['lead', 'dan-tranh', 'dan-ca', { vol: 70, rev: 30 }],
        ] },
      ],
      note: 'Hai màu quen tai người Việt.',
    },
    { k: 'h', t: 'Bảng công thức' },
    {
      k: 'bang',
      head: ['Thể loại', 'BPM', 'Trống', 'Bass', 'Dấu hiệu nhận ra'],
      rows: [
        ['Ballad', '60–84', 'Gõ vành ở lời, snare đầy ở điệp khúc', 'Nốt gốc, dài', 'Cả bài là một đường đi lên'],
        ['Pop', '88–120', 'Kick đảo phách, clap chồng snare', 'Khóa với kick', 'Một tiếng pluck làm dấu ấn'],
        ['Lo-fi', '68–90', 'Mềm, có swing, không crash', 'Bass đứng', 'Hợp âm bảy và chín, tiếng đĩa than'],
        ['R&B', '62–96', 'Kick lệch, chập rền nhẹ', 'Tròn, có chỗ nghỉ', 'Khoảng trống giữa các tiếng'],
        ['Trap', '126–160', 'Vỗ tay phách ba, chập chạy nhanh', '808 dài', 'Giai điệu 3 đến 5 nốt, tối'],
        ['Drill', '136–150', 'Snare lệch ở ô thứ hai', '808 trượt', 'Chập nhảy cóc'],
        ['Boom bap', '80–98', 'Kick, snare to và mộc', 'Vài nốt', 'Trống to hơn mọi thứ'],
        ['House', '115–130', 'Kick bốn phách, chập giữa phách', 'Ngoài phách', 'Mọi thứ nhún theo kick'],
        ['Bolero Việt', 'thong thả', 'Conga, bongo thay snare', 'Gốc và quãng năm', 'Giọng thứ, bậc 5 trưởng'],
        ['Dân gian mới', 'tùy bài', 'Trống hiện đại, nhẹ', 'Đơn giản', 'Thang năm âm, sáo, đàn tranh'],
      ],
    },
    { k: 'nho', kind: 'luu-y', t: 'Bảng này là gợi ý do bài tự tổng hợp. Phần có nguồn: tốc độ house và trap, trống boom bap, 808 trượt của drill Anh, tính chất lo-fi.' },
    {
      k: 'hoi',
      q: 'Bạn nghe kick đều bốn phách, chập mở ở giữa phách, khoảng 124 BPM. Đó là gì?',
      o: ['Trap', 'Boom bap', 'Ballad', 'House'],
      a: 3,
      e: 'Kick bốn phách và chập giữa phách là dấu hiệu rõ nhất của house.',
    },
    { k: 'lam', h: 'Mổ xẻ một beat bạn thích', steps: [
      'Đếm BPM, tìm tông bằng cách dò nốt nghe yên nhất.',
      'Kẻ bảng: cột là các đoạn, hàng là các nhạc cụ. Nghe và tích ô có tiếng.',
      'Chép mẫu trống của điệp khúc lên lưới 16 bước.',
      'Làm một beat **cùng khung nhưng khác hợp âm, khác giai điệu, khác tiếng**.',
      'Học khung thì được, chép giai điệu thì không.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Ba bản mẫu mở ra xem' },
      { k: 'p', t: 'Tự đặt theo bảng trước, rồi mới bấm nghe bản mẫu để so. Số trong bảng là **bước** trong một ô nhịp, từ 1 đến 16.' },
      { k: 'h', t: 'Ballad, 72 BPM, C G Am F' },
      {
        k: 'trong',
        bpm: 72,
        kit: 'trong-that',
        rows: [['hat', 'x.x.x.x.x.x.x.x.'], ['snare', '....X.......X...'], ['kick', 'X.......X.x.....']],
        note: 'Làm một ô rồi lặp ra cả đoạn.',
      },
      {
        k: 'bang',
        head: ['Lớp', 'Đặt thế nào'],
        rows: [
          ['Piano', 'Cả hợp âm, dài một phách, ở bước 1, 5, 9, 13'],
          ['Bass', 'Nốt gốc dài nửa ô, ở bước 1 và 9'],
          ['Violin', 'Mỗi ô hai nốt: bước 5 dài một phách, bước 9 dài nửa ô'],
        ],
      },
      { k: 'cuon', song: 'tay-ballad', kind: 'lead', note: 'Mỗi ô nhịp nghỉ một phách rồi mới vào, nghe như đang thở.' },
      { k: 'h', t: 'Lo-fi, 78 BPM, Dm7 G7 Cmaj7 Am7' },
      {
        k: 'trong',
        bpm: 78,
        kit: 'trong-lofi',
        swing: 55,
        rows: [['hat', 'x.o.x.o.x.o.x.o.'], ['snare', '....x.......x...'], ['kick', 'X......xX.......']],
        note: 'Chập xen kẽ vừa và nhẹ, có swing.',
      },
      {
        k: 'bang',
        head: ['Lớp', 'Đặt thế nào'],
        rows: [
          ['Piano điện', 'Cả hợp âm ở bước 1 (dài 6 bước) và bước 7 (dài 10 bước)'],
          ['Bass đứng', 'Nốt gốc ở bước 1, nốt gốc ngắn ở bước 8, nốt năm ở bước 9'],
          ['Giai điệu', 'Hai nốt, chỉ ở ô nhịp 1 và 3. Lo-fi cần chỗ trống'],
        ],
      },
      { k: 'cuon', song: 'tay-lofi', kind: 'chord', note: 'Tiếng thứ hai vào lệch phách.' },
      { k: 'h', t: 'Trap, 140 BPM, Am Am F E' },
      {
        k: 'trong',
        bpm: 140,
        kit: 'trong-808',
        rows: [['hat', 'x.x.x.x.x.x.2.x.x.x.x.3.x.x.x.4.'], ['clap', '........X...............X.......'], ['kick', 'X.....x...x.....X..x......x.....']],
        note: 'Mẫu dài hai ô nhịp.',
      },
      {
        k: 'bang',
        head: ['Lớp', 'Đặt thế nào'],
        rows: [
          ['808', 'Bám đúng từng tiếng kick, nốt dài tới tiếng kế tiếp'],
          ['Piano', 'Cả hợp âm ngân hết ô, làm tối bớt, để nhỏ'],
          ['Chuông', 'Bốn nốt đi xuống ở ô 1, rồi nghỉ gần hết ô 2'],
        ],
      },
      { k: 'cuon', song: 'tay-trap', kind: 'bass', note: 'Các nốt bass bắt đầu cùng lúc với kick.' },
      { k: 'h', t: 'Khung trống drill' },
      {
        k: 'trong',
        bpm: 142,
        kit: 'trong-808',
        rows: [['hat', 'x..x..x.x..x..x.x..x..x.x..x.3x.'], ['snare', '........X...................X...'], ['kick', 'X.....x....x....X..x......x.....']],
        note: 'Khung trống drill hai ô nhịp. Chú ý snare thứ hai trễ hơn chỗ bạn đoán.',
      },
      { k: 'h', t: 'Biến công thức thành của bạn' },
      {
        k: 'list',
        items: ['Đổi BPM lên hoặc xuống 5 đến 10.', 'Đổi nhạc cụ giai điệu.', 'Dời một tiếng kick.', 'Đổi hai hợp âm cuối.', 'Xóa giai điệu, viết câu mới.'],
        num: true,
      },
    ] },
  ],
  nho: [
    'Công thức là **điểm bắt đầu**. Làm đúng vài lần rồi phá một thứ.',
    'House: kick bốn phách. Trap: vỗ tay phách ba, 808 dài. Drill: snare lệch, 808 trượt.',
    'Boom bap: trống to, còn lại thưa. Lo-fi: mềm, có swing, hợp âm bảy và chín.',
    'Bolero: conga thay snare, giọng thứ, bậc 5 trưởng.',
    'Học khung của bài khác thì được, chép giai điệu thì không.',
  ],
  hoiDap: [
    { q: 'Trộn hai thể loại được không?', b: [
      { k: 'p', t: 'Được, và nhiều bài hay ra đời như vậy. Giữ khung của một thể loại, mượn đúng một hai thứ của thể loại kia, ví dụ trống trap với đàn tranh. Mượn hết cả hai thì người nghe không bám vào đâu được.' },
    ] },
  ],
  notes: [
    { h: 'Phá một thứ', tag: 'Màu riêng', p: 'Giữ khung, đổi đúng một thói quen.' },
    { h: 'Drill khác trap', tag: 'Snare và bass', p: 'Snare lệch, 808 trượt.' },
    { h: 'Khung, không giai điệu', tag: 'Học từ bài khác', p: 'Chép khung được, chép giai điệu thì không.' },
  ],
  ex: [
    { t: 'mc', q: 'Đặc điểm nhận ra drill trên hàng snare?', o: ['Snare ở ô thứ hai rơi vào phách bốn', 'Snare ở mọi phách', 'Không có snare', 'Snare ở phách hai và bốn'], a: 0, e: 'Phách ba ở ô đầu, phách bốn ở ô sau.' },
    { t: 'mc', q: 'House có bass đánh ở đâu?', o: ['Ngoài phách, sau kick', 'Cùng lúc với kick', 'Chỉ đầu bài', 'Không có bass'], a: 0, e: 'Kick đánh, bass trả lời.' },
    { t: 'mc', q: 'Beat để rap nên có mấy giai điệu chính?', o: ['Một', 'Bốn', 'Càng nhiều càng hay', 'Sáu'], a: 0, e: 'Người rap là nhạc cụ chính.' },
    { t: 'mc', q: 'Khi học từ beat người khác, phần nào không được chép?', o: ['Giai điệu', 'BPM', 'Số ô nhịp', 'Ý tưởng bỏ bass ở đoạn chuẩn bị'], a: 0, e: 'Giai điệu là phần sáng tạo được bảo hộ.' },
    { t: 'mc', q: 'Tiếng vỗ tay trong mẫu trap rơi vào đâu?', o: ['Phách 3', 'Phách 2 và 4', 'Phách 1', 'Mọi phách'], a: 0, e: 'Nên 140 BPM nghe như 70.' },
    { t: 'mc', q: 'Bass trap nên đặt theo tiếng nào?', o: ['Trống cái', 'Chập', 'Vỗ tay', 'Giai điệu'], a: 0, e: 'Nốt bass bắt đầu cùng lúc với trống cái.' },
    { t: 'mc', q: 'Người hay được gọi là đặt nền cho lo-fi hip hop?', o: ['Rick Rubin', 'Carlton Barrett', 'Nujabes', 'Phil Collins'], a: 2, e: 'Nhạc của Nujabes cho “Samurai Champloo” đưa dòng này tới nhiều người.' },
    { t: 'mc', q: 'House thường nằm trong khoảng BPM nào?', o: ['60 đến 80', '115 đến 130', '140 đến 170', '80 đến 95'], a: 1, e: 'Khoảng 115 đến 130 BPM.' },
    { t: 'mc', q: 'Thứ gì nên to nhất trong boom bap?', o: ['Pad', 'Kick và snare', 'Sáo', 'Vang'], a: 1, e: 'Bản mix của boom bap đẩy kick và snare lên trước.' },
    { t: 'mc', q: 'Bolero Việt thường dùng tiếng gì giữ nhịp thay snare?', o: ['Chập mở', 'Crash', '808', 'Conga hoặc bongo'], a: 3, e: 'Tiếng gõ trầm bổng làm nhịp thong thả.' },
    { t: 'mc', q: 'Vì sao đung đưa (swing) hợp boom bap?', o: ['Làm bài nhanh hơn', 'Nhịp chia dài ngắn làm người nghe gật đầu', 'Làm bass trầm hơn', 'Để dễ xuất file'], a: 1, e: 'Boom bap dùng nhịp đung đưa, hay làm trên các máy như Akai MPC hay E-mu SP-1200.' },
  ],
};

export default unit;
