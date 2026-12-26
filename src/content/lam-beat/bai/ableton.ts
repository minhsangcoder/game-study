// Ableton Live: giao diện, chín bước đầu tiên, phím tắt.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Mở phần mềm làm nhạc lần đầu giống ngồi vào buồng lái máy bay. Thật ra người mới chỉ cần khoảng mười nút.',
  src: ['wLive', 'liveKeys', 'liveEd', 'live13', 'liveMidi', 'aLm', 'wStretch'],
  tu: [
    { t: 'Session View', n: 'Lưới ô: mỗi cột một track, mỗi ô một đoạn nhạc (clip), mỗi hàng là một scene.', dung: 'Thử ý tưởng, ghép vòng lặp, biểu diễn.', vd: 'Bấm một scene là cả hàng clip chạy cùng lúc.', loi: 'Làm mãi trong Session View, không bao giờ dựng thành bài.', src: ['wLive'] },
    { t: 'Arrangement View', n: 'Dòng thời gian từ trái sang phải.', dung: 'Dựng cả bài, vẽ automation, xuất file.', vd: 'Nhấn `Tab` để đổi qua lại với Session View.', loi: 'Quên hai chế độ dùng chung track nên thắc mắc sao không nghe clip.', src: ['wLive', 'liveKeys'] },
    { t: 'Warp', n: 'Kéo giãn âm thanh theo tốc độ bài mà không đổi cao độ.', dung: 'Cho loop tải về khớp BPM.', vd: 'DJ dùng nó để nối hai bài khác tốc độ.', loi: 'Kéo quá xa tốc độ gốc, tiếng bị nhòe.', src: ['wLive', 'wStretch'] },
  ],
  lecture: [
    { k: 'p', t: 'Ableton Live được lấy làm ví dụ vì hay gặp và có tài liệu tốt. Dùng phần mềm khác thì bạn vẫn tìm được các phần tương ứng: lưới trống, bảng nốt, dòng thời gian, bàn trộn.' },
    { k: 'nho', t: 'Chưa cài gì? Trang **Learning Music** của Ableton chạy ngay trên trình duyệt, miễn phí, dạy trống, bass, hợp âm bằng cách bấm ô.' },
    { k: 'h', t: 'Chín bước từ trang trắng' },
    {
      k: 'list',
      items: [
        '**Nhìn quanh.** Rê chuột lên một nút, ô Info View góc dưới trái nói nút đó làm gì. Nhấn `Tab` để đổi giữa hai chế độ.',
        '**Trống.** Tạo MIDI track, tạo clip trống, kéo một bộ trống từ mục Drums vào, nhấp đúp lên lưới để đặt nốt.',
        '**Bass.** Track mới, chọn tiếng bass, đặt nốt gốc của từng hợp âm.',
        '**Giai điệu.** Bật chế độ Scale để lưới chỉ rõ nốt trong gam.',
        '**Hợp âm.** Chọn hợp âm có chứa nốt giai điệu ở phách mạnh.',
        '**EQ và sidechain.** Kéo EQ Eight và Compressor vào track bass, mở mục Sidechain, chọn nguồn là track kick.',
        '**Vang và nhại.** Đặt trên kênh Return, rồi vặn Send ở từng track.',
        '**Dựng bài.** Sang Arrangement View, nhân đôi đoạn đầy đủ rồi xóa bớt.',
        '**Automation và xuất.** Nhấn `A` để hiện đường automation, `B` để vẽ. Cuối cùng xuất WAV.',
      ],
      num: true,
    },
    { k: 'h', t: 'Mười phím nên thuộc' },
    { k: 'p', t: 'Dùng Mac thì thay `Ctrl` bằng `Cmd`.' },
    {
      k: 'bang',
      head: ['Phím', 'Việc'],
      rows: [
        ['`Space`', 'Phát, dừng'],
        ['`Tab`', 'Đổi Session và Arrangement'],
        ['`Ctrl`+`Shift`+`T`', 'Thêm MIDI track'],
        ['`Ctrl`+`T`', 'Thêm audio track'],
        ['`Ctrl`+`Shift`+`M`', 'Tạo MIDI clip'],
        ['`Ctrl`+`D`', 'Nhân đôi'],
        ['`Ctrl`+`E`', 'Cắt clip'],
        ['`Ctrl`+`U`', 'Quantize'],
        ['`M`', 'Biến bàn phím máy tính thành phím đàn'],
        ['`Ctrl`+`Shift`+`R`', 'Xuất file'],
      ],
    },
    {
      k: 'hoi',
      q: 'Bạn có vòng lặp hay trong Session View. Muốn dựng thành bài ba phút thì sang đâu?',
      o: ['Ở lại Session View', 'Arrangement View', 'Mục Drums', 'Info View'],
      a: 1,
      e: 'Arrangement View là dòng thời gian, chỗ xếp mở đầu, lời, điệp khúc.',
    },
    { k: 'lam', h: 'Buổi đầu với phần mềm của bạn', steps: [
      'Mở phần mềm, tìm năm thứ: lưới trống, bảng nốt, dòng thời gian, bàn trộn, nút xuất.',
      'Đặt lại nhịp trống ở bài Trống cơ bản.',
      'Thêm bốn hợp âm Am F C G và bốn nốt bass.',
      'Nhân đôi thành 16 ô, xóa bớt để có mở đầu.',
      'Xuất file, nghe trên điện thoại. Xong trong một buổi, chưa cần hay.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Chọn bản nào?' },
      {
        k: 'bang',
        head: ['Bản', 'Track', 'Đổi tiếng thu thành MIDI', 'Max for Live'],
        rows: [['Intro', 'Tối đa 16', 'Không', 'Không'], ['Standard', 'Không giới hạn', 'Có', 'Không'], ['Suite', 'Không giới hạn', 'Có', 'Có']],
      },
      { k: 'p', t: 'Còn có bản **Lite** đi kèm một số thiết bị, giới hạn gần như Intro. Trang Ableton cho dùng thử miễn phí.' },
      { k: 'p', t: '**Cập nhật 12/2026:** bản ổn định là Live 12. Live 13 đang ở bản thử công khai, hãng nói sẽ ra **đầu năm 2027**, và ai mua Live 12 lúc này được nâng cấp miễn phí lên bản Live 13 tương ứng. Thông tin này đổi nhanh, xem lại trang của hãng trước khi mua.' },
      { k: 'h', t: 'Thiết bị có sẵn đáng học trước' },
      {
        k: 'bang',
        head: ['Nhóm', 'Thiết bị', 'Dùng để'],
        rows: [
          ['Nhạc cụ', 'Drum Rack, Simpler/Sampler, Wavetable, Operator, Drift (Live 11.3+)', 'Trống, sample, synth lead/pad/bass'],
          ['MIDI effect', 'Arpeggiator, Chord, Scale, Note Length', 'Tạo arp, chồng hợp âm từ 1 nốt, khóa âm giai'],
          ['EQ / Filter', 'EQ Eight, Auto Filter, Channel EQ', 'EQ, sweep filter build-up'],
          ['Dynamics', 'Compressor, Glue Compressor, Limiter, Multiband Dynamics, Gate, Drum Buss', 'Nén, sidechain, OTT, punch trống'],
          ['Không gian', 'Reverb, Hybrid Reverb, Delay, Echo', 'Reverb, delay'],
          ['Màu', 'Saturator, Roar (Live 12), Pedal, Overdrive', 'Ấm, méo, độ nghe được'],
          ['Tiện ích', 'Utility, Tuner, Spectrum', 'Gain, mono, width, xem phổ'],
        ],
      },
      { k: 'h', t: 'Đổi tiếng thu thành nốt' },
      { k: 'list', items: [
        '**Convert Harmony**: đoạn có hợp âm, ra nốt kèm tiếng piano.',
        '**Convert Melody**: một giai điệu, kể cả bạn hát hay huýt sáo.',
        '**Convert Drums**: tiếng gõ, tách kick, snare, chập.',
      ] },
      { k: 'p', t: 'Kết quả tốt khi đầu tiếng rõ, chỉ có một nhạc cụ, và là file WAV hay AIFF. MP3 nén mạnh thì dễ sai.' },
      { k: 'h', t: 'Đặt tên quãng tám' },
      { k: 'nho', kind: 'luu-y', t: 'Ableton gọi Đô giữa là **C3**, trong khi nhiều sách và môn Nhạc lý ở đây gọi là **C4**. Cùng một phím, chỉ khác cách đánh số. Phần này là ghi chú sử dụng, bài tự tổng hợp.' },
    ] },
  ],
  nho: [
    '`Tab` đổi giữa **Session** (thử ý) và **Arrangement** (dựng bài).',
    'Trống, bass, giai điệu, hợp âm, rồi EQ, vang, dựng bài, xuất.',
    'Vang đặt ở kênh **Return**, chỉnh bằng Send.',
    'Warp kéo giãn âm thanh theo BPM.',
    'Bản Intro không đổi được tiếng thu thành MIDI.',
  ],
  hoiDap: [
    { q: 'Nên chọn phần mềm nào để bắt đầu?', b: [
      { k: 'p', t: 'Cái bạn mở được ngay hôm nay. BandLab chạy trên web và điện thoại, GarageBand có trên máy Apple. Ableton Live và FL Studio mạnh hơn nhưng phải mua. Kỹ năng về nhịp, hợp âm, phối mang sang phần mềm nào cũng dùng được.' },
    ] },
  ],
  notes: [
    { h: 'Info View', tag: 'Lạc đường', p: 'Rê chuột lên nút là có lời giải thích.' },
    { h: 'Tab', tag: 'Phím đầu tiên', p: 'Session để thử, Arrangement để dựng.' },
    { h: 'Mười phím', tag: 'Đủ dùng', p: 'Thuộc rồi hãy học thêm.' },
  ],
  ex: [
    { t: 'mc', q: 'Phím Tab trong Ableton làm gì?', o: ['Đổi giữa Session View và Arrangement View', 'Play / Stop', 'Nhân đôi clip', 'Thêm track'], a: 0, e: 'Session để thử ý tưởng; Arrangement để xếp bài hoàn chỉnh.' },
    { t: 'mc', q: 'Session View dùng để làm gì?', o: ['Thử ý tưởng, ghép loop, biểu diễn live', 'Xuất file bài hoàn chỉnh', 'Vẽ automation theo thời gian', 'Chỉ để mix'], a: 0, e: 'Lưới clip theo cột track, chơi theo hàng (scene).' },
    { t: 'mc', q: 'Cmd/Ctrl+Shift+T làm gì?', o: ['Thêm MIDI track', 'Thêm audio track', 'Xuất audio', 'Gom nhóm track'], a: 0, e: 'Cmd/Ctrl+T thêm audio track.' },
    { t: 'mc', q: 'Bản Ableton nào không có chuyển audio sang MIDI?', o: ['Intro', 'Standard', 'Suite', 'Cả ba đều có'], a: 0, e: 'Intro tối đa 16 track, không có Convert Audio to MIDI.' },
    { t: 'mc', q: 'MIDI effect nào chồng thành hợp âm từ 1 nốt?', o: ['Chord', 'Arpeggiator', 'Scale', 'Note Length'], a: 0, e: 'Arpeggiator rải nốt, Scale khóa âm giai.' },
    { t: 'mc', q: 'Cmd/Ctrl+Shift+M làm gì?', o: ['Tạo MIDI clip trống ở ô đang chọn', 'Tạo MIDI track', 'Tắt tiếng track', 'Mở Mixer'], a: 0, e: 'Sau đó nhấp đúp clip để mở MIDI Note Editor.' },
    { t: 'mc', q: 'Sends A/B trên mỗi track dùng để làm gì?', o: ['Gửi một phần tín hiệu sang Return (reverb, delay dùng chung)', 'Đổi tempo', 'Pan trái phải', 'Ghi âm'], a: 0, e: 'Nhiều track dùng chung một “căn phòng”, mix gắn kết hơn.' },
    { t: 'mc', q: 'Muốn hiện làn automation và vẽ đường thì nhấn phím nào?', o: ['A để hiện, B để vẽ', 'Tab rồi Space', 'M rồi F9', 'Cmd+J'], a: 0, e: 'Automation làm bài “sống”: filter mở dần, pitch bend, âm lượng theo đoạn.' },
    { t: 'mc', q: 'Warp dùng để làm gì?', o: ['Tạo vang', 'Viết lời', 'Đổi bộ trống', 'Kéo giãn âm thanh theo BPM'], a: 3, e: 'Loop 100 BPM có thể chạy khớp bài 90 BPM.' },
    { t: 'mc', q: 'Rê chuột lên một nút lạ thì xem giải thích ở đâu?', o: ['Info View', 'Session View', 'Return', 'Drum Rack'], a: 0, e: 'Ô nhỏ ở góc dưới bên trái.' },
  ],
};

export default unit;
