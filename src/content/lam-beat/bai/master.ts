// Master, LUFS, true peak và định dạng file.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bạn đẩy bài to hết cỡ, đăng lên rồi nghe cạnh bài khác thì… bằng nhau, mà bài của mình lại bẹp hơn. Vì sao?',
  src: ['spLoud', 'wEbu', 'wLufsNorm', 'wMaster', 'wLoudWar', 'wDither', 'wCd'],
  tu: [
    { t: 'Master', n: 'Bước cuối: chỉnh bản mix hoàn chỉnh rồi tạo bản gốc để phát hành.', dung: 'Chỉnh nhẹ tổng thể, đưa về độ to hợp lý, xuất đúng định dạng.', vd: 'Với album, master còn lo thứ tự bài và khoảng lặng giữa các bài.', loi: 'Trông chờ master cứu bản mix dở.', src: ['wMaster'] },
    { t: 'LUFS', n: 'Đơn vị đo độ to theo cách tai cảm nhận.', dung: 'Nhìn số **integrated** để biết độ to trung bình cả bài.', vd: 'Spotify đưa các bài về khoảng −14 LUFS khi phát.', loi: 'Nhìn đồng hồ đỉnh rồi tưởng đó là độ to.', src: ['spLoud', 'wEbu'] },
    { t: 'Đỉnh thật (true peak)', n: 'Đỉnh của sóng khi được dựng lại, có thể cao hơn các mẫu số đo được.', dung: 'Chừa trần −1 dBTP khi xuất.', vd: 'Spotify khuyên giữ true peak từ −1 dB trở xuống.', loi: 'Để trần đúng 0 dB, file nén ra bị vỡ nhẹ.', src: ['spLoud', 'wEbu'] },
    { t: 'Dither', n: 'Nhiễu rất nhỏ thêm vào khi giảm độ sâu bit, để lỗi làm tròn không thành méo.', dung: 'Chỉ dùng một lần, ở bước xuất 16-bit cuối cùng.', vd: 'Làm việc ở 24-bit, xuất CD 16-bit thì bật.', loi: 'Bật dither ở mọi bước.', src: ['wDither'] },
  ],
  lecture: [
    { k: 'h', t: 'Master làm gì?' },
    { k: 'p', t: 'Mix lo từng track. Master chỉ cầm **một file** là bản mix đã xong: chỉnh nhẹ cho cân, đưa độ to về mức hợp lý, chặn đỉnh, xuất đúng định dạng.' },
    { k: 'vd', h: 'Dễ hình dung', t: [
      'Mix là nấu và nêm từng món. Master là bước nhìn lại cả mâm trước khi bưng ra: thêm nhúm muối, lau viền đĩa. Món đã cháy thì lau viền cũng không cứu được.',
    ] },
    { k: 'h', t: 'Vì sao đua to không còn lợi?' },
    { k: 'p', t: 'Nền tảng nghe nhạc tự vặn các bài về gần bằng nhau. Spotify mặc định đưa về **−14 LUFS**. Bạn làm bài ở −8 LUFS thì nó bị **giảm 6 dB**. Kết quả: cùng độ to với bài khác, mà độ nảy đã mất vì nén.' },
    {
      k: 'phoi',
      items: [
        { t: 'Còn độ nảy', bpm: 100, prog: 'Am F C G', minor: true, bars: 4, voices: [['drum', 'trong-that', 'pop', { vol: 70 }], ['bass', 'bass', 'pop', { vol: 58 }], ['chord', 'piano', 'phach', { vol: 48, rev: 15 }]] },
        { t: 'Trống bị ép xuống', bpm: 100, prog: 'Am F C G', minor: true, bars: 4, voices: [['drum', 'trong-that', 'pop', { vol: 46 }], ['bass', 'bass', 'pop', { vol: 60 }], ['chord', 'piano', 'phach', { vol: 60, rev: 15 }]] },
      ],
      note: 'Mô phỏng bằng cách đổi âm lượng: khi ép bài thật to, trống là thứ mất lực đầu tiên.',
    },
    { k: 'h', t: 'Bốn con số trên đồng hồ' },
    {
      k: 'bang',
      head: ['Số đo', 'Cho biết'],
      rows: [
        ['Integrated', 'Độ to trung bình cả bài'],
        ['Short-term', 'Độ to trong 3 giây gần nhất'],
        ['Momentary', 'Độ to trong 0,4 giây gần nhất'],
        ['True peak', 'Đỉnh thật của sóng'],
        ['LRA', 'Bài lên xuống nhiều hay ít'],
      ],
    },
    { k: 'h', t: 'Chuỗi master đơn giản' },
    {
      k: 'list',
      items: [
        'EQ rất nhẹ, một hai dB, nếu cần.',
        'Nén rất nhẹ, giảm một hai dB, nếu cần.',
        'Limiter ở cuối, trần **−1 dBTP**.',
        'Đẩy tới khi độ to ổn mà trống vẫn nảy.',
        'Xuất file, nghe lại trên ba thiết bị.',
      ],
      num: true,
    },
    { k: 'nho', t: 'Người mới nhắm khoảng −14 tới −10 LUFS là an toàn (gợi ý do bài tự tổng hợp). Nhắm “nghe hay” trước, nhắm con số sau.' },
    {
      k: 'hoi',
      q: 'Bạn master bài ở −9 LUFS rồi đưa lên Spotify, cài đặt mặc định. Bài phát ra khoảng bao nhiêu?',
      o: ['−9 LUFS', '−14 LUFS', '−5 LUFS', '0 LUFS'],
      a: 1,
      e: 'Spotify hạ bài xuống −14 LUFS, tức giảm 5 dB.',
    },
    { k: 'lam', h: 'Đo một bài của bạn', steps: [
      'Tìm một đồng hồ đo LUFS miễn phí, ví dụ Youlean Loudness Meter.',
      'Phát **cả bài** qua nó, ghi integrated và true peak.',
      'True peak trên −1? Hạ trần limiter rồi xuất lại.',
      'Đo một bài đã phát hành cùng thể loại để so.',
      'Vặn hai bài to bằng nhau rồi nghe: trống của bạn còn nảy không?',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Nếu muốn master to hơn −14' },
      { k: 'p', t: 'Được, nhiều bài thương mại to hơn thế. Spotify khuyên khi đó giữ true peak dưới **−2 dB**, vì bản to dễ méo hơn khi chuyển sang định dạng nén. Người nghe trả phí còn chọn được mức phát: to khoảng −11, thường −14, nhỏ khoảng −19 LUFS.' },
      { k: 'h', t: 'Nền tảng khác' },
      { k: 'p', t: 'YouTube và TikTok cũng ở mức −14 LUFS, Apple Music là −16 LUFS (theo Wikipedia). Các con số này có thể đổi, nên trước khi phát hành hãy xem lại trang trợ giúp của nền tảng.' },
      { k: 'h', t: 'Đọc một bản đo' },
      {
        k: 'bang',
        head: ['Chỉ số', 'Giá trị', 'Đọc thế nào'],
        rows: [
          ['Integrated', '−13,5 LUFS', 'Gần −14, ổn'],
          ['Short-term cao nhất', '−8,8 LUFS', 'Điệp khúc khá to'],
          ['True peak', '+0,9 dBTP', 'Vượt 0, dễ méo khi nén'],
          ['LRA', '9,8 LU', 'Các đoạn chênh nhau rõ'],
        ],
      },
      { k: 'p', t: 'Sửa: bật chế độ true peak trên limiter, đặt trần −1 dB, xuất lại. Đây là số minh họa.' },
      { k: 'h', t: 'Chọn định dạng' },
      {
        k: 'bang',
        head: ['Định dạng', 'Dùng khi', 'Nhớ'],
        rows: [
          ['WAV 24-bit', 'Gửi người mix, master, phân phối', 'Giữ nguyên chất lượng, file nặng'],
          ['WAV 16-bit, 44,1 kHz', 'Chuẩn CD', 'Bật dither khi giảm từ 24-bit'],
          ['MP3, M4A', 'Gửi nghe thử', 'Nhẹ, mất chút chi tiết'],
          ['Stems', 'Người khác mix hoặc làm lại', 'Mỗi nhóm một file, cùng độ dài'],
          ['MIDI', 'Mở tiếp ở phần mềm khác', 'Chỉ có nốt'],
        ],
      },
      { k: 'h', t: 'Gửi người khác master' },
      { k: 'list', items: [
        'Tắt limiter ở kênh tổng, chừa headroom. Nhiều người để đỉnh giữa −3 và −10 dBFS.',
        'Xuất WAV 24-bit, đúng sample rate của dự án.',
        'Gửi kèm một hai bài tham chiếu.',
      ] },
    ] },
  ],
  nho: [
    'Master là bước cuối trên **một file mix**, chỉnh nhẹ.',
    'Spotify đưa bài về **−14 LUFS**. To hơn thì bị vặn xuống.',
    'True peak giữ **≤ −1 dBTP**.',
    'Integrated là độ to trung bình cả bài.',
    'Bản mix dở thì quay lại mix, đừng trông vào master.',
  ],
  hoiDap: [
    { q: 'Có cần thuê người master không?', b: [
      { k: 'p', t: 'Lúc tập thì không. Tự làm vài bài để hiểu số đo. Khi phát hành bài quan trọng, một người khác nghe bằng đôi tai mới và phòng nghe tốt thường bắt được lỗi bạn đã quen tai.' },
    ] },
  ],
  notes: [
    { h: '−14 LUFS', tag: 'Spotify mặc định', p: 'Bài to hơn sẽ bị giảm.' },
    { h: 'Trần −1 dBTP', tag: 'True peak', p: 'Chừa chỗ cho bước nén file.' },
    { h: 'Mix trước', tag: 'Thứ tự', p: 'Master không cứu được mix dở.' },
  ],
  ex: [
    { t: 'mc', q: 'Spotify chuẩn hóa độ to bài về mức nào (mặc định)?', o: ['−14 LUFS integrated', '−6 LUFS', '0 dBFS', '−23 LUFS'], a: 0, e: 'YouTube khoảng −14, Apple Music khoảng −16.' },
    { t: 'mc', q: 'True peak nên ở mức nào?', o: ['≤ −1 dBTP', '+1 dBTP', '0 dBTP chính xác', 'Không quan trọng'], a: 0, e: 'Vượt 0 dB dễ méo khi chuyển sang MP3/AAC.' },
    { t: 'mc', q: 'Integrated LUFS là gì?', o: ['Độ to trung bình của cả bài', 'Độ to 400 ms', 'Đỉnh cao nhất', 'Độ to 3 giây'], a: 0, e: 'Short-term = 3 giây, Momentary = 400 ms.' },
    { t: 'mc', q: 'Bạn master bài to −8 LUFS rồi đưa lên Spotify. Điều gì xảy ra?', o: ['Spotify giảm bài xuống khoảng −14 LUFS', 'Bài to hơn mọi bài khác', 'Spotify từ chối bài', 'Spotify tăng bài lên'], a: 0, e: 'Bài quá nén sẽ nghe bẹp hơn bài có độ động tốt ở cùng độ to.' },
    { t: 'mc', q: 'Thiết bị nào luôn đặt cuối chuỗi master?', o: ['Limiter (ceiling −1 dBTP)', 'Reverb', 'EQ', 'Gate'], a: 0, e: 'Chuỗi cơ bản: EQ nhẹ, glue compressor, saturation, stereo, limiter.' },
    { t: 'mc', q: 'Vì sao không nên master to hơn nhiều so với -14 LUFS?', o: ['Nhiều nền tảng sẽ vặn nhỏ lại, còn mất độ nảy', 'Vì bị khóa tài khoản', 'Vì đổi tông', 'Vì file nặng hơn'], a: 0, e: 'To quá thì phải nén nhiều, nghe bẹp.' },
    { t: 'mc', q: 'Momentary đo độ to trong khoảng nào?', o: ['3 giây', '400 mili giây', 'Cả bài', '1 phút'], a: 1, e: 'Short-term là 3 giây, integrated là cả bài.' },
    { t: 'mc', q: 'Dither dùng khi nào?', o: ['Khi thu giọng', 'Khi tăng BPM', 'Khi giảm độ sâu bit, ví dụ 24 xuống 16', 'Khi xuất MIDI'], a: 2, e: 'Nó đổi méo làm tròn thành nhiễu nền rất nhỏ.' },
    { t: 'mc', q: 'CD dùng thông số nào?', o: ['24-bit, 48 kHz', '8-bit, 22 kHz', '16-bit, 44,1 kHz', '32-bit, 96 kHz'], a: 2, e: 'Chuẩn CD là 44.100 mẫu mỗi giây, 16-bit, hai kênh.' },
    { t: 'mc', q: 'Bản mix gửi đi master nên thế nào?', o: ['To hết cỡ', 'Không có limiter tổng, còn headroom', 'File MP3 nhẹ', 'Đã cắt hết phần cao'], a: 1, e: 'Người master cần chỗ để làm việc.' },
  ],
};

export default unit;
