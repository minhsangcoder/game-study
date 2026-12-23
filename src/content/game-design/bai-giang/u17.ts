// Bài giảng: 15 câu hỏi phỏng vấn GD.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Đừng học thuộc 15 câu trả lời', 'Do not memorise 15 answers'] },
  { k: 'p', t: ['Người phỏng vấn đổi cách hỏi một chút là câu học thuộc đổ ngay. Hãy nhớ **nhóm câu hỏi** và **khung nghĩ** của mỗi nhóm, rồi lắp câu chuyện của bạn vào.', 'One twist in the question breaks a memorised answer. Remember the **question family** and its **thinking frame**, then plug in your own story.'] },
  { k: 'bang', head: [['Nhóm', 'Family'], ['Họ kiểm tra', 'They test'], ['Khung trả lời', 'Frame']], rows: [
    [['Nền tảng (1–4)', 'Basics (1–4)'], ['Hiểu bản chất', 'Real understanding'], ['Định nghĩa → ví dụ → bài học', 'Define → example → lesson']],
    [['Quy trình (5–8)', 'Process (5–8)'], ['Cách làm việc', 'How you work'], ['Tình huống → việc làm → kết quả', 'Situation → action → result']],
    [['Nội dung (9–11)', 'Content (9–11)'], ['Biết ưu tiên', 'Prioritising'], ['Mục tiêu → lựa chọn → đánh đổi', 'Goal → options → trade-off']],
    [['Tâm lý, tiền, cân bằng (12–15)', 'Psychology, money, balance (12–15)'], ['Dùng số và có trách nhiệm', 'Numbers and responsibility'], ['Dữ liệu → giả thuyết → thử', 'Data → hypothesis → test']],
  ] },
  { k: 'h', t: ['Câu khó: “Thêm tính năng gì cho game này?”', 'A hard one: “What feature would you add?”'] },
  { k: 'p', t: ['Cái bẫy là nói ngay một tính năng. Hãy hỏi ngược một câu: “Mục tiêu hiện tại là giữ chân hay doanh thu ạ?”. Rồi đưa 2–3 phương án và chọn bằng cách chấm điểm, chẳng hạn **RICE**:', 'The trap is naming a feature at once. Ask back: “Is the current goal retention or revenue?”. Then offer 2–3 options and score them, for example with **RICE**:'] },
  { k: 'doc', doc: { n: 'rice.md', l: [['điểm = số người chạm tới × mức tác động × độ tin cậy ÷ công sức', 'score = reach × impact × confidence ÷ effort'], ['Chuỗi thắng: 8.000 × 2 × 80% ÷ 2 tuần = 6.400', 'Win streak: 8,000 × 2 × 80% ÷ 2 weeks = 6,400'], ['Bang hội: 3.000 × 3 × 50% ÷ 8 tuần = 562', 'Guilds: 3,000 × 3 × 50% ÷ 8 weeks = 562'], ['Làm chuỗi thắng trước', 'Do win streaks first']] } },
  { k: 'p', t: ['Muốn xếp nhanh mà chưa cần tính, dùng **MoSCoW**: Must (phải có), Should (nên có), Could (có thì tốt), Won’t (lần này không làm). Và nhớ: mỗi tính năng thêm vào là một thứ phải bảo trì mãi.', 'For a quick sort without numbers use **MoSCoW**: Must, Should, Could, Won’t this time. And remember that every feature you add must be maintained forever.'] },
  { k: 'h', t: ['Câu bẫy: “Game nào bạn thấy dở?”', 'A trap: “Which game do you think is bad?”'] },
  { k: 'so', bad: ['“Game X dở tệ, toàn hút tiền, em chẳng hiểu sao có người chơi.”', '“Game X is awful, pure cash grab, no idea why anyone plays.”'], good: ['“Game X em bỏ sau 3 ngày. Phần đánh rất hay, nhưng năng lượng hết sau 10 phút trong khi bạn em có 40 phút trên xe buýt. Nếu được chọn, em thử cho chơi tiếp mà không nhận thưởng.”', '“I left Game X after 3 days. Combat is great, but energy runs out in 10 minutes and I had 40 on the bus. I would test letting people keep playing without rewards.”'], badH: ['Chê', 'Complaining'], goodH: ['Phân tích', 'Analysing'] },
  { k: 'p', t: ['Câu trả lời tốt công nhận điểm mạnh, nêu vấn đề qua trải nghiệm thật, và đề xuất cách thử. Tránh chê game của chính công ty mà không có lý do rõ ràng.', 'A good answer credits strengths, shows the problem through real experience and suggests a test. Avoid criticising the company’s own game without clear reasoning.'] },
  { k: 'h', t: ['Khi không biết câu trả lời', 'When you do not know'] },
  { k: 'list', num: true, items: [['Nói thẳng: “Phần này em chưa làm.”', 'Say so: “I have not done this.”'], ['Nối với thứ gần nhất bạn biết.', 'Link to the nearest thing you know.'], ['Nói cách bạn sẽ tìm ra: “Em sẽ thử với 5 người và đo…”', 'Say how you would find out: “I would test with 5 people and measure…”']] },
  { k: 'hoi', q: ['Cuối buổi họ hỏi “Em có câu hỏi gì không?”. Câu nào ghi điểm nhất?', 'They end with “Any questions?”. Which scores best?'], o: [['Dạ không ạ.', 'No, thanks.'], ['Trong 3 tháng đầu, người ở vị trí này làm tốt thì trông như thế nào ạ?', 'What does doing well in this role look like in the first 3 months?'], ['Công ty làm game gì ạ?', 'What games do you make?']], a: 1, e: ['Câu này cho thấy bạn nghĩ tới việc làm tốt. Hỏi công ty làm game gì cho thấy bạn chưa tìm hiểu.', 'It shows you care about doing the job well. Asking what they make shows no preparation.'] },
  { k: 'h', t: ['Bài test tại nhà: làm trong 3 ngày', 'The take-home test, in 3 days'] },
  { k: 'p', t: ['Nhiều studio gửi đề kiểu: “Thiết kế một tính năng mới cho game X”. Chia thời gian thế này:', 'Many studios send something like “Design a new feature for game X”. Split your time:'] },
  { k: 'bang', head: [['Ngày', 'Day'], ['Làm gì', 'Do'], ['Kết quả', 'Output']], rows: [
      ['1', ['Chơi game X, ghi chỗ người chơi chán hoặc kẹt', 'Play X, note where players get bored or stuck'], ['1 vấn đề có bằng chứng', '1 problem with evidence']],
      ['2', ['Nghĩ 5 cách, chọn 1, viết đặc tả', 'Think of 5 fixes, pick 1, write the spec'], ['3–5 trang, có luồng và trường hợp biên', '3–5 pages with flow and edge cases']],
      ['3', ['Vẽ màn hình, bảng số, nhờ người đọc thử', 'Draw screens and numbers, get a reader'], ['Bản nộp và 1 trang tóm tắt', 'Submission plus a 1-page summary']],
    ] },
  { k: 'mau', id: 'dac-ta' },
  { k: 'h', t: ['Ví dụ trả lời câu “thêm tính năng gì?”', 'Example: “What feature would you add?”'] },
  { k: 'vd', h: ['Cho một game ghép hình tưởng tượng', 'For an imaginary match game'], t: [['**Vấn đề:** ở màn 30, em chơi lại 6 lần và không biết mình thua vì đâu.', '**Problem:** I replayed level 30 six times and never knew why I lost.'], ['**Tính năng:** sau khi thua, cho xem lại 3 lượt cuối, tô sáng nước đi tốt hơn.', '**Feature:** after a loss, replay the last 3 moves and highlight a better one.'], ['**Vì sao:** nuôi cảm giác giỏi lên, khác với việc bán vật phẩm hỗ trợ.', '**Why:** it feeds competence instead of selling a booster.'], ['**Đo:** tỉ lệ chơi lại sau khi thua, và tỉ lệ thắng ở lần tiếp theo. **Rủi ro:** người chơi thấy bị dạy đời, nên cho bỏ qua.', '**Measure:** retry rate after a loss and next-try wins. **Risk:** feeling lectured, so it can be skipped.']] },
  { k: 'lam', h: ['Thực hành: phỏng vấn thử', 'Practice: a mock interview'], steps: [['Bốc ngẫu nhiên 5 trong 15 câu, trả lời mỗi câu 90 giây, ghi âm lại.', 'Draw 5 of the 15 questions, answer each in 90 seconds and record.'], ['Nghe lại: có ví dụ thật chưa, có con số chưa?', 'Listen back: is there a real example, is there a number?'], ['Sửa câu yếu nhất và nói lại.', 'Fix the weakest and say it again.'], ['Trước buổi thật: chơi game của công ty ít nhất 3 ngày, viết 3 điều hay và 1 đề xuất.', 'Before the real one: play their game for 3 days, write 3 strengths and 1 suggestion.']] },
];
export default lecture;
