// Bảy tên nốt, chữ cái và vị trí trên phím đàn.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bảy cái tên là đủ gọi mọi nốt trên đàn. Học xong bài này, nhìn phím đàn nào bạn cũng biết nó là nốt gì.',
  src: ['wSol', 'wOct', 'wStaff', 'hac'],
  tu: [
    { t: 'Quãng tám (octave)', n: 'Khoảng cách giữa hai nốt cùng tên kế nhau. Nốt trên rung nhanh gấp đôi nốt dưới.', dung: 'Nói “hát cao hơn một quãng tám” là hát cùng tên nốt, lên một tầng.', vd: 'La 440 Hz và La 880 Hz cách nhau một quãng tám.', loi: 'Đếm quãng tám là 8 nửa cung. Thật ra là 12 nửa cung, “tám” là đếm tên nốt: Đô Rê Mi Fa Sol La Si Đô.', src: ['wOct'] },
    { t: 'Đô giữa (middle C, C4)', n: 'Nốt Đô nằm gần giữa đàn piano. Trên bản nhạc piano, nó nằm giữa hai khuông.', dung: 'Dùng làm mốc khi tìm nốt trên đàn và khi đọc bản nhạc.', vd: 'Trên bản nhạc piano, Đô giữa có một dòng kẻ phụ riêng, ngay dưới khuông trên hoặc ngay trên khuông dưới.', loi: 'Tưởng số 4 là tên chung cho mọi phần mềm. Ableton Live ghi đúng phím đó là C3.', src: ['wStaff', 'abMidi'] },
    { t: 'Xướng âm (solfège)', n: 'Hát giai điệu bằng tên nốt Đô Rê Mi thay cho lời.', dung: 'Tập hát một giai điệu mới: đọc tên nốt trước, ghép lời sau.', vd: 'Cách này có từ thời Guido xứ Arezzo, lấy âm đầu các câu của bài thánh ca “Ut queant laxis” làm tên nốt.', loi: 'Đọc tên nốt mà không hát đúng độ cao. Như vậy chỉ là đọc chữ.', src: ['wSol'] },
  ],
  lecture: [
    { k: 'h', t: 'Chỉ có bảy tên' },
    { k: 'p', t: 'Âm nhạc có rất nhiều độ cao, nhưng chỉ cần **7 tên** để gọi: **Đô, Rê, Mi, Fa, Sol, La, Si**. Đọc theo thứ tự này là đi từ thấp lên cao. Hết Si thì quay lại Đô, nhưng là một Đô cao hơn.' },
    { k: 'nghe', items: [
      { t: 'Đi lên: Đô Rê Mi Fa Sol La Si Đô', seq: [60, 62, 64, 65, 67, 69, 71, 72], gap: 0.45 },
      { t: 'Đi xuống: Đô Si La Sol Fa Mi Rê Đô', seq: [72, 71, 69, 67, 65, 64, 62, 60], gap: 0.45 },
    ] },
    { k: 'vd', h: 'Dễ hình dung', t: ['Giống bảy ngày trong tuần: hết Chủ nhật lại tới thứ Hai, vẫn tên cũ nhưng sang tuần mới.'] },
    { k: 'h', t: 'Tên bằng chữ cái' },
    { k: 'p', t: 'Trong hợp âm, phần mềm làm nhạc và nhiều app karaoke, bảy nốt được viết bằng chữ cái. Bạn cần thuộc cả hai cách gọi.' },
    { k: 'bang', head: ['Tên', 'Chữ cái'], rows: [['Đô', 'C'], ['Rê', 'D'], ['Mi', 'E'], ['Fa', 'F'], ['Sol', 'G'], ['La', 'A'], ['Si', 'B']] },
    { k: 'nho', t: 'Bảng chữ cái bắt đầu từ **La = A**. Đếm tiếp: A La, B Si, C Đô, D Rê, E Mi, F Fa, G Sol. Fa và F cùng chữ đầu nên dễ nhớ nhất.' },
    { k: 'nho', kind: 'luu-y', t: 'Si là **B**, không phải S. Trong vài sách kiểu Đức, Si lại viết là H còn B là Si giáng. Môn này và hầu hết trang hợp âm tiếng Việt dùng B là Si.' },
    { k: 'h', t: 'Tìm nốt trên đàn' },
    { k: 'p', t: 'Bảy nốt nằm trên các **phím trắng**. Phím đen xếp thành nhóm 2 phím và nhóm 3 phím xen kẽ, đây là cột mốc để bạn tìm nốt:' },
    { k: 'list', items: [
      '**Đô**: phím trắng ngay bên trái nhóm **2** phím đen.',
      '**Fa**: phím trắng ngay bên trái nhóm **3** phím đen.',
      'Từ hai mốc này, đếm sang phải là ra các nốt còn lại.',
    ] },
    {
      k: 'dan',
      from: 60,
      to: 83,
      hl: [60, 72, 65, 77],
      note: 'Các phím sáng là Đô và Fa, lặp lại ở hai chỗ. Bấm thử, nhìn nhóm phím đen bên phải nó.',
    },
    { k: 'h', t: 'Quãng tám và con số sau tên nốt' },
    { k: 'p', t: 'Khoảng cách từ một nốt tới nốt cùng tên kế tiếp là một **quãng tám**. Nốt trên rung nhanh gấp đúng **2 lần** nốt dưới, nên hai nốt nghe rất hợp, gần như một.' },
    { k: 'p', t: 'Để biết đang nói Đô nào, người ta thêm số sau chữ cái: **C4** là Đô giữa đàn piano, **C5** cao hơn một quãng tám, **C3** thấp hơn một quãng tám. Số đổi tại nốt Đô: sau B4 là C5.' },
    {
      k: 'nghe',
      items: [{ t: 'C3', seq: [48] }, { t: 'C4', seq: [60] }, { t: 'C5', seq: [72] }, { t: 'C4 và C5 cùng lúc', seq: [[60, 72]] }],
      note: 'Ba nốt cùng tên Đô. Nghe hai nốt chồng lên nhau hòa vào một.',
    },
    { k: 'vd', h: 'Dễ hình dung', t: ['Khi nam và nữ cùng hát một câu, thường hai người đang hát cách nhau một quãng tám mà vẫn nghe là cùng giai điệu.'] },
    {
      k: 'hoi',
      q: 'Phím trắng ngay bên trái nhóm hai phím đen là nốt gì?',
      o: ['Đô', 'Fa', 'Rê', 'Si'],
      a: 0,
      e: 'Trái nhóm 2 phím đen là Đô, trái nhóm 3 phím đen là Fa.',
    },
    { k: 'lam', h: 'Làm thử', steps: ['Che màn hình lại, đọc xuôi rồi đọc ngược bảy tên nốt.', 'Đọc ngược trôi chảy thì sau này đọc khuông nhạc nhanh hơn nhiều.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Đô cố định và Đô di động' },
      { k: 'p', t: 'Có hai cách hát tên nốt, và người học hay rối vì gặp cả hai:' },
      {
        k: 'bang',
        head: ['Cách', 'Đô là nốt nào?', 'Hợp để'],
        rows: [
          ['**Đô cố định**', 'Luôn là C', 'Đọc bản nhạc, chơi đàn. Cách dạy quen thuộc ở Việt Nam'],
          ['**Đô di động**', 'Là nốt đầu gam trưởng của bài', 'Nghe ra vai trò của nốt, đổi tông dễ'],
        ],
      },
      { k: 'vd', h: 'Cùng nốt G, bài ở giọng Sol trưởng', t: ['Đô cố định: hát “Sol”.', 'Đô di động: hát “Đô”, vì G là nhà của bài.'] },
      { k: 'nho', kind: 'luu-y', t: 'Môn này dùng **Đô cố định**: Đô luôn là C.' },
      { k: 'h', t: 'Đô giữa trong phần mềm' },
      { k: 'p', t: 'Máy tính không nhớ tên nốt mà nhớ **số MIDI**: Đô giữa là 60, mỗi nửa cung thêm 1. Phần lớn sách gọi phím 60 là **C4**, còn Ableton Live ghi là **C3**. Tải một đoạn MIDI mà thấy lệch đúng một quãng tám thì thường là vì chuyện này.' },
      { k: 'h', t: 'Thử với hai bài đã thuộc' },
      {
        k: 'khuong',
        items: [
          { t: 'Kìa con bướm vàng', s: { v: 'C4=Kìa D4=con E4=bướm C4=vàng | C4=kìa D4=con E4=bướm C4=vàng |', time: '4/4', names: false } },
          { t: 'Chúc mừng sinh nhật, giọng Fa', s: { v: 'C4:8 C4:8 | D4 C4 F4 | E4:2 |', time: '3/4', names: true } },
        ],
        note: 'Bấm nghe, rồi hát lại bằng tên nốt.',
      },
    ] },
  ],
  nho: [
    'Quãng tám: cùng tên, tần số gấp đôi.',
    'C4 là Đô giữa. Số đổi tại nốt Đô: B4 rồi tới C5.',
    'B là Si (kiểu Đức viết Si là H).',
  ],
  hoiDap: [
    { q: 'Viết “Sol” hay “Sol”?', b: [{ k: 'p', t: 'Cả hai đều chỉ nốt G. Tài liệu tiếng Việt viết cả “Sol” lẫn “Sol”. Môn này dùng “Sol” cho thống nhất.' }] },
  ],
  notes: [
    { h: 'A là La', tag: 'Cách nhớ', p: 'Đếm từ La: A La, B Si, C Đô, D Rê, E Mi, F Fa, G Sol.' },
    { h: 'Tìm Đô trên đàn', tag: 'Cách làm', p: 'Phím trắng ngay bên trái nhóm hai phím đen.' },
    { h: 'B là Si', tag: 'Hay nhầm', p: 'Sách kiểu Đức viết Si là H, còn B là Si giáng.' },
  ],
  ex: [
    { t: 'mc', q: 'Nốt Sol viết bằng chữ cái nào?', o: ['G', 'S', 'F', 'A'], a: 0, e: 'La là A, lùi một chữ là G, tức Sol.' },
    { t: 'mc', q: 'Chữ cái B là nốt nào?', o: ['Si', 'La', 'Đô', 'Rê'], a: 0, e: 'A La, B Si, C Đô.' },
    { t: 'dan', q: 'Bấm nốt Fa trên đàn.', from: 60, to: 71, a: [5], e: 'Fa là phím trắng ngay bên trái nhóm 3 phím đen.' },
    { t: 'dan', q: 'Bấm nốt La trên đàn.', from: 60, to: 71, a: [9], e: 'Từ Fa đếm lên: Fa, Sol, La.' },
    { t: 'mc', q: 'Nốt nào đứng ngay trên Si?', o: ['Đô', 'La', 'Rê', 'Không còn nốt nào'], a: 0, e: 'Hết Si thì quay lại Đô, cao hơn một quãng tám.' },
    { t: 'mc', q: 'C5 so với C4 thì thế nào?', o: ['Cao hơn một quãng tám', 'Thấp hơn một quãng tám', 'Cao hơn năm quãng tám', 'Là hai nốt khác tên'], a: 0, e: 'Cùng tên Đô, số lớn hơn một là cao hơn một quãng tám.' },
    { t: 'mc', q: 'Nghe hai nốt. Chúng có cùng tên không?', o: ['Cùng tên, cách một quãng tám', 'Khác tên'], a: 0, e: 'Đó là La 3 và La 4: nghe “giống nhau”, một thấp một cao.', play: [57, 69], gap: 0.8 },
    { t: 'mc', q: 'Đô♯ (C♯) và Rê♭ (D♭) là gì của nhau?', o: ['Cùng một phím, chỉ khác cách gọi (trùng âm)', 'Cách nhau một cung', 'Cách nhau một quãng tám', 'Hai phím trắng cạnh nhau'], a: 0, e: 'Đây là nốt trùng âm (enharmonic).' },
    { t: 'mc', q: 'Ableton gọi Đô giữa (MIDI 60) là gì?', o: ['C3', 'C4', 'C5', 'C2'], a: 0, e: 'Ableton gọi là C3, còn chuẩn khoa học gọi là C4. Nhìn số MIDI để khỏi nhầm.' },
    { t: 'dan', q: 'Bấm nốt Rê♭ (cũng là Đô♯).', from: 60, to: 71, a: [1], e: 'Rê♭ = Đô♯: phím đen giữa Đô và Rê.' },
    { t: 'mc', q: 'Theo Đô di động, ở giọng Sol trưởng nốt G được hát là gì?', o: ['Đô', 'Sol', 'Fa', 'La'], a: 0, e: 'Đô di động: chủ âm giọng trưởng luôn hát là Đô.' },
    { t: 'mc', q: 'Sau B4 là nốt nào?', o: ['C4', 'A4', 'C5', 'B5'], a: 2, e: 'Số quãng tám đổi tại nốt Đô.' },
  ],
};

export default unit;
