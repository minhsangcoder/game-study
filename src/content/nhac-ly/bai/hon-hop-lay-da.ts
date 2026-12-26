// Nhịp 5, nhịp 7 và nhịp lấy đà.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Vì sao câu “Happy birthday” không bắt đầu ở phách một? Và làm sao đếm một bài năm phách mà không vấp?',
  src: ['wTime', 'wAna'],
  tu: [
    { t: 'Nhịp hỗn hợp', n: 'Ghép nhịp đơn hai phách với nhịp đơn ba phách trong một ô.', dung: 'Đếm theo nhóm: 5 là 3 + 2 hoặc 2 + 3.', vd: '“Take Five” của nhóm Dave Brubeck ở 5/4.', loi: 'Đếm một mạch tới 5 hoặc 7, tới giữa ô là lạc.', src: ['wTime'] },
    { t: 'Nhịp lấy đà (anacrusis, pickup)', n: 'Các nốt vào trước phách mạnh đầu tiên của câu.', dung: 'Đếm hết phần lấy đà rồi mới “một” ở phách mạnh.', vd: '“Hap-py” trong “Happy Birthday”, chữ “O” mở đầu quốc ca Mỹ “The Star-Spangled Banner”.', loi: 'Đặt chữ đầu tiên vào phách 1, thế là cả câu lệch.', src: ['wAna'] },
    { t: 'Nhịp lẻ (odd meter)', n: 'Cách gọi chung cho nhịp như 5/4, 7/8, trọng âm không chia đều.', dung: 'Gặp ở rock progressive, nhạc phim, nhạc dân gian Balkan.', vd: 'Nhạc phim “Mission: Impossible” là nhịp năm.', loi: 'Nghĩ nhịp lẻ là chơi sai nhịp. Nó lặp rất đều, chỉ là ô không chẵn.', src: ['wTime'] },
  ],
  lecture: [
    { k: 'h', t: 'Nhịp hỗn hợp' },
    { k: 'p', t: '**Nhịp hỗn hợp** cũng là ghép nhiều nhịp đơn, nhưng là các nhịp đơn **khác loại**: có phần 2, có phần 3. Vì vậy trọng âm rơi không đều, nghe hơi “khập khiễng” và rất cuốn khi đã quen.' },
    { k: 'list', items: ['**5/4** = 3 + 2 hoặc 2 + 3', '**7/4** = 4 + 3 hoặc 3 + 4 (phần 4 là 2 + 2)', '**5/8, 7/8**: tương tự, tính bằng móc đơn'] },
    { k: 'nhip', meters: ['5/4', '5/4-23', '7/4', '5/8', '7/8'], note: 'Hai kiểu 5/4 có cùng số phách, chỉ khác chỗ rơi của phách mạnh vừa.' },
    { k: 'vd', h: 'Dễ hình dung', t: ['Nhịp phức là các toa tàu giống nhau. Nhịp hỗn hợp là một toa dài móc với một toa ngắn: “MỘT hai ba, MỘT hai”.'] },
    { k: 'nho', t: 'Đừng đếm tới 5 hay 7. Đếm **theo nhóm**: “một hai ba, một hai”. Miệng dễ theo, và trọng âm tự rơi đúng chỗ.' },
    { k: 'khuong', items: [
      { t: '5/4 ghép 3 + 2', s: { v: 'C4=1 E4=2 G4=3 A4=1 G4=2 | F4=1 E4=2 D4=3 C4:2=1–2 |.', time: '5/4', click: true, bpm: 126 } },
      { t: '7/8 ghép 2 + 2 + 3', s: { v: 'C4:8 D4:8 E4:8 D4:8 E4:8 F4:8 G4:8 | E4:8 D4:8 E4:8 F4:8 G4:4. |.', time: '7/8', click: true, bpm: 100 } },
    ] },
    { k: 'p', t: 'Một bản nhạc rất nổi tiếng viết ở 5/4 là “Take Five”, do Paul Desmond viết cho nhóm Dave Brubeck, ghép 3 + 2. Khúc “Mars” của Holst và nhạc phim “Mission: Impossible” cũng là nhịp năm.' },
    { k: 'h', t: 'Nhịp lấy đà' },
    { k: 'p', t: 'Nhiều câu hát không bắt đầu ở phách 1 mà vào **sớm hơn một chút**, rồi chữ quan trọng mới rơi vào phách mạnh. Phần vào sớm đó nằm trong một ô **thiếu phách** ở đầu bài, gọi là **nhịp lấy đà**.' },
    { k: 'p', t: '“Happy Birthday” là ví dụ quen nhất: chữ “Hap-py” là lấy đà, chữ “**birth**” mới rơi vào phách 1.' },
    {
      k: 'khuong',
      items: [
        { t: 'Happy Birthday', s: { v: 'G4:8.=Hap- G4:16=py | A4=birth- G4=day C5=to | B4:2=you G4:8.=Hap- G4:16=py | A4=birth- G4=day D5=to | C5:2=you |.', time: '3/4', click: true, bpm: 100 } },
      ],
      note: 'Nghe tiếng gõ to: nó rơi đúng chữ “birth”, không phải chữ “Hap”.',
    },
    { k: 'vd', h: 'Dễ hình dung', t: ['Như nhảy xa: bạn chạy vài bước lấy đà rồi mới giậm chân vào vạch. Vạch là phách 1.'] },
    { k: 'h', t: 'Ô thiếu ở đầu, ô thiếu ở cuối' },
    { k: 'p', t: 'Vì ô đầu bị thiếu, **ô cuối bài thường cũng thiếu** đúng phần đó. Cộng ô đầu với ô cuối lại thành một ô đủ. Trong ví dụ trên: ô đầu 1 phách, ô cuối 2 phách, cộng lại là 3.' },
    { k: 'p', t: 'Khi đánh số ô nhịp, ô lấy đà không tính. Ô đủ đầu tiên mới là ô số 1.' },
    { k: 'nho', kind: 'luu-y', t: 'Ô lấy đà không phải lỗi in thiếu nốt, và khác với bài bắt đầu bằng dấu lặng: ô bắt đầu bằng dấu lặng vẫn đủ phách.' },
    {
      k: 'hoi',
      q: 'Bài 3/4 lấy đà một phách. Ô cuối thường có mấy phách?',
      o: ['2', '3', '1', '4'],
      a: 0,
      e: 'Ô đầu 1 phách, ô cuối bù 2 phách cho đủ 3.',
    },
    { k: 'lam', h: 'Làm thử', steps: [
      'Mở một bài karaoke, đếm “một hai ba bốn” theo trống dạo đầu và để ý chữ đầu tiên rơi vào số mấy.',
      'Nếu bạn hay vào sai chỗ thì rất có thể câu đó là lấy đà.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Ba cách ghép nhịp 7' },
      { k: 'p', t: 'Bảy phách ghép được 2 + 2 + 3, 2 + 3 + 2 hoặc 3 + 2 + 2. Cùng bảy nốt mà đổi chỗ nhóm ba là nghe thành bài khác.' },
      {
        k: 'khuong',
        items: [
          { t: '2 + 2 + 3', s: { v: 'G4:8> G4:8 G4:8> G4:8 G4:8> G4:8 G4:8 |', time: '7/8', bpm: 120 } },
          { t: '3 + 2 + 2', s: { v: 'G4:8> G4:8 G4:8 G4:8> G4:8 G4:8> G4:8 |', time: '7/8', bpm: 120 } },
        ],
        note: 'Đọc theo: “một hai, một hai, một hai ba” rồi đảo lại.',
      },
      { k: 'h', t: 'Lấy đà trong lời Việt' },
      { k: 'p', t: 'Lấy đà hay là mấy chữ nối: “và…”, “rồi…”, “nếu như…”. Chữ quan trọng rơi vào phách 1. Khi tự viết lời, thử đọc to câu hát và xem chữ nào bạn tự nhiên nhấn: đặt chữ đó vào phách mạnh.' },
      { k: 'vd', h: 'Hai cách đặt cùng một câu (ví dụ minh họa)', t: ['“**Mưa** rơi trên phố”: vào thẳng phách 1.', '“Và **mưa** rơi trên phố”: chữ “Và” là lấy đà, “mưa” vẫn ở phách 1.'] },
      { k: 'nho', kind: 'luu-y', t: 'Hát karaoke hay vào sớm hoặc muộn nửa ô? Kiểm tra xem câu đó có phải câu lấy đà không trước khi nghĩ mình kém nhịp.' },
    ] },
  ],
  nho: [
    '**Lấy đà**: ô đầu thiếu phách, ô cuối bù phần còn lại, không tính vào số ô.',
    'Nhịp hỗn hợp: 5 = 3 + 2 hoặc 2 + 3, 7 = 2 + 2 + 3 và các cách đảo.',
    'Đếm theo nhóm, đừng đếm một mạch.',
  ],
  notes: [
    { h: 'Đếm theo nhóm', tag: 'Cách làm', p: '5 là “một hai ba, một hai”. 7 là “một hai, một hai, một hai ba”.' },
    { h: 'Lấy đà', tag: 'Khái niệm', p: 'Nốt vào trước phách mạnh. Ô lấy đà không đánh số.' },
    { h: 'Đầu thiếu, cuối bù', tag: 'Quy tắc', p: 'Ô lấy đà cộng ô cuối thường vừa đủ một ô.' },
  ],
  ex: [
    { t: 'mc', q: 'Nhịp hỗn hợp khác nhịp phức ở điểm nào?', o: ['Ghép các nhịp đơn khác loại', 'Ghép các nhịp đơn cùng loại', 'Chỉ có một trọng âm', 'Luôn nhanh hơn'], a: 0, e: 'Phức ghép cùng loại (3+3), hỗn hợp ghép khác loại (3+2).' },
    { t: 'mc', q: '5/4 thường được ghép thế nào?', o: ['3 + 2 hoặc 2 + 3', '4 + 4', '5 + 5', '2 + 2'], a: 0, e: 'Tổng phải là 5 và gồm nhóm 3 với nhóm 2.' },
    { t: 'mc', q: 'Nhịp nào là nhịp hỗn hợp?', o: ['7/8', '6/8', '9/8', '4/4'], a: 0, e: '7 không chia đều thành các nhóm giống nhau được.' },
    { t: 'mc', q: 'Đoạn này bắt đầu bằng gì?', o: ['Nhịp lấy đà', 'Dấu lặng', 'Nhịp hỗn hợp', 'Dấu nhắc lại'], a: 0, e: 'Ô đầu chỉ có 1 phách trong khi nhịp 4/4 cần 4: đó là lấy đà.', score: { v: 'G4 | C5:2 B4 C5 | D5:2. |.', time: '4/4' } },
    { t: 'mc', q: 'Bài nhịp 4/4 lấy đà 1 phách thì ô cuối thường có mấy phách?', o: ['3', '4', '1', '5'], a: 0, e: 'Ô đầu cộng ô cuối là một ô đủ: 1 + 3 = 4.' },
    { t: 'mc', q: 'Trong “Happy Birthday”, chữ nào rơi vào phách mạnh đầu tiên?', o: ['birth', 'Hap', 'py', 'day'], a: 0, e: '“Hap-py” là lấy đà, “birth” nằm ngay sau vạch nhịp.' },
    { t: 'mc', q: 'Nghe đoạn này. Trọng âm chia thế nào?', o: ['3 + 2', '2 + 3', '3 + 3'], a: 0, e: 'Mạnh nhẹ nhẹ, vừa nhẹ: ba rồi hai.', play: [[48, 60], 72, 72, [55, 60], 72, [48, 60], 72, 72, [55, 60], 72], gap: 0.45 },
    { t: 'mc', q: 'Tác giả bản “Take Five” là ai?', o: ['Dave Brubeck', 'Gustav Holst', 'Leonard Bernstein', 'Paul Desmond'], a: 3, e: 'Paul Desmond viết, nhóm Dave Brubeck Quartet chơi.' },
    { t: 'mc', q: 'Ô đủ phách đầu tiên của bài có lấy đà được đánh số mấy?', o: ['2', '0', '1', 'Không đánh số'], a: 2, e: 'Ô lấy đà không tính.' },
    { t: 'mc', q: '7/8 KHÔNG ghép được theo cách nào?', o: ['3 + 3 + 3', '2 + 2 + 3', '3 + 2 + 2', '2 + 3 + 2'], a: 0, e: '3 + 3 + 3 là 9, đó là 9/8.' },
  ],
};

export default unit;
