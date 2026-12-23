// Bài giảng: Kiến thức nền đi phỏng vấn.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Người phỏng vấn thật sự tìm gì?', 'What are interviewers looking for?'] },
  { k: 'p', t: ['Họ không chấm bạn thuộc định nghĩa. Họ muốn biết: bạn có **suy nghĩ có hệ thống** không, có **đã tự làm** gì chưa, và làm chung có **dễ chịu** không. Mỗi câu trả lời nên chạm ít nhất một trong ba điều đó.', 'They do not grade memorised definitions. They want to know whether you **think systematically**, have **made things**, and are **good to work with**. Each answer should touch at least one.'] },
  { k: 'h', t: ['Khung trả lời: định nghĩa, ví dụ, bài học', 'Answer frame: define, example, lesson'] },
  { k: 'vd', h: ['“Game feel là gì?”', '“What is game feel?”'], t: [['**Định nghĩa (1 câu):** là cảm giác khi điều khiển, từ lúc bấm nút tới lúc thấy và nghe phản hồi.', '**Define (1 line):** how control feels, from pressing a button to seeing and hearing the response.'], ['**Ví dụ của bạn:** trong bản thử của mình, nhân vật nhảy bị “hụt” ở mép. Mình cho nhảy trễ một phần mười giây và nhớ phím bấm sớm.', '**Your example:** in my prototype jumps “missed” at ledges. I added a tenth of a second of coyote time and an input buffer.'], ['**Bài học:** người thử không nhận ra thay đổi, nhưng số lần rơi giảm và họ thôi phàn nàn. Từ đó mình luôn thử điều khiển trước khi vẽ.', '**Lesson:** testers did not notice the change, but falls dropped and complaints stopped. Since then I test controls before art.']] },
  { k: 'p', t: ['Nếu bạn chưa có ví dụ của riêng mình, thử ô này rồi kể lại bằng lời của bạn:', 'If you have no example yet, try this lab and describe it in your own words:'] },
  { k: 'lab', id: 'nhay' },
  { k: 'nho', kind: 'luu-y', t: ['Chỉ kể việc bạn thật sự đã làm. Người phỏng vấn sẽ hỏi tiếp “em chỉnh con số nào?”, và câu trả lời bịa sẽ lộ ngay ở đó.', 'Only tell what you really did. They will ask “which number did you change?” and an invented story ends there.'] },
  { k: 'h', t: ['Phân biệt nhanh các dòng game', 'Telling game segments apart'] },
  { k: 'bang', head: [['', ''], 'Casual', 'Mid-core', 'Hardcore'], rows: [
    [['Phiên chơi', 'Session'], ['1–5 phút', '1–5 min'], ['15–40 phút', '15–40 min'], ['Từ 1 giờ', '1 hour or more']],
    [['Học luật', 'Learning'], ['Vài giây', 'Seconds'], ['Vài ngày', 'Days'], ['Hàng tuần', 'Weeks']],
    [['Khi thua', 'On losing'], ['Chơi lại ngay', 'Retry at once'], ['Nâng cấp rồi thử lại', 'Upgrade, retry'], ['Luyện tay, học lại', 'Practise and study']],
    [['Ví dụ', 'Example'], ['Ghép 3 ô', 'Match-3'], ['Chiến thuật thẻ tướng', 'Hero strategy'], ['Nhập vai hành động khó', 'Tough action RPG']],
  ] },
  { k: 'h', t: ['Đọc chỉ số như thám tử', 'Read metrics like a detective'] },
  { k: 'p', t: ['Con số chỉ cho biết **chuyện gì** xảy ra, không nói **vì sao**. Trả lời tốt là đưa ra vài giả thuyết, rồi nói cách kiểm tra từng cái.', 'Numbers say **what** happened, not **why**. A good answer offers several hypotheses and how to check each.'] },
  { k: 'doc', doc: { n: 'level-15.md', l: [['Dữ liệu: 30% người chơi bỏ game ở level 15', 'Data: 30% of players quit at level 15'], ['Giả thuyết 1: quá khó → xem tỉ lệ thua so với level 14, 16', 'Hypothesis 1: too hard → compare fail rates with 14 and 16'], ['Giả thuyết 2: vật cản mới khó hiểu → xem video người mới chơi', 'Hypothesis 2: unclear new obstacle → watch newcomers play'], ['Giả thuyết 3: hết nội dung vui → xem họ bỏ sau khi THẮNG hay THUA', 'Hypothesis 3: nothing exciting ahead → did they quit after a WIN or a LOSS'], ['Hành động: sửa một thứ, thử với một nửa người chơi (A/B)', 'Action: change one thing and A/B test it']] } },
  { k: 'hoi', q: ['“Bạn cân bằng một nhân vật thế nào?” Câu mở đầu nào tốt nhất?', '“How would you balance a character?” Which opening is best?'], o: [['Em sẽ giảm sát thương 10%.', 'I would cut damage by 10%.'], ['Em hỏi trước: nhân vật này sinh ra để làm gì, và số liệu nào cho thấy nó đang lệch?', 'First I ask what the character is for, and which data shows it is off.'], ['Em dựa vào cảm giác.', 'I go by feel.']], a: 1, e: ['Xác định mục tiêu và bằng chứng trước khi động vào con số. Đó là tư duy hệ thống mà họ tìm.', 'Goal and evidence come before numbers. That is the systematic thinking they want.'] },
  { k: 'h', t: ['Hai câu trả lời mẫu, một yếu một mạnh', 'Two sample answers, weak and strong'] },
  { k: 'p', t: ['**Câu hỏi:** “Core loop là gì?”', '**Question:** “What is a core loop?”'] },
  { k: 'so', bad: ['“Core loop là vòng lặp cốt lõi, rất quan trọng trong game vì nó giúp giữ chân người chơi.”', '“A core loop is the central loop. It is very important because it retains players.”'], good: ['“Là chuỗi việc người chơi lặp lại, và phần thưởng cuối vòng nuôi vòng sau. Ví dụ game trồng trọt: trồng, thu hoạch, bán, mua hạt tốt hơn. Bản thử của em từng có vòng hỏng vì tiền không có chỗ tiêu, em thêm hạt giống mới ở mỗi mốc và người chơi thử chơi lâu hơn.”', '“It is the set of actions players repeat, where the reward feeds the next round. In a farming game: plant, harvest, sell, buy better seeds. My prototype broke because money had no use; I added new seeds at each milestone and testers played longer.”'] },
  { k: 'p', t: ['Bản mạnh có đủ ba mảnh: định nghĩa ngắn, ví dụ cụ thể, một lần tự làm. Nói khoảng 40 giây. Chỉ kể điều bạn thật sự đã làm: người phỏng vấn sẽ hỏi tiếp.', 'The strong one has three parts: a short definition, a concrete example, something you did. About 40 seconds. Only tell what you truly did, because follow-up questions will come.'] },
  { k: 'h', t: ['Những thứ nên có trong portfolio', 'What to put in a portfolio'] },
  { k: 'bang', head: [['Món', 'Item'], ['Chứng minh', 'Proves'], ['Làm trong', 'Takes']], rows: [
      [['1 bản chơi được nhỏ, có link', '1 small playable with a link'], ['Làm tới cùng được', 'You finish things'], ['2–4 tuần', '2–4 weeks']],
      [['1 GDD 5–10 trang', '1 GDD of 5–10 pages'], ['Viết để người khác làm theo', 'You write to be built from'], ['1 tuần', '1 week']],
      [['1 bảng cân bằng có công thức', '1 balance sheet with formulas'], ['Nghĩ bằng số', 'You think in numbers'], ['2 ngày', '2 days']],
      [['1 bài tháo game', '1 teardown'], ['Quan sát sâu', 'You observe well'], ['1 ngày', '1 day']],
    ] },
  { k: 'nho', t: ['Mỗi món thêm 3 dòng: vấn đề là gì, bạn làm phần nào, học được gì. Làm nhóm thì ghi rõ phần của mình.', 'Add 3 lines to each: the problem, your part, what you learned. For team work, state your share clearly.'] },
  { k: 'lam', h: ['Thực hành: 3 câu chuyện của bạn', 'Practice: your 3 stories'], steps: [['Viết 3 chuyện thật: một lần làm được, một lần thất bại, một lần làm chung khó khăn.', 'Write 3 true stories: a success, a failure, a hard collaboration.'], ['Mỗi chuyện 4 câu: tình huống, việc bạn làm, kết quả, bài học.', 'Four lines each: situation, your action, result, lesson.'], ['Đọc to, đặt giờ 60 giây mỗi chuyện.', 'Read aloud, 60 seconds each.']] },
];
export default lecture;
