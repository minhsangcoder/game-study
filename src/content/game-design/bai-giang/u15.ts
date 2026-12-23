// Bài giảng: Ý tưởng và thử thị trường.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Ý tưởng là kỹ năng, không phải may mắn', 'Ideas are a skill, not luck'] },
  { k: 'p', t: ['Chờ cảm hứng thì mỗi năm có một ý tưởng. Dùng phương pháp thì mỗi buổi có mười ý tưởng, chín cái dở và một cái đáng thử. **SCAMPER** là bảy câu hỏi để vặn một game có sẵn thành thứ khác.', 'Waiting for inspiration yields one idea a year. A method yields ten an hour: nine bad and one worth testing. **SCAMPER** is seven questions that twist an existing game into something else.'] },
  { k: 'bang', head: [['Chữ', 'Letter'], ['Câu hỏi', 'Question'], ['Vặn game Rắn săn mồi', 'Twisting Snake']], rows: [
    ['Substitute', ['Thay thứ gì?', 'Replace what?'], ['Rắn thành đoàn tàu chở khách', 'The snake becomes a train']],
    ['Combine', ['Gộp với gì?', 'Combine with?'], ['Rắn + bắn súng: mỗi đốt là một tháp pháo', 'Snake + shooter: each segment is a turret']],
    ['Adapt', ['Mượn từ đâu?', 'Borrow from?'], ['Mượn lá bài: nhặt lá thay vì táo', 'Cards: collect cards instead of apples']],
    ['Modify', ['Phóng to, thu nhỏ?', 'Bigger, smaller?'], ['100 người trên một bàn', '100 players on one board']],
    ['Put to other use', ['Dùng cho việc khác?', 'Another use?'], ['Dạy gõ phím: gõ đúng chữ để rẽ', 'Typing tutor: type to turn']],
    ['Eliminate', ['Bỏ thứ gì?', 'Remove what?'], ['Bỏ điều khiển: chỉ được đặt tường', 'No steering: you only place walls']],
    ['Reverse', ['Đảo ngược?', 'Reverse?'], ['Bạn là quả táo, phải chạy trốn', 'You are the apple, running away']],
  ] },
  { k: 'h', t: ['Clone, cải tiến hay làm mới?', 'Clone, improve or invent?'] },
  { k: 'p', t: ['Người chơi muốn **quen thuộc cộng một chút lạ**. Lạ hoàn toàn thì họ không biết bắt đầu từ đâu, quen hoàn toàn thì họ không có lý do bỏ game cũ. Một tỉ lệ dễ nhớ: giữ phần lớn, đổi **một** điều cốt lõi.', 'Players want **familiar plus a little new**. All new and they cannot start; all familiar and they have no reason to switch. A handy ratio: keep most of it, change **one** core thing.'] },
  { k: 'nho', kind: 'luu-y', t: ['Luật chơi nhìn chung không được bảo hộ bản quyền, còn hình ảnh, âm nhạc, nhân vật, tên và mã nguồn thì có. Học cơ chế, tự làm mọi thứ còn lại, và hỏi người hiểu luật khi định kinh doanh.', 'Game rules are generally not covered by copyright, while art, music, characters, names and code are. Learn mechanics, make the rest yourself, and consult a professional before going commercial.'] },
  { k: 'h', t: ['Thử thị trường trước khi làm xong', 'Test the market before finishing'] },
  { k: 'p', t: ['**CPI** là số tiền quảng cáo để có một lượt cài. Studio thường quay video gameplay thật từ bản thử, chạy quảng cáo nhỏ, rồi xem người ta có bấm không. Nó trả lời câu hỏi mà bạn bè không trả lời được: “người lạ có quan tâm không?”.', '**CPI** is the ad cost of one install. Studios record real gameplay from a prototype, run small ads and see who taps. It answers what friends cannot: “do strangers care?”.'] },
  { k: 'doc', doc: { n: 'phep-tinh.md', l: [['Chi 1.000.000đ quảng cáo, được 400 lượt cài', 'Spend 1,000,000 VND, get 400 installs'], ['CPI = 1.000.000 ÷ 400 = 2.500đ', 'CPI = 1,000,000 ÷ 400 = 2,500 VND'], ['Mỗi người mang lại (LTV) 1.800đ → lỗ 700đ mỗi người', 'Each player brings (LTV) 1,800 VND → lose 700 each'], ['Cách cứu: giảm CPI (video, chủ đề) hoặc tăng LTV (giữ chân, gói nạp)', 'Fix: lower CPI (video, theme) or raise LTV (retention, offers)']] } },
  { k: 'hoi', q: ['LTV là 3.000đ, CPI là 2.500đ. Kết luận nào thận trọng nhất?', 'LTV is 3,000 VND and CPI 2,500 VND. Which conclusion is most careful?'], o: [['Chắc chắn lãi, đổ hết tiền', 'Guaranteed profit, spend everything'], ['Đang có lãi mỏng ở quy mô nhỏ, tăng dần và theo dõi vì CPI thường tăng khi chi nhiều hơn', 'A thin margin at small scale; grow gradually because CPI often rises with spend'], ['Lỗ nặng', 'A heavy loss']], a: 1, e: ['Còn phải trừ phí cửa hàng, thuế, lương. Và nhóm dễ thuyết phục nhất luôn cài trước.', 'Store fees, tax and salaries still come off. And the easiest people to convince always install first.'] },
  { k: 'h', t: ['Bản pitch: mỗi trang một ý', 'The pitch deck: one idea per slide'] },
  { k: 'list', num: true, items: [['Một hình và một câu: game là gì.', 'One image, one line: what it is.'], ['Video 20 giây chơi thật.', '20 seconds of real play.'], ['Vì sao người chơi muốn thứ này, có số thử nghiệm.', 'Why players want it, with test numbers.'], ['Kiếm tiền thế nào, so với 2–3 game tương tự.', 'How it earns, against 2–3 similar games.'], ['Nhóm, mốc thời gian, cần gì.', 'Team, milestones, the ask.']] },
  { k: 'lam', h: ['Thực hành: 10 ý tưởng trong 20 phút', 'Practice: 10 ideas in 20 minutes'], steps: [['Chọn một game cũ ai cũng biết.', 'Take an old game everyone knows.'], ['Mỗi chữ của SCAMPER viết ít nhất 1 ý, đặt giờ 20 phút, không phán xét.', 'Write at least 1 idea per SCAMPER letter in 20 minutes without judging.'], ['Chọn ý có động từ hấp dẫn nhất.', 'Pick the one with the most tempting verbs.'], ['Vẽ một khung hình quảng cáo. Người lạ nhìn 3 giây có hiểu chơi thế nào không?', 'Sketch one ad frame. Would a stranger get the gameplay in 3 seconds?']] },
];
export default lecture;
