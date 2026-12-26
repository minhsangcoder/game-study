// Luyện tai và hát theo: nghe ra nốt, quãng, hợp âm.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Bạn đã biết quãng 5 có bảy nửa cung. Nhưng nghe một câu hát, bạn có nhận ra nó không? Bài này chuyển kiến thức từ mắt sang tai.',
  src: ['wEar', 'wRel', 'wCent', 'wSol', 'musicca'],
  tu: [
    { t: 'Luyện tai (ear training)', n: 'Tập nhận ra nốt, quãng, hợp âm, tiết tấu chỉ bằng tai.', dung: 'Nghe, đoán, kiểm tra, rồi hát lại.', vd: 'Chép lại một đoạn nhạc từ bản thu là một cách luyện tai quen thuộc của nhạc công.', loi: 'Chỉ nghe mà không đoán thành lời. Đoán rồi mới biết mình sai ở đâu.', src: ['wEar'] },
    { t: 'Cao độ tương đối (relative pitch)', n: 'Nhận ra nốt nhờ so với một nốt mốc đã biết.', dung: 'Cho bạn nghe Đô, rồi hỏi nốt sau là gì.', vd: 'Phần lớn nhạc công chơi theo tai dựa vào khả năng này, và nó tập được.', loi: 'Nghĩ phải có tai bẩm sinh mới học nhạc được.', src: ['wRel'] },
    { t: 'Cao độ tuyệt đối (perfect pitch)', n: 'Gọi đúng tên nốt mà không cần nốt mốc.', dung: 'Ít gặp, và không cần thiết để hát hay làm nhạc.', vd: 'Nghe một tiếng đàn bất kỳ rồi nói ngay “Fa thăng”.', loi: 'Lấy nó làm tiêu chuẩn “có năng khiếu”.', src: ['wRel', 'wEar'] },
  ],
  lecture: [
    { k: 'h', t: 'Nghe bằng mốc, không nghe bằng trí nhớ' },
    { k: 'p', t: 'Rất ít người nghe một nốt là gọi được tên. Đa số nhạc công làm theo cách khác: họ có một **nốt mốc**, rồi nghe xem nốt sau cao hay thấp hơn mốc bao nhiêu. Khả năng đó gọi là **cao độ tương đối**, và tập được.' },
    { k: 'vd', h: 'Dễ hình dung', t: ['Nhìn một cái cây đứng một mình, bạn khó đoán nó cao mấy mét. Đứng cạnh một người thì đoán được ngay. Nốt mốc là người đứng cạnh cái cây.'] },
    { k: 'h', t: 'Bước 1: nghe rồi hát lại' },
    { k: 'p', t: 'Bấm nghe, chờ hết tiếng, rồi hát lại đúng hai nốt bằng “la”. Hát lại là bước quan trọng nhất: nghe thấy quen chưa chắc đã nắm được, hát ra được thì chắc.' },
    {
      k: 'nghe',
      items: [
        { t: 'Lên một bước', seq: [60, 62], gap: 0.7 },
        { t: 'Lên quãng 3', seq: [60, 64], gap: 0.7 },
        { t: 'Lên quãng 5', seq: [60, 67], gap: 0.7 },
        { t: 'Lên quãng 8', seq: [60, 72], gap: 0.7 },
      ],
      note: 'Hát thấp hơn hoặc cao hơn một quãng tám vẫn là đúng nốt. Chọn tầng vừa giọng bạn.',
    },
    { k: 'h', t: 'Bước 2: gọi tên' },
    { k: 'p', t: 'Hát lại được rồi mới gọi tên. Hỏi mình hai câu: **nốt sau cao hay thấp hơn**, và **gần hay xa**. Liền bậc là quãng 2, nhảy qua một nốt là quãng 3, nhảy hẳn một khoảng vững là quãng 5.' },
    { k: 'lab', id: 'luyen-tai' },
    { k: 'nho', t: 'Mỗi ngày vài phút, đều đặn. Sai câu nào thì bấm nghe lại câu đó và hát theo trước khi sang câu mới.' },
    { k: 'h', t: 'Bước 3: nghe hợp âm' },
    { k: 'p', t: 'Với hợp âm, đừng cố nghe đủ ba nốt. Hỏi đúng một câu: **sáng hay tối?** Sáng là trưởng, tối là thứ. Quen rồi mới thêm hai loại lạ: giảm nghe căng và co lại, tăng nghe lơ lửng.' },
    { k: 'nghe', items: [{ t: 'Trưởng', seq: [[60, 64, 67]] }, { t: 'Thứ', seq: [[60, 63, 67]] }, { t: 'Giảm', seq: [[60, 63, 66]] }, { t: 'Tăng', seq: [[60, 64, 68]] }] },
    { k: 'nho', kind: 'luu-y', t: 'Đừng lên quá nhanh. Đoán đúng gần hết trưởng với thứ rồi mới thêm giảm và tăng.' },
    { k: 'h', t: 'Hát theo tên nốt' },
    { k: 'p', t: 'Hát gam bằng tên nốt giúp tai gắn độ cao với cái tên. Làm ba vòng: **nghe** hết một lượt, **hát cùng** tiếng đàn, rồi **tự hát** và chỉ bấm đàn ở nốt cuối để kiểm tra.' },
    { k: 'nghe', items: [
      { t: 'Gam Đô trưởng đi lên', seq: [60, 62, 64, 65, 67, 69, 71, 72], gap: 0.55 },
      { t: 'Đi xuống', seq: [72, 71, 69, 67, 65, 64, 62, 60], gap: 0.55 },
      { t: 'Gam La thứ đi lên', seq: [57, 59, 60, 62, 64, 65, 67, 69], gap: 0.55 },
    ] },
    {
      k: 'hoi',
      q: 'Nghe hợp âm lạ, câu nào nên hỏi mình đầu tiên?',
      o: ['Có mấy nốt?', 'Nhạc cụ gì chơi?', 'Sáng hay tối?', 'Bao nhiêu BPM?'],
      a: 2,
      e: 'Sáng hay tối là phân biệt trưởng với thứ, phần dễ nghe ra nhất.',
    },
    { k: 'lam', h: 'Bài tập mỗi ngày', steps: [
      'Hát gam Đô trưởng lên rồi xuống bằng tên nốt, chậm.',
      'Làm 10 câu ở ô luyện tai phía trên. Ghi lại số câu đúng.',
      'Chọn một câu hát bạn thích, dò nốt đầu trên đàn, rồi tìm từng nốt sau.',
      'Cuối tuần so số câu đúng với đầu tuần.',
    ] },
    { k: 'them', b: [
      { k: 'h', t: 'Nghe vai trò thay vì nghe quãng' },
      { k: 'p', t: 'Trong một bài hát, có cách nhanh hơn là nghe xem nốt đó **đứng ở bậc nào** của gam. Nốt “đã về nhà” là bậc 1. Nốt “chỉ thiếu một chút là về” là bậc 7. Nốt “vững nhưng chưa xong” là bậc 5.' },
      {
        k: 'nghe',
        items: [
          { t: 'Đô trưởng, rồi bậc 5', seq: [[60, 64, 67], [], 67], gap: 0.8 },
          { t: 'Đô trưởng, rồi bậc 7', seq: [[60, 64, 67], [], 71], gap: 0.8 },
          { t: 'Đô trưởng, rồi bậc 4', seq: [[60, 64, 67], [], 65], gap: 0.8 },
        ],
        note: 'Nghe hợp âm trước để tai biết nhà ở đâu.',
      },
      { k: 'h', t: 'Hát lệch bao nhiêu là nhiều?' },
      { k: 'p', t: 'App đo giọng ghi độ lệch bằng cent, 100 cent là nửa cung. Người lớn thường nghe ra khi lệch khoảng 25 cent. Kim đứng yên ở số 0 là chuyện không có: giọng thật luôn rung nhẹ.' },
      { k: 'list', items: [
        '**Luôn thấp hơn nốt**: thường do hụt hơi ở cuối câu. Lấy hơi sớm hơn, hát câu ngắn lại.',
        '**Chỉ thấp ở nốt cao**: tông hơi cao so với giọng. Hạ một hoặc hai nửa cung.',
        '**Lệch ở chỗ nhảy xa**: tập riêng quãng đó bằng hai nốt, rồi ghép lại vào câu.',
      ] },
      { k: 'nho', kind: 'luu-y', t: 'Ba cách sửa trên là kinh nghiệm luyện tập, không phải kết luận y khoa. Hát mà đau hoặc khàn kéo dài thì nghỉ và đi khám.' },
      { k: 'h', t: 'Nam và nữ hát cùng bài' },
      { k: 'p', t: 'Nam hát theo giọng nữ thường thấp hơn một quãng tám và vẫn đúng nốt. Nếu cả hai tầng đều khó với thì mới phải dịch giọng.' },
    ] },
  ],
  nho: [
    'Nghe, hát lại, gọi tên, rồi mới kiểm tra.',
    'Cao độ tương đối: so với nốt mốc. Tập được.',
    'Hợp âm: hỏi sáng hay tối trước.',
    'Hát lệch một quãng tám vẫn là cùng tên nốt.',
    '100 cent là nửa cung. Lệch khoảng 25 cent là đa số người nghe ra.',
  ],
  hoiDap: [
    { q: 'Tôi hát hay bị lệch, có phải “điếc nốt” không?', b: [
      { k: 'p', t: 'Thường là không. Nhiều người nghe ra được mình sai nhưng chưa điều khiển được giọng. Thử nghe hai nốt và chỉ trả lời nốt nào cao hơn: nếu phần lớn đúng thì tai bạn ổn, phần cần tập là giọng.' },
    ] },
  ],
  notes: [
    { h: 'Hát lại trước, gọi tên sau', tag: 'Cách làm', p: 'Hát ra được thì mới chắc là đã nghe ra.' },
    { h: 'Tương đối và tuyệt đối', tag: 'Phân biệt', p: 'Tương đối là so với nốt mốc, tập được. Tuyệt đối thì hiếm và không bắt buộc.' },
    { h: 'Sáng hay tối?', tag: 'Mẹo', p: 'Câu hỏi đầu tiên khi nghe hợp âm.' },
  ],
  ex: [
    { t: 'mc', q: 'Nghe quãng này. Đây là quãng gì?', o: ['Quãng 5 đúng', 'Quãng 4 đúng', 'Quãng 3 trưởng', 'Quãng 6 trưởng'], a: 0, e: 'Đô – Sol, 7 nửa cung.', play: [60, 67] },
    { t: 'mc', q: 'Nghe quãng này. Đây là quãng gì?', o: ['Quãng 3 thứ', 'Quãng 3 trưởng', 'Quãng 2 trưởng', 'Quãng 4 đúng'], a: 0, e: 'Rê – Fa, 3 nửa cung.', play: [62, 65] },
    { t: 'mc', q: 'Nghe hợp âm này. Đây là loại gì?', o: ['Thứ', 'Trưởng', 'Tăng', 'Sus4'], a: 0, e: 'La – Đô – Mi: La thứ.', play: [[57, 60, 64]] },
    { t: 'dan', q: 'Bấm Nghe, rồi bấm đúng nốt vừa nghe trên đàn.', from: 60, to: 71, a: [4], e: 'Đó là nốt Mi.', play: [64] },
    { t: 'dan', q: 'Bấm Nghe, rồi bấm đúng nốt vừa nghe trên đàn.', from: 60, to: 71, a: [7], e: 'Đó là nốt Sol.', play: [67] },
    { t: 'dan', q: 'Bấm Nghe, rồi bấm đúng nốt vừa nghe.', from: 60, to: 71, a: [9], e: 'Đó là nốt La.', play: [69] },
    { t: 'mc', q: 'Nghe hai nốt. Nốt sau thế nào so với nốt đầu?', o: ['Thấp hơn, liền bậc', 'Cao hơn, liền bậc', 'Thấp hơn một quãng tám', 'Bằng nhau'], a: 0, e: 'Mi xuống Rê: xuống một bậc.', play: [64, 62] },
    { t: 'mc', q: 'Nghe hợp âm này. Đây là loại gì?', o: ['Trưởng', 'Thứ', 'Giảm', 'Tăng'], a: 3, e: 'Đô Mi Sol♯: 4 + 4 nửa cung, nghe lơ lửng.', play: [[60, 64, 68]] },
    { t: 'mc', q: 'Nam hát thấp hơn giọng mẫu nữ đúng một quãng tám thì sao?', o: ['Sai nốt', 'Vẫn đúng nốt', 'Sai nhịp', 'Phải đổi bài'], a: 1, e: 'Cùng tên nốt, chỉ khác tầng.' },
    { t: 'mc', q: 'Cao độ tương đối là gì?', o: ['Nhận ra nốt nhờ so với một nốt mốc', 'Gọi tên nốt mà không cần mốc', 'Hát to nhỏ đúng lúc', 'Đo tần số bằng máy'], a: 0, e: 'Gọi tên không cần mốc là cao độ tuyệt đối.' },
    { t: 'mc', q: 'App báo bạn lệch −30 cent. Nghĩa là gì?', o: ['Hát thấp hơn nốt chuẩn một chút', 'Hát cao hơn nốt chuẩn một chút', 'Hát chậm 30%', 'Hát nhỏ 30%'], a: 0, e: 'Số âm là thấp. 30 cent chưa tới một phần ba nửa cung.' },
  ],
};

export default unit;
