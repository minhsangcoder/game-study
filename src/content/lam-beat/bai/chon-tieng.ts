// Chọn tiếng nhạc cụ, chia vùng tần số, quãng giọng hát.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Năm nhạc cụ hay, ghép lại thành một đống đục. Nốt không sai, chỉ là mọi người đứng chen vào cùng một góc phòng.',
  src: ['wTimbre', 'wEnv', 'wRange', 'wEqual', 'wEq'],
  tu: [
    { t: 'Âm sắc (timbre)', n: 'Thứ giúp tai phân biệt hai tiếng cùng độ cao và độ to.', dung: 'Chọn các tiếng có âm sắc khác nhau để dễ nghe ra từng lớp.', vd: 'Guitar và piano chơi cùng một nốt, to bằng nhau, vẫn nghe ra khác.', loi: 'Chọn năm tiếng đều ấm và mờ, cả bài thành một màu.', src: ['wTimbre'] },
    { t: 'Hình bao (envelope, ADSR)', n: 'Tiếng lên nhanh hay chậm, giữ bao lâu, tắt thế nào: attack, decay, sustain, release.', dung: 'Muốn nhịp nhàng thì chọn attack nhanh, làm nền thì attack chậm.', vd: 'Cắt mất phần đầu tiếng piano thì khó nhận ra đó là piano.', loi: 'Dùng pad attack chậm để đánh nhịp nhanh, tiếng chưa kịp lên đã tắt.', src: ['wEnv', 'wTimbre'] },
    { t: 'Quãng hát thoải mái (tessitura)', n: 'Vùng nốt mà giọng hát dễ chịu nhất.', dung: 'Chọn tông theo vùng này, không theo nốt cao nhất từng với tới.', vd: 'Một người chạm được La cao vẫn có thể mệt nếu cả điệp khúc nằm ở đó.', loi: 'Hỏi ca sĩ “lên tới đâu” mà quên hỏi “hát lâu ở đâu thì dễ chịu”.', src: ['wRange'] },
  ],
  lecture: [
    { k: 'h', t: 'Bản đồ tần số' },
    { k: 'p', t: 'Tần số đo bằng Hz. Số nhỏ là trầm, số lớn là cao. Hãy coi bản phối là một căn phòng, mỗi nhạc cụ cần một góc.' },
    {
      k: 'bang',
      head: ['Vùng', 'Khoảng', 'Ai ở đó', 'Nhiều quá thì', 'Ít quá thì'],
      rows: [
        ['Rất trầm', '20 đến 60 Hz', '808, kick sâu', 'Rung, ù', 'Thiếu lực'],
        ['Trầm', '60 đến 250 Hz', 'Bass, thân kick', 'Ù, nặng', 'Mỏng'],
        ['Trung trầm', '250 đến 500 Hz', 'Piano, guitar, thân giọng', 'Đục như trong hộp', 'Rỗng'],
        ['Trung', '500 Hz đến 2 kHz', 'Giọng hát, snare, đa số nhạc cụ', 'Như nghe qua điện thoại', 'Xa, lõm'],
        ['Trung cao', '2 đến 6 kHz', 'Độ rõ của lời, tiếng gảy', 'Chói, mệt tai', 'Mờ, không rõ lời'],
        ['Cao', '6 đến 20 kHz', 'Chập, hơi thở, độ sáng', 'Xì, gắt', 'Tối, bí'],
      ],
    },
    { k: 'nho', kind: 'luu-y', t: 'Mốc chia vùng là quy ước hay dùng, mỗi sách chia hơi khác nhau. Bảng này do bài tự tổng hợp.' },
    { k: 'lab', id: 'tan-so' },
    { k: 'h', t: 'Mỗi vùng một nhân vật chính' },
    { k: 'p', t: 'Trước khi thêm nhạc cụ mới, hỏi: nó sẽ ở vùng nào, vùng đó đã có ai chưa? Có rồi thì chọn một trong ba:' },
    { k: 'list', items: [
      'Đổi nhạc cụ ở quãng khác, ví dụ thay guitar bằng chuông.',
      'Cho nó chơi cao lên hoặc thấp xuống một quãng tám.',
      'Cho nó chơi lúc cái kia nghỉ.',
    ] },
    {
      k: 'phoi',
      items: [
        { t: 'Chen nhau', bpm: 92, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-that', 'pop', { vol: 60 }],
          ['bass', 'bass', 'pop', { vol: 62 }],
          ['chord', 'piano', 'phach', { vol: 64 }],
          ['chord', 'guitar-go', 'giu', { vol: 64 }],
          ['chord', 'organ', 'phach', { vol: 62 }],
        ] },
        { t: 'Chia chỗ', bpm: 92, prog: 'Am F C G', minor: true, bars: 4, voices: [
          ['drum', 'trong-that', 'pop', { vol: 60 }],
          ['bass', 'bass', 'pop', { vol: 62 }],
          ['chord', 'piano', 'giu', { vol: 62, rev: 20 }],
          ['chord', 'guitar-go', 'rai', { vol: 56, pan: 40, rev: 20 }],
          ['lead', 'chuong', 'chuong', { vol: 58, pan: -40, rev: 40 }],
        ] },
      ],
      note: 'Cả hai đều có năm nhạc cụ. Bản sau thoáng vì mỗi tiếng khác quãng, khác nhịp, khác bên.',
    },
    { k: 'h', t: 'Tính cách của tiếng' },
    { k: 'list', items: [
      '**Gõ và gảy** (piano, guitar, chuông, pluck): đầu tiếng rõ rồi tắt dần. Hợp làm nhịp.',
      '**Kéo dài** (pad, dàn dây, organ): đều đều không tắt. Hợp làm nền.',
      '**Hơi và dây kéo** (sáo, sax, violin): gần giọng người. Hợp làm giai điệu, nhưng dễ tranh với ca sĩ.',
    ] },
    { k: 'p', t: 'Một cách phối dễ cân bằng: **một tiếng gõ gảy, một tiếng kéo dài, một tiếng làm giai điệu**.' },
    { k: 'h', t: 'Bộ tiếng cùng thế giới' },
    { k: 'p', t: 'Trống chổi, bass đứng và piano đứng chung một căn phòng. Trống 808, bass 808 và chuông điện tử cũng vậy. Trộn hai thế giới được, nhưng nên có **một thứ lạ duy nhất** làm điểm nhấn.' },
    { k: 'phoi', items: [
      { t: 'Mộc', bpm: 88, prog: 'G D Em C', voices: [
        ['drum', 'trong-choi', 'moc', { vol: 58 }],
        ['bass', 'bass-dung', 'nhun', { vol: 66 }],
        ['chord', 'guitar-thep', 'quat', { vol: 64 }],
        ['lead', 'sao', 'dap', { vol: 58, rev: 40 }],
      ] },
      { t: 'Điện tử', bpm: 88, prog: 'G D Em C', voices: [
        ['drum', 'trong-dance', 'pop', { vol: 62 }],
        ['bass', 'bass-tong-hop', 'pop', { vol: 60 }],
        ['chord', 'pluck', 'nhay', { vol: 58, rev: 25, echo: 20 }],
        ['lead', 'lead', 'dap', { vol: 56, rev: 30 }],
      ] },
      { t: 'Một điểm lạ', bpm: 140, prog: 'Am Am F E', minor: true, voices: [
        ['drum', 'trong-808', 'trap', { vol: 64 }],
        ['bass', 'bass-808', '808', { vol: 74 }],
        ['lead', 'dan-tranh', 'dan-ca', { vol: 70, rev: 35, echo: 15 }],
      ] },
    ] },
    {
      k: 'hoi',
      q: 'Bạn đã có piano và guitar cùng đập hợp âm ở quãng giữa, nghe đục. Cách nào hợp lý nhất?',
      o: ['Thêm organ cho đầy', 'Dời một cái lên quãng tám trên hoặc cho nó rải thưa', 'Tăng âm lượng cả hai', 'Thêm vang cho cả hai'],
      a: 1,
      e: 'Hai nhạc cụ đang giành một vùng. Tách chúng ra rồi mới tính tiếp.',
    },
    { k: 'lam', h: 'Vẽ bản đồ beat của bạn', steps: [
      'Kẻ sáu hàng: rất trầm, trầm, trung trầm, trung, trung cao, cao.',
      'Ghi từng nhạc cụ vào hàng nó chiếm nhiều nhất.',
      'Hàng nào có ba cái trở lên thì dời một cái.',
      'Hàng nào trống thì hỏi: có cần thêm không, hay để trống cho giọng hát?',
      'Vặn thật nhỏ, ghi ra thứ còn nghe thấy. Đó là thứ đang nổi nhất.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Mẹo nghe' },
      { k: 'list', items: [
        'Nghe **nhỏ tiếng**: thứ còn nổi nên là giai điệu hoặc trống.',
        'Đừng chọn tiếng lúc nghe riêng. Tiếng nghe một mình thật dày thường quá béo khi ghép vào bài.',
        'Bí tiếng thì thử làm tối hoặc sáng nó đi trước khi đổi nhạc cụ.',
      ] },
      { k: 'h', t: 'Quãng của giọng hát' },
      { k: 'p', t: 'Giọng cũng là một nhạc cụ cần chỗ. Bảng này theo cách chia giọng trên Wikipedia, chỉ là con số gần đúng.' },
      {
        k: 'bang',
        head: ['Giọng', 'Quãng thường gặp'],
        rows: [
          ['Nam trầm (bass)', 'G2 đến C4'],
          ['Nam trung (baritone)', 'B2 đến F4'],
          ['Nam cao (tenor)', 'D3 đến A4'],
          ['Nữ trầm (contralto)', 'F3 đến C5'],
          ['Nữ trung (mezzo)', 'A3 đến G5'],
          ['Nữ cao (soprano)', 'C4 đến G6'],
        ],
      },
      { k: 'h', t: 'Vì sao vùng 2 đến 5 kHz dễ mệt tai?' },
      { k: 'p', t: 'Tai người nhạy nhất trong khoảng 2 đến 5 kHz. Độ rõ của lời nằm ở đây, và tiếng chói cũng ở đây. Hai ba nhạc cụ cùng sáng ở vùng này là người nghe mệt nhanh.' },
      { k: 'h', t: 'ADSR qua tiếng nghe' },
      { k: 'phoi', items: [
        { t: 'Lên nhanh, tắt nhanh (pluck)', bpm: 90, prog: 'Am F', minor: true, bars: 2, voices: [['chord', 'pluck', 'rai', { vol: 66, rev: 20 }]] },
        { t: 'Lên chậm, kéo dài (pad)', bpm: 90, prog: 'Am F', minor: true, bars: 2, voices: [['chord', 'pad', 'giu', { vol: 66, rev: 30 }]] },
      ] },
    ] },
  ],
  nho: [
    'Chọn đúng tiếng thì đỡ phải chỉnh nhiều.',
    'Mỗi vùng tần số nên có **một nhân vật chính**.',
    'Đục thường do dồn nhiều ở khoảng **250 đến 500 Hz**.',
    'Gõ gảy làm nhịp, kéo dài làm nền, hơi và dây kéo làm giai điệu.',
    'Chọn tiếng trong lúc cả bài đang chạy, đừng nghe riêng.',
  ],
  hoiDap: [
    { q: 'Cần bao nhiêu nhạc cụ trong một beat?', b: [
      { k: 'p', t: 'Không có con số đúng. Ở chỗ đầy nhất, 5 đến 8 lớp là khoảng dễ kiểm soát với người mới (gợi ý do bài tự tổng hợp, không có nguồn). Tắt thử từng lớp, cái nào tắt mà không thấy thiếu thì bỏ.' },
    ] },
  ],
  notes: [
    { h: 'Hỏi trước khi thêm', tag: 'Vùng nào?', p: 'Vùng đó có ai rồi thì dời đi chỗ khác.' },
    { h: 'Đừng chọn khi solo', tag: 'Dễ sai', p: 'Tiếng dày lúc nghe riêng thường quá béo trong bài.' },
    { h: 'Một thứ lạ', tag: 'Điểm nhấn', p: 'Ví dụ đàn tranh trên nền trap.' },
  ],
  ex: [
    { t: 'mc', q: 'Beat nghe đục như trong hộp thường do dồn nhiều ở vùng nào?', o: ['250 đến 500 Hz', '20 đến 60 Hz', '6 đến 20 kHz', 'Không vùng nào'], a: 0, e: 'Vùng trung trầm là chỗ piano, guitar, giọng đều muốn chiếm.' },
    { t: 'mc', q: 'Hai nhạc cụ chen nhau thì cách nào tốt?', o: ['Dời một cái sang quãng tám khác', 'Tăng cả hai to lên', 'Thêm nhạc cụ thứ ba', 'Tăng vang cả hai'], a: 0, e: 'Khác quãng, khác nhịp hoặc khác bên.' },
    { t: 'mc', q: 'Tiếng nào hợp làm nền kéo dài?', o: ['Pad', 'Pluck', 'Chuông', 'Trống lẫy'], a: 0, e: 'Pad không tắt dần nên lấp được phía sau.' },
    { t: 'mc', q: 'Vì sao không nên chọn tiếng lúc nghe riêng?', o: ['Tiếng dày khi nghe riêng thường quá béo trong cả bài', 'Vì nghe riêng bị nhỏ', 'Vì sai tông', 'Vì tốn máy'], a: 0, e: 'Người nghe chỉ nghe cả bài, không ai nghe solo.' },
    { t: 'mc', q: 'Độ rõ của lời hát nằm chủ yếu ở vùng nào?', o: ['2 đến 6 kHz', '20 đến 60 Hz', '60 đến 250 Hz', 'Trên 16 kHz'], a: 0, e: 'Nhạc cụ quá nhiều ở vùng này sẽ che lời.' },
    { t: 'mc', q: 'Âm sắc là gì?', o: ['Độ to của tiếng', 'Độ dài của nốt', 'Thứ giúp phân biệt hai tiếng cùng độ cao, cùng độ to', 'Tốc độ bài'], a: 2, e: 'Nhờ nó ta nghe ra guitar hay piano.' },
    { t: 'mc', q: 'Chữ A trong ADSR là gì?', o: ['Âm lượng tối đa', 'Attack: thời gian tiếng lên tới đỉnh', 'Autotune', 'Arrangement'], a: 1, e: 'Attack, decay, sustain, release.' },
    { t: 'mc', q: 'Tai người nhạy nhất khoảng nào?', o: ['20 đến 60 Hz', '100 đến 200 Hz', '2 đến 5 kHz', '15 đến 20 kHz'], a: 2, e: 'Phần lớn nhờ cộng hưởng của ống tai.' },
    { t: 'mc', q: 'Chọn tông cho ca sĩ nên dựa vào đâu?', o: ['Nốt cao nhất từng với tới', 'Vùng hát thoải mái', 'Tông bạn dễ đàn', 'Tông của bài mẫu'], a: 1, e: 'Vùng thoải mái gọi là tessitura.' },
    { t: 'mc', q: 'Vì sao pad khó dùng để đánh nhịp nhanh?', o: ['Pad quá trầm', 'Pad không có cao độ', 'Pad chỉ chơi được một nốt', 'Tiếng lên chậm nên chưa kịp rõ đã tắt'], a: 3, e: 'Attack chậm hợp làm nền hơn làm nhịp.' },
  ],
};

export default unit;
