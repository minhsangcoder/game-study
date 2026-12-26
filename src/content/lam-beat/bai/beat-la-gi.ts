// Beat gồm những lớp nào, thứ tự làm một beat.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Tắt giọng hát của một bài bạn thích, phần còn lại chính là beat. Nghe cả cục thì rối, nhưng tách ra thì thường chỉ có vài lớp, mỗi lớp một việc.',
  src: ['wHip', 'wDaw', 'wMidi', 'wSamp', 'wLoop', 'aLm'],
  tu: [
    { t: 'Beat', n: 'Phần nhạc không có giọng, để người ta hát hoặc rap lên.', dung: 'Nói “làm beat” là làm cả phần nhạc nền, không chỉ phần trống.', vd: 'Một bài hip hop thường gồm hai phần: phần nhạc (beat) và phần rap.', loi: 'Nghĩ beat chỉ là tiếng trống. Trống mới là một lớp.', src: ['wHip'] },
    { t: 'Producer, beatmaker', n: 'Beatmaker là người lập trình phần nhạc, từ số không hoặc từ sample. Producer rộng hơn, có thể lo cả buổi thu.', dung: 'Người mới thường bắt đầu với vai beatmaker.', vd: 'Rick Rubin dùng các vòng lặp cắt từ Black Sabbath và Led Zeppelin cho album “Licensed to Ill” (1986) của Beastie Boys.', loi: 'Dùng hai từ như nhau. Người cho thuê beat chưa chắc đã lo phần thu giọng và mix.', src: ['wHip'] },
    { t: 'DAW', n: 'Phần mềm để thu, sửa và làm nhạc.', dung: 'Mỗi nhạc cụ nằm trên một track, có chỉnh to nhỏ, trái phải, hiệu ứng.', vd: 'FL Studio, Ableton Live, Logic Pro, GarageBand, BandLab đều là DAW.', loi: 'Đổi phần mềm liên tục vì nghĩ phần mềm làm nhạc hay hơn. Khái niệm ở mọi DAW gần như nhau.', src: ['wDaw'] },
    { t: 'MIDI', n: 'Bản ghi “nốt nào, mạnh bao nhiêu, lúc nào”, không chứa âm thanh.', dung: 'Đổi nhạc cụ mà nốt vẫn giữ nguyên.', vd: 'File MIDI có thể nhẹ hơn bản thu tương đương cả nghìn lần, vì nó chỉ chứa lệnh.', loi: 'Gửi file MIDI cho bạn nghe rồi thắc mắc sao tiếng khác hẳn. Máy nào phát thì dùng tiếng của máy đó.', src: ['wMidi'] },
  ],
  lecture: [
    { k: 'h', t: 'Năm lớp của một beat' },
    { k: 'p', t: 'Bạn không cần chơi giỏi nhạc cụ nào để bắt đầu. Bạn cần **nghe ra từng lớp**, biết lớp nào làm việc gì, và biết khi nào nên bớt đi.' },
    {
      k: 'bang',
      head: ['Lớp', 'Nhiệm vụ', 'Nhạc cụ hay dùng'],
      rows: [
        ['Trống', 'Giữ nhịp, làm người nghe nhún', 'Trống cái, trống lẫy, chập, vỗ tay'],
        ['Bass', 'Nền trầm, nối trống với hợp âm', 'Bass điện, 808, bass điện tử'],
        ['Hợp âm', 'Tạo cảm xúc: vui, buồn, căng', 'Piano, guitar, organ, piano điện'],
        ['Nền', 'Lấp khoảng trống phía sau, làm rộng', 'Pad, dàn dây, hợp xướng'],
        ['Giai điệu', 'Câu nhạc để người ta nhớ', 'Sáo, chuông, guitar, lead'],
      ],
    },
    { k: 'vd', h: 'Dễ hình dung', t: [
      'Một beat giống một quán ăn đang đông. Trống là nhịp bước của người phục vụ, bass là nền nhà vững dưới chân, hợp âm là ánh đèn quyết định không khí ấm hay lạnh, lớp nền là tiếng rì rầm phía sau, giai điệu là người đang kể chuyện ở bàn giữa.',
    ] },
    { k: 'h', t: 'Nghe từng lớp chồng lên' },
    { k: 'p', t: 'Bấm lần lượt. Mỗi nút thêm đúng một lớp. Chỉ trống thì có nhịp mà chưa có cảm xúc. Thêm bass thì ấm. Thêm hợp âm mới biết bài sáng hay buồn.' },
    {
      k: 'phoi',
      items: [
        { t: '1. Chỉ trống', bpm: 100, prog: 'Am F C G', minor: true, bars: 4, voices: [['drum', 'trong-dance', 'pop', { vol: 66 }]] },
        { t: '2. Thêm bass', bpm: 100, prog: 'Am F C G', minor: true, bars: 4, voices: [['drum', 'trong-dance', 'pop', { vol: 66 }], ['bass', 'bass-tong-hop', 'pop', { vol: 60 }]] },
        { t: '3. Thêm hợp âm', bpm: 100, prog: 'Am F C G', minor: true, bars: 4, voices: [['drum', 'trong-dance', 'pop', { vol: 66 }], ['bass', 'bass-tong-hop', 'pop', { vol: 60 }], ['chord', 'piano', 'lech', { vol: 58, rev: 18 }]] },
        { t: '4. Thêm nền', bpm: 100, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-dance', 'pop', { vol: 66 }],
          ['bass', 'bass-tong-hop', 'pop', { vol: 60 }],
          ['chord', 'piano', 'lech', { vol: 58, rev: 18 }],
          ['chord', 'pad', 'giu', { vol: 55, rev: 35 }],
        ] },
        { t: '5. Thêm giai điệu', bpm: 100, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-dance', 'pop', { vol: 66 }],
          ['bass', 'bass-tong-hop', 'pop', { vol: 60 }],
          ['chord', 'piano', 'lech', { vol: 58, rev: 18 }],
          ['chord', 'pad', 'giu', { vol: 55, rev: 35 }],
          ['lead', 'chuong-fm', 'bay', { vol: 58, rev: 35, echo: 20 }],
        ] },
      ],
      note: 'Cùng một vòng hợp âm Am, F, C, G. Bấm nút khác lúc đang nghe để so ngay.',
    },
    { k: 'h', t: 'Beat bạn sẽ ghép trong khóa này' },
    { k: 'p', t: 'Các bài sau dựng dần một beat bốn ô nhịp: trống, hợp âm, bass, rồi giai điệu. Đây là bản hoàn chỉnh. Mỗi thanh màu là một nốt, bài kế tiếp dạy cách đọc.' },
    { k: 'cuon', song: 'cau-tra-loi', kind: 'lead', note: 'Bấm nghe để nghe riêng giai điệu hoặc cả beat.' },
    { k: 'h', t: 'Thứ tự làm một beat' },
    {
      k: 'list',
      items: [
        '**Chọn cảm xúc và thể loại.** Bài buồn hay vui, để hát hay để rap. Việc này kéo theo tốc độ và nhạc cụ.',
        '**Chọn tốc độ và tông.** Có người hát thì tông theo giọng người hát.',
        '**Tìm vòng hợp âm** 4 hoặc 8 ô nhịp.',
        '**Dựng trống và bass** cho khớp nhau.',
        '**Thêm nền và giai điệu.** Tới đây bạn có một đoạn đầy đủ, thường là điệp khúc.',
        '**Dựng cả bài**: chép đoạn đó ra, bớt nhạc cụ để thành lời, mở đầu, kết.',
        '**Mix**: cân to nhỏ, trái phải, thêm vang.',
        '**Nghe lại ở chỗ khác** (tai nghe, loa điện thoại, trên xe), sửa rồi xuất file.',
      ],
      num: true,
    },
    { k: 'nho', t: 'Thứ tự này không phải luật. Có người bắt đầu từ trống, có người từ một câu hát. Người mới nên đi theo một thứ tự cố định cho đỡ phân vân.' },
    {
      k: 'hoi',
      q: 'Bạn nghe một đoạn chỉ có trống và bass. Muốn biết bài vui hay buồn thì cần thêm lớp nào nhất?',
      o: ['Hợp âm', 'Thêm một tiếng trống', 'Vang', 'Tăng âm lượng'],
      a: 0,
      e: 'Màu sáng tối của bài đến từ hợp âm rõ nhất.',
    },
    { k: 'lam', h: 'Tách lớp một bài bạn thích', steps: [
      'Chọn một bài, đeo tai nghe, nghe đoạn điệp khúc năm lần.',
      'Mỗi lần chỉ để ý một lớp: trống, bass, hợp âm, nền, giai điệu.',
      'Ghi ra giấy mỗi lớp là nhạc cụ gì. Không nghe ra thì ghi dấu hỏi.',
      'Nghe đoạn lời, gạch những lớp đã biến mất.',
      'Cài sẵn một DAW miễn phí để làm bài tập các bài sau: BandLab chạy trên web và điện thoại, GarageBand có trên máy Apple.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Bốn từ người làm beat dùng hằng ngày' },
      { k: 'list', items: [
        '**Loop**: một đoạn ngắn, hay gặp là một đến bốn ô nhịp, được cắt để phát nối đuôi không hở.',
        '**Sample**: một mẩu bản thu có sẵn dùng lại trong bài mới.',
        '**One-shot**: sample chỉ có một tiếng, ví dụ một tiếng trống cái.',
        '**Arrangement (phối, sắp xếp)**: nhạc cụ nào chơi ở đoạn nào.',
      ] },
      { k: 'h', t: 'Từ băng từ tới máy tính' },
      { k: 'p', t: 'Vòng lặp có trước máy tính rất lâu. Tiếng trống trong “Stayin’ Alive” của Bee Gees là hai ô nhịp ghi trên băng từ rồi nối thành vòng. Jeff Porcaro của nhóm Toto cũng dựng trống bài “Africa” theo cách này.' },
      { k: 'p', t: 'Thập niên 1980 có máy lấy mẫu. Chiếc E-mu SP-1200 năm 1987 chỉ chứa khoảng 10 giây âm thanh, nên người làm beat phải cắt thật ngắn. Ngày nay điện thoại làm được hơn thế nhiều.' },
      { k: 'h', t: 'Tên gọi ở các phần mềm' },
      {
        k: 'bang',
        head: ['Khái niệm', 'FL Studio', 'BandLab'],
        rows: [
          ['Lưới trống', 'Channel Rack', 'Drum Machine'],
          ['Bảng nốt', 'Piano roll', 'MIDI Editor'],
          ['Một đoạn', 'Pattern', 'Region'],
          ['Sắp xếp cả bài', 'Playlist', 'Timeline'],
          ['To nhỏ, trái phải, hiệu ứng', 'Mixer', 'Volume, Pan, Effects của từng track'],
        ],
      },
    ] },
  ],
  nho: [
    'Năm lớp: **trống, bass, hợp âm, nền, giai điệu**.',
    'Hợp âm cho biết bài sáng hay buồn. Bass nối trống với hợp âm.',
    'Làm **điệp khúc trước**, các đoạn khác bớt đi từ đó.',
    'MIDI là lệnh chơi nốt, không phải âm thanh.',
    'DAW là phần mềm làm nhạc. Chọn một cái rồi ở lại với nó.',
  ],
  hoiDap: [
    { q: 'Không biết nhạc lý có làm beat được không?', b: [
      { k: 'p', t: 'Được. Bạn đặt nốt lên lưới rồi nghe, phần mềm có thể tô sẵn những nốt hợp tông. Biết thêm quãng, gam và hợp âm thì bớt mò. Môn Nhạc lý trên web này dạy các phần đó.' },
    ] },
    { q: 'Vì sao nên đeo tai nghe khi làm beat?', b: [
      { k: 'p', t: 'Loa điện thoại nhỏ nên phát tiếng trầm rất yếu. Không nghe ra bass thì dễ chỉnh sai. Làm bằng tai nghe, rồi nghe thử lại trên loa điện thoại vì nhiều người nghe bằng cái đó.' },
    ] },
  ],
  notes: [
    { h: 'Nghe từng lớp', tag: 'Cách học', p: 'Mỗi lần nghe chỉ để ý một nhạc cụ.' },
    { h: 'Điệp khúc trước', tag: 'Quy trình', p: 'Đoạn đầy nhất làm trước, các đoạn khác bớt đi.' },
    { h: 'MIDI không có tiếng', tag: 'Dễ nhầm', p: 'Nó chỉ ghi nốt, độ mạnh và thời điểm.' },
  ],
  ex: [
    { t: 'mc', q: 'Lớp nào nối trống với hợp âm và tạo nền trầm?', o: ['Bass', 'Chập', 'Pad', 'Giai điệu'], a: 0, e: 'Bass vừa đi cùng trống cái về nhịp, vừa chơi nốt gốc của hợp âm.' },
    { t: 'mc', q: 'MIDI lưu cái gì?', o: ['Nốt nào, lúc nào, mạnh bao nhiêu', 'Âm thanh đã thu', 'Lời bài hát', 'Độ to của cả bài'], a: 0, e: 'MIDI chỉ là bản nốt, nên đổi nhạc cụ mà không phải viết lại.' },
    { t: 'mc', q: 'Người mới nên hoàn thiện đoạn nào trước?', o: ['Điệp khúc, vì đầy đủ nhất', 'Mở đầu, vì nó đứng đầu', 'Kết', 'Đoạn nào cũng phải làm cùng lúc'], a: 0, e: 'Có điệp khúc đầy đủ rồi thì chỉ cần bớt nhạc cụ là ra lời và mở đầu.' },
    { t: 'mc', q: 'Loop là gì?', o: ['Một đoạn ngắn lặp đi lặp lại', 'Một loại trống', 'Tên phần mềm', 'Tiếng vang'], a: 0, e: 'Đa số beat bắt đầu từ một loop 4 hoặc 8 ô nhịp.' },
    { t: 'mc', q: 'Lớp nào quyết định bài nghe vui hay buồn rõ nhất?', o: ['Hợp âm', 'Chập', 'Trống cái', 'Tiếng vỗ tay'], a: 0, e: 'Hợp âm trưởng nghe sáng, hợp âm thứ nghe buồn. Trống chỉ cho biết nhanh chậm.' },
    { t: 'mc', q: 'DAW là gì?', o: ['Một loại trống máy', 'File nhạc nén', 'Phần mềm để thu, sửa và làm nhạc', 'Người phối khí'], a: 2, e: 'FL Studio, Ableton Live, GarageBand, BandLab đều là DAW.' },
    { t: 'mc', q: 'One-shot là gì?', o: ['Bài hát thu một lần là xong', 'Vòng lặp bốn ô nhịp', 'Một nốt bass dài', 'Sample chỉ có một tiếng'], a: 3, e: 'Ví dụ một tiếng trống cái hoặc một tiếng búng tay.' },
    { t: 'mc', q: 'Đổi piano sang guitar mà nốt vẫn giữ nguyên là nhờ dữ liệu gì?', o: ['MIDI', 'WAV', 'MP3', 'Vang'], a: 0, e: 'MIDI ghi nốt, còn tiếng thì nhạc cụ nào phát ra tiếng của nhạc cụ đó.' },
    { t: 'mc', q: 'Pad, dàn dây chơi nhỏ phía sau thuộc lớp nào?', o: ['Trống', 'Bass', 'Giai điệu', 'Nền'], a: 3, e: 'Lớp nền lấp khoảng trống phía sau và làm bài rộng ra.' },
    { t: 'mc', q: 'Từ nào chỉ việc quyết định nhạc cụ nào chơi ở đoạn nào?', o: ['Sample', 'Loop', 'BPM', 'Arrangement'], a: 3, e: 'Arrangement là phối, sắp xếp.' },
  ],
};

export default unit;
