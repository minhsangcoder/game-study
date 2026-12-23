// Bài giảng: Nghề GD cho người mới.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Ngày đi làm đầu tiên trông thế nào?', 'What does day one look like?'] },
  { k: 'p', t: ['Nhiều người nghĩ Game Designer ngồi nghĩ ý tưởng cả ngày. Thực tế người mới làm những việc **lặp lại và kiểm chứng được**: xếp level, nhập bảng dữ liệu, chơi thử, chụp lỗi, so sánh với game khác. Làm chắc những việc đó thì mới được giao phần quyết định.', 'Many imagine designers dreaming up ideas all day. Newcomers actually do **repeatable, checkable** work: building levels, filling data sheets, playtesting, logging bugs, comparing rivals. Doing that reliably is what earns you bigger decisions.'] },
  { k: 'bang', head: [['Cấp', 'Level'], ['Được giao', 'Is given'], ['Được đánh giá qua', 'Is judged by']], rows: [
    ['Intern / Fresher', ['Việc rõ đầu bài', 'Clearly defined tasks'], ['Đúng hạn, ít lỗi, biết hỏi', 'On time, few errors, good questions']],
    ['Junior', ['Một tính năng nhỏ hoặc một cụm level', 'A small feature or a set of levels'], ['Kết quả đo được', 'Measured results']],
    ['Middle / Senior', ['Một vấn đề, tự tìm lời giải', 'A problem to solve independently'], ['Quyết định đúng và giải thích được', 'Sound, well-explained decisions']],
    ['Lead', ['Mục tiêu của cả sản phẩm', 'Product goals'], ['Cả nhóm làm tốt lên', 'The whole team improves']],
  ] },
  { k: 'p', t: ['Đi lâu hơn, bạn sẽ chọn một hướng chuyên sâu:', 'With time you will pick a specialisation:'] },
  { k: 'bang', head: [['Hướng', 'Path'], ['Phụ trách', 'Owns']], rows: [
    [['System, Combat', 'System, Combat'], ['Chỉ số, công thức sát thương, kỹ năng', 'Stats, damage formulas, skills']],
    [['Level', 'Level'], ['Màn chơi, nhịp độ, vị trí quái và vật phẩm', 'Levels, pacing, enemy and item placement']],
    [['Narrative', 'Narrative'], ['Cốt truyện, thoại, nhánh lựa chọn', 'Story, dialogue, branching choices']],
    [['UX, UI', 'UX, UI'], ['Giao diện, hướng dẫn người mới', 'Interface, onboarding']],
    [['Economy', 'Economy'], ['Tiền tệ, cửa hàng, battle pass, gacha', 'Currencies, shop, battle pass, gacha']],
  ] },
  { k: 'h', t: ['Chơi game là một kỹ năng', 'Playing is a skill'] },
  { k: 'p', t: ['Người chơi hỏi “có vui không?”. Designer hỏi “họ làm gì khiến mình thấy vui, và vì sao lại đặt ở phút này?”. Muốn trả lời được, bạn phải chơi chậm lại và có mục đích.', 'Players ask “is it fun?”. Designers ask “what did they do to make this fun, and why at this minute?”. To answer, play slowly and with a purpose.'] },
  { k: 'list', num: true, items: [['**Lượt 1:** chơi như người thường, chỉ ghi giờ và cảm xúc.', '**Pass 1:** play normally, log only time and emotion.'], ['**Lượt 2:** quay màn hình, dừng lại ở từng chỗ cảm xúc đổi, tìm nguyên nhân.', '**Pass 2:** record the screen, stop where emotion changes and find the cause.'], ['**Lượt 3:** cố tình chơi dở, cố tình thua, bấm lung tung. Xem game cư xử với người thua ra sao.', '**Pass 3:** play badly on purpose, lose, press everything. See how the game treats losers.']] },
  { k: 'so', bad: ['“Level 12 khó, hiệu ứng đẹp.”', '“Level 12 is hard, nice effects.”'], good: ['“Level 12: thua 3 lần, lần nào cũng còn đúng 1–2 mục tiêu. Màn hình mời +5 lượt hiện ngay sau đó. Level 13 lại rất dễ, tôi qua trong 40 giây.”', '“Level 12: lost 3 times, always 1–2 goals short. The +5 moves offer appears right after. Level 13 is very easy, cleared in 40 s.”'], badH: ['Ghi chép vô ích', 'Useless note'], goodH: ['Ghi chép dùng được', 'Useful note'] },
  { k: 'h', t: ['Viết nhận xét để người khác quyết định', 'Reviews exist to support decisions'] },
  { k: 'p', t: ['Sếp đọc bài phân tích để biết **nên làm gì**. Hãy mở đầu bằng kết luận, rồi mới tới bằng chứng. Mỗi nhận xét đi theo khuôn: **quan sát → vì sao → đề xuất → giá phải trả**.', 'Your lead reads a review to know **what to do**. Open with the conclusion, then the evidence. Each point follows **observation → reason → proposal → cost**.'] },
  { k: 'doc', doc: { n: 'review.md', l: [['Kết luận: nên làm chuỗi thắng, 2 tuần, ưu tiên cao', 'Verdict: build win streaks, 2 weeks, high priority'], ['Quan sát: 3 game top đều thưởng theo chuỗi thắng', 'Observed: 3 top games reward win streaks'], ['Vì sao: thua lúc đang có chuỗi làm người chơi muốn cứu', 'Reason: players want to protect a running streak'], ['Đề xuất: chuỗi 3/5/10, thưởng booster dùng ngay', 'Proposal: 3/5/10 streaks, instant boosters'], ['Giá phải trả: người mới dễ nản khi đứt chuỗi, cần thử', 'Cost: broken streaks may discourage beginners, test it']] } },
  { k: 'hoi', q: ['Bạn là Fresher, được giao xếp 10 level và thấy đề bài có chỗ mâu thuẫn. Nên làm gì?', 'As a Fresher you are asked for 10 levels and spot a contradiction in the brief. What do you do?'], o: [['Tự đoán rồi làm hết 10 level', 'Guess and build all 10'], ['Làm thử 1 level theo cách hiểu của mình, đưa cho GD chính xem kèm câu hỏi', 'Build 1 level your way and show the lead with your question'], ['Chờ tới buổi họp tuần sau', 'Wait for next week’s meeting']], a: 1, e: ['Một ví dụ cụ thể giúp người khác trả lời nhanh, và nếu sai bạn chỉ phải sửa 1 level.', 'A concrete sample gets a fast answer, and a mistake costs only one level.'] },
  { k: 'h', t: ['Một bài review mẫu, viết xong trong 20 phút', 'A sample review, written in 20 minutes'] },
  { k: 'vd', h: ['Review game Xếp Tháp, bản tưởng tượng', 'Review of Tower Stack, an imaginary game'], t: [['**Kết luận trước:** đáng học cách dạy luật bằng 3 màn đầu, không nên học quảng cáo chen giữa màn.', '**Verdict first:** worth copying how it teaches in 3 levels, not its mid-level ads.'], ['**Thấy gì:** màn 1 chỉ có một khối, thả đâu cũng đúng. Màn 2 có gió nhẹ. Màn 3 có cả hai. Không một dòng chữ.', '**Seen:** level 1 has one block and any drop works. Level 2 adds a breeze. Level 3 mixes both. Not one line of text.'], ['**Vì sao có tác dụng:** mỗi màn chỉ một điều mới, thất bại mất dưới 5 giây nên người chơi dám thử.', '**Why it works:** one new thing per level, and failing costs under 5 seconds, so players dare to try.'], ['**Áp dụng cho mình:** bỏ popup hướng dẫn ở màn 2, thay bằng một màn chỉ có đúng một gương.', '**For us:** drop the level 2 tutorial popup and use a level with a single mirror.']] },
  { k: 'p', t: ['Bốn đoạn, mỗi đoạn một việc. Sếp chỉ đọc đoạn đầu vẫn biết nên làm gì.', 'Four paragraphs, one job each. A boss reading only the first still knows what to do.'] },
  { k: 'h', t: ['Bảng tháo game để chép lại', 'A teardown sheet to copy'] },
  { k: 'bang', head: [['Phút', 'Minute'], ['Chuyện gì xảy ra', 'What happens'], ['Mình thấy gì', 'What I feel'], ['Câu hỏi', 'Question']], rows: [
      ['0:00', ['Vào thẳng màn 1, không menu', 'Straight into level 1, no menu'], ['Tò mò', 'Curious'], ['Bao giờ mới thấy menu?', 'When does the menu appear?']],
      ['1:40', ['Thắng màn 3, tặng vàng', 'Win level 3, get gold'], ['Vui, chưa biết vàng để làm gì', 'Happy, unsure what gold is for'], ['Vì sao cho trước khi có chỗ tiêu?', 'Why give it before there is a use?']],
      ['3:10', ['Quảng cáo đầu tiên', 'First ad'], ['Hơi khựng', 'A small jolt'], ['Sao đặt sau màn 5?', 'Why after level 5?']],
    ] },
  { k: 'nho', t: ['Chép bảng này vào Google Sheets, mỗi game một trang tính. Sau 10 game bạn sẽ có một kho so sánh thật của riêng mình để kể khi phỏng vấn.', 'Copy this into Google Sheets, one tab per game. After 10 games you own a real comparison set to talk about in interviews.'] },
  { k: 'lam', h: ['Thực hành: hồ sơ một game', 'Practice: a game file'], steps: [['Chọn một game đang trong top thể loại bạn muốn làm.', 'Pick a top game in the genre you want to work in.'], ['Chơi 20 phút mỗi ngày trong 5 ngày, ghi 10 phút.', 'Play 20 minutes a day for 5 days, with 10 minutes of notes.'], ['Viết một trang theo khuôn ở trên. Đây là món đầu tiên cho portfolio.', 'Write one page using the format above. That is your first portfolio piece.']] },
];
export default lecture;
