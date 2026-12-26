// Tông, bậc, vòng hợp âm và cách đặt hợp âm lên lưới.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Chỉ bốn hợp âm lặp lại mà nuôi được cả một bài hát. Bài này chọn bốn hợp âm đó, và đặt chúng lên lưới sao cho nối nhau mượt.',
  src: ['wProg', 'wVoice', 'aChord', 'wCad', 'wLead'],
  tu: [
    { t: 'Vòng hợp âm (chord progression)', n: 'Vài hợp âm nối tiếp nhau, thường lặp lại suốt một đoạn.', dung: 'Ghi bằng số La Mã để dùng được cho mọi tông.', vd: '“Wild Thing” của The Troggs dùng I, IV và V.', loi: 'Chọn hợp âm hay riêng lẻ mà không nghe chúng nối nhau.', src: ['wProg'] },
    { t: 'Dẫn bè (voice leading)', n: 'Cách từng nốt của hợp âm này đi tới hợp âm kế.', dung: 'Giữ nốt chung, các nốt còn lại đi quãng ngắn nhất.', vd: 'Am sang F: giữ La và Đô, chỉ Mi nhích lên Fa.', loi: 'Hợp âm nào cũng xếp từ nốt gốc, cả khối nhảy lên nhảy xuống.', src: ['wVoice'] },
    { t: 'Bậc năm (dominant)', n: 'Hợp âm dựng trên nốt thứ năm của tông, tạo căng và kéo về bậc một.', dung: 'Đặt ở cuối vòng để vòng quay lại nghe có lực.', vd: 'Trong Đô trưởng là G. Trong La thứ, đổi Em thành E hoặc E7 thì kéo mạnh hơn.', loi: 'Kết đoạn bằng bậc năm rồi ngừng hẳn, nghe hụt.', src: ['wLead', 'wCad'] },
  ],
  lecture: [
    { k: 'h', t: 'Tông là nhà' },
    { k: 'p', t: '**Tông** là nốt mà cả bài muốn quay về. Biết tông là biết **7 nốt** nên dùng, và từ 7 nốt đó xếp ra **7 hợp âm** đi được với nhau.' },
    {
      k: 'bang',
      head: ['Bậc', 'Đô trưởng', 'La thứ', 'Vai trò'],
      rows: [
        ['1', 'C', 'Am', 'Nhà, nghe ổn định'],
        ['2', 'Dm', 'Bdim', 'Chuẩn bị đi xa'],
        ['3', 'Em', 'C', 'Mềm, thay cho bậc 1'],
        ['4', 'F', 'Dm', 'Rời nhà, mở ra'],
        ['5', 'G', 'Em hoặc E', 'Căng, muốn về nhà'],
        ['6', 'Am', 'F', 'Buồn hơn (trưởng), ấm hơn (thứ)'],
        ['7', 'Bdim', 'G', 'Ít dùng (trưởng), rất hay dùng (thứ)'],
      ],
    },
    { k: 'nho', kind: 'luu-y', t: 'Cột “Vai trò” là cách gọi gợi ý do bài tự tổng hợp. Phần lý thuyết đầy đủ nằm ở môn Nhạc lý, bài Vòng hợp âm của bài hát.' },
    { k: 'h', t: 'Số La Mã: một vòng, mọi tông' },
    { k: 'p', t: '**I V vi IV**: chữ hoa là hợp âm trưởng, chữ thường là thứ. Ở Đô trưởng là C G Am F, ở Sol trưởng là G D Em C. Người hát cần đổi tông thì bạn chỉ đổi điểm bắt đầu, công thức giữ nguyên.' },
    { k: 'h', t: 'Từ điển cảm xúc của bạn' },
    { k: 'p', t: 'Bấm nghe từng vòng, rồi ghi một từ tả cảm giác của **bạn**. Ghi được mười vòng là có một cuốn từ điển riêng.' },
    {
      k: 'phoi',
      items: [
        { t: 'C G Am F (I V vi IV)', bpm: 88, prog: 'C G Am F', voices: [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]] },
        { t: 'C Am F G (I vi IV V)', bpm: 88, prog: 'C Am F G', voices: [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]] },
        { t: 'F G Em Am (IV V iii vi)', bpm: 88, prog: 'F G Em Am', voices: [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]] },
        { t: 'C G/B Am G F', bpm: 88, prog: 'C G/B Am G F C/E Dm7 G', bars: 8, voices: [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]] },
      ],
      note: 'Giọng trưởng: tươi, hoài niệm, dâng lên, bass đi xuống từng bậc.',
    },
    {
      k: 'phoi',
      items: [
        { t: 'Am F C G (i VI III VII)', bpm: 88, prog: 'Am F C G', minor: true, voices: [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]] },
        { t: 'Am G F E7 (i VII VI V)', bpm: 88, prog: 'Am G F E7', minor: true, voices: [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]] },
        { t: 'Am Dm E7 Am (i iv V i)', bpm: 88, prog: 'Am Dm E7 Am', minor: true, voices: [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]] },
        { t: 'F G Em Am (VI VII v i)', bpm: 88, prog: 'F G Em Am', minor: true, voices: [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]] },
      ],
      note: 'Giọng thứ: buồn quen tai, căng dần, trữ tình, điệp khúc dâng trào.',
    },
    { k: 'h', t: 'Đặt hợp âm lên lưới' },
    { k: 'p', t: 'Vòng Am F C G, mỗi hợp âm một ô nhịp, ba nốt, nốt nào cũng dài hết ô.' },
    { k: 'cuon', song: 'hop-am', kind: 'chord', note: 'Từ Am sang F chỉ có một nốt nhích lên, hai nốt kia đứng yên.' },
    { k: 'p', t: 'Các khối nằm gần nhau nên nghe mượt. Quy tắc: **hợp âm sau đặt càng gần hợp âm trước càng êm**. Thấy khối nhảy xa thì dời một nốt lên hoặc xuống quãng tám.' },
    { k: 'h', t: 'Bốn cách đánh' },
    {
      k: 'bang',
      head: ['Kiểu', 'Độ dài', 'Đặt ở ô lưới', 'Nghe như'],
      rows: [
        ['Giữ', 'Cả ô', '1', 'Trầm, rộng'],
        ['Đập phách', '1/4', '1, 5, 9, 13', 'Ballad piano'],
        ['Lệch', '1/4 rồi 1/2', '1 và 7', 'Pop, R&B, muốn nhún'],
        ['Ngắt', '1/16', '3, 7, 11, 15', 'Reggae, nhạc nhảy'],
      ],
    },
    {
      k: 'phoi',
      items: [
        { t: 'Giữ', bpm: 90, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 60 }], ['chord', 'piano', 'giu', { vol: 62 }]] },
        { t: 'Đập phách', bpm: 90, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 60 }], ['chord', 'piano', 'phach', { vol: 62 }]] },
        { t: 'Lệch', bpm: 90, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 60 }], ['chord', 'piano', 'lech', { vol: 62 }]] },
      ],
      note: 'Cùng hợp âm, cùng trống, chỉ khác cách đánh.',
    },
    {
      k: 'hoi',
      q: 'Vòng I V vi IV ở tông Sol trưởng là gì?',
      o: ['G D Em C', 'G C D Em', 'C G Am F', 'G Dm Em C'],
      a: 0,
      e: 'Bậc 1 G, bậc 5 D, bậc 6 Em, bậc 4 C.',
    },
    { k: 'lam', h: 'Tìm vòng hợp âm trong ba phút', steps: [
      'Đặt một nhịp trống bốn ô chạy lặp.',
      'Viết ra 7 hợp âm của Đô trưởng hoặc La thứ.',
      'Chọn đại bốn hợp âm, mỗi hợp âm một ô nhịp, nghe hai vòng.',
      'Đổi từng hợp âm một. Dừng ở tổ hợp làm bạn muốn ngân nga theo.',
      'Dời các nốt cho khối hợp âm nằm gần nhau, nghe lại.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Căng rồi thả' },
      { k: 'p', t: 'Bậc 5 là chỗ căng, bậc 1 là chỗ thả. Ở giọng thứ, đổi Em thành **E hoặc E7** (thêm nốt Sol♯) thì lực kéo về Am mạnh hơn hẳn. Nghe chỗ quay lại đầu vòng:' },
      {
        k: 'phoi',
        items: [
          { t: 'Kết bằng Em (mềm)', bpm: 84, prog: 'Am F Dm Em', minor: true, voices: [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]] },
          { t: 'Kết bằng E7 (kéo mạnh)', bpm: 84, prog: 'Am F Dm E7', minor: true, voices: [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]] },
        ],
        note: 'Nghe chỗ quay lại đầu vòng: E7 kéo về Am rõ hơn.',
      },
      { k: 'list', items: [
        'Muốn vòng lặp **không bao giờ xong**, đừng kết ở bậc 1. Vòng F G Em Am bắt đầu lơ lửng nên hợp điệp khúc.',
        'Muốn đoạn **khép lại**, kết bằng V rồi I.',
      ] },
      { k: 'h', t: 'Một ô nhịp mấy hợp âm?' },
      {
        k: 'bang',
        head: ['Thể loại', 'Hay gặp'],
        rows: [
          ['Rap, trap', 'Một hợp âm giữ 2 đến 4 ô nhịp, nhường chỗ cho lời'],
          ['Pop', 'Một hợp âm mỗi ô nhịp'],
          ['Ballad, bolero', 'Có chỗ đổi hai lần trong một ô, nhất là ô cuối câu'],
        ],
      },
      { k: 'nho', kind: 'luu-y', t: 'Bảng này là gợi ý do bài tự tổng hợp, không có nguồn. Dùng làm điểm bắt đầu rồi chỉnh theo tai.' },
      { k: 'h', t: 'Lời và điệp khúc nên khác nhau' },
      { k: 'p', t: 'Cách dễ nhất: giữ cùng tông nhưng điệp khúc bắt đầu bằng hợp âm khác. Lời là Am F C G thì điệp khúc thử F G Am C. Người nghe thấy sang chỗ khác mà không bị lạc.' },
      { k: 'phoi', items: [
        { t: 'Lời: Am F C G', bpm: 96, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-dance', 'pop', { vol: 56 }], ['bass', 'bass', 'pop', { vol: 60 }], ['chord', 'piano', 'phach', { vol: 60, rev: 20 }]] },
        { t: 'Điệp khúc: F G Am C', bpm: 96, prog: 'F G Am C', minor: true, voices: [['drum', 'trong-dance', 'pop', { vol: 62 }], ['bass', 'bass', 'pop', { vol: 64 }], ['chord', 'piano', 'phach', { vol: 64, rev: 20 }]] },
      ] },
    ] },
  ],
  nho: [
    'Tông cho bạn 7 nốt và 7 hợp âm hợp nhau.',
    '**I V vi IV** ở Đô trưởng là C G Am F.',
    'Đặt hợp âm sau **gần** hợp âm trước thì mượt.',
    'Bậc 5 căng, bậc 1 thả. Ở La thứ, E7 kéo về Am mạnh hơn Em.',
    'Beat để rap đổi hợp âm thưa, chừa chỗ cho lời.',
  ],
  hoiDap: [
    { q: 'Bốn hợp âm Am F C G nhiều người dùng rồi, tôi dùng có sao không?', b: [
      { k: 'p', t: 'Vòng hợp âm quen thường không được coi là của riêng ai. Cái làm bài của bạn khác là giai điệu, nhịp, tiếng và cách sắp xếp. Bài Bản quyền nói kỹ hơn.' },
    ] },
  ],
  notes: [
    { h: '7 nốt, 7 hợp âm', tag: 'Nhờ biết tông', p: 'Chọn trong đó thì ít khi chỏi.' },
    { h: 'Đặt gần nhau', tag: 'Mượt', p: 'Giữ nốt chung, nhích nốt còn lại.' },
    { h: 'E7 về Am', tag: 'Lực kéo', p: 'Nốt Sol♯ muốn lên La.' },
  ],
  ex: [
    { t: 'mc', q: 'Trong Đô trưởng, vòng I V vi IV là gì?', o: ['C G Am F', 'C F G C', 'C Dm Em F', 'Am F C G'], a: 0, e: 'Bậc 1 là C, bậc 5 là G, bậc 6 là Am, bậc 4 là F.' },
    { t: 'mc', q: 'Bậc nào căng nhất, muốn kéo về nhà?', o: ['Bậc 5', 'Bậc 1', 'Bậc 3', 'Bậc 6'], a: 0, e: 'V kéo về I là lực kéo mạnh nhất trong nhạc.' },
    { t: 'mc', q: 'Số La Mã viết thường (vi, ii) nghĩa là gì?', o: ['Hợp âm thứ', 'Hợp âm trưởng', 'Chơi nhỏ', 'Chơi nhanh'], a: 0, e: 'Chữ hoa trưởng, chữ thường thứ.' },
    { t: 'mc', q: 'Ở La thứ, vì sao hay đổi Em thành E7?', o: ['Lực kéo về Am mạnh hơn', 'Dễ bấm hơn', 'Nghe vui hơn hẳn', 'Để đổi tông'], a: 0, e: 'Nốt Sol thăng trong E7 chỉ cách La nửa cung nên kéo rất mạnh.' },
    { t: 'dan', q: 'Hợp âm E7 khác Em ở nốt nào? Bấm nốt có trong E7 mà Em không có (nốt giữa).', from: 60, to: 71, a: [8], e: 'E7 có Sol thăng, Em có Sol thường.', play: [[64, 68, 71, 74]] },
    { t: 'mc', q: 'Beat để rap thường đổi hợp âm thế nào?', o: ['Thưa, một hợp âm giữ vài ô nhịp', 'Mỗi phách một hợp âm', 'Không dùng hợp âm', 'Luôn 4 hợp âm một ô'], a: 0, e: 'Hợp âm thưa thì lời rap có chỗ.' },
    { t: 'mc', q: 'Chữ m nhỏ trong Am nghĩa là gì?', o: ['Hợp âm thứ, nghe buồn', 'Hợp âm to', 'Nốt Mi', 'Chơi mạnh'], a: 0, e: 'Không có m là hợp âm trưởng, nghe sáng.' },
    { t: 'mc', q: 'Các hợp âm nối nhau mượt khi nào?', o: ['Khi nằm gần nhau trên bảng', 'Khi nhảy thật xa', 'Khi đều rất cao', 'Khi rất ngắn'], a: 0, e: 'Nốt nào giữ được thì giữ, nốt khác nhích một chút.' },
    { t: 'mc', q: 'Am sang F, giữ được hai nốt nào?', o: ['La và Đô', 'Mi và Sol', 'Fa và La', 'Đô và Mi'], a: 0, e: 'Am là La Đô Mi, F là Fa La Đô. Hai nốt chung là La và Đô.' },
    { t: 'mc', q: 'Muốn hợp âm nghe nhún kiểu pop, thử đặt vào đâu?', o: ['Chỉ bước 1, ngân hết ô', 'Mọi bước từ 1 tới 16', 'Chỉ bước 16', 'Bước 1 và bước 7'], a: 3, e: 'Bước 7 nằm ngoài phách nên tạo nhún.' },
    { t: 'dan', q: 'Bấm nốt gốc của hợp âm F.', from: 60, to: 71, a: [5], e: 'Nốt gốc trùng tên hợp âm: F là Fa.' },
  ],
};

export default unit;
