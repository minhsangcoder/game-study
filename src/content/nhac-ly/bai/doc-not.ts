// Đọc nốt nhanh bằng nốt mốc và khoảng cách.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Biết tên nốt rồi mà nhìn bản nhạc vẫn chậm là chuyện thường. Người đọc nhanh không đếm từng dòng, họ nhìn mốc và nhìn khoảng cách.',
  src: ['wAcc', 'wStaff', 'wKey', 'omt'],
  tu: [
    { t: 'Dấu hóa bất thường', n: 'Dấu ♯ ♭ ♮ gặp giữa bài, đặt ngay trước nốt.', dung: 'Có hiệu lực cho các nốt cùng vị trí trên khuông tới hết ô nhịp.', vd: 'Fa♯ ghi dấu một lần, nốt Fa cùng dòng ngay sau đó vẫn là Fa♯. Sang ô mới thì hết.', loi: 'Quên dấu ở nốt thứ hai trong cùng ô, hoặc giữ dấu sang ô sau.', src: ['wAcc'] },
    { t: 'Vạch nhịp (bar line)', n: 'Vạch đứng ngăn các ô nhịp.', dung: 'Khi đọc nốt, vạch nhịp là chỗ dấu hóa bất thường hết hiệu lực.', vd: 'Ngoại lệ: nốt có dấu nối qua vạch thì vẫn giữ dấu hóa cho nốt được nối.', loi: 'Nghĩ vạch nhịp là chỗ phải ngừng. Nhạc đi qua bình thường.', src: ['wBar', 'wAcc'] },
    { t: 'Hóa biểu (key signature)', n: 'Nhóm dấu thăng hoặc giáng ngay sau khóa nhạc, có hiệu lực cho cả bài.', dung: 'Nhìn hóa biểu trước khi đọc nốt đầu tiên.', vd: 'Một dấu thăng ở đầu khuông: mọi nốt Fa trong bài là Fa♯.', loi: 'Chỉ áp dụng cho đúng dòng có ghi dấu. Thật ra nốt Fa ở quãng tám nào cũng thăng.', src: ['wKey'] },
  ],
  lecture: [
    { k: 'h', t: 'Cách 1: dùng nốt mốc' },
    { k: 'p', t: 'Người mới hay đếm từ dòng 1 lên mỗi khi gặp một nốt, nên đọc rất chậm. Thay vào đó, hãy thuộc lòng **ba nốt mốc**, nhìn là biết ngay. Nốt khác thì đếm từ mốc gần nhất, nhiều nhất hai, ba bước.' },
    { k: 'khuong', items: [
      { t: 'Ba mốc của khóa Sol', s: { v: 'C4=Đô_giữa G4=Sol C5=Đô_cao', heads: true } },
      { t: 'Ba mốc của khóa Fa', s: { v: 'C3=Đô_thấp F3=Fa C4=Đô_giữa', clef: 'fa', heads: true } },
    ] },
    { k: 'h', t: 'Cách 2: nhìn khoảng cách' },
    { k: 'p', t: 'Khi đã biết nốt đầu tiên, đừng đọc lại từng nốt từ đầu. Hãy nhìn nốt sau **so với nốt trước**:' },
    { k: 'list', items: [
      '**Dòng sang khe kế bên** (hoặc ngược lại): lên hoặc xuống 1 tên nốt.',
      '**Dòng sang dòng kế bên**, khe sang khe kế bên: nhảy qua 1 tên nốt.',
      '**Đứng yên**: hát lại nốt cũ.',
    ] },
    { k: 'khuong', items: [
      { t: 'Đi liền bậc', s: { v: 'G4 A4 B4 A4 G4', heads: true, names: true } },
      { t: 'Nhảy dòng sang dòng', s: { v: 'E4 G4 B4 G4 E4', heads: true, names: true } },
    ] },
    { k: 'h', t: 'Dấu hóa trên khuông' },
    { k: 'p', t: 'Dấu ♯, ♭, ♮ đặt **ngay trước** nốt, cùng độ cao với nốt đó. Dấu gặp giữa bài như vậy gọi là **dấu hóa bất thường**, theo hai quy tắc:' },
    { k: 'list', items: [
      'Có hiệu lực cho mọi nốt **cùng dòng hoặc cùng khe** đứng sau nó, tới **hết ô nhịp** (phần giữa hai vạch dọc là một ô nhịp, học kỹ ở chương Nhịp).',
      'Muốn hủy sớm thì dùng dấu hoàn ♮.',
    ] },
    {
      k: 'khuong',
      items: [{ t: 'Nghe', s: { v: 'F#4=Fa♯ G4=Sol F#4=vẫn_Fa♯ | F4=Fa G4=Sol F#4=Fa♯ F4=Fa |', heads: true } }],
      note: 'Ô đầu: dấu thăng chỉ ghi một lần nhưng Fa thứ hai vẫn là Fa♯. Sang ô mới thì hết hiệu lực. Cuối ô hai có dấu hoàn để về Fa.',
    },
    { k: 'nho', kind: 'luu-y', t: 'Dấu đứng ở **đầu khuông**, ngay sau khóa nhạc, thì khác: nó có hiệu lực cho cả bài. Đó là hóa biểu, bạn sẽ học ở chương Gam.' },
    { k: 'nho', t: 'Đọc to tên nốt mỗi ngày một ít, đều đặn, dễ nhớ hơn dồn vào một buổi rồi nghỉ cả tuần.' },
    { k: 'h', t: 'Luyện đọc' },
    { k: 'p', t: 'Bấm tên của nốt đang hiện. Mục tiêu đầu tiên: đúng 10 nốt liên tiếp ở khóa Sol.' },
    { k: 'doc-not', clefs: ['sol', 'fa', 'alto', 'tenor'] },
    {
      k: 'hoi',
      q: 'Nốt đầu là Sol ở dòng 2, nốt sau nằm ở dòng 3. Đó là nốt gì?',
      o: ['La', 'Si', 'Đô', 'Fa'],
      a: 1,
      e: 'Dòng sang dòng kế bên thì nhảy qua một tên: bỏ La, ra Si.',
    },
    { k: 'lam', h: 'Làm thử', steps: [
      'Khi đã đúng 10 nốt liên tiếp, tự đặt đồng hồ một phút xem đọc được bao nhiêu nốt.',
      'Ghi lại con số đó, tuần sau đo lại để thấy mình nhanh lên bao nhiêu.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Đọc theo cụm, không đọc từng nốt' },
      { k: 'p', t: 'Mắt đọc chữ theo từ chứ không theo từng chữ cái. Đọc nhạc cũng vậy: nhìn hình dạng của ba, bốn nốt rồi gọi tên cả cụm.' },
      {
        k: 'khuong',
        items: [
          { t: 'Đi liền bậc', s: { v: 'E4 F4 G4 A4', heads: true } },
          { t: 'Nhảy đều quãng 3', s: { v: 'C4 E4 G4 B4', heads: true } },
          { t: 'Đi rồi quay lại', s: { v: 'G4 A4 B4 A4 G4', heads: true } },
        ],
        note: 'Che tên nốt lại: chỉ cần biết nốt đầu, phần sau là hình dạng.',
      },
      { k: 'h', t: 'Bài tập một phút' },
      {
        k: 'list',
        items: [
          'Chọn một bản nhạc dễ, nhìn hóa biểu và nốt đầu tiên.',
          'Bấm giờ một phút, đọc to tên nốt, không dừng lại sửa.',
          'Đếm số nốt đọc được, trừ số nốt sai, ghi vào sổ.',
          'Hôm sau làm lại với **bản khác**, để không học thuộc lòng bài cũ.',
        ],
        num: true,
      },
      { k: 'nho', kind: 'luu-y', t: 'Số nốt mỗi phút chỉ để so với chính bạn hôm trước. Không có con số chuẩn nào phải đạt.' },
    ] },
  ],
  nho: [
    'Nốt mốc khóa Sol: C4, G4, C5. Khóa Fa: C3, F3, C4. Nốt khác đếm từ mốc gần nhất.',
    'Dòng sang khe là 1 bậc, dòng sang dòng là 2 bậc.',
    'Dấu hóa bất thường: hiệu lực cho đúng dòng hoặc khe đó, tới hết ô nhịp.',
  ],
  notes: [
    { h: 'Ba nốt mốc', tag: 'Cách làm', p: 'Khóa Sol: Đô 4, Sol 4, Đô 5. Khóa Fa: Đô 3, Fa 3, Đô 4.' },
    { h: 'Dòng sang khe là một bậc', tag: 'Mẹo', p: 'Dòng sang dòng là nhảy qua một tên.' },
    { h: 'Dấu hóa hết ở vạch nhịp', tag: 'Quy tắc', p: 'Dấu giữa bài chỉ có hiệu lực tới hết ô.' },
  ],
  ex: [
    { t: 'mc', q: 'Hai nốt này cách nhau mấy tên nốt?', o: ['Nhảy qua 1 tên (Sol lên Si)', 'Liền nhau (Sol lên La)', 'Cùng một nốt', 'Nhảy qua 3 tên'], a: 0, e: 'Dòng 2 sang dòng 3 là Sol sang Si, bỏ qua La.', score: { v: 'G4 B4', heads: true } },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Đô', 'Si', 'Rê', 'La'], a: 0, e: 'Khe 3 khóa Sol là Đô 5, một trong ba nốt mốc.', score: { v: 'C5', heads: true } },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Sol', 'La', 'Mi', 'Si'], a: 0, e: 'Khe 4 khóa Fa: La, Đô, Mi, Sol.', score: { v: 'G3', clef: 'fa', heads: true } },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Si♭', 'Si', 'La♭', 'Đô♭'], a: 0, e: 'Dòng 3 là Si, dấu giáng đứng trước nên là Si♭.', score: { v: 'Bb4', heads: true } },
    { t: 'mc', q: 'Trong một ô nhịp, nốt Fa đầu có dấu ♯. Nốt Fa thứ hai ở cùng dòng, không ghi dấu. Hát nốt gì?', o: ['Fa♯', 'Fa', 'Fa♭', 'Sol♯'], a: 0, e: 'Dấu hóa còn hiệu lực tới hết ô nhịp.' },
    { t: 'mc', q: 'Đọc ba nốt này.', o: ['Mi Fa Sol', 'Fa Sol La', 'Rê Mi Fa', 'Mi Sol Si'], a: 0, e: 'Bắt đầu từ dòng 1 là Mi, rồi đi liền bậc lên.', score: { v: 'E4 F4 G4', heads: true } },
    { t: 'mc', q: 'Đọc ba nốt này.', o: ['Đô Mi Sol', 'Rê Fa La', 'Đô Rê Mi', 'Mi Sol Si'], a: 0, e: 'Đô giữa, rồi dòng 1 là Mi, dòng 2 là Sol.', score: { v: 'C4 E4 G4', heads: true } },
    { t: 'mc', q: 'Dấu ♯ ở đầu khuông, ngay sau khóa nhạc, có hiệu lực tới đâu?', o: ['Hết ô nhịp đầu', 'Hết cả bài', 'Chỉ nốt đầu tiên', 'Hết dòng nhạc'], a: 1, e: 'Đó là hóa biểu. Dấu gặp giữa bài mới hết ở vạch nhịp.' },
    { t: 'mc', q: 'Đọc ba nốt này.', o: ['Fa Sol La', 'Mi Sol Si', 'La Si Đô', 'Sol La Si'], a: 3, e: 'Bắt đầu ở dòng 2 (Sol), rồi đi liền từng bậc.', score: { v: 'G4 A4 B4', heads: true } },
    { t: 'mc', q: 'Đọc ba nốt này.', o: ['Mi Sol Si', 'Fa Sol La', 'La Đô Mi', 'Fa La Đô'], a: 3, e: 'Ba khe liền nhau từ khe 1: Fa La Đô.', score: { v: 'F4 A4 C5', heads: true } },
    { t: 'mc', q: 'Cách đọc nào nhanh hơn khi đã biết nốt đầu?', o: ['Đếm lại từ dòng 1 cho từng nốt', 'Viết tên nốt dưới mọi nốt', 'Nhìn nốt sau cách nốt trước mấy bậc', 'Chỉ nhìn đuôi nốt'], a: 2, e: 'Đa số nốt trong giai điệu đi gần nhau, nên nhìn khoảng cách nhanh hơn đếm.' },
  ],
};

export default unit;
