// Nhịp đơn, nhịp phức, 6/8 khác 3/4.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bài 6/8 và bài 3/4 cùng có sáu nốt móc đơn trong một ô, mà nghe khác hẳn. Khác ở cách gom nhóm.',
  src: ['wMetre', 'wTime', 'omtMeter'],
  tu: [
    { t: 'Nhịp phức', n: 'Theo cách chia ở bài này: ghép nhiều nhịp đơn cùng loại vào một ô, nên có thêm phách mạnh vừa.', dung: '4/4, 6/8, 9/8, 12/8.', vd: '4/4 là 2/4 + 2/4, 6/8 là 3/8 + 3/8.', loi: 'Dịch thẳng thành “compound meter”. Tiếng Anh dùng từ đó cho nhịp có phách chia ba.', src: ['omtMeter'] },
    { t: 'Compound meter', n: 'Trong sách tiếng Anh: nhịp mà mỗi phách lớn chia làm ba.', dung: '6/8 đếm hai phách lớn, 9/8 ba, 12/8 bốn.', vd: 'Khúc “Ride of the Valkyries” của Wagner và “Clair de lune” của Debussy ghi 9/8.', loi: 'Đếm sáu phách rời ở 6/8. Người chơi thường cảm hai phách lớn.', src: ['wTime', 'wMetre'] },
    { t: 'Phách mạnh vừa', n: 'Phách nhẹ hơn phách 1 nhưng nặng hơn các phách còn lại, ở đầu phần ghép thứ hai.', dung: 'Phách 3 của 4/4, phách 4 của 6/8.', vd: 'Nghe nút 6/8 trong bài: chấm vừa nằm ở số 4.', loi: 'Nhấn phách 4 của 6/8 mạnh bằng phách 1, nghe như hai ô 3/8.', src: ['wMetre'] },
  ],
  lecture: [
    { k: 'h', t: 'Nhịp đơn' },
    { k: 'p', t: '**Nhịp đơn** là nhịp mà mỗi ô chỉ có **một** phách mạnh. Có hai kiểu: 2 phách (mạnh, nhẹ) và 3 phách (mạnh, nhẹ, nhẹ).' },
    { k: 'p', t: 'Hay gặp: **2/4, 3/4, 3/8**.' },
    { k: 'nhip', meters: ['2/4', '3/4', '3/8'] },
    { k: 'h', t: 'Nhịp phức' },
    { k: 'p', t: '**Nhịp phức** (sách khác gọi là nhịp kép) là **ghép nhiều nhịp đơn cùng loại** vào một ô. Vì vậy trong ô có thêm phách **mạnh vừa** ở đầu mỗi phần ghép.' },
    { k: 'list', items: ['**4/4** = 2/4 + 2/4. Mạnh ở 1, mạnh vừa ở 3.', '**6/8** = 3/8 + 3/8. Mạnh ở 1, mạnh vừa ở 4.', '**9/8** = ba lần 3/8. **12/8** = bốn lần 3/8.'] },
    { k: 'nhip', meters: ['4/4', '6/8', '9/8', '12/8'], note: 'Nghe chỗ chấm vừa: đó là nơi một nhịp đơn mới bắt đầu.' },
    { k: 'vd', h: 'Dễ hình dung', t: ['Nhịp đơn là một toa tàu. Nhịp phức là nhiều toa **giống nhau** móc lại, đầu mỗi toa nảy nhẹ một cái.'] },
    { k: 'h', t: '6/8 khác 3/4 ở chỗ nào?' },
    { k: 'p', t: 'Cả hai đều dài bằng 6 nốt móc đơn. Khác ở cách **gom nhóm**:' },
    { k: 'list', items: ['**3/4** gom thành **3 nhóm 2**: MỘT và hai và ba và.', '**6/8** gom thành **2 nhóm 3**: MỘT hai ba BỐN năm sáu.'] },
    { k: 'p', t: 'Vì vậy 6/8 nghe lắc lư theo **2 nhịp lớn**, còn 3/4 nghe xoay vòng theo 3. Khi hát 6/8, bạn nên gõ chân 2 lần mỗi ô, không gõ cả 6.' },
    {
      k: 'khuong',
      items: [
        { t: '3/4: ba nhóm hai', s: { v: 'E4:8> F4:8 G4:8> F4:8 E4:8> D4:8 |', time: '3/4', click: true, bpm: 80 } },
        { t: '6/8: hai nhóm ba', s: { v: 'E4:8> F4:8 G4:8 F4:8> E4:8 D4:8 |', time: '6/8', click: true, bpm: 80 } },
      ],
      note: 'Sáu nốt giống hệt nhau. Nhìn thanh nối: nó cho thấy cách gom nhóm. Dấu > là nốt nhấn.',
    },
    { k: 'khuong', items: [
      { t: 'Một bài đồng dao nhịp 6/8 (Row, Row, Row Your Boat)', s: { v: 'C4:4. C4:4. | C4:4 D4:8 E4:4. | E4:4 D4:8 E4:4 F4:8 | G4:2. |.', time: '6/8', click: true, bpm: 110 } },
    ] },
    { k: 'nho', t: 'Thấy số dưới là **8** và số trên là **6, 9, 12** thì chia số trên cho 3: đó là số lần gõ chân mỗi ô. 6/8 gõ 2, 9/8 gõ 3, 12/8 gõ 4.' },
    { k: 'nho', kind: 'luu-y', t: 'Sách và web tiếng Anh chia khác: **simple meter** là phách chia đôi (gồm cả 4/4), **compound meter** là phách chia ba (6/8, 9/8, 12/8). Theo cách đó 4/4 là “simple”, còn theo cách chia ở đây 4/4 là nhịp phức vì có hai trọng âm. Gặp tài liệu nào thì xem họ định nghĩa theo kiểu nào.' },
    {
      k: 'bang',
      head: ['Nhịp', 'Loại', 'Thường gặp ở'],
      rows: [
        ['2/4', 'đơn', 'hành khúc, đồng dao, nhiều bài dân ca'],
        ['3/4', 'đơn', 'valse, Happy Birthday'],
        ['4/4', 'phức', 'pop, rock, ballad, rap, EDM'],
        ['6/8', 'phức', 'ballad chậm đung đưa, hát ru'],
        ['12/8', 'phức', 'slow rock, blues chậm'],
      ],
    },
    { k: 'hoi', q: 'Bài 9/8 thì gõ chân mấy lần mỗi ô?', o: ['9', '2', '3', '4'], a: 2, e: 'Chia 9 cho 3: ba phách lớn.' },
    { k: 'lam', h: 'Làm thử', steps: ['Bấm nghe 6/8 rồi vỗ đùi ở 1 và 4, vỗ nhẹ hai ngón tay ở các số còn lại.', 'Khi quen, thử hát “la la la” đều theo sáu phách.'] },
    { k: 'them', b: [
      { k: 'h', t: 'Đổi qua lại giữa 6/8 và 3/4' },
      { k: 'p', t: 'Vì cùng dài bằng sáu móc đơn, 6/8 và 3/4 đổi chỗ cho nhau rất hay. Bài “America” trong vở West Side Story của Leonard Bernstein luân phiên một ô 6/8 với một ô 3/4: **MỘT** hai ba **BỐN** năm sáu, rồi **MỘT** và **HAI** và **BA** và.' },
      {
        k: 'khuong',
        items: [{ t: 'Một ô 6/8 rồi một ô ba phách', s: { v: 'C5:8> C5:8 C5:8 C5:8> C5:8 C5:8 | C5> C5> C5> |', time: '6/8', click: false, bpm: 110 } }],
        note: 'Tổng độ dài hai ô bằng nhau, chỉ đổi chỗ nhấn.',
      },
      { k: 'h', t: 'Lắc lư kiểu 6/8 trong bài 4/4' },
      { k: 'p', t: 'Nhiều bài chậm ghi 4/4 nhưng mỗi phách chia ba, nghe y như 12/8. Bạn đếm bốn phách lớn, bên trong mỗi phách là “một hai ba”. Ghi kiểu nào cũng được, miễn người chơi hiểu.' },
      { k: 'nho', kind: 'luu-y', t: 'Đi thi hoặc đọc sách tiếng Anh thì theo định nghĩa của họ: 4/4 là **simple quadruple**, 6/8 là **compound duple**.' },
    ] },
  ],
  nho: [
    '**Nhịp đơn**: một phách mạnh mỗi ô.',
    '**Nhịp phức**: ghép nhiều nhịp đơn cùng loại.',
    '6/8 là 2 nhóm 3, 3/4 là 3 nhóm 2.',
    'Tiếng Anh: simple là phách chia đôi, compound là phách chia ba, nên 4/4 thuộc simple.',
  ],
  notes: [
    { h: '6/8 là hai nhóm ba', tag: 'Cốt lõi', p: '3/4 là ba nhóm hai.' },
    { h: 'Chia số trên cho 3', tag: 'Cách làm', p: 'Số dưới là 8, số trên 6, 9, 12: ra số lần gõ chân.' },
    { h: 'Hai cách gọi', tag: 'Hay nhầm', p: 'Tiếng Anh xếp 4/4 vào simple meter vì phách chia đôi.' },
  ],
  ex: [
    { t: 'mc', q: 'Nhịp đơn là nhịp như thế nào?', o: ['Mỗi ô có một phách mạnh', 'Mỗi ô có một nốt', 'Chỉ dùng nốt đen', 'Chỉ có một nhạc cụ chơi'], a: 0, e: 'Một ô, một trọng âm: 2/4, 3/4, 3/8.' },
    { t: 'mc', q: '4/4 do những nhịp đơn nào ghép lại?', o: ['2/4 + 2/4', '3/4 + 1/4', '3/8 + 3/8', 'Không ghép được'], a: 0, e: 'Hai lần 2/4 nên có mạnh ở 1 và mạnh vừa ở 3.' },
    { t: 'mc', q: 'Trong 6/8, phách mạnh vừa nằm ở đâu?', o: ['Phách 4', 'Phách 3', 'Phách 2', 'Phách 6'], a: 0, e: '6/8 = 3/8 + 3/8, phần sau bắt đầu ở phách 4.' },
    { t: 'mc', q: 'Ô này là 3/4 hay 6/8? Nhìn cách nối nốt.', o: ['6/8', '3/4'], a: 0, e: 'Hai nhóm, mỗi nhóm 3 móc đơn: 6/8.', score: { v: 'G4:8 A4:8 B4:8 A4:8 G4:8 F4:8 |', time: '6/8' } },
    { t: 'mc', q: 'Hát bài 12/8 thì nên gõ chân mấy lần mỗi ô?', o: ['4', '12', '3', '6'], a: 0, e: '12 chia 3 bằng 4 nhịp lớn.' },
    { t: 'mc', q: 'Nghe đoạn này. Đây là nhịp nào?', o: ['6/8', '3/4', '2/4'], a: 0, e: 'Mạnh nhẹ nhẹ, vừa nhẹ nhẹ, đi nhanh theo từng nhóm ba.', play: [[48, 60], 72, 72, [55, 60], 72, 72, [48, 60], 72, 72, [55, 60], 72, 72], gap: 0.27 },
    { t: 'mc', q: 'Vì sao tài liệu tiếng Anh xếp 4/4 vào “simple meter”?', o: ['Vì họ xét phách chia đôi hay chia ba', 'Vì 4/4 dễ chơi', 'Vì 4/4 chỉ có một trọng âm', 'Vì họ viết sai'], a: 0, e: 'Simple nghĩa là mỗi phách chia đôi. Hai cách phân loại dựa trên hai câu hỏi khác nhau.' },
    { t: 'mc', q: 'Nhịp 6/8 gồm gì?', o: ['2 nhóm, mỗi nhóm 3 nốt móc đơn', '6 nốt đen', '3 nhóm, mỗi nhóm 2 nốt đen', '8 nốt trắng'], a: 0, e: '6/8 là 2 nhóm × 3 móc đơn, cảm giác đung đưa.' },
    { t: 'mc', q: 'Bài “America” của Bernstein đổi qua lại giữa hai nhịp nào?', o: ['4/4 và 2/4', '5/4 và 7/4', '6/8 và 3/4', '2/2 và 9/8'], a: 2, e: 'Hai nhịp dài bằng nhau, khác chỗ nhấn.' },
    { t: 'mc', q: 'Nghe đoạn này. Mỗi phách lớn chia làm mấy?', o: ['3', '2', '4', '5'], a: 0, e: '6/8: hai phách lớn, mỗi phách ba móc đơn.', score: { v: 'G4:8> G4:8 G4:8 G4:8> G4:8 G4:8 |', time: '6/8', click: true } },
  ],
};

export default unit;
