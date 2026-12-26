// Danh sách kiểm tra trước khi phát hành bài nhạc.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bài xong rồi, còn đúng một bước là đăng lên. Rồi phát hiện ảnh bìa sai cỡ, tên nghệ sĩ viết hai kiểu, và file bị vỡ ở điệp khúc.',
  src: ['spPitch', 'spArt', 'spLoud', 'wIsrc', 'wDist', 'vcpmc', 'ytCid', 'looper', 'tune'],
  tu: [
    { t: 'Nhà phân phối số (distributor)', n: 'Bên trung gian đưa nhạc của bạn lên các nền tảng nghe nhạc.', dung: 'So phí, tỉ lệ chia tiền và danh sách nền tảng trước khi chọn.', vd: 'TuneCore là một công ty làm việc này.', loi: 'Ký hợp đồng độc quyền dài hạn mà chưa đọc kỹ.', src: ['wDist', 'tune'] },
    { t: 'Mã ISRC', n: 'Mã 12 ký tự định danh một bản thu hoặc video nhạc.', dung: 'Mỗi bản thu một mã. Bản remix là bản thu khác nên có mã khác.', vd: 'Viết dạng CC-XXX-YY-NNNNN: nước, đơn vị cấp, năm, số thứ tự.', loi: 'Dùng một mã cho hai bản thu.', src: ['wIsrc'] },
    { t: 'Gửi bài cho biên tập viên (pitch)', n: 'Giới thiệu bài chưa phát hành cho người làm danh sách phát.', dung: 'Làm trong Spotify for Artists, trước ngày phát hành.', vd: 'Gửi trước ít nhất 7 ngày thì bài vào Release Radar của người theo dõi.', loi: 'Phát hành xong mới gửi.', src: ['spPitch'] },
  ],
  lecture: [
    { k: 'h', t: 'Bảy nhóm việc' },
    { k: 'p', t: 'Đi hết danh sách này trước khi bấm đăng. Chép nó vào ghi chú, dùng lại cho mọi bài sau.' },
    { k: 'h', t: '1. Âm thanh' },
    { k: 'list', items: [
      'Nghe cả bài từ đầu đến cuối, nhỏ tiếng, trên tai nghe, loa và điện thoại.',
      'Bật mono: giọng, bass, kick vẫn rõ.',
      'True peak từ −1 dB trở xuống, độ to quanh mức bạn chọn.',
      'Không có tiếng lụp bụp, nốt sai. Đầu và cuối bài gọn.',
    ] },
    { k: 'h', t: '2. Xuất file' },
    { k: 'list', items: [
      'WAV 24-bit, đúng sample rate của dự án, tắt Normalize.',
      'Bản không lời.',
      'Một đoạn 15 đến 30 giây hay nhất cho video ngắn.',
      'Stems để sau này làm bản remix hoặc karaoke.',
    ] },
    { k: 'h', t: '3. Lưu trữ' },
    { k: 'list', items: [
      'Gom mọi sample vào thư mục dự án.',
      'Giữ **3 bản, trên 2 loại thiết bị, 1 bản để nơi khác**, ví dụ trên mạng.',
      'Ghi chú BPM, tông, tiếng đã dùng.',
    ] },
    { k: 'h', t: '4. Thông tin bài' },
    { k: 'list', items: [
      'Tên bài và tên nghệ sĩ viết **giống hệt nhau** ở mọi nơi.',
      'Đủ người viết nhạc, viết lời, producer.',
      'Giấy ghi tỉ lệ sở hữu giữa các đồng tác giả, có chữ ký.',
      'Mã ISRC cho bản thu. Nhà phân phối thường cấp.',
    ] },
    { k: 'h', t: '5. Ảnh bìa' },
    { k: 'list', items: [
      'Vuông 1:1. Spotify nhận từ 640 đến 10.000 px, định dạng TIFF, PNG hoặc JPG, màu sRGB.',
      'Dùng ảnh gốc độ phân giải cao, đừng phóng to ảnh nhỏ.',
      'Có quyền dùng ảnh và phông chữ.',
    ] },
    { k: 'h', t: '6. Phát hành' },
    { k: 'list', items: [
      'Chọn nhà phân phối, đặt ngày phát hành cách vài tuần để còn chỗ sửa.',
      'Gửi bài cho biên tập viên Spotify **trước ít nhất 7 ngày**.',
      'Chuẩn bị video ngắn dùng đoạn hay nhất.',
    ] },
    { k: 'h', t: '7. Quyền' },
    { k: 'list', items: ['Mọi beat, sample đều có giấy phép đã lưu.', 'Chỉ đăng ký Content ID khi mọi tiếng trong bài là của bạn hoặc giấy phép cho phép.'] },
    {
      k: 'hoi',
      q: 'Bạn muốn bài vào Release Radar của người theo dõi trên Spotify. Phải làm gì?',
      o: ['Trả phí quảng cáo', 'Phát hành rồi đợi', 'Gửi bài chưa phát hành trước ít nhất 7 ngày', 'Đăng cùng lúc ba bài'],
      a: 2,
      e: 'Gửi trước không đảm bảo vào danh sách biên tập, nhưng bài sẽ vào Release Radar của người theo dõi.',
    },
    { k: 'lam', h: 'Diễn tập phát hành', steps: [
      'Lấy một beat đã xong, coi như sẽ phát hành sau ba tuần.',
      'Đi hết bảy nhóm việc, tích từng dòng.',
      'Làm ảnh bìa vuông, xem thử ở cỡ nhỏ bằng ngón tay cái: còn đọc được chữ không?',
      'Viết phần thông tin bài vào một file.',
      'Ghi lại ba việc tốn thời gian nhất để lần sau làm sớm.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Lịch ba tuần mẫu' },
      {
        k: 'bang',
        head: ['Khi nào', 'Việc'],
        rows: [
          ['21 ngày trước', 'Chốt master, ảnh bìa, thông tin bài. Gửi nhà phân phối'],
          ['14 ngày trước', 'Bài hiện trong Spotify for Artists, gửi cho biên tập viên'],
          ['7 ngày trước', 'Hạn cuối để vào Release Radar. Đăng đoạn nghe thử'],
          ['Ngày phát hành', 'Đăng video ngắn, ghi link ở mọi trang cá nhân'],
          ['7 ngày sau', 'Xem số liệu, ghi lại điều học được'],
        ],
      },
      { k: 'nho', kind: 'luu-y', t: 'Bảng này là gợi ý do bài tự tổng hợp, không có nguồn. Dùng làm điểm bắt đầu rồi chỉnh theo tai.' },
      { k: 'h', t: 'Mã ISRC đọc thế nào?' },
      { k: 'p', t: 'Mười hai ký tự, hay viết có gạch nối: **CC-XXX-YY-NNNNN**. Hai ký tự đầu là mã nước của đơn vị cấp, ba ký tự tiếp là đơn vị cấp, hai số là năm cấp mã, năm số cuối là số thứ tự. Năm cấp mã có thể khác năm thu.' },
      { k: 'h', t: 'Tiền đến từ đâu?' },
      { k: 'list', items: [
        '**Bản thu**: tiền từ lượt nghe, qua nhà phân phối.',
        '**Tác phẩm**: tiền tác quyền cho người viết nhạc và lời. Ở Việt Nam có VCPMC đại diện thu.',
        '**Video**: quảng cáo trên YouTube nếu kênh đủ điều kiện.',
      ] },
      { k: 'p', t: 'Hai khoản đầu là hai quyền khác nhau. Bạn vừa viết vừa thu thì có cả hai.' },
    ] },
  ],
  nho: [
    'Nghe cả bài trên ba thiết bị trước khi xuất.',
    'Tên bài và nghệ sĩ viết **giống hệt nhau** ở mọi nơi.',
    'Gửi biên tập viên Spotify trước **ít nhất 7 ngày**.',
    'Ảnh bìa vuông, từ 640 px, đừng phóng to ảnh nhỏ.',
    'Lưu 3 bản, 2 loại thiết bị, 1 bản nơi khác.',
    'ISRC định danh từng **bản thu**.',
  ],
  hoiDap: [
    { q: 'Có phải trả tiền để vào danh sách phát của Spotify không?', b: [
      { k: 'p', t: 'Trang hướng dẫn gửi bài cho biên tập viên của Spotify không nhắc tới khoản phí nào, và nói rõ gửi bài không đảm bảo được chọn. Hãy cẩn thận với người hứa chắc chắn vào danh sách để lấy tiền.' },
    ] },
  ],
  notes: [
    { h: '7 ngày', tag: 'Hạn gửi bài', p: 'Trễ hơn thì lỡ Release Radar.' },
    { h: 'Viết tên một kiểu', tag: 'Thông tin bài', p: 'Lệch một dấu là có thể thành nghệ sĩ khác.' },
    { h: '3-2-1', tag: 'Sao lưu', p: 'Ba bản, hai loại thiết bị, một bản nơi khác.' },
  ],
  ex: [
    { t: 'mc', q: 'Xuất file bản cuối thế nào?', o: ['WAV 24-bit, đúng sample rate của project, tắt Normalize', 'MP3 128 kbps', 'WAV 8-bit', 'Bật Normalize cho to'], a: 0, e: 'Export Audio/Video: Cmd/Ctrl+Shift+R.' },
    { t: 'mc', q: 'Sao lưu 3-2-1 nghĩa là gì?', o: ['3 bản, trên 2 loại thiết bị, 1 bản ngoài nhà (cloud)', '3 thư mục trên 1 ổ', '2 bản trên 1 USB', '1 bản duy nhất'], a: 0, e: 'Dùng File → Collect All and Save trước khi sao lưu.' },
    { t: 'mc', q: 'Mã ISRC dùng cho gì?', o: ['Định danh từng bản ghi', 'Định danh cả album', 'Mã số thuế', 'Mã ảnh bìa'], a: 0, e: 'UPC dùng cho single/album. Nhà phân phối thường cấp miễn phí.' },
    { t: 'mc', q: 'Pitch bài cho biên tập viên Spotify trước ít nhất bao lâu?', o: ['7 ngày trước ngày phát hành', 'Sau khi phát hành', '1 giờ trước', '1 năm trước'], a: 0, e: 'Đặt ngày phát hành trước 2–4 tuần cho thoải mái.' },
    { t: 'mc', q: 'Ảnh bìa cho Spotify cần tỉ lệ nào?', o: ['Ngang 16:9', 'Dọc 9:16', 'Tùy ý', 'Vuông 1:1'], a: 3, e: 'Mỗi cạnh từ 640 đến 10.000 px.' },
    { t: 'mc', q: 'ISRC dài bao nhiêu ký tự?', o: ['8', '16', '12', '5'], a: 2, e: 'Nước 2, đơn vị cấp 3, năm 2, số thứ tự 5.' },
    { t: 'mc', q: 'Bản remix của một bài dùng mã ISRC nào?', o: ['Chung mã với bản gốc', 'Không cần mã', 'Mã của ảnh bìa', 'Mã mới, vì là bản thu khác'], a: 3, e: 'ISRC gắn với bản thu, không gắn với bài hát.' },
    { t: 'mc', q: 'Khi nào không nên đăng ký Content ID cho bài?', o: ['Khi bài có loop dùng chung mà giấy phép không cho', 'Khi bài dài hơn 3 phút', 'Khi bài không có lời', 'Khi bài ở giọng thứ'], a: 0, e: 'Người khác dùng cùng loop có thể bị đánh nhầm.' },
    { t: 'mc', q: 'Vì sao nên xuất thêm bản không lời?', o: ['Dùng cho karaoke, video, diễn trực tiếp', 'Vì nền tảng bắt buộc', 'Để file nhẹ hơn', 'Để tránh bản quyền'], a: 0, e: 'Sau này mở lại dự án cũ có khi đã thiếu tiếng.' },
    { t: 'mc', q: 'Giấy ghi tỉ lệ sở hữu nên làm lúc nào?', o: ['Trước khi phát hành', 'Khi có tranh chấp', 'Khi bài nổi tiếng', 'Không cần'], a: 0, e: 'Thống nhất lúc chưa có tiền dễ hơn nhiều.' },
  ],
};

export default unit;
