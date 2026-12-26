// Đưa file của mình vào beat: loop, one-shot, cắt, khớp nhịp, khớp tông.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Tiếng gõ bàn, tiếng búng tay, câu guitar của người bạn. Đưa được chúng vào beat thì beat đó không giống của ai.',
  src: ['wSamp', 'wLoop', 'wStretch', 'freesound', 'looper', 'wLive'],
  tu: [
    { t: 'Lấy mẫu (sampling)', n: 'Dùng lại một phần bản thu trong bản thu mới.', dung: 'Mẫu có thể là nhịp, giai điệu, tiếng nói hay tiếng động.', vd: 'Album “Endtroducing” (1996) của DJ Shadow là album đầu tiên làm hoàn toàn từ các mẫu.', loi: 'Lấy mẫu bài có sẵn mà không xin phép.', src: ['wSamp'] },
    { t: 'Cắt lát (chop)', n: 'Cắt một loop thành nhiều mảnh rồi xếp lại thành nhịp hay giai điệu mới.', dung: 'Gán mỗi mảnh vào một phím để chơi tay.', vd: 'Người làm hip hop cắt các đoạn trống funk cũ theo cách này.', loi: 'Cắt lệch đầu tiếng, nghe lụp bụp.', src: ['wSamp'] },
    { t: 'Kéo giãn (time-stretch)', n: 'Đổi độ dài mà giữ nguyên cao độ.', dung: 'Cho loop khớp BPM của bài.', vd: 'Loop thu ở 100 BPM, bài 90 BPM: kéo dài ra khoảng 11%.', loi: 'Phát chậm kiểu băng từ, tiếng trầm xuống theo.', src: ['wStretch'] },
    { t: 'Đổi cao độ (pitch shift)', n: 'Đổi cao độ mà giữ nguyên độ dài.', dung: 'Cho loop khớp tông của bài.', vd: 'Loop Am, bài Bm: nâng 2 nửa cung.', loi: 'Nâng nhiều quá, giọng thành giọng sóc chuột.', src: ['wStretch'] },
  ],
  lecture: [
    { k: 'h', t: 'Hai loại file, hai cách dùng' },
    {
      k: 'bang',
      head: ['Loại', 'Là gì', 'Dùng thế nào'],
      rows: [
        ['Loop (vòng lặp)', 'Câu nhạc dài vài ô nhịp, phát nối đuôi được', 'Kéo cho khớp nhịp, cho chạy lặp'],
        ['One-shot (một tiếng)', 'Một tiếng ngắn: vỗ tay, búng tay', 'Đặt vào từng ô trên lưới'],
        ['Bản thu dài', 'Đàn hoặc hát từ đầu tới cuối', 'Đặt vào dòng thời gian, bám theo tiếng gõ nhịp'],
      ],
    },
    { k: 'h', t: 'Bước 1: cắt đầu đuôi' },
    { k: 'p', t: 'Phóng to hình sóng. Cắt sát chỗ sóng bật lên. Thừa một chút im lặng ở đầu là cả loop **trễ nhịp**, lỗi hay gặp nhất. Phần đuôi cắt ở chỗ hết ô nhịp.' },
    { k: 'h', t: 'Bước 2: cho khớp nhịp' },
    { k: 'p', t: 'Phần mềm cần biết loop **dài mấy ô nhịp** hoặc BPM gốc. Đếm “1 2 3 4”, mỗi lần hết 4 là một ô. Tên file thường ghi sẵn, ví dụ `guitar_90bpm_Am.wav`.' },
    { k: 'vd', h: 'Tính BPM của một loop', t: ['Loop dài 4 ô nhịp 4/4, tức 16 phách. File dài 9,6 giây.', 'Một phách: 9,6 ÷ 16 = 0,6 giây.', 'BPM: 60 ÷ 0,6 = **100**.'] },
    {
      k: 'bang',
      head: ['Nghe thấy', 'Nghĩa là', 'Sửa'],
      rows: [
        ['Nhanh gấp đôi', 'Khai số ô quá ít', 'Tăng số ô gấp đôi'],
        ['Chậm lề mề', 'Khai số ô quá nhiều', 'Giảm một nửa'],
        ['Khớp lúc đầu rồi lệch dần', 'BPM gốc hơi sai', 'Sửa BPM gốc hoặc cắt lại đuôi'],
        ['Lúc nào cũng trễ một chút', 'Còn im lặng ở đầu', 'Cắt sát vào tiếng đầu tiên'],
        ['Nghe nhòe, lắp', 'Kéo quá xa tốc độ gốc', 'Đổi BPM bài về gần tốc độ gốc'],
      ],
    },
    { k: 'h', t: 'Bước 3: cho khớp tông' },
    { k: 'p', t: 'Trống và tiếng gõ thì không cần. Câu đàn, câu hát có tông riêng. Hai cách: đổi tông của **beat** theo file, giữ được tiếng file đẹp nhất; hoặc đổi cao độ của **file**, lệch ít nửa cung thì ổn.' },
    {
      k: 'hoi',
      q: 'Loop ghi 8 ô nhịp 4/4, dài đúng 16 giây. BPM là bao nhiêu?',
      o: ['60', '120', '90', '240'],
      a: 1,
      e: '32 phách trong 16 giây, mỗi phách 0,5 giây: 60 ÷ 0,5 = 120.',
    },
    { k: 'lam', h: 'Bộ trống tự thu', steps: [
      'Thu bằng điện thoại: gõ bàn (kick), búng tay hoặc vỗ tay (snare), lắc chùm chìa khóa (chập).',
      'Đưa vào phần mềm, cắt từng tiếng, bỏ im lặng ở đầu.',
      'Đặt theo mẫu khung xương: 1 và 9, 5 và 13, chập cách một ô.',
      'Chồng tiếng vỗ tay của bạn lên snare có sẵn.',
      'So với bộ trống mặc định, ghi lại tiếng nào của bạn nên giữ.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Chừa chỗ cho loop' },
      { k: 'p', t: 'Loop tải về thường đã đầy. Có loop trống thì giảm trống tự gõ, chỉ giữ kick. Có loop guitar thì tắt piano. Cùng tông mà vẫn chỏi thì thường do **hợp âm khác nhau**: đổi hợp âm của bạn theo loop, hoặc để loop làm phần hợp âm luôn.' },
      { k: 'h', t: 'Kéo bao xa thì hỏng?' },
      { k: 'p', t: 'Kéo càng xa tốc độ gốc càng dễ nghe nhòe, nhất là trống và giọng. Trong khoảng 10% thường khó nhận ra (gợi ý do bài tự tổng hợp). Trống thì cắt lát từng tiếng rồi đặt lại lên lưới sẽ sạch hơn kéo giãn.' },
      { k: 'h', t: 'Bản thu nhanh chậm tự do' },
      { k: 'p', t: 'Đàn theo cảm xúc thì không có một BPM đúng. Hoặc thu lại với tiếng gõ nhịp, hoặc để BPM của bài đi theo bản thu bằng cách đặt mốc từng ô nhịp.' },
      { k: 'h', t: 'Giữ file an toàn' },
      { k: 'list', items: [
        'Chép file gốc vào thư mục dự án, đừng để rải rác ở mục tải về.',
        'Lưu kèm ảnh chụp giấy phép.',
        'File MIDI không chứa âm thanh, nên xuất MIDI thì tiếng tự thu không đi theo.',
      ] },
      { k: 'h', t: 'Không dùng' },
      { k: 'p', t: 'Đoạn cắt từ bài hát có sẵn, bản karaoke, nhạc phim, tiếng tách bằng AI từ bài của người khác, khi chưa có phép. Bài Bản quyền nói kỹ.' },
    ] },
  ],
  nho: [
    'Loop thì khớp nhịp, one-shot thì đặt từng ô.',
    'Cắt **sát chỗ sóng bật lên**, không thì cả loop trễ.',
    'BPM = số phách × 60 ÷ số giây.',
    'Tông lệch: ưu tiên đổi tông của beat theo file.',
    'Tiếng tự thu an toàn nhất về bản quyền.',
  ],
  hoiDap: [
    { q: 'Loop khớp BPM rồi mà vẫn nghe lệch với trống?', b: [
      { k: 'p', t: 'Xem ba thứ: đầu file còn im lặng, loop có swing mà trống bạn thì không, hoặc trong loop đã có trống sẵn nên hai bộ trống đá nhau.' },
    ] },
  ],
  notes: [
    { h: 'Cắt sát đầu', tag: 'Lỗi số một', p: 'Im lặng ở đầu làm cả vòng trễ.' },
    { h: 'Số phách × 60 ÷ giây', tag: 'Tính BPM', p: '16 phách trong 9,6 giây là 100.' },
    { h: 'Tự thu', tag: 'Chất riêng', p: 'Không ai có tiếng vỗ tay của bạn.' },
  ],
  ex: [
    { t: 'mc', q: 'Tiếng búng tay dài nửa giây thì dùng cách nào?', o: ['Đặt từng tiếng', 'Lặp theo nhịp', 'Dò tốc độ', 'Đổi tông cả bài'], a: 0, e: 'Một tiếng ngắn thì đặt lên bảng nốt, muốn kêu ở đâu thì chạm ở đó.' },
    { t: 'mc', q: 'Vòng lặp lúc nào cũng trễ hơn trống một chút là vì sao?', o: ['Đầu file còn im lặng', 'File quá to', 'Beat sai tông', 'File là WAV'], a: 0, e: 'Kéo Bắt đầu từ vào sát chỗ sóng bật lên.' },
    { t: 'mc', q: 'File ghi giấy phép Attribution NonCommercial thì sao?', o: ['Phải ghi tên tác giả và không được kiếm tiền', 'Dùng thoải mái', 'Chỉ cần trả tiền một lần', 'Không được nghe'], a: 0, e: 'NonCommercial nghĩa là không dùng để kiếm tiền.' },
    { t: 'mc', q: 'Kéo giãn (time-stretch) làm gì?', o: ['Đổi cao độ, giữ độ dài', 'Đổi độ dài, giữ cao độ', 'Đổi cả hai', 'Chỉ tăng âm lượng'], a: 1, e: 'Pitch shift thì ngược lại.' },
    { t: 'mc', q: 'Loop 4 ô 4/4 dài 9,6 giây. BPM?', o: ['100', '80', '120', '96'], a: 0, e: '16 phách × 60 ÷ 9,6 = 100.' },
    { t: 'mc', q: 'Cắt loop thành mảnh rồi xếp lại gọi là gì?', o: ['Fade', 'Pan', 'Chop', 'Master'], a: 2, e: 'Kỹ thuật quen thuộc của hip hop.' },
    { t: 'mc', q: 'Loop Am, bài đang ở Bm. Nâng loop bao nhiêu nửa cung?', o: ['1', '2', '3', '5'], a: 1, e: 'La lên Si là một cung, tức 2 nửa cung.' },
    { t: 'mc', q: 'Loại tiếng nào thường không cần chỉnh theo tông?', o: ['Câu guitar', 'Câu hát', 'Đường bass', 'Tiếng gõ, vỗ tay'], a: 3, e: 'Chúng không có cao độ rõ. Riêng 808 thì phải chỉnh.' },
    { t: 'mc', q: 'Vòng lặp khớp lúc đầu rồi lệch dần là do đâu?', o: ['Âm lượng nhỏ', 'Thiếu vang', 'Sai tông', 'BPM gốc hơi sai'], a: 3, e: 'Sai một chút mỗi ô, cộng dồn lại thành lệch rõ.' },
    { t: 'mc', q: 'Vì sao nên chép file mẫu vào thư mục dự án?', o: ['Để tăng chất lượng', 'Để mở lại không bị thiếu tiếng', 'Để tránh trễ', 'Vì luật bắt buộc'], a: 1, e: 'File ở mục tải về rất dễ bị xóa.' },
  ],
};

export default unit;
