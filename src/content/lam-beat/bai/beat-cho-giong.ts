// Beat cho giọng hát: tông, chừa chỗ, giao file, thu giọng.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Beat nghe một mình đã trọn vẹn, đặt giọng lên thì chật cứng. Beat cho ca sĩ hay thường nghe hơi thiếu, và phần thiếu đó là chỗ của lời.',
  src: ['wRange', 'wStem', 'wEqual', 'wLat', 'wMidi', 'wMix'],
  tu: [
    { t: 'Quãng giọng (vocal range)', n: 'Khoảng từ nốt thấp nhất tới nốt cao nhất một người hát được.', dung: 'Đo rồi mới chọn tông.', vd: 'Giọng nam cao thường khoảng D3 đến A4, nữ cao khoảng C4 đến G6.', loi: 'Chọn tông theo nốt cao nhất từng với tới một lần.', src: ['wRange'] },
    { t: 'Stem', n: 'File của một nhóm tiếng: trống, bass, nhạc cụ, giọng.', dung: 'Gửi stem khi người khác sẽ mix hoặc làm bản mới.', vd: 'DJ dùng stem để trộn giọng bài này với trống bài kia.', loi: 'Xuất mỗi file bắt đầu ở một chỗ, ghép lại lệch hết.', src: ['wStem'] },
    { t: 'Hát bè (backing vocal)', n: 'Giọng phụ hát cùng hoặc đáp lại giọng chính.', dung: 'Đặt lệch hai bên, nhỏ hơn giọng chính.', vd: 'Điệp khúc thường dày lên nhờ bè, chứ không nhờ thêm nhạc cụ.', loi: 'Bè to ngang giọng chính.', src: ['wMix'] },
  ],
  lecture: [
    { k: 'h', t: 'Chọn tông theo giọng' },
    {
      k: 'list',
      items: [
        'Tìm nốt **cao nhất** của điệp khúc. Người hát phải lên được nó thoải mái nhiều lần, không phải một lần.',
        'Kiểm tra nốt **thấp nhất** của lời. Thấp quá thì nghe không ra chữ.',
        'Xuất ba bản lệch nhau 1 đến 3 nửa cung, để người hát chọn.',
      ],
      num: true,
    },
    { k: 'nho', t: 'Người hát thử một câu điệp khúc ba lần liên tiếp. Lần thứ ba còn dễ chịu thì tông đó dùng được.' },
    { k: 'h', t: 'Chừa chỗ cho lời' },
    { k: 'list', items: [
      'Giai điệu nhạc cụ **nghỉ lúc hát**, chỉ đáp ở cuối câu.',
      'Giảm những thứ dày ở vùng 1 đến 5 kHz: guitar quạt mạnh, lead, kèn. Đây là vùng tai nhạy và là chỗ lời cần rõ.',
      'Lời càng nhiều chữ thì nhạc càng thưa.',
    ] },
    {
      k: 'phoi',
      items: [
        { t: 'Khó hát lên', bpm: 92, prog: 'C G Am F', bars: 4, voices: [
          ['drum', 'trong-that', 'pop', { vol: 60 }],
          ['bass', 'bass', 'pop', { vol: 60 }],
          ['chord', 'guitar-thep', 'quat-nhanh', { vol: 70 }],
          ['chord', 'ken', 'phach', { vol: 60 }],
          ['lead', 'sax', 'bay', { vol: 74 }],
        ] },
        { t: 'Dễ hát lên', bpm: 92, prog: 'C G Am F', bars: 4, voices: [
          ['drum', 'trong-that', 'pop', { vol: 60 }],
          ['bass', 'bass', 'pop', { vol: 60 }],
          ['chord', 'piano', 'phach', { vol: 56, rev: 20 }],
          ['chord', 'pad', 'giu', { vol: 50, rev: 35 }],
          ['lead', 'guitar-dien', 'dap', { vol: 60, rev: 30, pan: 30 }],
        ] },
      ],
      note: 'Thử ngân nga một câu lên từng bản. Bản sau có chỗ cho bạn.',
    },
    { k: 'h', t: 'Giao beat cho người hát' },
    { k: 'list', items: [
      'Tên file ghi đủ: tên beat, BPM, tông. Ví dụ `bien-dem_102bpm_Am.wav`.',
      'Kèm một dòng giấy phép: được dùng làm gì, có cần ghi tên bạn không.',
      'Gửi hai bản: bản đầy đủ và bản **không có giai điệu chính**, để người hát dễ tìm câu của mình.',
    ] },
    {
      k: 'hoi',
      q: 'Ca sĩ nói điệp khúc cao quá, hát ba lần là khàn. Bạn làm gì?',
      o: ['Bảo họ tập thêm', 'Hạ tông beat 2 nửa cung rồi thử lại', 'Vặn nhỏ beat', 'Tăng BPM cho mau hết'],
      a: 1,
      e: 'Beat phục vụ giọng. Với nhạc cụ MIDI, đổi tông chỉ mất vài giây.',
    },
    { k: 'lam', h: 'Thử beat với giọng thật', steps: [
      'Nhờ một người (hoặc chính bạn) ngân nga lên beat, thu bằng điện thoại.',
      'Đánh dấu chỗ nào giọng phải gào hoặc chìm.',
      'Chỗ gào: hạ tông. Chỗ chìm: bớt một nhạc cụ ở giữa.',
      'Xuất bản mới, đặt tên có BPM và tông.',
      'Thu lại, so hai bản.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Thu giọng lên beat' },
      { k: 'list', items: [
        '**Đeo tai nghe** khi thu, để tiếng beat không lọt vào micro.',
        'Phòng nhiều đồ mềm (rèm, chăn, tủ quần áo) ít dội hơn phòng trống.',
        'Đứng cách micro khoảng một gang tay, hơi lệch để đỡ tiếng “phụt”.',
        'Để mức thu vừa phải, đỉnh đừng chạm đỏ.',
        'Thu nhiều lượt, chọn câu hay nhất của từng lượt ghép lại.',
      ] },
      { k: 'nho', kind: 'luu-y', t: 'Mấy mẹo thu trên là kinh nghiệm phổ biến, bài tự tổng hợp, không có nguồn riêng.' },
      { k: 'h', t: 'Khi giọng chìm' },
      {
        k: 'list',
        items: [
          'Hạ beat xuống trước khi tăng giọng.',
          'Cắt nhẹ các nhạc cụ ở vùng lời cần rõ.',
          'Nén giọng cho các câu đều nhau.',
          'Bớt vang của giọng, hoặc cho vang vào trễ một chút.',
        ],
        num: true,
      },
      { k: 'h', t: 'Xuất stem cho đúng' },
      { k: 'list', items: [
        'Mọi file bắt đầu từ **đúng một mốc**, thường là ô nhịp số 1, và dài bằng nhau.',
        'Tắt limiter ở kênh tổng.',
        'Tên file: `01_trong.wav`, `02_bass.wav`, `03_dan.wav`.',
        'Kèm một bản nghe thử đầy đủ để người nhận biết bản đúng nghe ra sao.',
      ] },
    ] },
  ],
  nho: [
    'Beat cho giọng hát nên nghe **hơi thiếu** khi chưa có giọng.',
    'Tông theo nốt cao nhất hát được **thoải mái nhiều lần**.',
    'Nhạc cụ nghỉ lúc hát, đáp ở cuối câu.',
    'Tên file có BPM và tông. Stem cùng điểm bắt đầu.',
    'Thu giọng thì đeo tai nghe.',
  ],
  hoiDap: [
    { q: 'Đổi tông beat có làm hỏng tiếng không?', b: [
      { k: 'p', t: 'Beat dựng bằng nốt MIDI thì đổi thoải mái. Beat đã xuất thành file âm thanh thì phần mềm phải kéo giãn: lệch một hai nửa cung thường vẫn ổn, nhiều hơn thì tiếng bắt đầu méo. Vì vậy nên giữ file dự án gốc.' },
    ] },
  ],
  notes: [
    { h: 'Hơi thiếu là đủ', tag: 'Beat cho giọng', p: 'Phần thiếu dành cho lời.' },
    { h: 'Ba lần liên tiếp', tag: 'Thử tông', p: 'Lần thứ ba còn dễ chịu mới tính.' },
    { h: 'BPM và tông', tag: 'Tên file', p: 'Người nhận khỏi phải dò.' },
  ],
  ex: [
    { t: 'mc', q: 'Beat hay cho ca sĩ khi chưa có giọng nghe thế nào?', o: ['Hơi thiếu một chút', 'Kín hết mọi chỗ', 'Rất to', 'Không có trống'], a: 0, e: 'Chỗ thiếu là chỗ của lời.' },
    { t: 'mc', q: 'Chọn tông nên dựa vào đâu?', o: ['Nốt cao nhất của điệp khúc có thoải mái không', 'Hợp âm dễ bấm', 'Luôn là Đô trưởng', 'BPM'], a: 0, e: 'Nốt cao phải lên được mà vẫn thoải mái.' },
    { t: 'mc', q: 'Muốn mở beat tiếp trong FL Studio và sửa nốt thì xuất gì?', o: ['MIDI', 'M4A', 'Ảnh', 'MP3'], a: 0, e: 'MIDI chứa nốt, không chứa tiếng.' },
    { t: 'mc', q: 'Vì sao phải đeo tai nghe khi thu giọng?', o: ['Để tiếng beat không lọt vào micro', 'Để hát to hơn', 'Để beat nhanh hơn', 'Không cần đeo'], a: 0, e: 'Tiếng nhạc lẫn vào giọng thì rất khó lọc.' },
    { t: 'mc', q: 'Stem nên xuất thế nào?', o: ['Mọi file cùng điểm bắt đầu và cùng độ dài', 'Mỗi file bắt đầu khi nhạc cụ vào', 'Gộp tất cả thành một file', 'Chỉ xuất MP3'], a: 0, e: 'Người nhận kéo vào là khớp ngay.' },
    { t: 'mc', q: 'Giọng bị chìm, thử gì trước?', o: ['Tăng vang cho giọng', 'Thêm nhạc cụ', 'Hạ beat xuống', 'Tăng BPM'], a: 2, e: 'Hạ thứ đang che trước khi đẩy giọng lên.' },
    { t: 'mc', q: 'Vì sao nên gửi thêm bản không có giai điệu chính?', o: ['File nhẹ hơn', 'Người hát dễ tìm giai điệu của mình', 'Tránh bản quyền', 'Để beat ngắn lại'], a: 1, e: 'Giai điệu nhạc cụ dễ kéo người hát theo nó.' },
    { t: 'mc', q: 'Lời rap dày chữ thì beat nên thế nào?', o: ['Dày hơn', 'Thưa hơn', 'Có thêm giai điệu', 'Nhiều hợp âm hơn'], a: 1, e: 'Chữ nhiều thì cần khoảng trống.' },
    { t: 'mc', q: 'Tên file nào giúp người nhận nhất?', o: ['beat moi final 2.wav', 'bien-dem_102bpm_Am.wav', 'audio_001.wav', 'untitled.wav'], a: 1, e: 'Có tên, tốc độ, tông.' },
    { t: 'mc', q: 'Giọng nam cao (tenor) thường nằm khoảng nào?', o: ['C4 đến G6', 'G2 đến C4', 'D3 đến A4', 'F3 đến C5'], a: 2, e: 'Đây là khoảng gần đúng, mỗi người một khác.' },
  ],
};

export default unit;
