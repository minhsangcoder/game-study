// Chấm dôi, dấu nối, dấu luyến, chùm ba và mắt ngỗng.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bốn hình nốt chưa đủ ghi hết bài hát. Muốn ngân ba phách, hay hát ba nốt trong một phách, phải thêm vài dấu nhỏ.',
  src: ['wDot', 'wTup', 'wMel', 'wFerm', 'wNv'],
  tu: [
    { t: 'Chấm dôi (dotted note)', n: 'Dấu chấm bên phải đầu nốt, làm nốt dài thêm một nửa của chính nó.', dung: 'Đen chấm là 1,5 phách, trắng chấm là 3 phách.', vd: 'Ở nhịp 3/4, nốt trắng chấm dôi ngân vừa đủ một ô.', loi: 'Cộng thêm nửa phách cho mọi nốt. Phần thêm là nửa của nốt đó, không phải nửa phách.', src: ['wDot'] },
    { t: 'Dấu luyến (slur)', n: 'Đường cong nối các nốt khác độ cao, nghĩa là hát hoặc chơi liền.', dung: 'Trong bài hát, thường là một chữ hát qua nhiều nốt.', vd: 'Whitney Houston hát chữ “I” trong “I Will Always Love You” qua rất nhiều nốt. Kiểu này gọi là melisma.', loi: 'Lẫn với dấu nối. Dấu nối thì hai nốt cùng độ cao.', src: ['wMel', 'omt'] },
    { t: 'Chùm ba (triplet)', n: 'Ba nốt bằng nhau trong thời gian của hai nốt.', dung: 'Ghi số 3 trên nhóm nốt. Ba móc đơn chùm ba bằng một nốt đen.', vd: 'Ba nốt đen chùm ba dài bằng hai nốt đen thường.', loi: 'Hát thành “ngắn, ngắn, dài”. Ba nốt phải đều nhau.', src: ['wTup'] },
    { t: 'Mắt ngỗng (fermata)', n: 'Dấu trên nốt cho phép ngân lâu hơn độ dài ghi.', dung: 'Thường ở cuối câu, cuối bài. Ngân bao lâu tùy người chơi hoặc người chỉ huy.', vd: 'Trong các bài hợp xướng của Bach, dấu này hay đánh dấu chỗ hết câu.', loi: 'Cố ngân đúng gấp đôi. Đó chỉ là mức hay gặp, không phải luật.', src: ['wFerm'] },
  ],
  lecture: [
    { k: 'h', t: 'Khi độ dài không tròn' },
    { k: 'p', t: 'Các hình nốt chỉ cho 4, 2, 1, 1/2, 1/4 phách. Muốn ngân 3 phách hay 1 phách rưỡi thì sao? Có hai cách: thêm chấm, hoặc nối hai nốt lại.' },
    { k: 'h', t: 'Dấu chấm dôi' },
    { k: 'p', t: 'Một chấm nhỏ **bên phải** đầu nốt làm nốt dài thêm **một nửa của chính nó**.' },
    {
      k: 'bang',
      head: ['Nốt', 'Gốc', 'Thêm một nửa', 'Tổng'],
      rows: [
        ['Trắng chấm dôi', '2', '1', '3 phách'],
        ['Đen chấm dôi', '1', '1/2', '1 phách rưỡi'],
        ['Móc đơn chấm dôi', '1/2', '1/4', '3/4 phách'],
        ['Tròn chấm dôi', '4', '2', '6 phách'],
      ],
    },
    {
      k: 'khuong',
      items: [
        { t: 'Đen chấm dôi đi với móc đơn', s: { v: 'G4:4. A4:8 G4:4. A4:8 |', time: '4/4', click: true, bpm: 80 } },
        { t: 'Móc đơn chấm dôi đi với móc kép', s: { v: 'G4:8. A4:16 G4:8. A4:16 G4:8. A4:16 G4 |', time: '4/4', click: true, bpm: 80 } },
      ],
      note: 'Hai cặp này gặp rất nhiều: “dài, ngắn, dài, ngắn”, nghe như nhún.',
    },
    { k: 'vd', h: 'Dễ hình dung', t: ['Chấm dôi như gọi “thêm nửa phần nữa”: tô phở to thì nửa phần cũng to, tô nhỏ thì nửa phần nhỏ. Phần thêm luôn tính theo nốt đứng trước.'] },
    { k: 'h', t: 'Dấu nối' },
    { k: 'p', t: 'Dấu nối là đường cong nối hai nốt **cùng độ cao**. Chỉ hát **một lần** ở nốt đầu rồi ngân suốt cả hai. Độ dài là tổng hai nốt.' },
    { k: 'p', t: 'Dấu nối cần thiết khi nốt phải ngân **qua vạch nhịp** sang ô sau, chấm dôi không làm được việc này.' },
    {
      k: 'khuong',
      items: [
        { t: 'Có dấu nối', s: { v: 'E4:4 G4:4 C5:2~ | C5:2 r:2 |', time: '4/4', click: true } },
        { t: 'Bỏ dấu nối', s: { v: 'E4:4 G4:4 C5:2 | C5:2 r:2 |', time: '4/4', click: true } },
      ],
      note: 'Có dấu nối: Đô chỉ vang lên một lần và ngân 4 phách. Bỏ đi thì Đô vang hai lần.',
    },
    { k: 'h', t: 'Dấu luyến' },
    { k: 'p', t: 'Dấu luyến cũng là đường cong, nhưng nối các nốt **khác độ cao**. Nghĩa là hát hoặc chơi **liền hơi**, không ngắt. Trong bài hát, nó thường cho biết **một chữ hát qua nhiều nốt**.' },
    { k: 'khuong', items: [{ t: 'Luyến: một chữ, hai nốt', s: { v: 'G4:4{=mưa A4:4} B4:2=rơi | G4:4{=buồn E4:4} D4:2=ơi |', time: '4/4', bpm: 80 } }] },
    { k: 'nho', kind: 'luu-y', t: 'Hai đường cong nhìn giống nhau. Nhìn **độ cao hai đầu**: cùng dòng hoặc cùng khe là **dấu nối** (cộng độ dài), khác chỗ là **dấu luyến** (hát liền).' },
    { k: 'h', t: 'Chùm ba (liên ba)' },
    { k: 'p', t: 'Bình thường một phách chia làm 2 hoặc 4. **Chùm ba** chia một phách thành **3 phần bằng nhau**, ghi số 3 phía trên hoặc dưới. Ba nốt móc đơn trong chùm ba dài bằng hai nốt móc đơn thường, tức 1 phách.' },
    {
      k: 'khuong',
      items: [
        { t: 'Chia 2 rồi chia 3', s: { v: 'G4:8=1 G4:8=và G4:8=2 G4:8=và (3 G4:8=1 G4:8=và G4:8=a ) (3 G4:8=2 G4:8=và G4:8=a ) |', time: '4/4', click: true, bpm: 72 } },
      ],
      note: 'Phách không đổi, chỉ số nốt trong mỗi phách tăng từ 2 lên 3. Nhiều bài ballad chậm đệm bằng chùm ba.',
    },
    { k: 'h', t: 'Mắt ngỗng' },
    { k: 'p', t: 'Dấu **miễn nhịp**, hay gọi là **mắt ngỗng**, nằm trên một nốt hoặc dấu lặng. Nốt đó được ngân dài tùy ý, thường ở cuối câu hoặc cuối bài. Khi hát với ban nhạc, mọi người nhìn nhau để vào lại cùng lúc.' },
    { k: 'khuong', items: [{ t: 'Nghe', s: { v: 'G4 A4 B4 D5 | C5:1^ |.', time: '4/4', bpm: 96 } }] },
    { k: 'nho', t: '**Chấm** là thêm nửa. **Nối** là cộng lại. **Luyến** là hát liền. **Số 3** là chia ba.' },
    {
      k: 'hoi',
      q: 'Hai nốt Sol nối nhau bằng đường cong, mỗi nốt một phách. Hát thế nào?',
      o: ['Hát hai lần liền hơi', 'Hát một lần, ngân hai phách', 'Hát ba nốt đều nhau', 'Ngân tùy ý'],
      a: 1,
      e: 'Cùng độ cao thì là dấu nối: cộng độ dài.',
    },
    { k: 'lam', h: 'Làm thử', steps: ['Gõ chân đều, đọc “ta-ta” cho hai phách rồi “ta-ta-ta” cho hai phách.', 'Chân không được đổi tốc độ.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Ba cách để có nốt dài 3 phách' },
      {
        k: 'khuong',
        items: [
          { t: 'Trắng chấm dôi', s: { v: 'G4:2. r:4 |', time: '4/4', click: true } },
          { t: 'Trắng nối đen', s: { v: 'G4:2~ G4 r:4 |', time: '4/4', click: true } },
          { t: 'Nối qua vạch nhịp', s: { v: 'r:2 G4:2~ | G4 r:4 r:2 |', time: '4/4', click: true } },
        ],
        note: 'Hai dòng đầu nghe như nhau. Dòng ba bắt buộc dùng dấu nối vì nốt đi qua vạch nhịp.',
      },
      { k: 'h', t: 'Chùm ba và móc kép trong lưới trống' },
      { k: 'p', t: 'Phần mềm có lưới riêng cho chùm ba, thường ghi thêm chữ T: **1/8T**, **1/16T**. Tiếng hi-hat rền nhanh trong nhạc trap hay đổi qua lại giữa lưới thường và lưới T.' },
      { k: 'nho', kind: 'luu-y', t: 'Nếu vẽ chùm ba bằng lưới thường, nốt sẽ lệch một chút và nghe vấp. Đổi lưới trước khi vẽ.' },
    ] },
  ],
  nho: [
    '**Chấm**: thêm một nửa của chính nốt đó.',
    '**Nối** (cùng độ cao): cộng độ dài. **Luyến** (khác độ cao): hát liền.',
    '**Chùm ba**: ba nốt đều nhau trong thời gian của hai nốt.',
    '**Mắt ngỗng**: ngân tùy ý.',
  ],
  notes: [
    { h: 'Chấm là thêm nửa', tag: 'Quy tắc', p: 'Thêm nửa của chính nốt đó: đen chấm 1,5, trắng chấm 3.' },
    { h: 'Nối hay luyến?', tag: 'Phân biệt', p: 'Cùng độ cao là nối, khác độ cao là luyến.' },
    { h: 'Chùm ba', tag: 'Khái niệm', p: 'Ba nốt đều nhau trong thời gian của hai nốt.' },
  ],
  ex: [
    { t: 'mc', q: 'Nốt này ngân mấy phách (nốt đen = 1 phách)?', o: ['3 phách', '2 phách rưỡi', '2 phách', '4 phách'], a: 0, e: 'Trắng 2 phách, chấm dôi thêm một nửa là 1.', score: { v: 'A4:2.' } },
    { t: 'mc', q: 'Nốt đen chấm dôi dài bằng mấy nốt móc đơn?', o: ['3', '2', '4', '1'], a: 0, e: 'Đen là 2 móc đơn, thêm một nửa là 1 móc đơn nữa.' },
    { t: 'mc', q: 'Đường cong này là dấu gì?', o: ['Dấu nối: đánh một lần, ngân cả hai', 'Dấu luyến: hát liền hai nốt khác nhau', 'Chấm dôi', 'Nhắc lại'], a: 0, e: 'Hai nốt cùng độ cao nên là dấu nối.', score: { v: 'A4:2~ A4:2' } },
    { t: 'mc', q: 'Đường cong này là dấu gì?', o: ['Dấu luyến', 'Dấu nối', 'Mắt ngỗng', 'Chùm ba'], a: 0, e: 'Hai nốt khác độ cao nên là dấu luyến, hát liền hơi.', score: { v: 'G4:2{ B4:2}' } },
    { t: 'mc', q: 'Chùm ba móc đơn dài tổng cộng bao lâu?', o: ['Bằng 1 nốt đen', 'Bằng 3 nốt móc đơn thường', 'Bằng 1 nốt trắng', 'Tùy ý'], a: 0, e: 'Ba nốt chen vào thời gian của hai móc đơn, tức một nốt đen.', score: { v: '(3 G4:8 A4:8 B4:8 )' } },
    { t: 'mc', q: 'Nốt trắng nối với nốt đen (cùng độ cao) thì ngân mấy phách?', o: ['3', '2', '1', '4'], a: 0, e: '2 + 1 = 3, giống hệt nốt trắng chấm dôi.', score: { v: 'B4:2~ B4:4' } },
    { t: 'mc', q: 'Nghe đoạn này. Hai phách cuối chia thế nào?', o: ['Mỗi phách 3 nốt', 'Mỗi phách 2 nốt', 'Mỗi phách 4 nốt'], a: 0, e: 'Hai phách đầu là nốt đen, hai phách cuối là chùm ba.', play: [60, [], [], 60, [], [], 67, 67, 67, 67, 67, 67], gap: 0.25 },
    { t: 'mc', q: 'Nốt đen có chấm dôi dài mấy phách?', o: ['2 phách', '1,25 phách', '1,5 phách', '3 phách'], a: 2, e: 'Chấm dôi thêm một nửa của chính nốt: 1 + 0,5.' },
    { t: 'mc', q: 'Muốn một nốt ngân qua vạch nhịp sang ô sau thì dùng gì?', o: ['Chấm dôi', 'Dấu luyến', 'Mắt ngỗng', 'Dấu nối'], a: 3, e: 'Chấm dôi không vượt qua vạch nhịp được.' },
    { t: 'mc', q: 'Một chữ hát qua ba nốt khác nhau thường ghi bằng gì?', o: ['Dấu nối', 'Dấu luyến', 'Chùm ba', 'Dấu lặng'], a: 1, e: 'Khác độ cao, hát liền hơi: dấu luyến.' },
  ],
};

export default unit;
