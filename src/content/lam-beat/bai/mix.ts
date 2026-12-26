// Quy trình mix: âm lượng, trái phải, sáng tối, vang, kiểm tra.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Nốt đã xong mà nghe vẫn chưa “ra bài”. Trước khi mua thêm hiệu ứng, hãy thử thanh trượt đơn giản nhất: âm lượng.',
  src: ['wMix', 'wHead', 'wPan', 'wDaw', 'wDuck', 'wMaster'],
  tu: [
    { t: 'Mix', n: 'Ghép và cân các track thành một bản nghe trọn vẹn: to nhỏ, trái phải, tần số, không gian.', dung: 'Làm sau khi phối xong, trước master.', vd: 'Bruce Springsteen thu album “Nebraska” (1982) trên một máy băng cassette nhiều track. Đồ đơn giản vẫn ra bài.', loi: 'Mix để cứu một bản phối dở.', src: ['wMix'] },
    { t: 'Thanh âm lượng (fader)', n: 'Thanh trượt cho mỗi track to hay nhỏ.', dung: 'Bước đầu tiên và quan trọng nhất.', vd: 'Đưa thứ quan trọng lên, thứ phụ xuống.', loi: 'Cái gì cũng đẩy lên, rồi quay lại chỗ ban đầu mà to hơn.', src: ['wMix'] },
    { t: 'Khoảng dự phòng (headroom)', n: 'Phần còn trống từ mức hiện tại tới mức tối đa của tín hiệu số (0 dBFS).', dung: 'Chừa ra khi mix để không vỡ tiếng.', vd: 'Nhiều người để đỉnh bản mix khoảng −3 đến −10 dBFS trước khi master.', loi: 'Đèn đỏ chớp liên tục mà vẫn tăng tiếp.', src: ['wHead', 'wMaster'] },
    { t: 'Nhường chỗ (ducking)', n: 'Tiếng này nhỏ xuống khi tiếng kia vang.', dung: 'Vang nhỏ xuống lúc ca sĩ hát, nổi lên lúc nghỉ.', vd: 'Trong “Cold Shoulder” của Adele, vang và tiếng nhại được nén xuống dưới giọng.', loi: 'Đặt quá mạnh làm nhạc thụt thò.', src: ['wDuck'] },
  ],
  lecture: [
    { k: 'h', t: 'Bước 1: cân to nhỏ' },
    { k: 'p', t: 'Kéo mọi thứ về 0. Đưa lên từng cái theo thứ tự: **kick, bass, snare, giai điệu, hợp âm, nền**. Mỗi cái đưa lên vừa đủ nghe rồi dừng. Lớp nền nên ở mức “tắt đi mới thấy thiếu”.' },
    {
      k: 'phoi',
      items: [
        { t: 'Chưa cân', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-that', 'pop', { vol: 38 }],
          ['bass', 'bass', 'pop', { vol: 40 }],
          ['chord', 'day', 'giu', { vol: 86 }],
          ['chord', 'piano', 'lech', { vol: 78 }],
          ['lead', 'sao', 'bay', { vol: 40 }],
        ] },
        { t: 'Đã cân', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-that', 'pop', { vol: 66 }],
          ['bass', 'bass', 'pop', { vol: 66 }],
          ['chord', 'day', 'giu', { vol: 50, rev: 40 }],
          ['chord', 'piano', 'lech', { vol: 58, rev: 18 }],
          ['lead', 'sao', 'bay', { vol: 66, rev: 35 }],
        ] },
      ],
      note: 'Cùng nhạc cụ, cùng nốt. Chỉ đổi âm lượng và chút vang.',
    },
    { k: 'nho', t: 'Lớp hay bị để to quá là hợp âm. Nghe thấy đầy nên tưởng hay, thật ra nó đang che giai điệu.' },
    { k: 'h', t: 'Bước 2: trái phải' },
    { k: 'list', items: [
      '**Giữa**: kick, snare, bass, giọng chính.',
      '**Lệch vừa**: guitar, piano phụ, chập.',
      '**Lệch nhiều**: tiếng điểm, bè, hiệu ứng.',
      'Lệch một cái sang trái thì tìm một cái sang phải cho cân.',
    ] },
    { k: 'h', t: 'Bước 3: gần và xa' },
    { k: 'p', t: '**Khô là gần, vang nhiều là xa.** Kick và bass gần như không vang, giai điệu vừa, nền vang nhiều. Mọi thứ cùng vang thì cả bài lùi hết ra xa và đục.' },
    { k: 'phoi', items: [
      { t: 'Khô hết', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
        ['drum', 'trong-that', 'pop', { vol: 64, rev: 0 }],
        ['bass', 'bass', 'pop', { vol: 64, rev: 0 }],
        ['chord', 'piano', 'phach', { vol: 58, rev: 0 }],
        ['lead', 'violin', 'bay', { vol: 62, rev: 0 }],
      ] },
      { t: 'Vang đúng chỗ', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
        ['drum', 'trong-that', 'pop', { vol: 64, rev: 8 }],
        ['bass', 'bass', 'pop', { vol: 64, rev: 0 }],
        ['chord', 'piano', 'phach', { vol: 58, rev: 22 }],
        ['lead', 'violin', 'bay', { vol: 62, rev: 42 }],
      ] },
      { t: 'Vang quá tay', bpm: 96, prog: 'Am F C G', minor: true, bars: 4, voices: [
        ['drum', 'trong-that', 'pop', { vol: 64, rev: 90 }],
        ['bass', 'bass', 'pop', { vol: 64, rev: 90 }],
        ['chord', 'piano', 'phach', { vol: 58, rev: 100 }],
        ['lead', 'violin', 'bay', { vol: 62, rev: 100 }],
      ] },
    ] },
    { k: 'h', t: 'Bước 4: sáng và tối' },
    { k: 'p', t: 'Làm tối những thứ đứng sau: pad, guitar đệm. Chừa phần sáng cho giọng và chập. Đây là cách nhường chỗ nhanh khi không muốn bỏ nhạc cụ.' },
    { k: 'h', t: 'Bước 5: nhún theo kick' },
    { k: 'p', t: 'Cho bass và pad thụt xuống mỗi lần kick đánh. Nhẹ thì dọn chỗ, mạnh thì thành phong cách.' },
    { k: 'phoi', items: [
      { t: 'Không nhún', bpm: 124, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-dance', 'house', { vol: 66 }], ['bass', 'bass-tong-hop', 'ngoai', { vol: 74 }], ['chord', 'pad', 'giu', { vol: 74, rev: 25 }]] },
      { t: 'Nhún mạnh', bpm: 124, prog: 'Am F C G', minor: true, voices: [
        ['drum', 'trong-dance', 'house', { vol: 66 }],
        ['bass', 'bass-tong-hop', 'ngoai', { vol: 74, duck: 50 }],
        ['chord', 'pad', 'giu', { vol: 74, rev: 25, duck: 85 }],
      ] },
    ] },
    { k: 'h', t: 'Kiểm tra trước khi xong' },
    { k: 'list', items: [
      '**Loa điện thoại**: còn nghe ra bass và giai điệu không?',
      '**Rất nhỏ**: snare và giai điệu còn nổi không?',
      '**So với bài đã phát hành**: vặn hai bài to bằng nhau rồi mới so. Bài to hơn thường nghe có vẻ hay hơn.',
      '**Nghỉ 15 phút** rồi nghe lại. Tai mệt thì chỉnh sai.',
    ] },
    {
      k: 'hoi',
      q: 'Không nghe rõ giai điệu. Thử gì trước?',
      o: ['Tăng giai điệu hết cỡ', 'Thêm vang cho giai điệu', 'Giảm lớp đang che nó', 'Thêm một giai điệu nữa'],
      a: 2,
      e: 'Giảm lớp che thì giai điệu rõ lên mà tổng không bị to quá.',
    },
    { k: 'lam', h: 'Mix trong 15 phút', steps: [
      '5 phút: cân âm lượng ở **điệp khúc**, nghe nhỏ tiếng.',
      '2 phút: đặt trái phải.',
      '3 phút: vang và nhại.',
      '2 phút: làm tối các lớp nền.',
      '3 phút: nghe cả bài, chỉ sửa chỗ làm bạn nhăn mặt.',
      'Ngày mai nghe lại. Ghi ba điều muốn sửa trước khi đụng tay.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Quy trình đầy đủ' },
      {
        k: 'list',
        items: [
          '**Dọn**: đặt tên, tô màu, gom nhóm trống, bass, nhạc cụ, giọng.',
          '**Chừa headroom**: bản mix chưa có hiệu ứng tổng thì để đỉnh khoảng −6 dBFS.',
          '**Cân thô** bằng fader và trái phải. Chưa bật hiệu ứng nào.',
          '**EQ trừ**: cắt vùng đục, dọn chỗ chồng lấn.',
          '**Nén** những track lúc to lúc nhỏ.',
          '**EQ cộng**, làm ấm nhẹ nếu cần.',
          '**Không gian**: vang, nhại qua kênh gửi chung.',
          '**Automation**: âm lượng và vang đổi theo đoạn.',
          '**So với bài tham chiếu**, nghe trên nhiều thiết bị.',
        ],
        num: true,
      },
      { k: 'p', t: 'Ba bài sau đi sâu vào từng công cụ: EQ, nén, rồi không gian.' },
      { k: 'h', t: 'Mức bắt đầu cho bốn lớp' },
      {
        k: 'bang',
        head: ['Lớp', 'Vang', 'Trái, phải'],
        rows: [
          ['Trống', 'Rất ít', 'Giữa'],
          ['Bass', 'Không', 'Giữa'],
          ['Đàn', 'Vừa', 'Lệch nhẹ một bên'],
          ['Giai điệu', 'Vừa tới nhiều', 'Lệch nhẹ bên kia, hoặc giữa nếu không có giọng'],
        ],
      },
      { k: 'nho', kind: 'luu-y', t: 'Bảng này là gợi ý do bài tự tổng hợp, không có nguồn. Dùng làm điểm bắt đầu rồi chỉnh theo tai.' },
      { k: 'h', t: 'Lỗi hay gặp' },
      { k: 'list', items: [
        'Bass to quá vì nghe bằng loa nhỏ không thấy bass.',
        'Mix lúc đang nghe riêng từng nhạc cụ.',
        'Tăng tổng quá 0 dBFS, tiếng vỡ.',
        'Mix ở âm lượng lớn cả buổi, tai mệt.',
        'Bật tắt hiệu ứng mà không chỉnh cho bằng độ to, nên lúc nào bật cũng thấy hay.',
      ] },
    ] },
  ],
  nho: [
    'Cân **âm lượng** trước, hiệu ứng sau.',
    'Giữa: kick, snare, bass, giọng. Còn lại chia hai bên.',
    'Khô là gần, vang nhiều là xa.',
    'Muốn A rõ hơn thì thử giảm B.',
    'Kiểm tra trên loa điện thoại, nghe rất nhỏ, và nghỉ tai.',
  ],
  hoiDap: [
    { q: 'Mix bằng tai nghe được không?', b: [
      { k: 'p', t: 'Được, rất nhiều người làm vậy. Tai nghe làm hai bên tách rời hơn loa, nên nhớ nghe lại trên loa điện thoại hoặc loa máy tính trước khi chốt.' },
    ] },
  ],
  notes: [
    { h: 'Âm lượng trước', tag: 'Thứ tự', p: 'Cân xong mới bật hiệu ứng.' },
    { h: 'Giảm cái che', tag: 'Muốn rõ hơn', p: 'Đỡ phải đẩy mọi thứ lên.' },
    { h: 'Bằng độ to rồi mới so', tag: 'Tránh bị lừa', p: 'Bản to hơn thường nghe hay hơn.' },
  ],
  ex: [
    { t: 'mc', q: 'Việc quan trọng nhất khi mix là gì?', o: ['Cân âm lượng', 'Thêm vang', 'Tăng tất cả', 'Thêm nhạc cụ'], a: 0, e: 'Phần lớn chất lượng mix nằm ở thanh âm lượng.' },
    { t: 'mc', q: 'Thứ nào nên ở chính giữa?', o: ['Kick và bass', 'Guitar phụ', 'Tiếng điểm', 'Bè'], a: 0, e: 'Năng lượng trầm ở giữa thì chắc và đều hai tai.' },
    { t: 'mc', q: 'Muốn một nhạc cụ nghe xa hơn thì làm gì?', o: ['Tăng vang, giảm âm lượng', 'Bỏ hết vang', 'Đưa ra giữa', 'Tăng âm lượng'], a: 0, e: 'Ướt là xa, khô là gần.' },
    { t: 'mc', q: 'So beat với bài đã phát hành thì phải làm gì trước?', o: ['Vặn hai bài to bằng nhau', 'Vặn bài mình to hơn', 'Đổi tông', 'Nghe bằng một tai'], a: 0, e: 'Tai luôn thấy bản to hơn là hay hơn.' },
    { t: 'mc', q: 'Muốn nghe rõ giai điệu hơn, thử gì trước?', o: ['Giảm những thứ đang che nó', 'Tăng cả bài', 'Thêm một giai điệu nữa', 'Tăng bass'], a: 0, e: 'Bớt chỗ khác thì không phải tăng mãi.' },
    { t: 'mc', q: 'Lớp nào hay bị để to quá nhất?', o: ['Đàn chơi hợp âm', 'Trống lẫy', 'Bass', 'Chập'], a: 0, e: 'Nó chỉ là nền, vừa đủ thấy đầy.' },
    { t: 'mc', q: 'Những thứ nào nên ở chính giữa?', o: ['Trống, bass và giọng hát', 'Đàn và sáo', 'Không có gì', 'Tất cả'], a: 0, e: 'Các nhạc cụ khác lệch nhẹ hai bên để nhường chỗ.' },
    { t: 'mc', q: 'Nên mix ở âm lượng nào?', o: ['Nhỏ, khoảng mức nói chuyện', 'Càng to càng tốt', 'To tối đa trên tai nghe', 'Tắt tiếng, chỉ nhìn đồng hồ'], a: 0, e: 'Mix to làm tai mỏi và đánh giá sai.' },
    { t: 'mc', q: 'So sánh A/B một plugin đúng cách là gì?', o: ['Bật/tắt ở cùng âm lượng', 'Bật lên to hơn để nghe rõ', 'Nghe một lần rồi giữ', 'Chỉ nhìn đồ thị'], a: 0, e: 'Tai luôn thích bản to hơn nên phải cân âm lượng trước khi so.' },
    { t: 'mc', q: 'Headroom là gì?', o: ['Độ rộng trái phải', 'Khoảng trống từ mức hiện tại tới 0 dBFS', 'Tiếng vang của phòng', 'Phần cao của tai nghe'], a: 1, e: 'Chừa ra để không vỡ và để bước master còn chỗ làm.' },
    { t: 'mc', q: 'Nên cân âm lượng ở đoạn nào trước?', o: ['Mở đầu', 'Đoạn lắng', 'Điệp khúc, chỗ đầy nhất', 'Kết'], a: 2, e: 'Chỗ đầy nhất cân được thì các chỗ khác dễ hơn.' },
  ],
};

export default unit;
