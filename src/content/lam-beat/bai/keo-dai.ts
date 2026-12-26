// Từ demo một phút tới bài ba phút, làm theo từng bước.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bạn có một phút nhạc: một vòng hợp âm, một câu hook, một mẫu trống. Còn thiếu hai phút nữa, và lặp y nguyên thì chính bạn cũng chán.',
  src: ['wStruct', 'wArr', 'liveMidi', 'wDrop', 'wStretch', 'wMix', 'wDaw'],
  tu: [
    { t: 'Bài tham chiếu (reference track)', n: 'Bài đã phát hành, cùng thể loại, đặt cạnh bài của mình để so.', dung: 'So độ dài từng đoạn, số lớp nhạc cụ, độ to. Nhớ vặn hai bài to bằng nhau.', vd: 'Đặt mốc ở đầu mỗi đoạn của bài tham chiếu là có ngay bản đồ.', loi: 'Chép luôn giai điệu của bài tham chiếu.', src: ['wMix'] },
    { t: 'Trừ dần (subtractive arrangement)', n: 'Nhân đôi đoạn đầy đủ cho đủ dài, rồi xóa bớt lớp ở từng đoạn.', dung: 'Dùng khi đã có vòng lặp hay mà chưa có bài.', vd: 'Vòng lặp tám lớp: lời giữ ba, chuẩn bị giữ năm, điệp khúc giữ tám.', loi: 'Viết thêm mãi, bài càng lúc càng rối.', src: ['wArr'] },
    { t: 'Vẽ tự động (automation)', n: 'Đường cong cho một thông số thay đổi theo thời gian.', dung: 'Âm lượng, bộ lọc, vang đổi dần theo đoạn.', vd: 'Bộ lọc mở dần trong đoạn chuẩn bị, tiếng từ tối thành sáng.', loi: 'Để mọi thông số đứng yên từ đầu tới cuối.', src: ['wDaw'] },
  ],
  lecture: [
    { k: 'h', t: 'Bước 1: nhìn lại cái đang có' },
    { k: 'list', items: [
      '**BPM và tông** là bao nhiêu? Ghi ra.',
      '**Bao nhiêu ô nhịp?** Một phút ở 72 BPM là 18 ô, ở 120 BPM là 30 ô.',
      '**Mọi tiếng có quyền dùng chưa?** Loop tải về thì mở lại trang giấy phép, chụp lưu.',
    ] },
    { k: 'h', t: 'Bước 2: vẽ bản đồ bài' },
    { k: 'p', t: 'Đây là một bản đồ mẫu cho ballad hoặc pop. Đường năng lượng lên, xuống, rồi lên cao nhất ở cuối.' },
    {
      k: 'bang',
      head: ['Đoạn', 'Số ô', 'Năng lượng', 'Lớp nhạc cụ'],
      rows: [
        ['Mở đầu', '4', '2', 'Piano hoặc guitar, pad nhẹ'],
        ['Lời 1', '8', '3', 'Giọng và một hai nhạc cụ'],
        ['Chuẩn bị', '4', '5', 'Thêm bass, trống dồn dần'],
        ['Điệp khúc 1', '8', '7', 'Đủ trống, bass, pad, bè'],
        ['Nối', '4', '4', 'Hook chơi bằng nhạc cụ, bớt trống'],
        ['Lời 2', '8', '4', 'Hơn lời 1 một lớp'],
        ['Chuẩn bị 2', '4', '6', 'Như lần đầu, thêm bè'],
        ['Điệp khúc 2', '8', '8', 'Thêm một lớp mới'],
        ['Cầu nối', '8', '5', 'Vòng hợp âm khác'],
        ['Lắng', '2', '2', 'Gần như chỉ còn giọng'],
        ['Điệp khúc cuối', '12', '10', 'Đầy nhất, có thể nâng tông'],
        ['Kết', '4', '2', 'Rút dần'],
      ],
    },
    { k: 'nho', kind: 'luu-y', t: 'Bảng này là gợi ý do bài tự tổng hợp, không có nguồn. Dùng làm điểm bắt đầu rồi chỉnh theo tai.' },
    { k: 'p', t: 'Cộng lại là 74 ô nhịp. Ở 72 BPM, một ô dài 240 ÷ 72 ≈ 3,33 giây, cả bài khoảng **4 phút 7 giây**. Ở 100 BPM chỉ còn khoảng **2 phút 58**.' },
    { k: 'h', t: 'Bước 3: nhân đôi rồi trừ dần' },
    {
      k: 'list',
      items: [
        'Chép đoạn demo ra cho đủ số ô trong bản đồ.',
        'Đặt mốc và tên ở đầu mỗi đoạn.',
        'Xóa bớt: lời giữ hai ba lớp, điệp khúc giữ hết, đoạn lắng gần như trống.',
        'Cứ 4 hoặc 8 ô, đổi một chi tiết: hàng chập, thế hợp âm, câu dồn.',
      ],
      num: true,
    },
    {
      k: 'phoi',
      items: [
        { t: 'Lời 1', bpm: 92, prog: 'Am F C G', minor: true, bars: 4, voices: [['chord', 'piano', 'rai', { vol: 62, rev: 26 }]] },
        { t: 'Lời 2, thêm một lớp', bpm: 92, prog: 'Am F C G', minor: true, bars: 4, lv: 1, voices: [['drum', 'trong-that', 'pop', { vol: 48 }], ['chord', 'piano', 'rai', { vol: 62, rev: 26 }]] },
        { t: 'Điệp khúc', bpm: 92, prog: 'Am F C G', minor: true, bars: 4, lv: 3, voices: [
          ['drum', 'trong-that', 'pop', { vol: 64 }],
          ['bass', 'bass', 'pop', { vol: 64 }],
          ['chord', 'piano', 'phach', { vol: 60, rev: 20 }],
          ['chord', 'day', 'giu', { vol: 50, rev: 35 }],
          ['lead', 'violin', 'bay', { vol: 58, rev: 35 }],
        ] },
      ],
      note: 'Cùng một vòng hợp âm, ba mức.',
    },
    { k: 'h', t: 'Bước 4: viết phần còn thiếu' },
    { k: 'list', items: [
      '**Lời**: giai điệu thấp hơn, nhiều chữ, gần giọng nói. **Điệp khúc**: cao hơn, ít chữ, nốt dài.',
      '**Chỉ có một vòng hợp âm?** Giữ vòng, đổi chỗ bắt đầu: Am F C G thành F C G Am.',
      '**Cầu nối**: vòng mới, hoặc bỏ hết chỉ còn giọng và piano.',
      '**Mở đầu**: lấy câu hook chơi lại bằng một nhạc cụ khác.',
    ] },
    {
      k: 'hoi',
      q: 'Demo 30 ô nhịp ở 120 BPM. Muốn bài dài 3 phút thì cần khoảng bao nhiêu ô?',
      o: ['60', '120', '180', '90'],
      a: 3,
      e: 'Một ô 240 ÷ 120 = 2 giây. Ba phút là 180 giây, tức 90 ô.',
    },
    { k: 'lam', h: 'Lên bản đồ cho demo của bạn', steps: [
      'Chọn một demo hoặc vòng lặp cũ, ghi BPM và số ô.',
      'Chọn một bài tham chiếu, nghe và ghi độ dài từng đoạn theo ô nhịp.',
      'Lập bảng bản đồ của bạn, có cột năng lượng.',
      'Nhân đôi, đặt mốc, trừ dần. Chưa viết thêm gì cả.',
      'Lưu thành phiên bản mới (ten-bai_v2), rồi nghe hết một lượt.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Biến tấu cho phần lặp lại' },
      { k: 'list', items: [
        'Chép một lớp, làm bản sao tối hơn. Hai lần nghe ra hai màu.',
        'Nửa sau của đoạn: đưa giai điệu lên quãng tám.',
        'Vẽ bộ lọc mở dần trong 4 ô trước điệp khúc.',
        'Bỏ kick ở ô cuối của đoạn lời.',
        'Điệp khúc cuối thêm bè hoặc nâng tông nửa cung hay một cung.',
      ] },
      { k: 'h', t: 'Chuyển đoạn' },
      { k: 'list', items: [
        'Dồn trống ở ô cuối, crash ở phách đầu đoạn mới.',
        'Tiếng dâng 2 đến 4 ô trước điệp khúc.',
        'Ngắt hẳn một phách ngay trước điệp khúc.',
        'Bộ lọc đóng dần ở cuối lời, mở ra khi vào điệp khúc.',
      ] },
      { k: 'h', t: 'Lấy lại nốt từ một demo cũ' },
      { k: 'p', t: 'Mất file gốc, chỉ còn bản thu? Ableton Live có lệnh chuyển hợp âm, giai điệu và trống từ tiếng thu thành nốt MIDI. Kết quả tốt hơn khi nguồn chỉ có một nhạc cụ, đầu tiếng rõ, và là file WAV thay vì MP3.' },
      { k: 'h', t: 'Lỗi hay gặp' },
      { k: 'list', items: [
        'Lặp y nguyên ba bốn lần.',
        'Điệp khúc không khác lời về năng lượng.',
        'Mở đầu quá dài.',
        'Dùng loop của người khác làm phần chính mà chưa có quyền.',
        'Lưu đè lên bản cũ.',
      ] },
    ] },
  ],
  nho: [
    'Số ô nhịp × 240 ÷ BPM = số giây.',
    'Vẽ **bản đồ** có cột năng lượng trước khi viết thêm.',
    '**Nhân đôi rồi trừ dần** nhanh hơn viết mới.',
    'Cứ 4 hoặc 8 ô, đổi một chi tiết.',
    'So với bài tham chiếu ở **cùng độ to**, chỉ học khung.',
  ],
  hoiDap: [
    { q: 'Nâng tông ở điệp khúc cuối có lỗi thời không?', b: [
      { k: 'p', t: 'Đó là chuyện gu, không có đúng sai. Nâng nửa cung hoặc một cung làm bài sáng lên ngay. Nhớ hỏi người hát xem nốt cao nhất sau khi nâng còn thoải mái không.' },
    ] },
  ],
  notes: [
    { h: 'Bản đồ trước', tag: 'Đỡ lạc', p: 'Biết đoạn nào dài bao nhiêu, đầy cỡ nào.' },
    { h: 'Trừ dần', tag: 'Nhanh', p: 'Chép đủ dài rồi xóa.' },
    { h: 'Lưu v2, v3', tag: 'Thói quen', p: 'Đừng lưu đè lên bản cũ.' },
  ],
  ex: [
    { t: 'mc', q: 'Ở 120 BPM, 1 phút nhạc 4/4 có bao nhiêu ô nhịp?', o: ['30', '18', '35', '60'], a: 0, e: '1 ô = 240 ÷ 120 = 2 giây, nên 60 giây = 30 ô.' },
    { t: 'mc', q: 'Một ô nhịp 4/4 dài bao nhiêu giây?', o: ['240 ÷ BPM', '60 ÷ BPM', 'BPM ÷ 4', '4 × BPM'], a: 0, e: '4 phách × (60 ÷ BPM) = 240 ÷ BPM.' },
    { t: 'mc', q: 'Kéo dài demo theo kiểu “trừ dần” (subtractive) là gì?', o: ['Nhân đôi demo cho đủ dài, rồi xóa bớt lớp ở từng đoạn', 'Viết lại toàn bộ từ đầu', 'Tăng tempo cho bài dài hơn', 'Lặp y nguyên 4 lần'], a: 0, e: 'Verse giữ 2–3 lớp, chorus giữ tất cả, break gần như trống.' },
    { t: 'mc', q: 'Lỗi nào hay gặp khi kéo dài demo?', o: ['Lặp y nguyên 3–4 lần khiến người nghe chán', 'Chorus to hơn verse', 'Có fill trống ở cuối đoạn', 'Lưu nhiều phiên bản'], a: 0, e: 'Mỗi 4–8 ô nên thay đổi một chi tiết.' },
    { t: 'mc', q: 'Bài tham chiếu dùng để làm gì?', o: ['Chép giai điệu', 'Lấy sample miễn phí', 'So khung, số lớp và độ to với bài của mình', 'Đăng cùng bài của mình'], a: 2, e: 'Học khung và cân bằng, không chép giai điệu.' },
    { t: 'mc', q: 'Lời 2 nên khác lời 1 thế nào?', o: ['Đổi hẳn tông', 'Giống y hệt', 'Dài gấp đôi', 'Hơn một lớp nhỏ'], a: 3, e: 'Một thay đổi nhỏ là đủ để người nghe thấy bài đang đi tiếp.' },
    { t: 'mc', q: 'Automation là gì?', o: ['Máy tự viết bài', 'Tự sửa nốt sai', 'Tự đăng bài', 'Đường cho một thông số thay đổi theo thời gian'], a: 3, e: 'Ví dụ bộ lọc mở dần trước điệp khúc.' },
    { t: 'mc', q: 'Vòng Am F C G đổi chỗ bắt đầu thành vòng nào?', o: ['Am C F G', 'F C G Am', 'G F C Am', 'C Am G F'], a: 1, e: 'Thứ tự giữ nguyên, chỉ bắt đầu từ F.' },
    { t: 'mc', q: 'Vì sao nên lưu ten-bai_v2 thay vì lưu đè?', o: ['Có thể quay lại bản cũ khi sửa hỏng', 'File sẽ nhẹ hơn', 'Phần mềm chạy nhanh hơn', 'Tránh bị bản quyền'], a: 0, e: 'Đường lùi luôn đáng giá.' },
    { t: 'mc', q: 'Ở 100 BPM, bài 74 ô nhịp 4/4 dài khoảng bao lâu?', o: ['4 phút 7 giây', '1 phút 14 giây', '3 phút 40 giây', '2 phút 58 giây'], a: 3, e: '74 × 2,4 = 177,6 giây.' },
  ],
};

export default unit;
