// Hình nốt và độ dài: tròn, trắng, đen, móc đơn, móc kép.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Vị trí cho biết hát nốt gì. Còn hát trong bao lâu thì phải nhìn hình dạng của nốt.',
  src: ['wNv', 'omt'],
  tu: [
    { t: 'Phách (beat)', n: 'Nhịp gõ đều của bài, chỗ bạn tự nhiên nhịp chân theo.', dung: 'Đếm phách để biết nốt ngân bao lâu.', vd: 'Nghe một bài nhạc nhảy, tiếng trống thùng thường rơi đúng từng phách.', loi: 'Nghĩ phách là tiếng trống. Trống im thì phách vẫn chạy trong đầu.', src: ['omtMeter', 'aBeat'] },
    { t: 'Hình nốt (note value)', n: 'Hình dạng cho biết nốt dài bao nhiêu so với nốt khác.', dung: 'Tròn, trắng, đen, móc đơn, móc kép: mỗi hình bằng nửa hình trước.', vd: 'Tiếng Anh Mỹ gọi thẳng theo phân số: whole, half, quarter, eighth, sixteenth note.', loi: 'Nghĩ nốt đen luôn dài đúng một giây. Dài bao nhiêu giây còn tùy tempo.', src: ['wNv'] },
    { t: 'Thanh nối (beam)', n: 'Vạch ngang nối các nốt móc đứng cạnh nhau, thay cho móc rời.', dung: 'Nhìn thanh nối để thấy từng phách. Một thanh là móc đơn, hai thanh là móc kép.', vd: 'Bốn nốt móc kép trong một phách thường dính chung hai thanh ngang.', loi: 'Đọc nốt có thanh nối khác nốt có móc rời. Độ dài như nhau.', src: ['wNv'] },
  ],
  lecture: [
    { k: 'h', t: 'Đo thời gian bằng phách' },
    { k: 'p', t: 'Khi nghe nhạc, chân bạn tự nhiên gõ đều đều. Mỗi lần gõ là một **phách**. Phách đều như tiếng tích tắc của đồng hồ, chỉ nhanh hay chậm tùy bài.' },
    { k: 'p', t: 'Độ dài của nốt được đo bằng phách: nốt này ngân 1 phách, nốt kia ngân 2 phách.' },
    { k: 'h', t: 'Hình dạng cho biết độ dài' },
    { k: 'p', t: '**Vị trí** của nốt cho biết cao hay thấp. **Hình dạng** của nốt cho biết dài hay ngắn. Một nốt có thể gồm ba phần: **đầu nốt** (rỗng hoặc đặc), **đuôi nốt** (gạch dọc) và **móc** (dấu cong ở ngọn đuôi). Càng nhiều chi tiết thì nốt càng ngắn.' },
    {
      k: 'bang',
      head: ['Tên', 'Hình', 'Số phách (nốt đen = 1)'],
      rows: [
        ['Nốt tròn', 'đầu rỗng, không đuôi', '4'],
        ['Nốt trắng', 'đầu rỗng, có đuôi', '2'],
        ['Nốt đen', 'đầu đặc, có đuôi', '1'],
        ['Nốt móc đơn', 'đầu đặc, 1 móc', '1/2'],
        ['Nốt móc kép', 'đầu đặc, 2 móc', '1/4'],
      ],
    },
    {
      k: 'khuong',
      items: [
        { t: '1 nốt tròn', s: { v: 'B4:1=1–2–3–4 |', time: '4/4', click: true } },
        { t: '2 nốt trắng', s: { v: 'B4:2=1–2 B4:2=3–4 |', time: '4/4', click: true } },
        { t: '4 nốt đen', s: { v: 'B4=1 B4=2 B4=3 B4=4 |', time: '4/4', click: true } },
        { t: '8 nốt móc đơn', s: { v: 'B4:8=1 B4:8=và B4:8=2 B4:8=và B4:8=3 B4:8=và B4:8=4 B4:8=và |', time: '4/4', click: true } },
        { t: '16 nốt móc kép', s: { v: 'B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 |', time: '4/4', click: true, bpm: 72 } },
      ],
      note: 'Cả năm dòng đều dài đúng 4 phách. Tiếng “tạch” là phách, đều nhau từ đầu tới cuối.',
    },
    { k: 'vd', h: 'Dễ hình dung', t: [
      'Nốt tròn là cả cái bánh. Cắt đôi được 2 nốt trắng, cắt tiếp được 4 nốt đen, rồi 8 móc đơn, 16 móc kép. Cái bánh không to ra, chỉ là chia nhỏ hơn.',
    ] },
    { k: 'nho', t: 'Mỗi bậc **chia đôi**: tròn 4, trắng 2, đen 1, móc đơn nửa, móc kép một phần tư.' },
    { k: 'h', t: 'Móc rời và thanh nối' },
    { k: 'p', t: 'Hai, ba, bốn nốt móc đứng cạnh nhau trong cùng một phách thường được **nối bằng một thanh ngang** thay cho móc rời. Một thanh là móc đơn, hai thanh là móc kép. Cách viết khác nhau nhưng độ dài không đổi, chỉ giúp mắt nhìn ra từng phách.' },
    { k: 'khuong', items: [
      { t: 'Móc rời (khi đứng một mình)', s: { v: 'A4:8 r:8 A4:8 r:8' } },
      { t: 'Nối nhau', s: { v: 'A4:8 A4:8 A4:16 A4:16 A4:16 A4:16 A4:8 A4:16 A4:16' } },
    ] },
    { k: 'h', t: 'Cách đếm thành tiếng' },
    { k: 'list', items: [
      '**Nốt đen**: đếm “một, hai, ba, bốn”.',
      '**Móc đơn**: chèn chữ “và”: “một và hai và ba và bốn và”.',
      '**Móc kép**: bốn âm đều nhau trong một phách, ví dụ “ta ka đi mi”.',
    ] },
    {
      k: 'khuong',
      items: [
        { t: 'Kìa con bướm vàng', s: { v: 'C4=Kìa D4=con E4=bướm C4=vàng | C4=kìa D4=con E4=bướm C4=vàng | E4=xòe F4=đôi G4:2=cánh | E4=xòe F4=đôi G4:2=cánh |.', time: '4/4', bpm: 110 } },
      ],
      note: 'Bài này chỉ dùng nốt đen và nốt trắng. Chữ “cánh” ngân gấp đôi các chữ khác.',
    },
    { k: 'nho', kind: 'luu-y', t: 'Đuôi nốt quay lên hay quay xuống **không đổi** gì về độ dài hay cao độ. Nốt từ dòng 3 trở lên thường quay đuôi xuống, nốt thấp hơn quay lên, chỉ để gọn khuông.' },
    { k: 'hoi', q: 'Một nốt trắng dài bằng mấy nốt móc đơn?', o: ['4', '2', '8', '3'], a: 0, e: 'Trắng bằng 2 đen, mỗi đen bằng 2 móc đơn.' },
    { k: 'lam', h: 'Làm thử', steps: ['Gõ chân đều, miệng đọc “ta” theo từng dòng ở trên.', 'Khó nhất là giữ chân **không nhanh lên** khi chuyển sang móc đơn.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Tên nốt trong sách tiếng Anh và trong phần mềm' },
      {
        k: 'bang',
        head: ['Tiếng Việt', 'Tiếng Anh (Mỹ)', 'Tiếng Anh (Anh)', 'Trong lưới 4/4'],
        rows: [
          ['Nốt tròn', 'whole note', 'semibreve', '1 ô nhịp'],
          ['Nốt trắng', 'half note', 'minim', '1/2'],
          ['Nốt đen', 'quarter note', 'crotchet', '1/4'],
          ['Móc đơn', 'eighth note', 'quaver', '1/8'],
          ['Móc kép', 'sixteenth note', 'semiquaver', '1/16'],
        ],
      },
      { k: 'p', t: 'Lưới 1/16 trong phần mềm làm nhạc chính là lưới móc kép: một ô nhịp 4/4 có 16 ô nhỏ.' },
      { k: 'h', t: 'Vì sao mẫu trống hay nghe theo móc đơn?' },
      { k: 'p', t: 'Tiếng hi-hat (tiếng “xì xì” đều) thường chạy móc đơn hoặc móc kép. Nhịp chân bạn vẫn là nốt đen, còn hi-hat chia nhỏ khoảng giữa hai bước chân.' },
      {
        k: 'khuong',
        items: [
          { t: 'Bốn nốt đen', s: { v: 'B4 B4 B4 B4 |', time: '4/4', click: true } },
          { t: 'Tám móc đơn, cùng tempo', s: { v: 'B4:8 B4:8 B4:8 B4:8 B4:8 B4:8 B4:8 B4:8 |', time: '4/4', click: true } },
        ],
        note: 'Tiếng gõ không nhanh lên. Chỉ số nốt trong mỗi phách tăng gấp đôi.',
      },
      { k: 'nho', kind: 'luu-y', t: 'Bảng số phách ở trên tính theo nốt đen là một phách. Ở nhịp 6/8 hay 2/2, hình nốt được đếm khác: xem chương Nhịp.' },
    ] },
  ],
  nho: [
    'Mỗi hình bằng nửa hình trước. Số phách ở trên tính theo nốt đen = 1 phách.',
    'Thanh nối ngang thay cho móc: 1 thanh là móc đơn, 2 thanh là móc kép.',
    'Hướng đuôi không ảnh hưởng gì.',
  ],
  notes: [
    { h: 'Mỗi bậc chia đôi', tag: 'Cốt lõi', p: 'Tròn 4, trắng 2, đen 1, móc đơn 1/2, móc kép 1/4 phách.' },
    { h: 'Một thanh, hai thanh', tag: 'Nhận biết', p: 'Một thanh nối là móc đơn, hai thanh là móc kép.' },
    { h: 'Đuôi lên hay xuống', tag: 'Hay nhầm', p: 'Chỉ là cách trình bày, không đổi độ dài.' },
  ],
  ex: [
    { t: 'mc', q: 'Nốt này ngân mấy phách (nốt đen = 1 phách)?', o: ['2 phách', '1 phách', '4 phách', 'Nửa phách'], a: 0, e: 'Đầu rỗng, có đuôi là nốt trắng: 2 phách.', score: { v: 'B4:2' } },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Nốt móc đơn', 'Nốt đen', 'Nốt móc kép', 'Nốt trắng'], a: 0, e: 'Đầu đặc, đuôi có một móc.', score: { v: 'A4:8' } },
    { t: 'mc', q: 'Một nốt tròn bằng mấy nốt đen?', o: ['4', '2', '8', '1'], a: 0, e: 'Tròn = 2 trắng = 4 đen.' },
    { t: 'mc', q: 'Một phách nốt đen chứa được mấy nốt móc kép?', o: ['4', '2', '8', '3'], a: 0, e: 'Đen = 2 móc đơn = 4 móc kép.' },
    { t: 'mc', q: 'Nhóm này dài tổng cộng mấy phách?', o: ['1 phách', '2 phách', 'Nửa phách', '3 phách'], a: 0, e: 'Móc đơn 1/2 + hai móc kép 1/4 + 1/4 = 1 phách.', score: { v: 'A4:8 A4:16 A4:16' } },
    { t: 'mc', q: 'Nốt B có đuôi quay xuống, nốt A có đuôi quay lên. Điều đó cho biết gì?', o: ['Không gì cả, chỉ là cách trình bày', 'B ngân dài hơn', 'B hát nhỏ hơn', 'A cao hơn B'], a: 0, e: 'Hướng đuôi chỉ để bản nhạc gọn.' },
    { t: 'mc', q: 'Nghe đoạn này. Mỗi phách có mấy nốt?', o: ['2 nốt (móc đơn)', '1 nốt (nốt đen)', '4 nốt (móc kép)'], a: 0, e: 'Giữa hai tiếng gõ có hai nốt: móc đơn.', score: { v: 'G4:8 G4:8 A4:8 A4:8 B4:8 B4:8 A4:8 A4:8 |', time: '4/4', click: true, bpm: 80 } },
    { t: 'mc', q: 'Đây là nốt gì?', o: ['Nốt trắng', 'Nốt tròn', 'Nốt đen', 'Móc đơn'], a: 0, e: 'Đầu rỗng, có đuôi: nốt trắng.', score: { v: 'G4:2' } },
    { t: 'mc', q: 'Một ô 4/4 chứa được mấy nốt móc kép?', o: ['8', '16', '4', '32'], a: 1, e: '4 phách, mỗi phách 4 móc kép.' },
    { t: 'mc', q: 'Đoạn “đen, móc đơn, móc đơn, trắng” dài mấy phách?', o: ['3 phách', '5 phách', '4 phách', '3,5 phách'], a: 2, e: '1 + 1/2 + 1/2 + 2 = 4.', score: { v: 'G4 G4:8 G4:8 G4:2 |' } },
  ],
};

export default unit;
