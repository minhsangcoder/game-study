// Không gian: trái phải, vang, nhại, nghe mono.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Nhắm mắt nghe một bản mix hay, bạn chỉ được tay về phía từng nhạc cụ: trống ở giữa, guitar bên trái, tiếng pad tít phía sau.',
  src: ['wPan', 'wRev', 'wDelay', 'wMix', 'wDuck'],
  tu: [
    { t: 'Trái phải (pan)', n: 'Đặt tiếng ở đâu giữa loa trái và loa phải.', dung: 'Thứ quan trọng ở giữa, thứ phụ chia hai bên.', vd: 'Trong “A Day in the Life” của The Beatles, giọng John Lennon đi từ phải, qua giữa, sang trái theo từng đoạn.', loi: 'Để tất cả ở giữa rồi thấy bài chật.', src: ['wPan'] },
    { t: 'Vang (reverb)', n: 'Giả lập tiếng dội trong một không gian.', dung: 'Vang ngắn như căn phòng, vang dài như nhà thờ.', vd: 'Năm 1947, Bill Putnam dùng một phòng tắm làm buồng vang cho bản “Peg o’ My Heart” của nhóm Harmonicats.', loi: 'Thêm vang cho mọi thứ, cả bài lùi hết ra xa.', src: ['wRev'] },
    { t: 'Nhại (delay, echo)', n: 'Lặp lại tiếng gốc sau một khoảng thời gian.', dung: 'Đặt theo nhịp bài thì hòa vào nhạc.', vd: 'Tiếng nhại ngắn trong giọng Elvis Presley ở “Blue Moon of Kentucky” gọi là slapback.', loi: 'Dùng cho câu dày chữ, chữ nọ đè chữ kia.', src: ['wDelay'] },
    { t: 'Mono', n: 'Trái và phải gộp thành một.', dung: 'Bật để kiểm tra, vì loa điện thoại hay loa nhỏ gần như mono.', vd: 'Bản mix rộng thênh thang mà bật mono thì mất tiếng guitar, tức là có vấn đề.', loi: 'Chỉ nghe bằng tai nghe rồi chốt.', src: ['wPan'] },
  ],
  lecture: [
    { k: 'h', t: 'Ba chiều của một bản mix' },
    { k: 'list', items: ['**Trái và phải**: pan.', '**Cao và thấp**: tần số, dùng EQ.', '**Gần và xa**: to nhỏ, vang, sáng tối.'] },
    { k: 'p', t: 'Muốn một thứ lùi ra **xa**: nhỏ hơn, vang nhiều hơn, tối hơn. Muốn nó **gần**: to, khô, sáng.' },
    { k: 'h', t: 'Chia hai bên' },
    { k: 'list', items: [
      '**Giữa**: kick, snare, bass, giọng chính.',
      '**Hai bên**: guitar, piano phụ, bè, chập, tiếng điểm.',
      '**Càng trầm càng nên ở giữa.** Bass lệch một bên nghe rất chông chênh.',
    ] },
    {
      k: 'phoi',
      items: [
        { t: 'Tất cả ở giữa', bpm: 90, prog: 'G D Em C', bars: 4, voices: [
          ['drum', 'trong-that', 'pop', { vol: 58 }],
          ['bass', 'bass', 'pop', { vol: 60 }],
          ['chord', 'guitar-thep', 'rai', { vol: 62, pan: 0 }],
          ['chord', 'piano', 'giu', { vol: 56, pan: 0 }],
        ] },
        { t: 'Chia hai bên', bpm: 90, prog: 'G D Em C', bars: 4, voices: [
          ['drum', 'trong-that', 'pop', { vol: 58 }],
          ['bass', 'bass', 'pop', { vol: 60 }],
          ['chord', 'guitar-thep', 'rai', { vol: 62, pan: -45 }],
          ['chord', 'piano', 'giu', { vol: 56, pan: 45 }],
        ] },
      ],
      note: 'Đeo tai nghe. Cùng nốt, cùng âm lượng.',
    },
    { k: 'h', t: 'Vang' },
    {
      k: 'phoi',
      items: [
        { t: 'Khô', bpm: 80, prog: 'Am F', minor: true, bars: 2, voices: [['lead', 'violin', 'ngan', { vol: 66, rev: 0 }]] },
        { t: 'Vang vừa', bpm: 80, prog: 'Am F', minor: true, bars: 2, voices: [['lead', 'violin', 'ngan', { vol: 66, rev: 30 }]] },
        { t: 'Vang nhiều', bpm: 80, prog: 'Am F', minor: true, bars: 2, voices: [['lead', 'violin', 'ngan', { vol: 60, rev: 80 }]] },
      ],
      note: 'Nghe tiếng violin lùi dần ra xa.',
    },
    { k: 'h', t: 'Nhại theo nhịp' },
    { k: 'p', t: 'Thời gian nhại nên khớp nhịp bài. Một phách dài 60.000 ÷ BPM mili giây.' },
    {
      k: 'bang',
      head: ['BPM', 'Một phách (1/4)', 'Nửa phách (1/8)', '1/8 chấm'],
      rows: [
        ['80', '750 ms', '375 ms', '563 ms'],
        ['100', '600 ms', '300 ms', '450 ms'],
        ['120', '500 ms', '250 ms', '375 ms'],
        ['140', '429 ms', '214 ms', '321 ms'],
      ],
    },
    {
      k: 'hoi',
      q: 'Ở 120 BPM, muốn tiếng nhại rơi đúng nửa phách thì đặt bao nhiêu?',
      o: ['500 ms', '250 ms', '120 ms', '1.000 ms'],
      a: 1,
      e: 'Một phách 500 ms, nửa phách 250 ms.',
    },
    { k: 'lam', h: 'Dựng sân khấu', steps: [
      'Vẽ một hình chữ nhật làm sân khấu, đặt từng nhạc cụ vào: trái, phải, trước, sau.',
      'Chỉnh pan theo hình.',
      'Tạo **một** kênh vang chung, gửi mỗi track vào đó nhiều hay ít tùy xa gần.',
      'Bật mono. Thứ gì mất hoặc nhỏ hẳn thì thu hẹp nó lại.',
      'Tắt hết vang, rồi bật lại. Nếu bài rõ hơn hẳn khi tắt thì bạn đang để quá nhiều.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Kênh gửi chung' },
      { k: 'p', t: 'Thay vì gắn một bộ vang cho từng track, đặt một bộ vang ở kênh riêng (return), rồi mỗi track gửi sang nhiều hay ít. Mọi nhạc cụ ở chung một căn phòng nên nghe gắn kết, và máy chạy nhẹ hơn.' },
      { k: 'h', t: 'Giữ giọng rõ mà vẫn có vang' },
      { k: 'list', items: [
        '**Pre-delay**: để vang vào trễ vài chục mili giây, chữ rõ trước rồi vang mới tới.',
        'Cắt bớt phần trầm và phần rất cao của kênh vang, đỡ đục và đỡ xì.',
        '**Cho vang nhường giọng**: vang nhỏ xuống lúc hát, nổi lên lúc nghỉ. “The Power of Love” do Céline Dion hát có tiếng vang nghe rõ ở chỗ dừng.',
      ] },
      { k: 'h', t: 'Hiệu ứng Haas' },
      { k: 'p', t: 'Trễ một bên rất ngắn, dưới khoảng 50 mili giây, tai không nghe thành tiếng nhại mà thấy tiếng rộng ra. Đổi lại, gộp mono thì có thể mất bớt tiếng. Làm rộng xong nhớ bật mono kiểm tra.' },
      { k: 'h', t: 'Thu hai lần' },
      { k: 'p', t: 'Muốn guitar hoặc bè thật rộng thì thu hai lần rồi đặt một bản trái, một bản phải. Chép cùng một bản sang hai bên thì chỉ to lên, không rộng ra.' },
      { k: 'h', t: 'Các kiểu vang' },
      {
        k: 'bang',
        head: ['Kiểu', 'Làm thế nào', 'Nghe ở đâu'],
        rows: [
          ['Plate', 'Rung một tấm kim loại lớn', 'Máy EMT 140 cuối thập niên 1950'],
          ['Spring', 'Rung lò xo trong hộp', 'Guitar surf của Dick Dale, dub của King Tubby'],
          ['Digital', 'Nhiều đường nhại mờ dần', 'EMT 250 năm 1976, phổ biến thập niên 1980'],
          ['Gated', 'Vang lớn rồi cắt cụt', 'Tiếng trống của Phil Collins'],
          ['Convolution', 'Chép tiếng dội của một nơi có thật', 'Sony DRE-S777 năm 1999'],
        ],
      },
    ] },
  ],
  nho: [
    'Giữa: kick, snare, bass, giọng chính.',
    'Xa = nhỏ, vang, tối. Gần = to, khô, sáng.',
    'Một phách dài **60.000 ÷ BPM** mili giây, đặt nhại theo đó.',
    'Dùng một kênh vang chung cho nhiều track.',
    'Luôn bật **mono** kiểm tra.',
  ],
  hoiDap: [
    { q: 'Vang và nhại, chọn cái nào?', b: [
      { k: 'p', t: 'Câu thưa nốt thì thử nhại, vì nó làm câu dài ra mà không đục. Muốn đặt tiếng vào một không gian thì dùng vang. Nhiều bản mix dùng cả hai, mỗi thứ một ít.' },
    ] },
  ],
  notes: [
    { h: 'Trầm ở giữa', tag: 'Pan', p: 'Kick và bass hầu như luôn ở giữa.' },
    { h: '60.000 ÷ BPM', tag: 'Công thức', p: 'Ra mili giây của một phách.' },
    { h: 'Bật mono', tag: 'Kiểm tra', p: 'Thứ gì mất là đang làm rộng quá.' },
  ],
  ex: [
    { t: 'mc', q: 'Những âm nào nên đặt ở giữa (mono)?', o: ['Kick, sub-bass, bass, snare, giọng chính', 'Guitar đôi và bè', 'Hi-hat và FX', 'Reverb'], a: 0, e: 'Năng lượng lớn nhất phải ở giữa.' },
    { t: 'mc', q: 'Pre-delay 20–60 ms trên reverb giọng có tác dụng gì?', o: ['Giữ giọng rõ, đứng trước reverb', 'Làm giọng xa hơn', 'Tăng tiếng xì', 'Làm reverb ngắn lại'], a: 0, e: 'Pre-delay là độ trễ trước khi bắt đầu vang.' },
    { t: 'mc', q: 'Hiệu ứng Haas là gì?', o: ['Trễ một kênh 10–30 ms để nghe rộng, có thể mất tiếng khi nghe mono', 'Pan hẳn sang trái', 'Nén hai kênh', 'Đổi pha tín hiệu'], a: 0, e: 'Luôn kiểm tra mono khi dùng Haas.' },
    { t: 'mc', q: 'Muốn một nhạc cụ nghe “xa” thì làm gì?', o: ['Nhỏ hơn, nhiều reverb hơn, ít treble hơn', 'To hơn, khô, sáng', 'Pan ra giữa', 'Tăng bass'], a: 0, e: 'Gần = to, khô, sáng.' },
    { t: 'mc', q: 'Slapback là gì?', o: ['Vang rất dài', 'Trống đánh ngược', 'Bass trượt', 'Tiếng nhại ngắn, gần như một lần'], a: 3, e: 'Khoảng 60 đến 250 mili giây, nghe rõ trong nhạc rock and roll thập niên 1950.' },
    { t: 'mc', q: 'Kênh gửi chung (return) có lợi gì?', o: ['Tăng BPM', 'Tự sửa nốt sai', 'Nhiều nhạc cụ ở chung một không gian, máy nhẹ hơn', 'Làm file nhỏ lại'], a: 2, e: 'Một bộ vang phục vụ nhiều track.' },
    { t: 'mc', q: 'Vì sao phải nghe thử mono?', o: ['Loa nhỏ gộp hai bên, có thể mất tiếng', 'Mono luôn hay hơn', 'Vì nền tảng bắt buộc', 'Để tăng bass'], a: 0, e: 'Phần làm rộng quá tay dễ biến mất.' },
    { t: 'mc', q: 'Ở 100 BPM, một phách dài bao nhiêu mili giây?', o: ['1.000', '400', '600', '100'], a: 2, e: '60.000 ÷ 100 = 600.' },
    { t: 'mc', q: 'Muốn guitar rộng hai bên thì làm gì tốt nhất?', o: ['Thu hai lần, đặt một trái một phải', 'Chép một bản sang hai bên', 'Tăng âm lượng', 'Thêm bass'], a: 0, e: 'Hai bản thu hơi khác nhau nên tai nghe thành hai phía.' },
    { t: 'mc', q: 'Plate reverb làm ra vang bằng gì?', o: ['Rung lò xo', 'Phòng tắm', 'Rung một tấm kim loại', 'Máy tính'], a: 2, e: 'Máy EMT 140 cuối thập niên 1950 là loại này.' },
  ],
};

export default unit;
