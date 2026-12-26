// Âm thanh, cao độ, tần số và bốn tính chất của một âm.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Tiếng sáo thì hát theo được, tiếng vỗ tay thì không. Bài này nói vì sao, và tách một âm ra thành bốn thứ: cao, dài, to, màu.',
  src: ['wA440', 'wOct', 'wTim', 'omt'],
  tu: [
    { t: 'Cao độ (pitch)', n: 'Âm nghe cao hay thấp. Vật rung càng nhanh thì âm càng cao.', dung: 'Nói về nốt: “hát sai cao độ” là hát lệch nốt, không phải hát nhỏ.', vd: 'Nốt La giữa đàn piano, 440 Hz, là cao độ chuẩn để lên dây. Chuẩn này được ISO ghi thành ISO 16.', loi: 'Lẫn “cao” với “to”. Nói “hát cao lên” là đổi nốt, không phải tăng âm lượng.', src: ['wA440'] },
    { t: 'Tần số (frequency)', n: 'Số lần rung trong một giây, đo bằng Hertz (Hz).', dung: 'Dùng khi lên dây đàn, chỉnh trống cho khớp tông, hay chỉnh EQ.', vd: 'Nốt 440 Hz lên một quãng tám là 880 Hz, gấp đúng hai lần.', loi: 'Nghĩ thêm 440 Hz nữa là lên thêm một quãng tám. Quãng tám là nhân đôi: 440, 880, 1760.', src: ['wOct', 'wA440'] },
    { t: 'Âm sắc (timbre)', n: 'Màu của tiếng, thứ giúp bạn phân biệt hai nhạc cụ đang chơi cùng một nốt, cùng độ to.', dung: 'Khi đổi piano sang guitar mà giữ nguyên nốt là bạn đang đổi âm sắc.', vd: 'Piano và sáo cùng chơi nốt La vẫn nghe ra hai tiếng khác nhau.', loi: 'Gọi mọi khác biệt là “cao thấp”. Tiếng sáng hay tối là âm sắc, không phải cao độ.', src: ['wTim'] },
  ],
  lecture: [
    { k: 'h', t: 'Âm thanh từ đâu ra?' },
    { k: 'p', t: 'Khi một vật rung, nó đẩy không khí rung theo, và tai bạn nghe thành **âm thanh**. Dây đàn rung, mặt trống rung, hai dây thanh trong cổ họng bạn rung khi hát.' },
    { k: 'p', t: 'Có hai loại âm thanh:' },
    { k: 'list', items: [
      '**Âm có cao độ rõ**: rung đều đặn, bạn hát theo được. Ví dụ tiếng đàn, tiếng sáo, tiếng hát.',
      '**Tiếng động**: rung lộn xộn, không hát theo được. Ví dụ tiếng vỗ tay, tiếng mưa, tiếng gõ bàn.',
    ] },
    { k: 'p', t: 'Âm nhạc dùng cả hai: giai điệu dùng loại đầu, còn trống và bộ gõ dùng nhiều loại sau.' },
    { k: 'vd', h: 'Dễ hình dung', t: ['Đặt tay lên cổ rồi ngân “a”. Bạn sẽ thấy cổ rung. Hát cao hơn thì nó rung nhanh hơn, tuy tay bạn khó đếm được.'] },
    { k: 'h', t: 'Bốn tính chất của một âm' },
    { k: 'p', t: 'Mỗi nốt nhạc bạn nghe đều có đủ bốn tính chất này. Cả môn này thật ra là học cách ghi lại và dùng chúng.' },
    {
      k: 'bang',
      head: ['Tính chất', 'Trả lời câu hỏi', 'Do đâu', 'Học ở'],
      rows: [
        ['Cao độ', 'Cao hay thấp?', 'Rung nhanh hay chậm', 'Chương Nốt nhạc, Khuông nhạc'],
        ['Trường độ', 'Dài hay ngắn?', 'Rung trong bao lâu', 'Chương Trường độ, Nhịp'],
        ['Cường độ', 'To hay nhỏ?', 'Rung mạnh hay nhẹ', 'Chương Nhịp (phách mạnh, nhẹ)'],
        ['Âm sắc', 'Tiếng của ai, của đàn gì?', 'Vật nào rung, rung kiểu gì', 'Tai bạn đã biết sẵn'],
      ],
    },
    {
      k: 'nghe',
      items: [{ t: 'Thấp rồi cao', seq: [48, 72], gap: 0.9 }, { t: 'Dài rồi ngắn', seq: [60, [], [], 60, 60, 60], gap: 0.35 }],
      note: 'Nút đầu đổi cao độ. Nút sau vẫn một nốt, chỉ đổi độ dài.',
    },
    { k: 'h', t: 'Cao độ và tần số' },
    { k: 'p', t: 'Tốc độ rung gọi là **tần số**, đo bằng **Hz** (số lần rung trong một giây). Rung càng nhanh, âm càng **cao**.' },
    { k: 'p', t: 'Nốt La giữa đàn piano rung **440 lần mỗi giây**, viết là 440 Hz. Đây là nốt chuẩn mà các nhạc cụ thường dùng để lên dây cho khớp nhau.' },
    { k: 'nho', kind: 'luu-y', t: '**Cao** không phải là **to**. “Hát cao lên” là đổi cao độ, “hát to lên” là đổi cường độ. Nhiều người khi lên nốt cao thì tự nhiên hét to hơn, nhưng hai việc này tách rời nhau được.' },
    { k: 'nho', t: 'Bốn chữ: **cao, dài, to, màu**. Cao độ, trường độ, cường độ, âm sắc (màu của tiếng).' },
    {
      k: 'hoi',
      q: 'Bạn vặn nhỏ loa. Bài hát đổi tính chất nào?',
      o: ['Cao độ', 'Cường độ', 'Trường độ', 'Âm sắc'],
      a: 1,
      e: 'Nốt vẫn vậy, dài vẫn vậy, chỉ nhỏ đi.',
    },
    { k: 'lam', h: 'Làm thử', steps: [
      'Hát một nốt “a” vừa sức.',
      'Giữ nguyên nốt đó, hát nhỏ dần rồi to dần.',
      'Nếu nốt không bị đẩy lên khi to ra là bạn đã tách được cao độ với cường độ.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Tần số, nhìn bằng số' },
      { k: 'p', t: 'Tai người nghe được khoảng **20 Hz đến 20.000 Hz**, càng lớn tuổi thì phần cao càng khó nghe. Kéo thử ở ô dưới: 220, 440, 880 nghe như cùng một nốt ở các tầng khác nhau.' },
      { k: 'lab', id: 'tan-so' },
      { k: 'p', t: 'Nốt nào cũng tính ra tần số được. Quãng tám chia thành 12 nửa cung bằng nhau, nên mỗi nửa cung là nhân với căn bậc 12 của 2, khoảng 1,0595:' },
      { k: 'doc', doc: { n: 'cong-thuc.txt', l: ['f = 440 × 2^((n − 69) / 12)', 'n là số MIDI của nốt: La 4 = 69, Đô giữa = 60', 'Đô giữa: 440 × 2^(−9/12) ≈ 261,6 Hz'] } },
      { k: 'h', t: 'Vì sao cùng nốt La mà khác tiếng' },
      { k: 'p', t: 'Một dây đàn rung không chỉ ra một tần số. Ngoài **tần số gốc** (quyết định tên nốt) còn có các **bồi âm** ở gấp 2, gấp 3, gấp 4 lần tần số gốc. Bồi âm nào to, bồi âm nào nhỏ thì ra âm sắc đó.' },
      {
        k: 'bang',
        head: ['Dạng sóng', 'Bồi âm', 'Nghe như / dùng cho'],
        rows: [
          ['Sine', 'Chỉ có tần số gốc', 'Sub-bass, 808, tiếng “ù” sạch'],
          ['Triangle', 'Chỉ bồi âm lẻ (3, 5, 7…), nhỏ rất nhanh', 'Sáo, lead mềm'],
          ['Square', 'Chỉ bồi âm lẻ, giảm chậm hơn', 'Clarinet, game 8-bit, bass rỗng'],
          ['Saw', 'Đủ mọi bồi âm (2, 3, 4…)', 'Lead, pad, supersaw EDM, dây (strings)'],
        ],
      },
      { k: 'nho', kind: 'luu-y', t: 'Trong phần mềm, độ to đo bằng decibel và **0 dBFS** là trần. Vượt trần thì đỉnh sóng bị cắt phẳng, nghe rè. Vì vậy thu âm luôn chừa một khoảng trống phía trên.' },
    ] },
  ],
  nho: [
    'Âm có cao độ rõ rung đều đặn, tiếng động thì không.',
    'Nốt chuẩn: **La 4 (A4) = 440 Hz**.',
    'Cao không phải là to.',
    'Bốn tính chất: cao độ, trường độ, cường độ, âm sắc.',
    'Lên một quãng tám là gấp đôi tần số.',
  ],
  hoiDap: [
    { q: 'Không có năng khiếu thì có học được nhạc lý không?', b: [
      { k: 'p', t: 'Được. Nhạc lý là cách đọc, cách gọi tên và cách đếm, giống học một thứ chữ viết. Phần cần luyện đều là tai nghe, và tai cũng tập được: xem bài “Luyện tai và hát theo” ở cuối môn.' },
    ] },
  ],
  notes: [
    { h: 'Cao, dài, to, màu', tag: 'Cốt lõi', p: 'Bốn tính chất của mọi nốt: cao độ, trường độ, cường độ, âm sắc.' },
    { h: 'La 4 = 440 Hz', tag: 'Con số', p: 'Nốt chuẩn để lên dây. Lên quãng tám là 880, xuống là 220.' },
    { h: 'Cao không phải là to', tag: 'Hay nhầm', p: 'Cao là rung nhanh, to là rung mạnh.' },
  ],
  ex: [
    { t: 'mc', q: '“Cao độ” của một âm là gì?', o: ['Âm đó cao hay thấp', 'Âm đó to hay nhỏ', 'Âm đó dài hay ngắn', 'Âm đó do nhạc cụ nào phát ra'], a: 0, e: 'Cao độ là cao hay thấp, do tốc độ rung quyết định.' },
    { t: 'mc', q: 'Vật rung nhanh hơn thì âm nghe thế nào?', o: ['Cao hơn', 'To hơn', 'Dài hơn', 'Thấp hơn'], a: 0, e: 'Tần số lớn hơn thì cao độ cao hơn. To hay nhỏ là do rung mạnh hay nhẹ.' },
    { t: 'mc', q: 'Piano và sáo cùng chơi nốt La 4, cùng độ dài, cùng độ to. Cái gì giúp bạn phân biệt được?', o: ['Âm sắc', 'Cao độ', 'Trường độ', 'Cường độ'], a: 0, e: 'Ba tính chất kia giống nhau, chỉ còn âm sắc khác.' },
    { t: 'mc', q: 'Nghe hai nốt. Nốt thứ hai khác nốt đầu ở chỗ nào?', o: ['Cao hơn', 'Thấp hơn', 'Không khác gì'], a: 0, e: 'Nốt đầu là Mi, nốt sau là Si ở phía trên.', play: [64, 71], gap: 0.9 },
    { t: 'mc', q: 'Tiếng nào KHÔNG có cao độ rõ?', o: ['Tiếng vỗ tay', 'Tiếng sáo', 'Tiếng hát', 'Tiếng đàn tranh'], a: 0, e: 'Tiếng vỗ tay rung lộn xộn nên không hát theo được.' },
    { t: 'mc', q: 'Ca sĩ được nhắc “hát nhỏ lại, giữ nguyên nốt”. Người đó cần đổi gì?', o: ['Cường độ', 'Cao độ', 'Âm sắc', 'Trường độ'], a: 0, e: 'Nhỏ lại là đổi cường độ, giữ nguyên nốt là không đổi cao độ.' },
    { t: 'mc', q: 'Tần số đo bằng đơn vị nào?', o: ['Hertz (Hz)', 'Decibel (dB)', 'BPM', 'LUFS'], a: 0, e: 'Tần số là số lần dao động mỗi giây, đo bằng Hz. dB đo âm lượng.' },
    { t: 'mc', q: 'Tai người nghe được khoảng tần số nào?', o: ['20 Hz đến 20 kHz', '200 Hz đến 2 kHz', '0 đến 100 Hz', '20 kHz đến 200 kHz'], a: 0, e: 'Tai người nghe khoảng 20 Hz đến 20.000 Hz.' },
    { t: 'mc', q: 'La 4 (A4) là 440 Hz. La 5 (A5) là bao nhiêu?', o: ['880 Hz', '660 Hz', '220 Hz', '540 Hz'], a: 0, e: 'Lên một quãng tám là nhân đôi tần số: 440 × 2 = 880 Hz.' },
    { t: 'mc', q: 'Nghe hai nốt này. Chúng cách nhau bao xa?', o: ['Một quãng tám (cùng tên nốt)', 'Nửa cung', 'Quãng 5', 'Hai nốt giống hệt nhau'], a: 0, e: 'Đây là La 3 (220 Hz) và La 4 (440 Hz): gấp đôi tần số, cùng tên nốt, cách một quãng tám.', play: [57, 69], gap: 0.9 },
    { t: 'mc', q: 'Dạng sóng nào chỉ có tần số gốc, hay dùng cho sub-bass và 808?', o: ['Sine', 'Saw', 'Square', 'Triangle'], a: 0, e: 'Sine không có bồi âm nên nghe tròn, sạch, hợp với sub-bass.' },
    { t: 'mc', q: 'Dạng sóng nào có đủ mọi bồi âm, nghe sáng và dày (supersaw EDM)?', o: ['Saw', 'Sine', 'Triangle', 'Square'], a: 0, e: 'Saw có mọi bồi âm 2, 3, 4…, dùng cho lead, pad, supersaw.' },
    { t: 'mc', q: 'Khi tín hiệu vượt 0 dBFS thì sao?', o: ['Đỉnh sóng bị cắt phẳng, nghe rè và méo (clip)', 'Bài to hơn mà không sao', 'Phần mềm tự giảm nhỏ, không ảnh hưởng', 'Chỉ mất tiếng bass'], a: 0, e: 'Vượt 0 dBFS là clipping, sinh bồi âm lạ. Luôn chừa headroom.' },
  ],
};

export default unit;
