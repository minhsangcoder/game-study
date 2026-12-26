// Bản quyền beat và sample: giấy phép, thuê beat, luật Việt Nam.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Tải một beat ghi chữ “free”, hát lên, đăng, bài chạy tốt. Hai tháng sau video bị tắt tiếng. Chữ “free” đó có nghĩa gì?',
  src: ['tune', 'cc', 'ytCid', 'ytLib', 'looper', 'freesound', 'pixabay', 'wSamp', 'wCover', 'luat', 'vcpmc', 'wRf'],
  tu: [
    { t: 'Thuê beat không độc quyền (non-exclusive, lease)', n: 'Bạn được dùng beat theo giới hạn, người khác cũng thuê được beat đó.', dung: 'Đọc giới hạn lượt nghe và thời hạn trước khi trả tiền.', vd: 'Theo hướng dẫn của TuneCore, giá thường khoảng 30 đến 150 đô la Mỹ.', loi: 'Tưởng thuê rồi là của mình mãi mãi.', src: ['tune'] },
    { t: 'Mua độc quyền (exclusive)', n: 'Từ lúc đó không ai khác được thuê beat này nữa.', dung: 'Dùng khi có ngân sách và kế hoạch phát hành rõ.', vd: 'TuneCore ghi khoảng 300 đến hơn 1.000 đô la Mỹ.', loi: 'Quên hỏi những người đã thuê trước đó thì sao.', src: ['tune'] },
    { t: 'Royalty-free', n: 'Không phải trả tiền theo mỗi lần dùng.', dung: 'Vẫn phải đọc điều kiện của giấy phép.', vd: 'Loop trên Looperman dùng được trong bài kiếm tiền, nhưng không được bán lại nguyên loop.', loi: 'Hiểu là “không có bản quyền”.', src: ['wRf', 'looper'] },
    { t: 'Content ID', n: 'Hệ thống của YouTube so video tải lên với kho âm thanh, hình ảnh do chủ sở hữu gửi.', dung: 'Chủ sở hữu chọn chặn, chạy quảng cáo, hoặc chỉ theo dõi.', vd: 'Dùng beat của người khác, tiền quảng cáo có thể về tay họ.', loi: 'Đăng ký Content ID cho bài có loop dùng chung rồi đánh nhầm người khác.', src: ['ytCid', 'looper'] },
  ],
  lecture: [
    { k: 'nho', kind: 'luu-y', t: 'Đây là kiến thức chung, không thay cho tư vấn pháp lý. Điều khoản từng trang có thể đổi, hãy đọc lại trước khi phát hành.' },
    { k: 'h', t: '“Free” trả lời được mấy câu?' },
    { k: 'p', t: 'Một chữ “free” chưa nói gì về quyền kiếm tiền. Luôn tìm câu trả lời cho năm câu hỏi:' },
    {
      k: 'list',
      items: [
        'Có được **đăng công khai** không?',
        'Có được **kiếm tiền** không?',
        'Có phải **ghi tên** tác giả không, ghi thế nào?',
        'Có được **sửa** và hát lên không?',
        'Có **giới hạn** lượt nghe hoặc thời hạn không?',
      ],
      num: true,
    },
    { k: 'p', t: 'Không tìm thấy câu trả lời thì coi như **chưa được phép**, và nhắn hỏi tác giả. Được phép thì chụp lại trang giấy phép, lưu cùng dự án.' },
    { k: 'h', t: 'Các loại giấy phép hay gặp' },
    {
      k: 'bang',
      head: ['Loại', 'Kiếm tiền?', 'Ghi tên?', 'Nhớ'],
      rows: [
        ['CC0', 'Được', 'Không cần', 'Tự do nhất, nhưng đừng nhận là của mình'],
        ['CC BY', 'Được', 'Bắt buộc', 'Ghi tên, dẫn giấy phép, nói có sửa hay không'],
        ['CC BY-NC', 'Không', 'Bắt buộc', 'Chỉ dùng khi không nhằm kiếm tiền'],
        ['Thuê không độc quyền', 'Theo giới hạn', 'Tùy hợp đồng', 'Người khác cũng dùng beat đó'],
        ['Mua độc quyền', 'Được', 'Tùy hợp đồng', 'Đọc kỹ ai giữ quyền tác giả'],
      ],
    },
    { k: 'h', t: 'Cắt sample từ bài có sẵn' },
    { k: 'p', t: 'Lấy một đoạn bản thu của người khác là đụng tới **hai lớp quyền**: bản thu và tác phẩm (giai điệu, lời). Câu “dưới 5 giây thì không sao” **không phải luật**.' },
    { k: 'vd', h: 'Hai vụ kiện, hai kết quả', t: [
      'Vụ Bridgeport (Mỹ, 2005): tòa phúc thẩm Khu vực 6 phán rằng lấy mẫu dù ngắn cũng cần giấy phép. Phán quyết có câu nổi tiếng: xin giấy phép, hoặc đừng lấy mẫu.',
      'Vụ VMG Salsoul (Mỹ, 2016): tòa Khu vực 9 lại cho rằng đoạn kèn rất ngắn trong “Vogue” của Madonna là không đáng kể.',
      'Cùng một nước mà tòa còn xử khác nhau. Người mới nên chọn đường an toàn: tự làm hoặc dùng tiếng có giấy phép rõ.',
    ] },
    { k: 'h', t: 'Cái gì hay có tranh chấp?' },
    { k: 'list', items: [
      '**Được bảo hộ**: giai điệu, lời, bản thu.',
      '**Thường dùng chung được**: vòng hợp âm quen, mẫu trống cơ bản, tốc độ, thể loại.',
      '**“Type beat”**: làm theo phong cách một nghệ sĩ thì phổ biến, chép giai điệu của họ thì không được.',
    ] },
    {
      k: 'hoi',
      q: 'Tiếng trống trên Freesound ghi “Attribution NonCommercial”. Bạn muốn dùng trong bài bật kiếm tiền. Được không?',
      o: ['Không, phải tìm tiếng khác hoặc xin phép', 'Được, chỉ cần ghi tên', 'Được, vì tải miễn phí', 'Được, nếu cắt dưới 5 giây'],
      a: 0,
      e: 'NonCommercial là không dùng để kiếm tiền.',
    },
    { k: 'lam', h: 'Lập sổ giấy phép', steps: [
      'Mở dự án gần nhất, liệt kê mọi loop, sample, beat tải về.',
      'Với mỗi cái, tìm lại trang giấy phép, trả lời năm câu hỏi ở trên.',
      'Chụp màn hình, lưu vào thư mục `giay-phep` trong dự án.',
      'Cái nào không trả lời được thì thay bằng tiếng tự thu.',
      'Tạo mẫu dòng ghi công, ví dụ: “Âm thanh: tên file, tác giả, giấy phép, link”.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Nơi lấy tiếng có điều khoản rõ' },
      {
        k: 'bang',
        head: ['Trang', 'Điều khoản chính'],
        rows: [
          ['Freesound', 'Mỗi file một giấy phép: CC0, BY hoặc BY-NC. Đọc từng file'],
          ['Looperman', 'Loop dùng được trong bài kiếm tiền, không bắt ghi tên. Không được đăng hay bán lại nguyên loop'],
          ['Pixabay', 'Miễn phí, không cần ghi tên, được sửa. Không được bán lại nguyên bản'],
          ['Thư viện âm thanh YouTube', 'Dùng được trong video kiếm tiền trên YouTube. Bài có giấy phép Creative Commons thì phải ghi tên'],
        ],
      },
      { k: 'p', t: 'Cách ghi công Freesound gợi ý: tên file, tác giả, link, giấy phép.' },
      { k: 'h', t: 'Luật Việt Nam, ba điều nên biết' },
      { k: 'list', items: [
        'Quyền tác giả **phát sinh ngay** khi tác phẩm được sáng tạo và thể hiện ra dưới dạng vật chất, đã đăng ký hay chưa cũng vậy (Điều 6 Luật Sở hữu trí tuệ).',
        'Đăng ký không bắt buộc, nhưng có giấy chứng nhận thì dễ chứng minh hơn khi tranh chấp.',
        'Tác phẩm âm nhạc được bảo hộ **suốt đời tác giả và 50 năm sau khi tác giả mất** (Điều 27).',
      ] },
      { k: 'p', t: '**VCPMC** là tổ chức phi lợi nhuận thay mặt nhạc sĩ cấp phép và thu tiền tác quyền. Theo trang của họ, phần giữ lại khoảng 5 đến 25% tùy lĩnh vực. Đọc kỹ hợp đồng trước khi ủy quyền cho bất kỳ ai.' },
      { k: 'h', t: 'Hát lại bài người khác (cover)' },
      { k: 'p', t: 'Bản thu mới là của bạn, nhưng giai điệu và lời vẫn của tác giả. Ở Mỹ có loại giấy phép riêng cho việc này gọi là mechanical license. Đăng lên YouTube thì chủ sở hữu có thể nhận tiền quảng cáo hoặc chặn video.' },
      { k: 'h', t: 'Khi bị báo bản quyền dù dùng đúng phép' },
      { k: 'p', t: 'Chuyện này có xảy ra, vì nhiều người dùng chung một loop. Gửi khiếu nại kèm ảnh chụp giấy phép. Đó là lý do phải lưu bằng chứng từ đầu.' },
    ] },
  ],
  nho: [
    '“Free” chưa chắc được **kiếm tiền**. Hỏi đủ năm câu.',
    'CC BY: ghi tên. CC BY-NC: không kiếm tiền. CC0: tự do.',
    'Không có luật “dưới 5 giây thì không sao”.',
    'Lấy mẫu là đụng hai lớp quyền: **bản thu** và **tác phẩm**.',
    'Chụp trang giấy phép ngay khi tải.',
    'Ở Việt Nam, quyền tác giả phát sinh ngay khi sáng tạo và thể hiện ra.',
  ],
  hoiDap: [
    { q: 'Bản karaoke trên mạng có dùng để đăng kiếm tiền được không?', b: [
      { k: 'p', t: 'Không nên. Giai điệu và lời vẫn của tác giả, còn bản nhạc nền cũng có người làm ra. Tập hát ở nhà thì không sao, đăng kiếm tiền thì cần phép.' },
    ] },
    { q: 'Vòng hợp âm có bản quyền không?', b: [
      { k: 'p', t: 'Vòng quen như I V vi IV xuất hiện trong rất nhiều bài nên thường không được coi là của riêng ai. Giai điệu và lời mới là chỗ hay có tranh chấp.' },
    ] },
  ],
  notes: [
    { h: 'Năm câu hỏi', tag: 'Trước khi dùng', p: 'Đăng, kiếm tiền, ghi tên, sửa, giới hạn.' },
    { h: 'Chụp giấy phép', tag: 'Bằng chứng', p: 'Làm ngay lúc tải.' },
    { h: 'Tự thu', tag: 'An toàn nhất', p: 'Gõ bàn, vỗ tay, lắc chìa khóa.' },
  ],
  ex: [
    { t: 'mc', q: 'Beat ghi “free” trên YouTube mà không nói gì thêm thì sao?', o: ['Coi như chưa được phép kiếm tiền, phải hỏi tác giả', 'Được dùng thoải mái', 'Được bán lại', 'Được đăng ký bản quyền thành của mình'], a: 0, e: 'Không có giấy phép rõ ràng thì chưa được phép.' },
    { t: 'mc', q: 'Giấy phép CC BY yêu cầu gì?', o: ['Ghi tên tác giả', 'Trả tiền mỗi tháng', 'Không được kiếm tiền', 'Không được sửa'], a: 0, e: 'BY nghĩa là ghi công.' },
    { t: 'mc', q: 'Thuê beat không độc quyền nghĩa là gì?', o: ['Người khác cũng dùng được beat đó', 'Beat là của riêng bạn mãi mãi', 'Không được đăng', 'Không phải trả tiền'], a: 0, e: 'Muốn không ai dùng nữa thì mua độc quyền.' },
    { t: 'mc', q: 'Cắt 5 giây của một bài hát có sẵn làm sample thì sao?', o: ['Vẫn phải xin phép', 'Dưới 7 giây là được', 'Chỉ cần ghi tên', 'Được nếu đổi tông'], a: 0, e: 'Không có mức “vài giây thì miễn”.' },
    { t: 'mc', q: 'Thứ nào thường không ai giữ riêng được?', o: ['Vòng hợp âm C G Am F', 'Giai điệu điệp khúc', 'Lời bài hát', 'Bản thu'], a: 0, e: 'Vòng hợp âm phổ biến có trong hàng nghìn bài.' },
    { t: 'mc', q: 'Âm thanh có giấy phép CC0 thì sao?', o: ['Được phát hành kiếm tiền, không cần ghi tên', 'Không được kiếm tiền', 'Phải trả tiền mỗi lần dùng', 'Chỉ dùng để tập'], a: 0, e: 'CC0 là phạm vi công cộng, tự do nhất.' },
    { t: 'mc', q: 'Giấy phép CC BY-NC nghĩa là gì?', o: ['Phải ghi tên, không được dùng thương mại', 'Dùng tự do', 'Được kiếm tiền nếu ghi tên', 'Chỉ dùng trên YouTube'], a: 0, e: 'NC = NonCommercial.' },
    { t: 'mc', q: '“Royalty-free” nghĩa là gì?', o: ['Không trả tiền theo lượt dùng, nhưng vẫn có bản quyền và điều kiện', 'Hết bản quyền, dùng sao cũng được', 'Chỉ được nghe, không được dùng', 'Miễn phí mãi mãi cho mọi việc'], a: 0, e: 'Luôn đọc trang điều khoản trước khi tải.' },
    { t: 'mc', q: 'Ở Việt Nam, quyền tác giả phát sinh khi nào?', o: ['Tự động khi tác phẩm được sáng tạo và thể hiện dưới hình thức vật chất', 'Chỉ khi đăng ký tại Cục Bản quyền', 'Khi bài đạt 1 triệu lượt nghe', 'Khi ký hợp đồng với VCPMC'], a: 0, e: 'Đăng ký không bắt buộc, nhưng giúp có bằng chứng khi tranh chấp.' },
    { t: 'mc', q: 'Cách lấy tiếng an toàn nhất về bản quyền?', o: ['Tự thu', 'Cắt 3 giây từ bài đang nổi', 'Lấy từ video karaoke', 'Nhờ AI tách từ bài hát'], a: 0, e: 'Tiếng bạn tự tạo ra thì là của bạn.' },
    { t: 'mc', q: 'Chủ sở hữu trong Content ID có thể chọn gì với video dùng nhạc của họ?', o: ['Chặn, chạy quảng cáo, hoặc theo dõi', 'Chỉ có thể xóa kênh', 'Chỉ có thể gửi email', 'Sửa nhạc trong video'], a: 0, e: 'Lựa chọn còn có thể khác nhau theo từng nước.' },
    { t: 'mc', q: 'Ở Việt Nam, tác phẩm âm nhạc được bảo hộ bao lâu?', o: ['20 năm từ ngày đăng ký', '10 năm', 'Vĩnh viễn', 'Suốt đời tác giả và 50 năm sau khi mất'], a: 3, e: 'Điều 27 Luật Sở hữu trí tuệ.' },
  ],
};

export default unit;
