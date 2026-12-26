// Chơi bằng ngón tay, thu MIDI, sửa nốt lệch.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bấm chuột từng ô thì chính xác, nhưng nhiều người nghĩ ra nhạc bằng tay nhanh hơn bằng mắt. Bài này dạy gõ rồi để máy chép lại.',
  src: ['wQuant', 'wLat', 'wMidi', 'liveMidi'],
  tu: [
    { t: 'Bàn phím MIDI', n: 'Bàn phím không tự kêu, chỉ gửi nốt và độ mạnh cho phần mềm.', dung: 'Cắm vào máy, chọn nhạc cụ, bấm thu.', vd: 'Chưa có thì dùng bàn phím máy tính hoặc màn hình cảm ứng làm phím đàn.', loi: 'Mua bàn phím to trước khi làm xong beat đầu tiên.', src: ['wMidi'] },
    { t: 'Độ trễ (latency)', n: 'Khoảng thời gian từ lúc bấm tới lúc nghe tiếng.', dung: 'Giảm bằng cách hạ bộ đệm (buffer) và dùng tai nghe có dây.', vd: 'Trong một nghiên cứu, người nghe thấy khó chịu khi độ trễ quá 15 mili giây.', loi: 'Tưởng mình chơi dở, trong khi tiếng tới tai trễ.', src: ['wLat'] },
    { t: 'Tiếng gõ nhịp (metronome)', n: 'Tiếng tích tắc theo phách để bám vào khi thu.', dung: 'Bật khi thu, tắt khi nghe lại.', vd: 'Tiếng đầu ô nhịp thường cao hơn cho dễ nhận ra.', loi: 'Thu không có tiếng gõ nhịp, sau đó nốt không khớp lưới.', src: ['wQuant'] },
    { t: 'Thu chồng (overdub)', n: 'Thu thêm lên bản đã có mà không xóa.', dung: 'Vòng một gõ kick, vòng hai snare, vòng ba chập.', vd: 'Một người vẫn dựng được cả bộ trống sau ba vòng lặp.', loi: 'Quên bật chế độ này, vòng sau xóa mất vòng trước.', src: ['wQuant'] },
  ],
  lecture: [
    { k: 'h', t: 'Chưa có đàn vẫn chơi được' },
    { k: 'list', items: [
      '**Máy tính**: nhiều phần mềm biến hàng phím chữ thành phím đàn. Trong Ableton Live là phím `M`.',
      '**Điện thoại, máy tính bảng**: GarageBand, BandLab có đàn và trống chạm trên màn hình.',
      '**Pad trống**: ô vuông cao su, mỗi ô một tiếng.',
    ] },
    { k: 'nho', t: 'Bật chế độ khóa gam (scale) nếu phần mềm có. Khi đó phím nào cũng thuộc tông, bấm bừa vẫn thuận tai.' },
    { k: 'h', t: 'Thu một lớp trong năm bước' },
    {
      k: 'list',
      items: [
        'Đặt đoạn lặp 2 hoặc 4 ô nhịp, bật tiếng gõ nhịp.',
        'Nghe một vòng cho quen, chưa chơi.',
        'Bấm thu, chơi. Vòng sau nghe lại cái vừa chơi.',
        'Chơi tiếp, nốt mới **chồng** lên nốt cũ.',
        'Dừng, kéo nốt vào lưới, sửa nốt sai bằng tay.',
      ],
      num: true,
    },
    { k: 'vd', h: 'Dựng trống trong ba vòng', t: [
      'Vòng 1: chỉ gõ kick theo tiếng tích tắc thứ nhất và thứ ba.',
      'Vòng 2: gõ snare ở tiếng thứ hai và thứ tư.',
      'Vòng 3: gõ chập đều, để tay tự mạnh nhẹ. Đây là chỗ chơi tay hơn hẳn bấm chuột.',
    ] },
    { k: 'h', t: 'Kéo vào lưới' },
    { k: 'p', t: 'Bạn chơi hơi sớm hay hơi muộn đều sửa được bằng **quantize**. Nghe thử cùng một nhịp:' },
    {
      k: 'phoi',
      items: [
        { t: 'Đúng lưới', bpm: 84, prog: 'Dm7 G7', swing: 0, voices: [['drum', 'trong-lofi', 'lofi', { vol: 70 }], ['chord', 'dan-dien', 'lofi', { vol: 58, rev: 18 }]] },
        { t: 'Có đung đưa', bpm: 84, prog: 'Dm7 G7', swing: 45, voices: [['drum', 'trong-lofi', 'lofi', { vol: 70 }], ['chord', 'dan-dien', 'lofi', { vol: 58, rev: 18 }]] },
      ],
      note: 'Lệch có chủ ý thì nghe thoải mái. Lệch lung tung thì phải sửa.',
    },
    {
      k: 'hoi',
      q: 'Bạn chơi trống tay, nghe khá hay nhưng vài tiếng hơi lệch. Nên làm gì?',
      o: ['Xóa hết thu lại từ đầu', 'Tăng BPM', 'Quantize một phần, ví dụ 60%', 'Thêm vang'],
      a: 2,
      e: 'Kéo một phần đưa nốt gần lưới mà vẫn giữ chút tay người.',
    },
    { k: 'lam', h: 'Bài tập mười phút', steps: [
      'Tạo dự án mới, 90 BPM, đoạn lặp 2 ô nhịp.',
      'Thu trống trong ba vòng như ví dụ trên.',
      'Thêm hợp âm, mỗi ô nhịp giữ một hợp âm.',
      'Mở bảng nốt xem máy đã chép những gì.',
      'Quantize 50% rồi 100%, nghe hai bản, giữ bản bạn thích.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Khi thu bị trễ' },
      { k: 'list', items: [
        '**Tai nghe Bluetooth** thường phát chậm hơn tay bấm. Đổi sang tai nghe có dây hoặc loa máy khi thu.',
        '**Bộ đệm (buffer)** cao thì máy chạy êm nhưng trễ. Hạ xuống khi thu, nâng lên khi mix.',
        'Vẫn lệch đều một khoảng thì chọn hết nốt vừa thu, dời cả nhóm sớm lên.',
      ] },
      { k: 'h', t: 'Câu khó thì giảm tốc độ' },
      { k: 'p', t: 'Hạ BPM xuống 60, thu, rồi trả lại 90. Nốt MIDI giữ nguyên chỗ trên lưới nên không bị méo.' },
      { k: 'h', t: 'Hát rồi để máy chép' },
      { k: 'p', t: 'Vài phần mềm đổi tiếng thu thành nốt. Ableton Live có lệnh Convert Melody to New MIDI Track: hát hoặc huýt sáo một câu, máy chép thành nốt để bạn sửa. Tiếng thu càng rõ từng nốt và càng ít tiếng lẫn thì chép càng đúng.' },
    ] },
  ],
  nho: [
    'Bàn phím MIDI chỉ gửi nốt, phần mềm mới phát tiếng.',
    'Thu chồng từng lớp: kick, snare, chập.',
    'Nốt lệch thì quantize, có thể kéo một phần.',
    'Thu bằng tai nghe có dây, hạ buffer để bớt trễ.',
    'Câu khó thì hạ BPM, thu xong trả lại.',
  ],
  hoiDap: [
    { q: 'Có cần mua bàn phím MIDI không?', b: [
      { k: 'p', t: 'Không bắt buộc. Làm xong vài beat bằng chuột rồi hãy tính. Khi mua, loại 25 phím nhỏ gọn là đủ để chơi bass, giai điệu và hợp âm đơn giản.' },
    ] },
  ],
  notes: [
    { h: 'Tai nghe có dây', tag: 'Khi thu', p: 'Bluetooth thường trễ, bấm theo dễ lệch.' },
    { h: 'Ba vòng, một bộ trống', tag: 'Thu chồng', p: 'Mỗi vòng một tiếng.' },
    { h: 'Hạ BPM', tag: 'Câu khó', p: 'Thu chậm, trả lại tốc độ sau.' },
  ],
  ex: [
    { t: 'mc', q: 'Vì sao không nên dùng tai nghe Bluetooth khi ghi?', o: ['Tiếng tới tai bị trễ nên bấm lệch', 'Tiếng nhỏ', 'Không nghe được bass', 'Làm hỏng bài'], a: 0, e: 'Dùng tai nghe có dây hoặc loa máy.' },
    { t: 'mc', q: 'Câu nhạc khó chơi kịp thì làm gì?', o: ['Hạ BPM, ghi xong trả lại', 'Bỏ luôn', 'Tăng BPM', 'Đổi sang trống'], a: 0, e: 'Nốt giữ nguyên vị trí trên lưới.' },
    { t: 'mc', q: 'Bàn phím MIDI gửi gì cho phần mềm?', o: ['File WAV', 'Tiếng đàn đã thu', 'Nốt và độ mạnh', 'Lời bài hát'], a: 2, e: 'Tiếng do nhạc cụ trong phần mềm phát ra.' },
    { t: 'mc', q: 'Thu chồng (overdub) là gì?', o: ['Thu lại từ đầu', 'Thu hai người cùng lúc', 'Thu thêm lên bản đã có mà không xóa', 'Thu xong tự xuất file'], a: 2, e: 'Nhờ vậy một người dựng được cả bộ trống.' },
    { t: 'mc', q: 'Độ trễ (latency) là gì?', o: ['Tốc độ của bài', 'Độ dài của nốt', 'Khoảng nghỉ giữa hai bài', 'Khoảng thời gian từ lúc bấm tới lúc nghe tiếng'], a: 3, e: 'Trễ lớn thì khó chơi đúng nhịp.' },
    { t: 'mc', q: 'Muốn giảm độ trễ khi thu thì chỉnh gì?', o: ['Tăng bộ đệm', 'Tăng âm lượng', 'Đổi tông', 'Hạ bộ đệm (buffer)'], a: 3, e: 'Buffer nhỏ thì tiếng ra nhanh hơn, máy phải làm việc nhiều hơn.' },
    { t: 'mc', q: 'Vì sao nên bật tiếng gõ nhịp khi thu?', o: ['Để nốt khớp lưới, dễ sửa về sau', 'Để tiếng to hơn', 'Để file nhẹ hơn', 'Vì phần mềm bắt buộc'], a: 0, e: 'Có mốc phách thì cắt, lặp, thêm trống đều dễ.' },
    { t: 'mc', q: 'Khóa gam (scale) giúp gì khi chơi tay?', o: ['Phím nào bấm cũng thuộc tông', 'Tự viết giai điệu hộ', 'Tăng tốc độ', 'Bỏ tiếng ồn'], a: 0, e: 'Bấm bừa cũng ít chỏi.' },
    { t: 'mc', q: 'Hạ BPM để thu nốt MIDI rồi trả lại, tiếng có bị méo không?', o: ['Không, vì chỉ có nốt', 'Có, tiếng trầm xuống', 'Có, tiếng vỡ', 'Tùy tai nghe'], a: 0, e: 'MIDI không chứa âm thanh nên không bị kéo giãn.' },
    { t: 'mc', q: 'Trong ba vòng dựng trống, vòng đầu nên gõ gì?', o: ['Crash', 'Câu dồn', 'Kick', 'Ghost note'], a: 2, e: 'Kick cho cái khung, các tiếng khác bám vào.' },
  ],
};

export default unit;
