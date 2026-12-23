// 15 câu hỏi phỏng vấn GD: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u17.ts.
import lecture from '../bai-giang/u17';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Công thức chung: khái niệm ngắn → ví dụ từ dự án của bạn → kết quả hoặc bài học. Nhà tuyển dụng nhớ ví dụ, không nhớ định nghĩa.', 'The formula: short concept → example from your project → result or lesson. Interviewers remember examples, not definitions.'],
  src: ['itviec', 'bartle', 'balance'],
  tu: [
    { t: ['Cách trả lời STAR', 'STAR method'], n: ['Khung kể chuyện khi phỏng vấn: tình huống, nhiệm vụ, việc mình làm, kết quả.', 'An interview storytelling frame: situation, task, action, result.'], dung: ['Nói phần việc mình làm lâu nhất. Kết quả có số thì nêu số.', 'Spend longest on your actions. Give numbers for results.'], vd: ['Ví dụ minh họa: “Người thử lạc ở màn 3. Em cần sửa trong một ngày. Em đổi ánh sáng ở ngã ba. Lần sau 5 người thì 4 người đi đúng.”', 'Illustration: “Testers got lost in level 3. I had one day. I relit the junction. Next time 4 of 5 went the right way.”'], loi: ['Kể “nhóm em” suốt, không rõ em làm gì.', 'Saying “we” throughout, so your part is unclear.'], src: ['wStar'] },
    { t: ['Chấm điểm RICE', 'RICE scoring'], n: ['Cách xếp ưu tiên của Intercom: số người chạm tới × mức tác động × độ chắc chắn ÷ công sức.', 'Intercom’s priority score: reach × impact × confidence ÷ effort.'], dung: ['Không chắc thì hạ độ chắc chắn xuống 50%, đừng để 100% cho mọi dòng.', 'When unsure, drop confidence to 50% rather than using 100% everywhere.'], vd: ['Ví dụ trong bài của Intercom: 450 người × 3 × 100% ÷ 2 tháng công = 675 điểm.', 'From Intercom’s article: 450 people × 3 × 100% ÷ 2 person-months = 675.'], loi: ['Tin con số tuyệt đối. Nó chỉ giúp so các việc với nhau.', 'Trusting the number itself. It only helps compare.'], src: ['rice'] },
    { t: ['Cá voi, cá heo, cá con (mức chi tiền)', 'Whales, dolphins, minnows'], n: ['Cách gọi người trả tiền theo mức chi: cá voi chi nhiều nhất, cá heo ở giữa, cá con chi ít nhất.', 'Labels for paying players by spend: whales most, dolphins in the middle, minnows least.'], dung: ['Trong phỏng vấn, nói thêm người không trả tiền được gì từ game.', 'In interviews, also say what non-payers get.'], vd: ['Có báo cáo thấy một nửa doanh thu đến từ 0,15% người chơi.', 'One report found half of revenue came from 0.15% of players.'], loi: ['Thiết kế cả game chỉ cho nhóm chi nhiều nhất.', 'Designing the whole game for the biggest spenders.'], src: ['wF2p'] },
  ],
  lecture,
  nho: [
    ['Nhớ khung, đừng học thuộc câu trả lời.', 'Learn frames, not scripts.'],
    ['Đề thiết kế thì hỏi mục tiêu và đối tượng trước.', 'On design tasks, ask goal and audience first.'],
    ['Đưa 2–3 phương án rồi chọn, kèm cái giá.', 'Offer 2–3 options, choose one, name its cost.'],
    ['Số tụt thì kiểm tra dữ liệu trước, chia nhỏ sau.', 'When a number drops, check the data, then split.'],
    ['Mỗi câu ít nhất một ví dụ cụ thể của mình.', 'At least one concrete example of your own per answer.'],
    ['Luyện bằng cách nói to và ghi âm.', 'Practise aloud and record it.'],
  ],
  notes: [
    {
      h: ['Câu 1–4: nền tảng', 'Q1–4: basics'],
      tag: ['Nền tảng', 'Basics'],
      p: ['1. Game feel là gì, ví dụ trong dự án? 2. Phân biệt Casual, Mid-core, Hardcore. 3. Bản thiết kế cần 2 phần chính nào? 4. Công việc cụ thể của GD? Trả lời bằng kiến thức bài Kiến thức nền đi phỏng vấn, mỗi câu kèm 1 ví dụ thật: “Mình thêm hit stop 60 ms vào đòn chém, người chơi thử nói đánh đã tay hơn.”', '1. What is game feel, with a project example? 2. Casual vs Mid-core vs Hardcore. 3. Two main parts of a design? 4. What does a GD do? Answer from the Interview fundamentals lesson, each with one real example: “I added a 60 ms hit stop to the slash and testers said it felt punchier.”'],
    },
    {
      h: ['Câu 5–8: quy trình', 'Q5–8: process'],
      tag: ['Quy trình', 'Process'],
      p: ['5. Cân bằng sáng tạo và giới hạn kỹ thuật: bàn với lập trình sớm, làm bản thử nhỏ, phát triển lặp, giữ cảm xúc nhưng đổi cách làm. 6. Công cụ đã dùng: nêu mục đích, điểm mạnh, điểm yếu, thành thật mức độ. 7. Level design: mục tiêu → phác giấy → greybox → playtest → sửa, cấu trúc đầu-giữa-cuối, bố cục trước hình ảnh. 8. Thiết kế game mới: nền tảng, đối tượng và thị trường, cơ chế, câu chuyện, hình ảnh, âm thanh, nhịp độ, nguồn lực.', '5. Creativity vs tech limits: talk to engineers early, prototype small, iterate, keep the feeling but change the method. 6. Tools used: purpose, strengths, weaknesses, honest level. 7. Level design: goal → paper sketch → greybox → playtest → fix, start-middle-end, layout before visuals. 8. New design: platform, audience and market, mechanics, story, visuals, audio, pacing, resources.'],
      tip: ['Ví dụ câu 5: “Server không chịu 100 người đánh boss, mình đổi thành boss tổ đội 4 người, vẫn giữ cảm giác hợp sức.”', 'Example for Q5: “The server couldn\'t handle 100-player bosses, so I made 4-player party bosses that keep the teamwork feeling.”'],
    },
    {
      h: ['Câu 9–11: nội dung và tài liệu', 'Q9–11: content and docs'],
      tag: ['Nội dung', 'Content'],
      p: ['9. Nhiệm vụ, câu đố thu hút: hiểu người chơi, quy tắc rõ và công bằng, phần thưởng xứng đáng, độ khó điều chỉnh được, yếu tố xã hội, làm mới định kỳ. 10. Thêm tính năng dựa vào: phạm vi, đối tượng, ngân sách và thời gian, khả thi kỹ thuật, mức ưu tiên. 11. Ghi chép: Pitch, Vision, Specs trên Notion hoặc Obsidian, sơ đồ trên Miro, có ghi lý do mỗi quyết định.', '9. Engaging quests and puzzles: know players, clear fair rules, worthy rewards, adjustable difficulty, social hooks, regular refresh. 10. Adding a feature depends on: scope, audience, budget and time, feasibility, priority. 11. Documentation: Pitch, Vision, Specs in Notion or Obsidian, flows in Miro, with the reason for each decision.'],
      tip: ['Câu 10 có thể nhắc cách chấm điểm: RICE = (người ảnh hưởng × tác động × độ tự tin) / công sức.', 'For Q10 mention a scoring method: RICE = (reach × impact × confidence) / effort.'],
    },
    {
      h: ['Câu 12–15: tâm lý, tiền, câu chuyện, cân bằng', 'Q12–15: psychology, money, story, balance'],
      tag: ['Chiều sâu', 'Depth'],
      p: ['12. Tâm lý người chơi: động lực, kiểu người chơi Bartle, âm thanh và hình ảnh tạo sợ hãi trong game kinh dị; luôn nói thêm trách nhiệm không lạm dụng tâm lý. 13. Kiếm tiền ảnh hưởng nhịp độ và cân bằng: freemium cần người không trả tiền vẫn vui, gacha cần bảo hiểm và công khai tỉ lệ, quảng cáo đặt ở điểm nghỉ. 14. Câu chuyện vào gameplay: thông điệp → cấu trúc tường thuật → nhân vật → kể qua môi trường → thu phản hồi. 15. Cân bằng: chọn chỉ số cốt lõi, dùng chỉ số gián tiếp cho “vui”, thu dữ liệu, chỉnh dần từng biến.', '12. Player psychology: motivation, Bartle types, sound and visuals building fear in horror; always add the duty not to exploit. 13. Monetization shapes pacing and balance: freemium must stay fun for non-payers, gacha needs pity and public odds, ads go at rest points. 14. Story into gameplay: message → narrative structure → characters → environmental storytelling → feedback. 15. Balance: pick core metrics, proxies for “fun”, collect data, tune one variable at a time.'],
      tip: ['Câu 15 ghi điểm khi có số cụ thể: “đưa tỉ lệ thắng của Kiếm sĩ từ 62% về 51%”.', 'Q15 scores with real numbers: “brought the Swordsman\'s win rate from 62% to 51%”.'],
    },
    {
      h: ['Chuẩn bị trước buổi phỏng vấn', 'Before the interview'],
      tag: ['Chuẩn bị', 'Prep'],
      p: ['Tìm hiểu game của chính công ty đó và chuẩn bị nhận xét có lý do. Mang portfolio: 1–2 game chơi được (link web), một bản spec hoặc GDD, một bảng cân bằng, một bài phân tích game. Ghi sẵn thành tích có con số để kể.', 'Study that company\'s own games and prepare reasoned feedback. Bring a portfolio: 1–2 playable games (web links), a spec or GDD, a balance sheet, a game teardown. Note achievements with numbers ready to tell.'],
    },
    { h: ['Vấn đề, tính năng, lý do, đo, rủi ro', 'Problem, feature, reason, measure, risk'], tag: ['Khung', 'Frame'], p: ['Năm mảnh cho câu “bạn sẽ thêm gì?”. Bắt đầu từ vấn đề, đừng bắt đầu từ ý tưởng.', 'Five parts for “what would you add?”. Start from a problem, not an idea.'] },
  ],
  ex: [
    {
      t: 'order',
      q: ['Sắp xếp công thức trả lời một câu phỏng vấn:', 'Order the answer formula:'],
      items: [
        ['Nêu khái niệm ngắn gọn', 'State the concept briefly'],
        ['Đưa ví dụ từ dự án của bạn', 'Give an example from your project'],
        ['Nói kết quả hoặc bài học', 'Share the result or lesson'],
      ],
      e: ['Ví dụ thật là thứ đọng lại trong đầu người phỏng vấn.', 'Real examples are what interviewers remember.'],
    },
    {
      t: 'mc',
      q: ['Được hỏi “cân bằng sáng tạo và giới hạn kỹ thuật thế nào?”, ý nào tốt nhất?', 'Asked how to balance creativity and tech limits, what\'s best?'],
      o: [
        ['Giữ cảm xúc cốt lõi, đổi cách thực hiện cho vừa kỹ thuật', 'Keep the core feeling, change the method to fit the tech'],
        ['Bỏ hết ý tưởng khi gặp khó', 'Drop the idea at the first problem'],
        ['Bắt lập trình làm bằng mọi giá', 'Force engineers to build it at any cost'],
        ['Không hỏi ý kiến ai', 'Ask nobody'],
      ],
      a: 0,
      e: ['Hợp tác liên ngành và phát triển lặp.', 'Cross-discipline teamwork and iteration.'],
    },
    {
      t: 'mc',
      q: ['Khi nói về tâm lý người chơi, điều nên thêm vào cuối câu trả lời là gì?', 'When discussing player psychology, what should you add at the end?'],
      o: [
        ['Trách nhiệm không lạm dụng tâm lý người chơi', 'The duty not to exploit players'],
        ['Mẹo ép người chơi nạp tiền', 'Tricks to force spending'],
        ['Tên các game đối thủ', 'Competitor names'],
        ['Lương mong muốn', 'Expected salary'],
      ],
      a: 0,
      e: ['Nhà tuyển dụng đánh giá cao designer có đạo đức.', 'Studios value ethical designers.'],
    },
    {
      t: 'fill',
      q: ['Hoàn thành quy trình level design:', 'Complete the level design process:'],
      doc: {
        n: 'level.md',
        l: [
          ['Mục tiêu → phác giấy', 'Goal → paper sketch'],
          ['→ ___ → playtest → sửa', '→ ___ → playtest → fix'],
          ['Bố cục trước, hình ảnh sau', 'Layout first, visuals later'],
        ],
      },
      o: [['Greybox', 'Greybox'], ['Trailer', 'Trailer'], ['Phát hành', 'Launch'], ['Nạp tiền', 'Top-up']],
      a: 0,
      e: ['Dựng bằng khối xám để thử lối chơi trước khi tốn công vẽ.', 'Grey blocks test the play before costly art.'],
    },
    {
      t: 'mc',
      q: ['Gacha ảnh hưởng thiết kế thế nào là đúng nhất?', 'How should gacha shape the design?'],
      o: [
        ['Cần bảo hiểm (pity) và công khai tỉ lệ', 'Needs pity and public odds'],
        ['Không ảnh hưởng gì', 'No effect at all'],
        ['Nên giấu tỉ lệ để tăng doanh thu', 'Hide the odds to raise revenue'],
        ['Chỉ dùng cho game mua đứt', 'Only for premium games'],
      ],
      a: 0,
      e: ['Công bằng giữ chân người chơi lâu hơn, và nhiều nơi bắt buộc công khai tỉ lệ.', 'Fairness keeps players longer, and many places require public odds.'],
    },
    {
      t: 'mc',
      q: ['Câu trả lời về cân bằng nào ghi điểm nhất?', 'Which balance answer scores best?'],
      o: [
        ['“Đưa tỉ lệ thắng Kiếm sĩ từ 62% về 51% sau 3 vòng chỉnh”', '“Brought Swordsman win rate from 62% to 51% over 3 passes”'],
        ['“Mình cân bằng theo cảm giác”', '“I balance by gut feeling”'],
        ['“Game mình cân bằng rồi”', '“My game is already balanced”'],
        ['“Cân bằng không quan trọng”', '“Balance doesn\'t matter”'],
      ],
      a: 0,
      e: ['Có chỉ số, có quá trình, có con số cụ thể.', 'Metrics, process, concrete numbers.'],
    },
    { t: 'mc', q: ['Với câu “thêm tính năng gì?”, nên mở đầu bằng gì?', 'For “what feature would you add?”, open with…'], o: [['Vấn đề mình thấy khi chơi', 'A problem you met while playing'], ['Tính năng to nhất mình nghĩ ra', 'The biggest feature you can imagine'], ['Doanh thu', 'Revenue'], ['Lời khen game', 'Praise']], a: 0, e: ['Tính năng không gắn vấn đề thì không có cách đo thành công.', 'A feature without a problem has no measure of success.'] },
    { t: 'mc', q: ['Bài test ghi “3 đến 5 trang”. Bạn viết được 15 trang. Nên?', 'The test says 3 to 5 pages; you wrote 15. You should…'], o: [['Nộp cả 15 để thể hiện nỗ lực', 'Send all 15 to show effort'], ['Rút còn 5 trang, phần thêm để phụ lục', 'Cut to 5 and move the rest to an appendix'], ['Giảm cỡ chữ', 'Shrink the font'], ['Bỏ nộp', 'Do not submit']], a: 1, e: ['Làm theo giới hạn cũng là một phần của bài test.', 'Following limits is part of the test.'] },
    { t: 'mc', q: ['Người phỏng vấn phản biện ý tưởng của bạn. Tốt nhất là?', 'The interviewer challenges your idea. Best response?'], o: [['Bảo vệ tới cùng', 'Defend to the end'], ['Bỏ ý tưởng ngay', 'Drop it at once'], ['Hỏi lại cho rõ, công nhận điểm đúng, rồi chỉnh ý tưởng', 'Clarify, accept the valid point, adjust'], ['Đổi chủ đề', 'Change topic']], a: 2, e: ['Họ đang xem bạn làm việc với phản hồi thế nào.', 'They are watching how you work with feedback.'] },
    { t: 'mc', q: ['Cuối buổi, bạn được hỏi “có câu hỏi nào không?”. Câu nào tốt?', '“Any questions for us?” Which is good?'], o: [['“Không ạ”', '“No”'], ['“Công ty làm gì ạ?”', '“What does the company do?”'], ['“Em đậu chưa?”', '“Did I pass?”'], ['“Một tính năng đi từ ý tưởng tới phát hành ở đây qua những bước nào?”', '“How does a feature go from idea to release here?”']], a: 3, e: ['Câu hỏi về cách làm việc cho thấy bạn hình dung mình ở trong đó.', 'Asking about process shows you picture yourself in it.'] },
    { t: 'mc', q: ['Vì sao bài test nên có một trang tóm tắt?', 'Why add a 1-page summary?'], o: [['Người chấm có nhiều bài và đọc trang đầu trước', 'Reviewers have many entries and read page one first'], ['Cho đẹp', 'For looks'], ['Để dài hơn', 'To add length'], ['Bắt buộc theo luật', 'It is the law']], a: 0, e: ['Trang đầu quyết định họ có đọc kỹ phần sau không.', 'Page one decides whether they read the rest closely.'] },
    { t: 'order', q: ['Sắp xếp câu trả lời “thêm tính năng gì?”:', 'Order the “what would you add?” answer:'], items: [['Vấn đề có bằng chứng', 'Problem with evidence'], ['Tính năng trong một câu', 'Feature in one line'], ['Vì sao nó giải quyết vấn đề', 'Why it solves the problem'], ['Cách đo', 'How to measure'], ['Rủi ro và cách giảm', 'Risk and mitigation']], e: ['Vấn đề trước, giải pháp sau.', 'Problem first, solution second.'] },
  ],
};
export default unit;
