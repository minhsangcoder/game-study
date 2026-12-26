// Phách mạnh, ô nhịp, số chỉ nhịp.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Nghe nhạc valse thì xoay theo ba, nghe nhạc trẻ thì gật theo bốn. Khác nhau ở chỗ phách mạnh quay lại sau mấy phách.',
  src: ['omtMeter', 'wTime', 'wBar', 'aBars'],
  tu: [
    { t: 'Ô nhịp (bar, measure)', n: 'Đoạn nhạc giữa hai vạch nhịp, mở đầu bằng phách mạnh.', dung: 'Đơn vị để đếm độ dài đoạn: “điệp khúc 8 ô”.', vd: 'Phần lớn nhạc điện tử xếp các mẫu theo ô 4 phách rồi lặp lại.', loi: 'Nghĩ ô nào cũng 4 phách. Bài valse chỉ có 3.', src: ['wBar', 'aBars'] },
    { t: 'Số chỉ nhịp (time signature)', n: 'Hai con số ở đầu bài: số trên là mấy phách, số dưới là hình nốt tính một phách.', dung: 'Nhìn trước khi đếm. 4 là nốt đen, 8 là móc đơn, 2 là nốt trắng.', vd: 'Mozart viết khúc Minuet giọng Fa (K. 2) theo nhịp ba phách. “Formation” của Beyoncé là nhịp bốn phách.', loi: 'Đọc như phân số. 3/4 không phải là ba phần tư.', src: ['omtMeter', 'wTime'] },
    { t: 'Phách mạnh (downbeat)', n: 'Phách đầu ô nhịp, thường nghe nặng hơn các phách khác.', dung: 'Tìm nó bằng cách nghe chỗ hợp âm đổi hoặc trống thùng rơi.', vd: 'Trong “Yellow Submarine”, chữ “town” rơi vào phách mạnh, mấy chữ trước đó là lấy đà.', loi: 'Nghĩ phách mạnh là lúc hát to. Nhạc trẻ hay để trống phách mạnh và nhấn chỗ khác.', src: ['wBar', 'wAna'] },
  ],
  lecture: [
    { k: 'h', t: 'Mạnh và nhẹ' },
    { k: 'p', t: 'Các phách đều nhau về thời gian, nhưng **không đều về độ mạnh**. Cứ vài phách lại có một phách nghe nặng hơn, đó là **phách mạnh**, hay **trọng âm**. Các phách còn lại là **phách nhẹ**.' },
    { k: 'p', t: 'Chỗ bạn muốn vỗ tay to nhất, hay dậm chân mạnh nhất, thường là phách mạnh.' },
    {
      k: 'nhip',
      meters: ['2/4', '3/4', '4/4'],
      note: 'Chấm to là phách mạnh, chấm vừa là mạnh vừa, chấm nhỏ là nhẹ. Đổi qua lại lúc đang nghe để so.',
    },
    { k: 'vd', h: 'Dễ hình dung', t: ['2/4 như bước đều: trái, phải, trái, phải. 3/4 như đung đưa khiêu vũ: xoay, nhón, nhón. 4/4 là nhịp gật đầu của hầu hết nhạc trẻ.'] },
    { k: 'h', t: 'Ô nhịp và vạch nhịp' },
    { k: 'p', t: 'Mỗi vòng từ phách mạnh này tới ngay trước phách mạnh sau là một **ô nhịp**. Trên khuông, các ô được ngăn bằng **vạch nhịp** thẳng đứng. **Nốt đứng ngay sau vạch nhịp là phách mạnh.**' },
    { k: 'p', t: 'Vạch nhịp có vài kiểu:' },
    {
      k: 'bang',
      head: ['Vạch', 'Ý nghĩa'],
      rows: [
        ['Một vạch mảnh', 'hết một ô nhịp'],
        ['Hai vạch mảnh', 'hết một đoạn (ví dụ hết phiên khúc)'],
        ['Một mảnh, một đậm', 'hết bài'],
        ['Vạch đậm có hai chấm', 'nhắc lại đoạn trước đó'],
      ],
    },
    { k: 'khuong', items: [{ t: 'Ba ô nhịp 4/4', s: { v: 'C4=1 E4=2 G4=3 E4=4 | D4=1 F4=2 A4=3 F4=4 | C4:1=1–2–3–4 |.', time: '4/4', click: true } }] },
    { k: 'h', t: 'Số chỉ nhịp' },
    { k: 'p', t: 'Hai con số chồng lên nhau ở đầu bài là **số chỉ nhịp**:' },
    { k: 'list', items: ['**Số trên**: mỗi ô có **mấy phách**.', '**Số dưới**: **loại nốt nào** được tính là một phách. 4 là nốt đen, 8 là nốt móc đơn, 2 là nốt trắng.'] },
    { k: 'p', t: 'Vậy **3/4** là mỗi ô có 3 phách, mỗi phách dài bằng một nốt đen. Đọc là “ba bốn”, hoặc “nhịp ba tư”.' },
    { k: 'nho', t: '**Trên đếm, dưới hình.** Số trên để đếm, số dưới là hình nốt.' },
    { k: 'nho', kind: 'luu-y', t: 'Số chỉ nhịp không phải phân số và không cho biết nhanh chậm. 3/4 không “nhỏ hơn” 4/4. Nhanh hay chậm là do **tempo**, học ở bài cuối chương này.' },
    { k: 'h', t: 'Ô nào cũng phải đủ' },
    { k: 'p', t: 'Tổng độ dài các nốt và dấu lặng trong mỗi ô phải **đúng bằng** số chỉ nhịp, không thừa không thiếu. Ô 4/4 có thể là 4 nốt đen, hoặc trắng + đen + hai móc đơn, miễn cộng lại đủ 4 phách.' },
    { k: 'khuong', items: [{ t: 'Bốn cách lấp đầy ô 4/4', s: { v: 'G4 G4 G4 G4 | G4:2 A4 B4:8 B4:8 | G4:2. r | r A4 A4:2 |', time: '4/4', click: true } }] },
    { k: 'h', t: 'Chữ C ở đầu bài' },
    { k: 'p', t: 'Chữ **C** ở vị trí số chỉ nhịp nghĩa là 4/4. Chữ C có gạch dọc nghĩa là 2/2: vẫn từng đó nốt nhưng chỉ đếm 2 phách lớn mỗi ô.' },
    {
      k: 'hoi',
      q: 'Ô 3/4 có một nốt trắng. Cần thêm gì cho đủ?',
      o: ['Một nốt đen', 'Một nốt trắng', 'Hai nốt đen', 'Không cần gì'],
      a: 0,
      e: 'Trắng 2 phách, còn thiếu 1 phách.',
    },
    { k: 'lam', h: 'Làm thử', steps: [
      'Mở một bài bạn thích, gõ theo và tìm chỗ nặng nhất.',
      'Đếm “một” ở đó rồi đếm tiếp tới khi gặp chỗ nặng kế.',
      'Đếm được tới 4 là nhịp 4/4, tới 3 là 3/4.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Phách 2 và 4 của nhạc trẻ' },
      { k: 'p', t: 'Theo sách, 4/4 mạnh ở phách 1 và mạnh vừa ở phách 3. Nhưng tiếng snare (trống lẫy) hoặc vỗ tay trong pop, rock, hip-hop lại rơi vào **phách 2 và 4**. Kiểu nhấn đó gọi là **backbeat**. Phách 1 vẫn là nhà, snare chỉ đáp lại nó.' },
      {
        k: 'trong',
        bpm: 96,
        kit: 'trong-that',
        rows: [['snare', '....x.......x...'], ['hat', 'x.x.x.x.x.x.x.x.'], ['kick', 'x.......x.......']],
        note: 'Trống thùng ở 1 và 3, snare ở 2 và 4. Bấm ô để thử dời snare sang 1 và 3.',
      },
      { k: 'h', t: 'Ô nhịp có thể đổi giữa bài' },
      { k: 'p', t: 'Số chỉ nhịp được phép đổi giữa chừng. “Hey Ya!” của OutKast ở 4/4 nhưng cứ mỗi vòng lại chen một ô 2/4. “I Love Rock ’n’ Roll” có một ô bảy phách trong điệp khúc. Nghe thấy hụt hoặc thừa một nhịp thì có thể là vì vậy, không phải bạn đếm sai.' },
      { k: 'nho', kind: 'luu-y', t: 'Thử đếm “Hey Ya!”: đếm tới 4 đều đều sẽ bị lệch ở ô 2/4.' },
    ] },
  ],
  nho: [
    '**Số trên**: số phách mỗi ô. **Số dưới**: hình nốt tính một phách (2 trắng, 4 đen, 8 móc đơn).',
    'Nốt ngay sau vạch nhịp là phách mạnh. 4/4 mạnh ở 1, mạnh vừa ở 3.',
    'C = 4/4, C gạch dọc = 2/2.',
    'Tổng độ dài mỗi ô phải đủ.',
  ],
  notes: [
    { h: 'Trên đếm, dưới hình', tag: 'Cách nhớ', p: 'Số trên là mấy phách, số dưới là hình nốt tính một phách.' },
    { h: 'Sau vạch nhịp là phách mạnh', tag: 'Quy tắc', p: 'Đếm “một” ở đó.' },
    { h: 'Snare ở 2 và 4', tag: 'Thực tế', p: 'Nhạc trẻ thường nhấn backbeat, còn phách 1 vẫn là đầu ô.' },
  ],
  ex: [
    { t: 'mc', q: 'Trong nhịp 3/4, số 3 nghĩa là gì?', o: ['Mỗi ô có 3 phách', 'Có 3 ô nhịp', 'Nốt chia ba', 'Bài có 3 đoạn'], a: 0, e: 'Số trên cho biết số phách mỗi ô.' },
    { t: 'mc', q: 'Số 4 ở dưới cho biết gì?', o: ['Nốt đen là một phách', 'Mỗi ô có 4 nốt', 'Bài hát 4 phút', 'Hát 4 lần'], a: 0, e: 'Số dưới cho biết hình nốt tính là một phách: 4 là nốt đen.' },
    { t: 'mc', q: 'Phách mạnh nhất nằm ở đâu?', o: ['Ngay sau vạch nhịp', 'Ngay trước vạch nhịp', 'Giữa ô nhịp', 'Ở nốt cao nhất'], a: 0, e: 'Phách đầu của ô nhịp là phách mạnh.' },
    { t: 'mc', q: 'Ô này thuộc nhịp nào?', o: ['3/4', '4/4', '2/4', '5/4'], a: 0, e: 'Trắng 2 phách + đen 1 phách = 3 phách.', score: { v: 'G4:2 B4:4 |' } },
    { t: 'mc', q: 'Ô này thuộc nhịp nào?', o: ['4/4', '3/4', '2/4', '6/8'], a: 0, e: 'Đen 1 + hai móc đơn 1 + trắng 2 = 4 phách.', score: { v: 'G4:4 A4:8 A4:8 B4:2 |' } },
    { t: 'mc', q: 'Nghe đoạn này. Đây là nhịp mấy?', o: ['3/4', '4/4', '2/4'], a: 0, e: 'Mạnh, nhẹ, nhẹ rồi lặp lại: 3/4.', play: [[48, 60], 67, 67, [48, 60], 67, 67, [48, 60], 67, 67], gap: 0.5 },
    { t: 'mc', q: 'Nghe đoạn này. Đây là nhịp mấy?', o: ['2/4', '3/4'], a: 0, e: 'Mạnh, nhẹ, mạnh, nhẹ: 2/4.', play: [[48, 60], 67, [48, 60], 67, [48, 60], 67, [48, 60], 67], gap: 0.5 },
    { t: 'mc', q: 'Snare hoặc clap trong pop thường rơi vào phách nào?', o: ['Phách 1 và 3', 'Chỉ phách 1', 'Phách 2 và 4', 'Mọi phách'], a: 2, e: 'Kiểu nhấn này gọi là backbeat.' },
    { t: 'mc', q: 'Chữ C ở vị trí số chỉ nhịp nghĩa là gì?', o: ['2/2', '3/4', '4/4', 'Bài giọng Đô'], a: 2, e: 'C là 4/4, C có gạch dọc là 2/2.' },
    { t: 'mc', q: 'Ô này có đủ 4/4 không?', o: ['Đủ', 'Thừa 1 phách', 'Thiếu 2 phách', 'Thiếu 1 phách'], a: 3, e: 'Trắng 2 + đen 1 = 3 phách.', score: { v: 'G4:2 A4 |' } },
  ],
};

export default unit;
