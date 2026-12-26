// Phách, BPM, lưới 16 bước và cách đọc bảng nốt.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Mở phần mềm làm nhạc nào ra cũng gặp một cái lưới đầy ô vuông. Đọc được nó là bạn làm được beat, chưa cần biết đọc khuông nhạc.',
  src: ['wSeq', 'wRoll', 'wBar', 'wTrap', 'wHouse', 'aBar', 'aTempo', 'wDrumbeat'],
  tu: [
    { t: 'Lưới bước (step sequencer)', n: 'Hàng ô vuông, mỗi ô là một phần mười sáu của ô nhịp. Bật ô nào thì tiếng vang lúc đó.', dung: 'Dùng nhiều nhất để đặt trống.', vd: 'Trống máy đời đầu thường có 16 nút, mỗi nút một bước.', loi: 'Đếm nhầm bước với phách. Một phách có bốn bước.', src: ['wSeq'] },
    { t: 'Bảng nốt (piano roll)', n: 'Lưới hai chiều: ngang là thời gian, dọc là cao độ. Mỗi nốt là một thanh.', dung: 'Thanh dài thì nốt ngân dài, kéo lên thì nốt cao hơn.', vd: 'Tên gọi lấy từ cuộn giấy đục lỗ của đàn piano tự chơi, có từ ít nhất năm 1896.', loi: 'Nghĩ bảng nốt khác hẳn khuông nhạc. Cả hai đều vẽ thời gian theo chiều ngang, cao độ theo chiều dọc.', src: ['wRoll'] },
    { t: 'Đầu ô nhịp (downbeat)', n: 'Phách thứ nhất của ô nhịp, thường được nhấn nhẹ.', dung: 'Chỗ hay đặt trống cái và chỗ đổi hợp âm.', vd: 'Đếm “**một** hai ba bốn”, chữ “một” là downbeat.', loi: 'Bắt đầu thu lệch khỏi phách một, về sau cắt ghép đoạn nào cũng lệch.', src: ['wBar'] },
    { t: 'Nửa nhịp (half-time)', n: 'Đặt snare thưa đi một nửa, thường là phách ba của mỗi ô nhịp, nên nghe chậm như một nửa tốc độ.', dung: 'Viết ở tốc độ cao để có nhiều ô nhỏ cho chập chạy nhanh.', vd: 'Trap thường ghi khoảng 140 BPM mà nghe như 70.', loi: 'Thấy số 140 rồi tưởng bài phải nhanh.', src: ['wTrap', 'wDrumbeat'] },
  ],
  lecture: [
    { k: 'h', t: 'Phách, ô nhịp, BPM' },
    { k: 'p', t: '**Phách** là nhịp đều mà chân bạn tự gõ khi nghe nhạc. Đếm “một, hai, ba, bốn” rồi quay lại “một”: mỗi vòng là một **ô nhịp** 4/4, loại nhịp hay gặp nhất trong nhạc pop. **BPM** là số phách trong một phút. 60 BPM là mỗi giây một phách, bằng kim giây đồng hồ.' },
    {
      k: 'trong',
      bpm: 90,
      kit: 'trong-that',
      rows: [['hat', 'X...x...x...x...'], ['kick', 'X...............']],
      note: 'Mỗi tiếng chập là một phách, trống cái đánh dấu phách một. Bấm nghe rồi đếm theo.',
    },
    { k: 'h', t: 'Chia nhỏ phách: lưới 16 bước' },
    { k: 'p', t: 'Chia mỗi phách làm bốn phần đều nhau, một ô nhịp có 4 × 4 = **16 bước**.' },
    { k: 'list', items: [
      'Bước **1, 5, 9, 13** là bốn phách chính.',
      'Bước **3, 7, 11, 15** là giữa phách, đếm là “và”: một **và** hai **và** ba **và** bốn **và**.',
      'Các bước chẵn là phần tư phách, chỗ đặt những tiếng làm nhịp lắt léo.',
    ] },
    {
      k: 'bang',
      head: ['Độ dài', 'Số bước', 'Một ô nhịp có', 'Đếm'],
      rows: [
        ['Nốt đen (1/4)', '4', '4 nốt', 'một, hai, ba, bốn'],
        ['Móc đơn (1/8)', '2', '8 nốt', 'một và hai và...'],
        ['Móc kép (1/16)', '1', '16 nốt', 'một-i-và-a...'],
        ['Nốt trắng (1/2)', '8', '2 nốt', 'một... ba...'],
        ['Nốt tròn', '16', '1 nốt', 'giữ cả ô nhịp'],
      ],
    },
    { k: 'p', t: 'Bấm thử lưới này. Hàng chập đang ở móc đơn. Điền thêm vào các ô trống để thành móc kép, bạn sẽ thấy nhịp **gấp gáp hẳn lên dù BPM không đổi**.' },
    {
      k: 'trong',
      bpm: 90,
      kit: 'trong-808',
      rows: [['hat', 'x.x.x.x.x.x.x.x.'], ['clap', '....X.......X...'], ['kick', 'X.......X.......']],
      note: 'Bấm ô để thêm hoặc bỏ tiếng, kể cả lúc đang nghe.',
    },
    { k: 'h', t: 'Đọc bảng nốt' },
    { k: 'list', items: [
      '**Trái sang phải là thời gian.** Vạch đậm là đầu một ô nhịp, vạch vừa là đầu một phách.',
      '**Dưới lên trên là cao độ.** Riêng trống thì mỗi hàng là một tiếng khác nhau.',
      '**Thanh dài hay ngắn** là nốt ngân lâu hay mau. 1/16 là một ô, 1/8 hai ô, 1/4 bốn ô (đúng một phách), 1/2 tám ô.',
    ] },
    { k: 'cuon', song: 'cau-hoi', kind: 'lead', bars: 2, note: 'Hàng được tô nền là nốt thuộc hợp âm đang vang. Để ý các nốt dài đều nằm trên hàng đó.' },
    { k: 'h', t: 'Chọn BPM theo thể loại' },
    {
      k: 'bang',
      head: ['Thể loại', 'BPM hay gặp', 'Cảm giác'],
      rows: [
        ['Ballad', '60 đến 84', 'Chậm, để lời ngân'],
        ['Lo-fi', '68 đến 90', 'Thong thả'],
        ['R&B', '62 đến 96', 'Lả lơi'],
        ['Boom bap', '80 đến 98', 'Gật đầu'],
        ['V-pop vừa', '88 đến 120', 'Nhún'],
        ['House', '118 đến 130', 'Nhảy'],
        ['Trap, drill', '126 đến 160', 'Đếm nửa nhịp nên nghe như 65 đến 80'],
      ],
    },
    { k: 'nho', kind: 'luu-y', t: 'Bảng trên là khoảng gợi ý do bài tự tổng hợp. Hai dòng có nguồn đối chiếu: Wikipedia ghi house khoảng 115 đến 130 BPM, trap khoảng 100 đến 176 BPM và hay gặp quanh 140.' },
    { k: 'lab', id: 'nhip-do' },
    {
      k: 'hoi',
      q: 'Ở 90 BPM, một ô nhịp 4/4 dài bao lâu?',
      o: ['4 giây', 'Khoảng 2,67 giây', 'Khoảng 1,5 giây', '0,67 giây'],
      a: 1,
      e: '240 chia cho BPM: 240 ÷ 90 ≈ 2,67 giây.',
    },
    { k: 'lam', h: 'Đếm và gõ', steps: [
      'Bật ba bài khác thể loại, gõ chân và đếm “một hai ba bốn”.',
      'Gõ theo phách vào ô “tap tempo” của phần mềm làm nhạc, hoặc đếm số phách trong 15 giây rồi nhân 4 để ra BPM.',
      'Mở phần mềm, đặt BPM đó, đặt một tiếng trống ở bước 1, 5, 9, 13.',
      'Bật bài gốc cùng lúc, nghe xem hai bên có chạy đều với nhau không.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Nửa nhịp: 140 mà nghe như 70' },
      { k: 'p', t: 'Trap ghi 140 BPM nhưng đầu bạn gật theo 70, vì tiếng vỗ tay chỉ rơi vào **phách ba** thay vì phách hai và bốn. Người làm trap vẫn ghi 140 để có đủ ô nhỏ cho hàng chập chạy nhanh.' },
      { k: 'h', t: 'Nhịp chia ba' },
      { k: 'p', t: 'Có bài mỗi phách chia **ba** thay vì chia bốn: slow rock và nhiều bản ballad. Đếm “một-và-a, hai-và-a”. Lúc này một ô nhịp có 12 bước.' },
      {
        k: 'phoi',
        items: [
          { t: 'Chia bốn', bpm: 70, prog: 'C Am F G', voices: [
            ['drum', 'trong-that', 'ballad', { vol: 62, rev: 15 }],
            ['chord', 'piano', 'phach', { vol: 62, rev: 20 }],
            ['bass', 'bass', 'ballad', { vol: 64 }],
          ] },
          { t: 'Chia ba', bpm: 70, prog: 'C Am F G', spb: 12, voices: [
            ['drum', 'trong-that', 'chia3', { vol: 62, rev: 15 }],
            ['chord', 'piano', 'chia3', { vol: 62, rev: 20 }],
            ['bass', 'bass', 'chia3', { vol: 64 }],
          ] },
        ],
        note: 'Cùng tốc độ, cùng hợp âm. Bản chia ba nghe đung đưa như ru.',
      },
      { k: 'h', t: 'Đổi BPM ra giây' },
      {
        k: 'bang',
        head: ['BPM', 'Một phách', 'Một ô nhịp 4/4', '8 ô nhịp'],
        rows: [
          ['60', '1 giây', '4 giây', '32 giây'],
          ['80', '0,75 giây', '3 giây', '24 giây'],
          ['100', '0,6 giây', '2,4 giây', '19,2 giây'],
          ['120', '0,5 giây', '2 giây', '16 giây'],
          ['140', '0,43 giây', '1,71 giây', '13,7 giây'],
        ],
      },
      { k: 'nho', t: 'Công thức cần nhớ: một phách dài **60 ÷ BPM** giây, một ô nhịp 4/4 dài **240 ÷ BPM** giây.' },
    ] },
  ],
  nho: [
    'Một ô nhịp 4/4 có 4 phách, **16 bước**. Bốn phách nằm ở bước 1, 5, 9, 13.',
    'Bảng nốt: ngang là thời gian, dọc là cao độ.',
    'Một phách dài **60 ÷ BPM** giây, một ô nhịp 4/4 dài **240 ÷ BPM** giây.',
    'Half-time: snare thưa đi một nửa nên 140 nghe như 70.',
    'Slow rock chia mỗi phách làm ba.',
  ],
  hoiDap: [
    { q: 'Tăng BPM thì tiếng có bị cao lên không?', b: [
      { k: 'p', t: 'Với nốt MIDI thì không, chỉ nhanh hơn. Với file âm thanh thì tùy: phần mềm có chế độ kéo giãn giữ nguyên cao độ, còn phát nhanh kiểu băng từ thì tiếng cao lên theo.' },
    ] },
    { q: 'Đếm được 75 hay 150 thì chọn số nào?', b: [{ k: 'p', t: 'Hai số cùng đúng, chỉ khác cách đếm. Chọn số cho bạn đủ ô nhỏ: chập chạy rất nhanh thì ghi 150 cho dễ đặt.' }] },
  ],
  notes: [
    { h: '16 bước', tag: 'Con số', p: 'Bốn phách, mỗi phách bốn bước.' },
    { h: '240 ÷ BPM', tag: 'Công thức', p: 'Ra số giây của một ô nhịp 4/4.' },
    { h: 'Trap đếm nửa', tag: 'Dễ nhầm', p: 'Ghi 140, gật đầu theo 70.' },
  ],
  ex: [
    { t: 'mc', q: 'Một ô nhịp 4/4 trên lưới có bao nhiêu bước móc kép?', o: ['16', '8', '4', '12'], a: 0, e: '4 phách, mỗi phách 4 phần: 16 bước.' },
    { t: 'mc', q: 'Bốn phách chính nằm ở các bước nào?', o: ['1, 5, 9, 13', '1, 2, 3, 4', '3, 7, 11, 15', '4, 8, 12, 16'], a: 0, e: 'Mỗi phách dài 4 bước nên cách nhau 4.' },
    { t: 'mc', q: 'Vì sao trap 140 BPM nghe như 70?', o: ['Tiếng vỗ tay chỉ rơi vào phách ba', 'Vì nhạc bị phát chậm', 'Vì không có trống cái', 'Vì hợp âm buồn'], a: 0, e: 'Đó là half-time: tiếng đánh dấu nhịp thưa đi một nửa.' },
    { t: 'mc', q: 'Ở 120 BPM, một phách dài bao lâu?', o: ['0,5 giây', '1 giây', '2 giây', '0,25 giây'], a: 0, e: '60 giây chia 120 phách.' },
    { t: 'mc', q: 'Slow rock chia mỗi phách làm mấy phần?', o: ['Ba', 'Bốn', 'Hai', 'Năm'], a: 0, e: 'Đếm “một-và-a, hai-và-a”.' },
    { t: 'mc', q: 'Trên bảng nốt, đi từ trái sang phải là gì?', o: ['Thời gian', 'Độ to', 'Cao độ', 'Loại nhạc cụ'], a: 0, e: 'Bên trái vang trước.' },
    { t: 'mc', q: 'Phách 3 nằm ở ô lưới thứ mấy?', o: ['9', '3', '5', '13'], a: 0, e: 'Phách 1 là ô 1, phách 2 là ô 5, phách 3 là ô 9, phách 4 là ô 13.' },
    { t: 'mc', q: 'Muốn một nốt ngân đúng một phách thì chọn độ dài nào?', o: ['1/4', '1/16', 'Cả ô', '1/2'], a: 0, e: '1/4 dài 4 ô lưới, bằng một phách.' },
    { t: 'mc', q: 'Tên “piano roll” lấy từ đâu?', o: ['Cách lăn ngón tay trên phím đàn', 'Cuộn giấy đục lỗ của đàn piano tự chơi', 'Tên một hãng phần mềm', 'Trống lăn'], a: 1, e: 'Cuộn giấy đục lỗ điều khiển đàn, có từ cuối thế kỷ 19.' },
    { t: 'mc', q: 'Ở 80 BPM, 8 ô nhịp 4/4 dài bao lâu?', o: ['16 giây', '32 giây', '24 giây', '10 giây'], a: 2, e: 'Một ô 240 ÷ 80 = 3 giây, tám ô 24 giây.' },
    { t: 'mc', q: 'Điền chập kín 16 bước thay vì 8 bước, BPM giữ nguyên. Nghe thế nào?', o: ['Chậm lại', 'Gấp gáp hơn', 'Không khác gì', 'Trầm xuống'], a: 1, e: 'Tốc độ phách không đổi nhưng số tiếng tăng gấp đôi.' },
  ],
};

export default unit;
