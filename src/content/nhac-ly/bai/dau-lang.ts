// Dấu lặng: khoảng im cũng có độ dài.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Hát đúng nốt mà vẫn vào câu sớm hơn nhạc? Rất có thể bạn vừa bỏ qua một dấu lặng.',
  src: ['wRest', 'wNv', 'omt'],
  tu: [
    { t: 'Dấu lặng (rest)', n: 'Ký hiệu cho khoảng im, có độ dài chính xác như nốt.', dung: 'Ngừng tiếng, vẫn đếm phách, rồi vào lại đúng lúc.', vd: 'Nhà soạn nhạc Erwin Schulhoff viết hẳn một chương “In Futurum” chỉ toàn dấu lặng.', loi: 'Coi lặng là chỗ nghỉ tùy ý, nghỉ bao lâu cũng được.', src: ['wRest'] },
    { t: 'Lặng tròn (whole rest)', n: 'Khối chữ nhật treo dưới dòng 4. Dài bằng nốt tròn.', dung: 'Còn dùng để ghi “nghỉ cả ô”, dù ô đó là 3/4 hay 4/4.', vd: 'Một ô 3/4 im hoàn toàn vẫn ghi bằng lặng tròn, dù ô chỉ có 3 phách.', loi: 'Thấy lặng tròn ở ô 3/4 rồi đếm 4 phách.', src: ['wRest'] },
    { t: 'Lặng trắng (half rest)', n: 'Khối chữ nhật ngồi trên dòng 3. Dài bằng nốt trắng.', dung: 'Phân biệt với lặng tròn bằng chỗ bám: treo hay ngồi.', vd: 'Ở 4/4, lặng trắng là im hai phách, nửa ô nhịp.', loi: 'Lẫn với lặng tròn vì hai khối giống nhau.', src: ['wRest'] },
  ],
  lecture: [
    { k: 'h', t: 'Im lặng có độ dài' },
    { k: 'p', t: 'Âm nhạc gồm cả tiếng và **khoảng im**. Khoảng im cũng có độ dài chính xác, được ghi bằng **dấu lặng**. Mỗi hình nốt có một dấu lặng dài bằng nó.' },
    {
      k: 'khuong',
      items: [
        { t: 'Lặng tròn: 4 phách', s: { v: 'r:1=1–2–3–4 |', time: '4/4', click: true } },
        { t: 'Lặng trắng: 2 phách', s: { v: 'B4:2 r:2=im |', time: '4/4', click: true } },
        { t: 'Lặng đen: 1 phách', s: { v: 'B4 r=im B4 r=im |', time: '4/4', click: true } },
        { t: 'Lặng đơn: nửa phách', s: { v: 'B4:8 r:8 B4:8 r:8 B4:8 r:8 B4:8 r:8 |', time: '4/4', click: true } },
        { t: 'Lặng kép: một phần tư phách', s: { v: 'B4:16 r:16 B4:16 r:16 B4 B4:2 |', time: '4/4', click: true } },
      ],
      note: 'Tiếng gõ phách vẫn chạy đều trong lúc im.',
    },
    { k: 'nho', t: 'Lặng tròn **treo** dưới dòng 4 (nặng 4 phách nên rơi xuống). Lặng trắng **ngồi** trên dòng 3 (nhẹ hơn nên nổi lên). Lặng đơn có 1 chấm móc, lặng kép có 2, giống số móc của nốt.' },
    { k: 'vd', h: 'Dễ hình dung', t: ['Lặng giống khoảng trống giữa các từ khi nói. “Tôi, yêu em” và “Tôi yêu, em” khác nhau chỉ vì chỗ nghỉ.'] },
    { k: 'h', t: 'Dấu lặng với người hát' },
    { k: 'p', t: 'Với người hát, dấu lặng làm hai việc:' },
    { k: 'list', items: [
      '**Chỗ lấy hơi.** Nhìn trước dấu lặng để biết khi nào được thở.',
      '**Tạo nhịp.** Ngắt đúng lúc làm câu hát gọn và có lực. Ngân lố qua dấu lặng khiến câu hát bị nhão.',
    ] },
    {
      k: 'khuong',
      items: [
        { t: 'Không có dấu lặng', s: { v: 'E4 E4 F4 G4 | G4 F4 E4 D4 |', time: '4/4', click: true, bpm: 100 } },
        { t: 'Thêm dấu lặng', s: { v: 'E4:8 r:8 E4:8 r:8 F4 G4 | G4:8 r:8 F4 E4 r |', time: '4/4', click: true, bpm: 100 } },
      ],
      note: 'Cùng giai điệu, thêm vài chỗ nghỉ là nghe khác hẳn.',
    },
    { k: 'nho', kind: 'luu-y', t: 'Gặp dấu lặng thì **ngừng tiếng nhưng không ngừng đếm**. Lỗi hay gặp nhất là bỏ qua dấu lặng rồi vào câu sau sớm hơn nhạc.' },
    { k: 'h', t: 'Nghỉ cả ô nhịp' },
    { k: 'p', t: 'Một ô nhịp im hoàn toàn được ghi bằng lặng tròn, dù ô đó là 3/4 hay 4/4. Nên lặng tròn còn có nghĩa là “nghỉ cả ô”.' },
    {
      k: 'hoi',
      q: 'Trong ô 4/4 có hai nốt đen rồi một lặng trắng. Ô đã đủ phách chưa?',
      o: ['Thiếu 1 phách', 'Thừa 1 phách', 'Thiếu 2 phách', 'Đủ rồi'],
      a: 3,
      e: '1 + 1 + 2 = 4. Dấu lặng cũng tính vào độ dài của ô.',
    },
    { k: 'lam', h: 'Làm thử', steps: ['Bấm nghe dòng lặng đen, vỗ tay vào chỗ có nốt, xòe hai tay ra ở chỗ lặng.', 'Làm động tác cho dấu lặng giúp bạn không vỗ sớm.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Khoảng im trong một bản beat' },
      { k: 'p', t: 'Người làm beat dùng khoảng im rất nhiều: cắt hết nhạc ngay trước điệp khúc để lúc vào nghe to hơn hẳn, dù âm lượng không tăng.' },
      { k: 'vd', h: 'Cùng giai điệu, thêm một khoảng im', t: ['Hát liền: “… và rồi anh đi” nghe như kể chuyện.', 'Chừa một phách im trước chữ cuối: người nghe phải chờ, nên chữ đó nổi bật.'] },
      { k: 'h', t: 'Đếm qua khoảng im' },
      {
        k: 'list',
        items: [
          'Đếm nhỏ trong miệng “một, hai, ba, bốn” khi hát.',
          'Tới dấu lặng thì đổi sang đếm thì thầm, chân vẫn gõ.',
          'Chữ tiếp theo rơi vào số mấy thì ghi số đó lên lời bài hát.',
        ],
        num: true,
      },
      { k: 'nho', kind: 'luu-y', t: 'Mẫu câu và bài tập đếm ở phần này do bài tự soạn để luyện, không trích từ sách nào.' },
    ] },
  ],
  nho: [
    'Mỗi hình nốt có một dấu lặng dài bằng nó.',
    'Lặng tròn treo dưới dòng 4, lặng trắng ngồi trên dòng 3.',
    'Gặp lặng thì ngừng tiếng, không ngừng đếm.',
    'Lặng tròn còn dùng để nghỉ cả ô, dù là nhịp mấy.',
  ],
  notes: [
    { h: 'Ngừng tiếng, không ngừng đếm', tag: 'Cốt lõi', p: 'Dấu lặng dài đúng bằng hình nốt cùng tên.' },
    { h: 'Tròn treo, trắng ngồi', tag: 'Cách nhớ', p: 'Lặng tròn treo dưới dòng 4, lặng trắng ngồi trên dòng 3.' },
    { h: 'Lặng tròn là nghỉ cả ô', tag: 'Quy tắc', p: 'Đúng với mọi số chỉ nhịp.' },
  ],
  ex: [
    { t: 'mc', q: 'Đây là dấu lặng gì?', o: ['Lặng đen (1 phách)', 'Lặng trắng (2 phách)', 'Lặng đơn (nửa phách)', 'Lặng tròn (4 phách)'], a: 0, e: 'Nét ngoằn ngoèo là lặng đen.', score: { v: 'r:4' } },
    { t: 'mc', q: 'Đây là dấu lặng gì?', o: ['Lặng trắng (2 phách)', 'Lặng tròn (4 phách)', 'Lặng đen (1 phách)', 'Lặng kép'], a: 0, e: 'Khối chữ nhật ngồi trên dòng 3 là lặng trắng.', score: { v: 'r:2' } },
    { t: 'mc', q: 'Đây là dấu lặng gì?', o: ['Lặng tròn', 'Lặng trắng', 'Lặng đen', 'Lặng đơn'], a: 0, e: 'Khối chữ nhật treo dưới dòng 4 là lặng tròn.', score: { v: 'r:1' } },
    { t: 'mc', q: 'Lúc gặp dấu lặng, người hát làm gì?', o: ['Ngừng tiếng, vẫn đếm phách', 'Ngân tiếp nốt trước', 'Vào luôn nốt sau', 'Dừng đếm cho tới khi muốn hát tiếp'], a: 0, e: 'Phách vẫn chạy, dấu lặng phải được đếm đủ.' },
    { t: 'mc', q: 'Dấu lặng đơn dài bằng nốt nào?', o: ['Nốt móc đơn', 'Nốt đen', 'Nốt trắng', 'Nốt móc kép'], a: 0, e: 'Mỗi dấu lặng cùng tên với hình nốt dài bằng nó.' },
    { t: 'mc', q: 'Ô nhịp 4/4 này còn thiếu gì để đủ 4 phách?', o: ['Một lặng đen', 'Một lặng trắng', 'Một lặng đơn', 'Đã đủ'], a: 0, e: 'Trắng 2 + đen 1 = 3 phách, còn thiếu 1.', score: { v: 'G4:2 A4:4', time: '4/4' } },
    { t: 'mc', q: 'Một ô 3/4 im hoàn toàn thường ghi bằng dấu gì?', o: ['Lặng trắng', 'Ba lặng đơn', 'Lặng tròn', 'Để trống'], a: 2, e: 'Lặng tròn còn có nghĩa là nghỉ cả ô.' },
    { t: 'mc', q: 'Lặng trắng nằm ở đâu?', o: ['Ngồi trên dòng 3', 'Treo dưới dòng 4', 'Trong khe 1', 'Trên dòng 5'], a: 0, e: 'Lặng tròn treo dưới dòng 4, lặng trắng ngồi trên dòng 3.' },
    { t: 'mc', q: 'Lặng móc kép dài bao nhiêu (nốt đen = 1 phách)?', o: ['1/2 phách', '1/4 phách', '1 phách', '2 phách'], a: 1, e: 'Bằng nốt móc kép.' },
    { t: 'mc', q: 'Với người hát, dấu lặng giữa câu thường là chỗ để làm gì?', o: ['Hát to lên', 'Lấy hơi', 'Chuyển tông', 'Tăng tốc'], a: 1, e: 'Nhìn trước dấu lặng để biết lúc nào được thở.' },
  ],
};

export default unit;
