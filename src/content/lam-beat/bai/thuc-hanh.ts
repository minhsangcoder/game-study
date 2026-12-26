// Một beat từ đầu tới cuối, bảng gỡ rối, lịch luyện 30 ngày.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Mười beat làm xong dạy bạn nhiều hơn một beat hoàn hảo dang dở ba tháng. Bài này là một giờ, một beat, từ trang trắng tới file xuất ra.',
  src: ['aLm', 'wStruct', 'wDaw', 'wMix', 'wNeb'],
  tu: [
    { t: 'Bản nháp (demo)', n: 'Bản thu nhanh để giữ ý, chưa cần đẹp.', dung: 'Xong trong một buổi, gửi người khác nghe.', vd: 'Bruce Springsteen thu “Nebraska” (1982) ở nhà làm bản nháp, bằng máy băng bốn đường. Cuối cùng chính bản nháp được phát hành.', loi: 'Chỉnh tiếng snare hai giờ khi chưa có giai điệu.', src: ['wNeb'] },
    { t: 'Nghe riêng, tắt tiếng (solo, mute)', n: 'Solo: chỉ nghe track đó. Mute: tắt track đó.', dung: 'Tìm lớp gây lỗi, hoặc thử xem lớp nào thừa.', vd: 'Bật dần từng track tới khi nghe khó chịu: hai track cuối đang đụng nhau.', loi: 'Chỉnh tiếng xong ở chế độ solo rồi không nghe lại cả bài.', src: ['wDaw'] },
    { t: 'Hoàn tác (undo)', n: 'Lùi lại bước vừa làm.', dung: 'Nhờ có nó, cứ thử thoải mái.', vd: 'Hầu hết phần mềm làm nhạc đều có, thường là `Ctrl`+`Z`.', loi: 'Không dám thử vì sợ hỏng.', src: ['wDaw'] },
  ],
  lecture: [
    { k: 'h', t: 'Một giờ, một beat' },
    { k: 'p', t: 'Đề bài: pop buồn mà có nhịp, La thứ, **96 BPM**. Đặt đồng hồ cho từng bước, hết giờ thì sang bước sau dù chưa ưng.' },
    {
      k: 'list',
      items: [
        '**5 phút, quyết định.** Mở dự án mới, đặt 96 BPM, chọn trống dance, bass điện tử, piano.',
        '**10 phút, hợp âm.** Vòng F G Em Am, mỗi hợp âm một ô nhịp, các khối nằm gần nhau.',
        '**10 phút, trống và bass.** Khung xương, thêm một kick lệch, hai ghost note. Bass nốt gốc, rơi cùng kick.',
        '**10 phút, giai điệu.** 4 đến 6 nốt trong thang La thứ năm âm. Lặp lại, đổi hai nốt cuối.',
        '**10 phút, dựng bài.** Mở đầu chỉ piano. Lời bỏ giai điệu. Chuẩn bị bỏ bass. Điệp khúc cuối thêm một lớp.',
        '**10 phút, mix.** Âm lượng, trái phải, vang, sáng tối. Nghe thử trên điện thoại.',
        '**5 phút, xuất.** Đặt tên có BPM và tông, xuất WAV.',
      ],
      num: true,
    },
    { k: 'h', t: 'Nghe đích đến' },
    { k: 'phoi', items: [
      { t: 'Trống', bpm: 96, bars: 4, minor: true, prog: 'F G Em Am', voices: [['drum', 'trong-dance', 'pop', { vol: 64 }]] },
      { t: '+ Bass', bpm: 96, bars: 4, minor: true, prog: 'F G Em Am', voices: [['drum', 'trong-dance', 'pop', { vol: 64 }], ['bass', 'bass-tong-hop', 'pop', { vol: 60, duck: 30 }]] },
      { t: '+ Piano', bpm: 96, bars: 4, minor: true, prog: 'F G Em Am', voices: [
        ['drum', 'trong-dance', 'pop', { vol: 64 }],
        ['bass', 'bass-tong-hop', 'pop', { vol: 60, duck: 30 }],
        ['chord', 'piano', 'lech', { vol: 58, rev: 18 }],
      ] },
      { t: '+ Pad', bpm: 96, bars: 4, minor: true, prog: 'F G Em Am', voices: [
        ['drum', 'trong-dance', 'pop', { vol: 64 }],
        ['bass', 'bass-tong-hop', 'pop', { vol: 60, duck: 30 }],
        ['chord', 'piano', 'lech', { vol: 58, rev: 18 }],
        ['chord', 'pad', 'giu', { vol: 54, rev: 35, duck: 40 }],
      ] },
      { t: '+ Guitar đáp', bpm: 96, bars: 4, minor: true, prog: 'F G Em Am', voices: [
        ['drum', 'trong-dance', 'pop', { vol: 64 }],
        ['bass', 'bass-tong-hop', 'pop', { vol: 60, duck: 30 }],
        ['chord', 'piano', 'lech', { vol: 58, rev: 18 }],
        ['chord', 'pad', 'giu', { vol: 54, rev: 35, duck: 40 }],
        ['lead', 'guitar-dien', 'dap', { vol: 62, rev: 30, echo: 20 }],
      ] },
    ] },
    { k: 'h', t: 'Bảng tự chấm' },
    {
      k: 'bang',
      head: ['Kiểm tra', 'Đạt khi'],
      rows: [
        ['Nhịp', 'Đầu bạn tự gật khi nghe'],
        ['Trầm', 'Bass và kick không ù, nghe được trên loa nhỏ'],
        ['Giai điệu', 'Tắt nhạc rồi vẫn ngân nga lại được'],
        ['Tương phản', 'Điệp khúc to và đầy hơn lời rõ rệt'],
        ['Chỗ cho lời', 'Hát thử lên mà không phải gào'],
        ['Độ dài', 'Không đoạn nào làm bạn muốn tua'],
        ['Giấy phép', 'Mọi sample đều có quyền dùng, đã lưu bằng chứng'],
      ],
    },
    {
      k: 'hoi',
      q: 'Đồng hồ báo hết 10 phút mà giai điệu chưa ưng. Làm gì?',
      o: ['Làm lại cho tới khi hay', 'Bỏ beat này', 'Giữ câu tạm, sang bước dựng bài', 'Đi mua thêm tiếng mới'],
      a: 2,
      e: 'Mục tiêu là làm xong. Câu tạm sửa sau được, và lúc có cả bài bạn sẽ nghe rõ nó thiếu gì.',
    },
    { k: 'lam', h: 'Làm ngay hôm nay', steps: [
      'Đặt đồng hồ 60 phút, làm đủ bảy bước ở trên.',
      'Chấm bằng bảng tự chấm, ghi hai dòng: điều làm được, điều làm lại lần sau.',
      'Gửi cho một người bạn, hỏi đúng một câu: “Chỗ nào làm bạn chán?”',
      'Lưu file dự án, đặt tên có ngày.',
      'Ngày mai làm beat mới, không sửa beat này.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Gỡ rối: nghe sai thì sửa ở đâu?' },
      { k: 'p', t: 'Dùng solo nghe riêng từng track. Nghe riêng đều ổn thì bật dần từng cái, tới lúc khó chịu là biết hai lớp nào đụng nhau. Đừng sửa khi chưa biết lớp nào sai.' },
      {
        k: 'bang',
        head: ['Nghe thấy', 'Thường là do', 'Sửa'],
        rows: [
          ['Chỏi như bấm nhầm phím', 'Đổi hợp âm mà quên đổi nốt bass hoặc giai điệu', 'Dời nốt dài về nốt của hợp âm mới'],
          ['Phần trầm lùng bùng', 'Bass và kick lệch nhau, hoặc bass có vang', 'Cho bass rơi trúng kick, tắt vang của bass'],
          ['Cứng như máy', 'Mọi tiếng gõ mạnh bằng nhau', 'Giảm một nửa số chập, thêm swing'],
          ['Rối, mệt tai', 'Quá nhiều lớp cùng chơi', 'Tắt thử từng lớp, cái nào không tiếc thì bỏ'],
          ['Mỏng, trống trải', 'Thiếu bass hoặc lớp nền', 'Thêm bass, hoặc pad giữ hợp âm thật nhỏ'],
          ['Chán sau 30 giây', 'Mọi đoạn giống nhau', 'Bớt nhạc cụ ở lời, thêm câu dồn'],
          ['Điệp khúc không bùng', 'Lời đã quá đầy', 'Bớt ở lời, đừng thêm ở điệp khúc'],
          ['Hay trên tai nghe, dở trên điện thoại', 'Bass quá trầm, đàn quá to', 'Đổi tiếng bass sáng hơn, hạ đàn'],
        ],
      },
      { k: 'nho', kind: 'luu-y', t: 'Bảng này là gợi ý do bài tự tổng hợp, không có nguồn. Dùng làm điểm bắt đầu rồi chỉnh theo tai.' },
      { k: 'h', t: 'Lịch 30 ngày' },
      { k: 'list', items: [
        '**Tuần 1: trống.** Mỗi ngày một mẫu 4 ô nhịp ở một thể loại khác.',
        '**Tuần 2: trống, bass, hợp âm.** Mỗi ngày một vòng lặp 8 ô, một vòng hợp âm mới.',
        '**Tuần 3: giai điệu.** Lấy lại bảy vòng lặp tuần trước, viết hook cho từng cái.',
        '**Tuần 4: hoàn thiện.** Chọn ba vòng hay nhất, dựng cả bài, mix, xuất, gửi ba người nghe.',
      ] },
      { k: 'h', t: 'Khi thấy mọi thứ đều dở' },
      { k: 'p', t: 'Tai thường tiến nhanh hơn tay: bạn nghe ra chỗ dở trước khi biết sửa. Cách đi qua là làm xong nhiều. Giữ lại beat đầu tiên, một tháng sau mở ra nghe.' },
      { k: 'h', t: 'Bài tập nghe' },
      { k: 'p', t: 'Mỗi tuần một ngày không làm gì, chỉ nghe. Chọn một bài, đếm có mấy lớp, ghi đoạn nào bớt cái gì, hook xuất hiện mấy lần.' },
    ] },
  ],
  nho: [
    '**Làm xong** quan trọng hơn làm hay.',
    'Thứ tự: hợp âm, trống và bass, giai điệu, dựng bài, mix, xuất.',
    'Hết giờ thì sang bước sau.',
    'Nghe sai thì tìm lớp gây lỗi bằng solo và mute trước khi sửa.',
    'Hỏi người nghe đúng một câu: chỗ nào chán?',
  ],
  hoiDap: [
    { q: 'Một ngày nên tập bao lâu?', b: [
      { k: 'p', t: 'Ngắn mà đều dễ giữ hơn dài mà thưa. 20 phút mỗi ngày đủ cho một mẫu trống hoặc một vòng lặp (gợi ý do bài tự tổng hợp, không có nguồn).' },
    ] },
  ],
  notes: [
    { h: 'Đặt đồng hồ', tag: 'Chống sa lầy', p: 'Hết giờ là sang bước kế.' },
    { h: 'Solo rồi mới sửa', tag: 'Gỡ rối', p: 'Biết lớp nào sai đã.' },
    { h: 'Beat mới mỗi ngày', tag: 'Luyện', p: 'Đừng sửa mãi một beat.' },
  ],
  ex: [
    { t: 'mc', q: 'Người mới nên ưu tiên điều gì?', o: ['Làm xong nhiều beat', 'Làm một beat thật hoàn hảo', 'Mua thiết bị đắt', 'Học hết lý thuyết rồi mới làm'], a: 0, e: 'Mỗi beat làm xong dạy bạn trọn quy trình.' },
    { t: 'mc', q: 'Nghe cả bài thấy một đoạn chán thì làm gì?', o: ['Thêm hoặc bớt đúng một nhạc cụ', 'Xóa cả bài', 'Tăng BPM cả bài', 'Thêm năm nhạc cụ'], a: 0, e: 'Thay đổi nhỏ thường là đủ.' },
    { t: 'mc', q: 'Dấu hiệu giai điệu tốt là gì?', o: ['Tắt nhạc vẫn ngân nga lại được', 'Có nhiều nốt', 'Rất cao', 'Rất nhanh'], a: 0, e: 'Nhớ được là hay.' },
    { t: 'mc', q: 'Đoạn chuẩn bị trong bài mẫu bỏ nhạc cụ nào?', o: ['Bass', 'Piano', 'Trống', 'Pad'], a: 0, e: 'Để điệp khúc vào nghe nặng hẳn.' },
    { t: 'mc', q: 'Bước nào nên làm trước?', o: ['Điệp khúc', 'Mở đầu', 'Mix', 'Xuất file'], a: 0, e: 'Có đoạn đầy nhất rồi bớt dần ra các đoạn khác.' },
    { t: 'mc', q: 'Điệp khúc không bùng lên thì sửa thế nào?', o: ['Bớt nhạc cụ ở Lời', 'Thêm thật nhiều nhạc cụ ở điệp khúc', 'Tăng BPM', 'Bỏ trống'], a: 0, e: 'Tương phản tạo ra cảm giác to.' },
    { t: 'mc', q: 'Quantize nghĩa là gì?', o: ['Kéo nốt vào đúng ô lưới', 'Tăng âm lượng', 'Đổi tông', 'Xuất file'], a: 0, e: 'Lúc ghi Chơi tay, web tự làm việc này.' },
    { t: 'mc', q: 'Bật dần từng track tới khi nghe khó chịu để làm gì?', o: ['Làm bài to hơn', 'Kiểm tra pin', 'Đổi tông', 'Tìm hai lớp đang đụng nhau'], a: 3, e: 'Lớp vừa bật đang chen với lớp nào đó trước nó.' },
    { t: 'mc', q: 'Chỉnh tiếng ở chế độ solo xong thì phải làm gì?', o: ['Xuất file ngay', 'Tăng BPM', 'Nghe lại trong cả bài', 'Xóa các track khác'], a: 2, e: 'Hay lúc nghe riêng chưa chắc hay trong bài.' },
    { t: 'mc', q: 'Hợp âm cuối của vòng F G Em Am là gì, nghe thế nào?', o: ['F, lơ lửng', 'Am, về nhà', 'G, căng', 'Em, chưa xong'], a: 1, e: 'Bài ở La thứ nên Am là nhà.' },
  ],
};

export default unit;
