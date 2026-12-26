// Compressor: ngưỡng, tỉ lệ, attack, release, sidechain, limiter.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Ca sĩ hát câu đầu thì thầm, câu sau hét lên. Vặn cho nghe rõ câu đầu thì câu sau chói tai. Máy nén sinh ra cho chuyện đó.',
  src: ['wComp', 'wDuck', 'wLoudWar'],
  tu: [
    { t: 'Nén (compressor)', n: 'Tự giảm âm lượng khi tiếng vượt một mức định trước.', dung: 'Làm phần to và phần nhỏ gần nhau hơn.', vd: 'Giọng hát pop, rock thường được nén để lúc nào cũng nghe rõ chữ.', loi: 'Nén mọi thứ vì “ai cũng làm”, cả bài bẹp dí.', src: ['wComp'] },
    { t: 'Ngưỡng và tỉ lệ (threshold, ratio)', n: 'Ngưỡng là mức bắt đầu nén. Tỉ lệ là nén mạnh cỡ nào.', dung: 'Hạ ngưỡng thì nén nhiều hơn.', vd: '4:1 nghĩa là vượt ngưỡng 4 dB thì chỉ ra 1 dB.', loi: 'Vặn tỉ lệ mà ngưỡng cao quá, tiếng chưa bao giờ chạm tới.', src: ['wComp'] },
    { t: 'Attack, release', n: 'Attack: vượt ngưỡng bao lâu thì giảm. Release: hết vượt bao lâu thì thôi giảm.', dung: 'Attack chậm giữ lại cú đánh đầu của trống.', vd: 'Trống mất lực sau khi nén thì thử tăng attack.', loi: 'Release quá nhanh làm tiếng phập phồng.', src: ['wComp'] },
    { t: 'Limiter', n: 'Máy nén có tỉ lệ rất cao và attack rất ngắn, gần như không cho vượt trần.', dung: 'Đặt cuối cùng ở kênh tổng.', vd: 'Chặn đỉnh ở −1 dB trước khi xuất file.', loi: 'Đẩy limiter thật mạnh để bài to, mất hết độ nảy.', src: ['wComp'] },
  ],
  lecture: [
    { k: 'h', t: 'Người vặn âm lượng tí hon' },
    { k: 'vd', h: 'Dễ hình dung', t: [
      'Tưởng tượng có người ngồi cạnh thanh âm lượng. Hễ tiếng to quá mức thì vặn xuống, hết to thì vặn về chỗ cũ. **Ngưỡng** là mức làm họ giật mình, **tỉ lệ** là vặn mạnh cỡ nào, **attack** là phản xạ nhanh hay chậm, **release** là bao lâu thì vặn về.',
    ] },
    { k: 'h', t: 'Sáu núm, sáu câu hỏi' },
    {
      k: 'bang',
      head: ['Núm', 'Trả lời câu hỏi'],
      rows: [
        ['Threshold (ngưỡng)', 'Từ mức nào thì bắt đầu nén?'],
        ['Ratio (tỉ lệ)', 'Nén mạnh cỡ nào?'],
        ['Attack', 'Bao lâu thì bắt đầu giảm?'],
        ['Release', 'Bao lâu thì thôi giảm?'],
        ['Knee', 'Vào ngưỡng đột ngột hay từ từ?'],
        ['Makeup gain', 'Bù lại bao nhiêu âm lượng đã mất?'],
      ],
    },
    { k: 'h', t: 'Tính thử' },
    { k: 'p', t: 'Ngưỡng −20 dB, tỉ lệ 4:1. Tiếng vào −12 dB, tức vượt 8 dB. Phần vượt chia 4 còn 2 dB, nên tiếng ra ở **−18 dB**. Máy đã giảm 6 dB, con số này gọi là **gain reduction**.' },
    {
      k: 'bang',
      head: ['Vào', 'Vượt ngưỡng −20', 'Ra với 4:1', 'Giảm'],
      rows: [
        ['−24 dB', 'chưa vượt', '−24 dB', '0 dB'],
        ['−16 dB', '4 dB', '−19 dB', '3 dB'],
        ['−12 dB', '8 dB', '−18 dB', '6 dB'],
        ['−8 dB', '12 dB', '−17 dB', '9 dB'],
      ],
    },
    { k: 'h', t: 'Cách vặn cho người mới' },
    {
      k: 'list',
      items: [
        'Tỉ lệ 3:1 hoặc 4:1, attack và release ở mức giữa.',
        'Hạ ngưỡng tới khi đồng hồ giảm khoảng 3 dB ở chỗ to.',
        'Nghe trống: mất lực thì tăng attack.',
        'Bù âm lượng cho bằng lúc chưa nén.',
        'Bật tắt so sánh. Không nghe ra khác biệt tốt lên thì bỏ.',
      ],
      num: true,
    },
    { k: 'h', t: 'Sidechain: kick đánh, bass nhường' },
    { k: 'p', t: 'Máy nén đặt trên bass nhưng **nghe theo kick**. Mỗi lần kick đánh, bass thụt xuống. Trong nhạc nhảy, đặt mạnh tay thành hiệu ứng “bơm” rất đặc trưng.' },
    { k: 'phoi', items: [
      { t: 'Không sidechain', bpm: 124, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-dance', 'house', { vol: 66 }], ['bass', 'bass-tong-hop', 'moc8', { vol: 72 }], ['chord', 'pad', 'giu', { vol: 70, rev: 25 }]] },
      { t: 'Vừa, chỉ dọn chỗ', bpm: 124, prog: 'Am F C G', minor: true, voices: [
        ['drum', 'trong-dance', 'house', { vol: 66 }],
        ['bass', 'bass-tong-hop', 'moc8', { vol: 72, duck: 35 }],
        ['chord', 'pad', 'giu', { vol: 70, rev: 25, duck: 25 }],
      ] },
      { t: 'Mạnh, thành kiểu bơm', bpm: 124, prog: 'Am F C G', minor: true, voices: [
        ['drum', 'trong-dance', 'house', { vol: 66 }],
        ['bass', 'bass-tong-hop', 'moc8', { vol: 72, duck: 85 }],
        ['chord', 'pad', 'giu', { vol: 74, rev: 25, duck: 90 }],
      ] },
    ] },
    {
      k: 'hoi',
      q: 'Ngưỡng −20 dB, tỉ lệ 2:1, tiếng vào −10 dB. Ra bao nhiêu?',
      o: ['−10 dB', '−15 dB', '−20 dB', '−5 dB'],
      a: 1,
      e: 'Vượt 10 dB, chia 2 còn 5 dB trên ngưỡng: −15 dB.',
    },
    { k: 'lam', h: 'Nghe cho ra tiếng nén', steps: [
      'Đặt máy nén lên trống, vặn quá tay: tỉ lệ 10:1, ngưỡng thật thấp.',
      'Vặn attack từ nhanh nhất tới chậm nhất, nghe cú đánh đầu quay lại.',
      'Vặn release, nghe tiếng “thở”.',
      'Giờ kéo về 4:1, giảm khoảng 3 dB.',
      'Chỉnh bằng độ to, bật tắt và ghi một câu tả khác biệt.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Điểm khởi đầu theo nguồn' },
      {
        k: 'bang',
        head: ['Nguồn', 'Ratio', 'Attack', 'Release', 'GR'],
        rows: [
          ['Giọng hát', '3:1–4:1', '5–20 ms', '50–100 ms', '3–6 dB (có thể dùng 2 comp nối tiếp)'],
          ['Kick', '4:1', '10–30 ms', '50–100 ms', '3–5 dB'],
          ['Snare', '4:1', '5–15 ms', '~100 ms', '3–5 dB'],
          ['Bass', '4:1–6:1', '10–30 ms', '50–150 ms', '3–6 dB'],
          ['Drum bus (glue)', '2:1–4:1', '10–30 ms', 'Auto / theo nhịp', '2–4 dB'],
          ['Mix bus', '1,5:1–2:1', '10–30 ms', 'Auto', '1–2 dB'],
        ],
      },
      { k: 'nho', kind: 'luu-y', t: 'Các con số trong bảng là điểm khởi đầu do bài tự tổng hợp, không có nguồn. Tai bạn và cả bài mới là chỗ quyết định.' },
      { k: 'h', t: 'Nén song song' },
      { k: 'p', t: 'Cho bản nén thật mạnh chạy cạnh bản gốc, rồi trộn vào một ít. Phần nhỏ được nâng lên mà cú đánh của bản gốc vẫn còn. Hay dùng cho trống.' },
      { k: 'h', t: 'Họ hàng của máy nén' },
      { k: 'list', items: [
        '**Limiter**: tỉ lệ rất cao, chặn đỉnh.',
        '**Gate, expander**: làm ngược lại, giảm tiếng nhỏ, ví dụ tiếng ồn giữa các câu hát.',
        '**De-esser**: chỉ nén vùng tiếng xì.',
        '**Nén nhiều dải**: nén riêng phần trầm, trung, cao.',
      ] },
      { k: 'h', t: 'Cuộc đua độ to' },
      { k: 'p', t: 'Nén mạnh giúp bài to hơn, nên có thời các hãng đua nhau làm to. Album “Death Magnetic” (2008) của Metallica bị chê vì tiếng vỡ. Bản trong trò Guitar Hero ít bị nén hơn và được nhiều người thấy dễ nghe hơn. Bài Master nói vì sao ngày nay đua to ít tác dụng.' },
    ] },
  ],
  nho: [
    'Nén là tự vặn nhỏ khi tiếng vượt **ngưỡng**.',
    '**4:1**: vượt 4 dB thì chỉ ra 1 dB.',
    'Attack chậm giữ cú đánh đầu.',
    'Sidechain: bass thụt xuống khi kick đánh.',
    'Limiter là máy nén tỉ lệ rất cao, đặt cuối kênh tổng.',
  ],
  hoiDap: [
    { q: 'Beat toàn nhạc cụ ảo có cần nén không?', b: [
      { k: 'p', t: 'Ít hơn bản thu thật, vì độ mạnh từng nốt do bạn đặt sẵn. Trống và 808 có thể cần chút cho chắc. Giọng hát thì gần như lúc nào cũng cần.' },
    ] },
  ],
  notes: [
    { h: 'Ngưỡng trước, tỉ lệ sau', tag: 'Vặn gì', p: 'Không chạm ngưỡng thì tỉ lệ vô nghĩa.' },
    { h: 'Tăng attack', tag: 'Trống mất lực', p: 'Cho cú đánh đầu lọt qua.' },
    { h: 'Bù cho bằng', tag: 'So công bằng', p: 'Nén xong tiếng nhỏ đi, bù rồi mới so.' },
  ],
  ex: [
    { t: 'mc', q: 'Ratio 4:1 nghĩa là gì?', o: ['Vượt ngưỡng 4 dB thì chỉ ra 1 dB', 'Nén 4 lần mỗi giây', 'Tăng âm lượng 4 dB', 'Attack 4 ms'], a: 0, e: 'Ratio từ 10:1 trở lên gần như limiter.' },
    { t: 'mc', q: 'Attack chậm (10–30 ms) có tác dụng gì?', o: ['Giữ cú đánh đầu (transient), trống “punch” hơn', 'Làm âm mềm và tròn', 'Tắt tiếng nhỏ', 'Tăng tiếng xì'], a: 0, e: 'Attack nhanh thì làm mềm, tròn.' },
    { t: 'mc', q: 'Sidechain bass theo kick để làm gì?', o: ['Bass bị nén mỗi lần kick đánh, nhường chỗ và tạo hiệu ứng “bơm”', 'Kick to hơn bass', 'Bass vang lâu hơn', 'Đổi tông bass theo kick'], a: 0, e: 'Trong Ableton: Compressor trên bass, Sidechain, Audio From = Kick.' },
    { t: 'mc', q: 'Ngưỡng −20 dB, tỉ lệ 4:1, tiếng vào −12 dB. Ra bao nhiêu?', o: ['−12 dB', '−18 dB', '−20 dB', '−14 dB'], a: 1, e: 'Vượt 8 dB, chia 4 còn 2 dB trên ngưỡng.' },
    { t: 'mc', q: 'Gain reduction là gì?', o: ['Âm lượng bù thêm', 'Tốc độ nén', 'Số dB máy nén đang giảm', 'Độ rộng của EQ'], a: 2, e: 'Đồng hồ này cho biết đang nén bao nhiêu.' },
    { t: 'mc', q: 'Limiter khác compressor thường ở đâu?', o: ['Không có ngưỡng', 'Chỉ dùng cho giọng', 'Tỉ lệ rất cao, attack rất ngắn', 'Làm tiếng vang hơn'], a: 2, e: 'Nhờ vậy gần như không gì vượt trần.' },
    { t: 'mc', q: 'Trong sidechain, máy nén trên bass nghe theo tiếng nào?', o: ['Kick', 'Chập', 'Giọng', 'Pad'], a: 0, e: 'Kick đánh thì bass nhỏ xuống.' },
    { t: 'mc', q: 'Release quá nhanh dễ gây gì?', o: ['Tiếng trầm biến mất', 'Bài chậm lại', 'Tiếng phập phồng', 'Lệch tông'], a: 2, e: 'Âm lượng lên xuống liên tục nghe rất rõ.' },
    { t: 'mc', q: 'Nén song song là gì?', o: ['Nén hai lần liên tiếp', 'Trộn bản nén mạnh với bản gốc', 'Nén hai bài cùng lúc', 'Nén riêng trái và phải'], a: 1, e: 'Dày lên mà cú đánh gốc vẫn còn.' },
    { t: 'mc', q: 'Gate dùng để làm gì?', o: ['Chặn đỉnh', 'Tăng độ sáng', 'Giảm tiếng nhỏ như tiếng ồn giữa các câu', 'Đổi cao độ'], a: 2, e: 'Dưới ngưỡng thì cổng đóng lại.' },
  ],
};

export default unit;
