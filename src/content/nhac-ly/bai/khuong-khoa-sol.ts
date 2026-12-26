// Khuông nhạc, khóa Sol và dòng kẻ phụ.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bản nhạc trông như mật mã, nhưng chỉ có một quy tắc: nốt nằm càng cao trên khuông thì hát càng cao. Phần còn lại là biết một nốt mốc.',
  src: ['wStaff', 'wClef', 'omt'],
  tu: [
    { t: 'Khuông nhạc (staff)', n: 'Năm dòng kẻ ngang và bốn khe ở giữa. Mỗi dòng, mỗi khe là một độ cao.', dung: 'Đếm từ dưới lên: dòng 1 ở dưới cùng.', vd: 'Bản nhạc piano dùng hai khuông nối nhau, một cho tay phải, một cho tay trái.', loi: 'Đếm dòng từ trên xuống như đọc chữ.', src: ['wStaff'] },
    { t: 'Khóa Sol (treble clef)', n: 'Ký hiệu ở đầu khuông, vòng xoắn ôm dòng 2, cho biết dòng đó là nốt Sol 4.', dung: 'Thấy khóa Sol thì tìm dòng 2, rồi đếm lên xuống.', vd: 'Bản nhạc guitar viết ở khóa Sol nhưng đàn kêu thấp hơn một quãng tám so với nốt ghi.', loi: 'Học thuộc nốt mà quên nhìn khóa. Đổi khóa là mọi nốt đổi tên.', src: ['wClef'] },
    { t: 'Dòng kẻ phụ (ledger line)', n: 'Đoạn kẻ ngắn vẽ thêm cho nốt nằm ngoài khuông.', dung: 'Đếm tiếp như dòng bình thường.', vd: 'Đô giữa ở khóa Sol nằm trên dòng kẻ phụ thứ nhất dưới khuông.', loi: 'Quên các khe giữa dòng kẻ phụ: Rê nằm giữa Đô và dòng 1, không có kẻ riêng.', src: ['wStaff'] },
  ],
  lecture: [
    { k: 'h', t: 'Năm dòng, bốn khe' },
    { k: 'p', t: '**Khuông nhạc** gồm **5 dòng kẻ** song song, giữa chúng là **4 khe**. Dòng và khe đều đếm **từ dưới lên**: dòng 1 ở dưới cùng, dòng 5 ở trên cùng.' },
    { k: 'p', t: 'Nốt nhạc được đặt **trên dòng** (dòng kẻ xuyên qua giữa nốt) hoặc **trong khe** (nốt nằm lọt giữa hai dòng). Nốt càng ở trên cao thì hát càng cao.' },
    { k: 'vd', h: 'Dễ hình dung', t: [
      'Khuông nhạc như một cái thang đặt nghiêng để nhìn. Mỗi dòng, mỗi khe là một chỗ đặt chân. Bước từ dòng sang khe kế bên là sang nốt kế tiếp: Đô sang Rê, Rê sang Mi.',
    ] },
    {
      k: 'khuong',
      items: [{ t: 'Nghe từng nốt đi lên', s: { v: 'E4 F4 G4 A4 B4 C5 D5 E5 F5', heads: true, names: true, bpm: 120 } }],
      note: 'Đi từng bậc: dòng 1, khe 1, dòng 2, khe 2... Bấm vào từng nốt để nghe.',
    },
    { k: 'h', t: 'Khóa Sol là cái mốc' },
    { k: 'p', t: 'Chỉ có 5 dòng thì chưa biết nốt nào là nốt nào. Cần một **khóa nhạc** ở đầu khuông để làm mốc.' },
    { k: 'p', t: '**Khóa Sol** có vòng xoắn ôm quanh **dòng 2**. Nó nói rằng: nốt nằm trên dòng 2 là **Sol** (G4). Biết Sol rồi thì đếm lên, đếm xuống ra mọi nốt khác.' },
    { k: 'p', t: 'Hầu hết bài hát, giai điệu, sáo, violin, guitar đều viết ở khóa Sol. Nếu chỉ học một khóa, hãy học khóa này.' },
    { k: 'khuong', items: [{ t: 'Nghe nốt Sol', s: { v: 'G4=Sol', heads: true } }], note: 'Vòng xoắn của khóa Sol ôm đúng dòng có nốt Sol.' },
    { k: 'h', t: 'Thuộc nốt trên dòng và trong khe' },
    { k: 'p', t: 'Đếm từng nốt từ Sol thì chậm. Tách riêng dòng và khe sẽ dễ thuộc hơn.' },
    { k: 'khuong', items: [{ t: 'Trên dòng', s: { v: 'E4 G4 B4 D5 F5', heads: true, names: true } }, { t: 'Trong khe', s: { v: 'F4 A4 C5 E5', heads: true, names: true } }] },
    { k: 'nho', t: 'Trên dòng, từ dưới lên: **Mi Sol Si Rê Fa**. Trong khe: **Fa La Đô Mi**, chữ cái ghép thành F-A-C-E, tiếng Anh là “khuôn mặt”.' },
    { k: 'h', t: 'Ra ngoài khuông: dòng kẻ phụ' },
    { k: 'p', t: 'Khi nốt thấp hơn hoặc cao hơn khuông, người ta vẽ thêm những đoạn kẻ ngắn gọi là **dòng kẻ phụ**, vừa đủ cho nốt đó.' },
    { k: 'p', t: '**Đô giữa (C4)** nằm trên một dòng kẻ phụ ngay dưới khuông. Rê nằm sát dưới dòng 1, không cần kẻ phụ. Phía trên khuông, Sol cao nằm sát trên dòng 5, La cao có một dòng kẻ phụ.' },
    { k: 'khuong', items: [{ t: 'Phía dưới', s: { v: 'C4 D4 E4', heads: true, names: true } }, { t: 'Phía trên', s: { v: 'F5 G5 A5', heads: true, names: true } }] },
    { k: 'nho', kind: 'luu-y', t: 'Bài hát cho giọng nam cũng thường viết ở khóa Sol, nhưng nam hát **thấp hơn một quãng tám** so với nốt ghi. Nhìn thấy C5 thì nam thường hát C4. Có bản ghi số 8 nhỏ dưới khóa Sol để nhắc điều này.' },
    { k: 'hoi', q: 'Nốt nằm ở khe 1 của khóa Sol là nốt gì?', o: ['Fa', 'Mi', 'Sol', 'La'], a: 0, e: 'Dòng 1 là Mi, bước lên một bậc là Fa.' },
    { k: 'lam', h: 'Làm thử', steps: ['Lấy một bản nhạc bất kỳ, chỉ tay vào từng nốt của câu đầu và đọc tên.', 'Chưa cần đúng nhịp, chỉ cần đúng tên.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Khuông nhạc và piano roll' },
      { k: 'p', t: 'Phần mềm làm nhạc không vẽ khuông mà vẽ **piano roll**: một lưới ô, trục đứng là độ cao, trục ngang là thời gian. Hai cách ghi cùng một thứ.' },
      {
        k: 'bang',
        head: ['', 'Khuông nhạc', 'Piano roll'],
        rows: [
          ['Độ cao', 'dòng và khe, mỗi bậc một tên nốt', 'mỗi hàng đúng một nửa cung'],
          ['Độ dài', 'hình nốt', 'chiều dài của ô'],
          ['Thăng, giáng', 'dấu hóa', 'hàng của phím đen'],
          ['Lực đánh', 'chữ p, f, dấu nhấn', 'velocity, từ 0 đến 127'],
        ],
      },
      { k: 'nho', t: 'Đọc được cả hai là tiện nhất: học bài từ bản nhạc, rồi nhập vào piano roll.' },
      { k: 'h', t: 'Giọng của bạn nằm ở đâu trên khuông?' },
      { k: 'p', t: 'Bài hát viết ở khóa Sol. Giọng nữ hát đúng độ cao ghi trên khuông, giọng nam thường hát thấp hơn một quãng tám. Khóa Sol có số 8 nhỏ bên dưới là để ghi rõ điều đó, hay gặp ở bè tenor.' },
      { k: 'nho', kind: 'luu-y', t: 'Câu tiếng Anh để nhớ năm dòng khóa Sol: **E**very **G**ood **B**oy **D**oes **F**ine. Bốn khe ghép thành chữ FACE.' },
    ] },
  ],
  nho: [
    'Đếm dòng và khe từ dưới lên. Dòng sang khe kế bên là một bậc tên nốt.',
    'Khóa Sol: dòng 2 là **G4**. Đô giữa ở dòng kẻ phụ thứ nhất bên dưới.',
    'Giọng nam đọc khóa Sol thường hát thấp hơn một quãng tám.',
  ],
  notes: [
    { h: 'Dòng: Mi Sol Si Rê Fa', tag: 'Phải thuộc', p: 'Năm dòng khóa Sol, từ dưới lên.' },
    { h: 'Khe: Fa La Đô Mi', tag: 'Phải thuộc', p: 'Bốn khe khóa Sol, ghép chữ cái thành FACE.' },
    { h: 'Đếm từ dưới lên', tag: 'Hay nhầm', p: 'Dòng 1 và khe 1 nằm dưới cùng.' },
  ],
  ex: [
    { t: 'mc', q: 'Dòng số 1 của khuông nhạc nằm ở đâu?', o: ['Dưới cùng', 'Trên cùng', 'Ở giữa', 'Tùy khóa nhạc'], a: 0, e: 'Dòng và khe luôn đếm từ dưới lên.' },
    { t: 'mc', q: 'Khóa Sol cho biết điều gì?', o: ['Nốt trên dòng 2 là Sol', 'Nốt trên dòng 1 là Sol', 'Bài hát ở giọng Sol', 'Bài phải hát to'], a: 0, e: 'Vòng xoắn ôm dòng 2, đánh dấu nốt Sol.' },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Si', 'La', 'Đô', 'Sol'], a: 0, e: 'Dòng 3 của khóa Sol: Mi, Sol, Si.', score: { v: 'B4', heads: true } },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Đô', 'Rê', 'Mi', 'La'], a: 0, e: 'Đô giữa nằm trên dòng kẻ phụ thứ nhất dưới khuông.', score: { v: 'C4', heads: true } },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['La', 'Fa', 'Đô', 'Sol'], a: 0, e: 'Khe 2: Fa, La, Đô, Mi.', score: { v: 'A4', heads: true } },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Rê', 'Đô', 'Mi', 'Si'], a: 0, e: 'Dòng 4: Mi, Sol, Si, Rê, Fa.', score: { v: 'D5', heads: true } },
    { t: 'mc', q: 'Từ một dòng sang khe ngay trên nó là đi mấy tên nốt?', o: ['Một tên, ví dụ Sol lên La', 'Hai tên, ví dụ Sol lên Si', 'Luôn đúng một cung', 'Một quãng tám'], a: 0, e: 'Đi một tên nốt. Khoảng cách có thể là nửa cung hoặc một cung, tùy cặp nốt.' },
    { t: 'mc', q: 'Các dòng kẻ khóa Sol, từ dưới lên, là những nốt nào?', o: ['E G B D F', 'F A C E', 'G B D F A', 'A C E G'], a: 0, e: '“Every Good Boy Does Fine”. Các khe là F A C E.' },
    { t: 'mc', q: 'Trong piano roll, velocity là gì?', o: ['Lực đánh (0–127), ảnh hưởng âm lượng và âm sắc', 'Tốc độ bài (BPM)', 'Độ dài nốt', 'Cao độ nốt'], a: 0, e: 'Đừng để mọi nốt cùng velocity, nghe sẽ “máy”.' },
    { t: 'mc', q: 'Trục dọc của piano roll biểu diễn gì?', o: ['Cao độ (mỗi hàng một nửa cung)', 'Thời gian', 'Âm lượng', 'Pan trái phải'], a: 0, e: 'Trục dọc là cao độ, trục ngang là thời gian.' },
    { t: 'mc', q: 'Trong piano roll, trục ngang biểu diễn gì?', o: ['Thời gian', 'Cao độ', 'Âm lượng', 'Tên nhạc cụ'], a: 0, e: 'Trục đứng là cao độ, trục ngang là thời gian.' },
  ],
};

export default unit;
