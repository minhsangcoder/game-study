// Bài giảng: Canvas và MVP.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Một trang thay cho mười trang', 'One page instead of ten'] },
  { k: 'p', t: ['**Canvas** là một tờ chia ô, mỗi ô một câu hỏi về game. Vì chỉ có một trang, bạn buộc phải chọn điều quan trọng nhất, và mâu thuẫn hiện ra ngay: ô “khán giả” ghi trẻ em, ô “cách chơi” lại cần đọc 200 chữ.', 'A **canvas** is one sheet of boxes, each holding one question about the game. One page forces choices and exposes contradictions: the audience box says children, the gameplay box needs 200 words of reading.'] },
  { k: 'vd', h: ['Sáu câu hỏi, thử với trò Rắn săn mồi', 'Six questions, tried on Snake'], t: [['**Mục tiêu:** ăn càng nhiều càng tốt. **Hành động:** đổi hướng.', '**Goal:** eat as much as possible. **Action:** change direction.'], ['**Phản hồi:** rắn dài thêm một ô, có tiếng, điểm tăng. **Thay đổi theo thời gian:** thân dài hơn nên chỗ trống ít đi.', '**Feedback:** the snake grows, a sound plays, score rises. **Change over time:** a longer body leaves less space.'], ['**Để theo kịp:** phải tính đường trước vài bước. **Thua:** đâm vào tường hoặc vào mình.', '**To keep up:** plan several moves ahead. **Lose:** hit a wall or yourself.'], ['Độ khó tự sinh ra từ chính thành công của người chơi. Đó là thiết kế rất gọn.', 'Difficulty grows out of the player’s own success. That is elegant design.']] },
  { k: 'h', t: ['MVP: bản nhỏ nhất trả lời được câu hỏi', 'MVP: the smallest build that answers a question'] },
  { k: 'p', t: ['MVP không phải “bản game bị cắt bớt”. Nó là một **thí nghiệm**: có một câu hỏi và cách biết câu trả lời. Với phần lớn game, câu hỏi đầu tiên là “hành động cốt lõi lặp 50 lần có còn vui không?”.', 'An MVP is not “the game with parts removed”. It is an **experiment** with a question and a way to know the answer. For most games the first question is “is the core action still fun the 50th time?”.'] },
  { k: 'so', bad: ['Tuần 1 làm menu, cửa hàng, đăng nhập, 3 nhân vật. Tuần 4 mới chơi được và phát hiện đánh nhau chán.', 'Week 1: menu, shop, login, 3 heroes. Week 4: finally playable, and combat is dull.'], good: ['Ngày 2 có một ô vuông đánh một ô vuông. Chán thì sửa ngay, chưa mất gì.', 'Day 2: a square hits another square. If it is dull, fix it now with nothing lost.'], badH: ['Làm từ ngoài vào', 'Outside in'], goodH: ['Làm từ lõi ra', 'Core first'] },
  { k: 'h', t: ['Cắt phạm vi bằng MoSCoW', 'Cut scope with MoSCoW'] },
  { k: 'p', t: ['Xếp mọi tính năng vào 4 rổ. Rổ đầu tiên phải nhỏ đến mức bạn thấy hơi ngại.', 'Sort every feature into 4 baskets. The first should be embarrassingly small.'] },
  { k: 'bang', head: [['Rổ', 'Basket'], ['Nghĩa', 'Meaning'], ['Ví dụ game ghép ô', 'Match-3 example']], rows: [
    ['Must', ['Thiếu thì không thử được', 'Cannot test without it'], ['Đổi ô, nổ ô, rơi ô', 'Swap, clear, fall']],
    ['Should', ['Nên có, thiếu vẫn thử được', 'Wanted, but testable without'], ['Đếm lượt, thắng thua', 'Move limit, win and lose']],
    ['Could', ['Có thì vui hơn', 'Nice extra'], ['Hiệu ứng combo', 'Combo effects']],
    ['Won’t', ['Không làm trong bản này', 'Not in this version'], ['Cửa hàng, bảng xếp hạng', 'Shop, leaderboard']],
  ] },
  { k: 'hoi', q: ['Bạn làm game trốn tìm trong bóng tối. MVP cần thứ gì nhất?', 'You are making a hide-and-seek game in the dark. What does the MVP need most?'], o: [['Một căn phòng, một kẻ đi tìm, ánh đèn và chỗ nấp', 'One room, one seeker, a light and hiding spots'], ['Đoạn phim mở đầu', 'An intro cinematic'], ['10 bộ trang phục', '10 outfits']], a: 0, e: ['Câu hỏi cần trả lời là “nấp có hồi hộp không?”. Chỉ những thứ tạo ra hồi hộp mới cần có.', 'The question is “is hiding tense?”. Only what creates tension is needed.'] },
  { k: 'h', t: ['Trình bày trong 3 phút', 'Pitching in 3 minutes'] },
  { k: 'list', num: true, items: [['**20 giây:** một câu giới thiệu và một hình ảnh.', '**20 s:** one pitch line and one image.'], ['**90 giây:** vòng lặp cốt lõi, tốt nhất là chiếu bản chạy được.', '**90 s:** the core loop, ideally shown running.'], ['**40 giây:** vì sao nhóm này làm được và bản MVP gồm gì.', '**40 s:** why this team can do it and what the MVP contains.'], ['**30 giây:** bạn cần gì từ người nghe.', '**30 s:** what you need from the listener.']] },
  { k: 'h', t: ['Ví dụ: canvas điền đủ cho một game', 'Example: a completed canvas'] },
  { k: 'bang', head: [['Câu hỏi', 'Question'], ['Trả lời mẫu: game trồng nấm', 'Sample answer: a mushroom-growing game']], rows: [
      [['Người chơi là ai?', 'Who plays?'], ['Người thích trồng cây, chơi 5 phút lúc nghỉ trưa', 'Plant lovers playing 5 minutes at lunch']],
      [['Họ làm gì?', 'What do they do?'], ['Rải bào tử, chỉnh độ ẩm, chờ nấm mọc', 'Scatter spores, set humidity, wait for growth']],
      [['Mục tiêu?', 'The goal?'], ['Sưu tập 40 loài nấm', 'Collect 40 species']],
      [['Cái gì cản họ?', 'What stands in the way?'], ['Mỗi loài cần một độ ẩm khác, chậu có hạn', 'Each species needs its own humidity, pots are limited']],
      [['Vì sao vui?', 'Why is it fun?'], ['Bất ngờ khi hai loài lai ra loài mới', 'The surprise when two species cross']],
      [['Khác gì?', 'What is different?'], ['Nấm lai theo luật thấy được, không phải may rủi', 'Crossing follows visible rules, not luck']],
    ] },
  { k: 'p', t: ['Nhìn bảng này, câu hỏi rủi ro nhất hiện ra ngay: **đoán luật lai có vui không?** MVP chỉ cần trả lời đúng câu đó: 1 màn, 6 loài, không shop, không âm thanh.', 'This table exposes the riskiest question: **is guessing the crossing rules fun?** The MVP only answers that: 1 screen, 6 species, no shop, no sound.'] },
  { k: 'h', t: ['Ước lượng rồi mới cắt', 'Estimate, then cut'] },
  { k: 'p', t: ['Viết giờ cho từng việc, cộng lại, rồi so với giờ thật bạn có. Ví dụ minh họa: rải và mọc 12 giờ, luật lai 16 giờ, sổ sưu tập 10 giờ, shop 14 giờ, nhiệm vụ ngày 12 giờ. Tổng 64 giờ. Bạn có 4 tuần, mỗi tuần 10 giờ, là 40 giờ.', 'Put hours on each task, add them up, then compare with the time you have. Illustrative numbers: planting 12 h, crossing rules 16 h, collection book 10 h, shop 14 h, daily quests 12 h. Total 64 h. You have 4 weeks at 10 h, so 40 h.'] },
  { k: 'p', t: ['Bỏ shop và nhiệm vụ ngày còn 38 giờ. Vẫn quá sát, vì chưa có giờ sửa lỗi. Sổ sưu tập đơn giản hơn thì vừa. Cắt trên giấy mất 5 phút, còn cắt ở tuần 4 mất cả dự án.', 'Without the shop and quests it is 38 h. Still too tight with no time for bugs, so simplify the book. Cutting on paper takes 5 minutes; cutting in week 4 costs the project.'] },
  { k: 'lam', h: ['Thực hành: MVP một buổi tối', 'Practice: a one-evening MVP'], steps: [['Viết câu hỏi quan trọng nhất về ý tưởng của bạn.', 'Write the most important question about your idea.'], ['Dùng giấy, bài tây hoặc đồng xu dựng bản chơi được trong 1 giờ.', 'Use paper, cards or coins to build something playable in 1 hour.'], ['Mời 2 người chơi thử, ghi lại lúc họ cười, lúc họ chán.', 'Have 2 people play, note when they smile and when they drift.'], ['Viết câu trả lời: làm tiếp, sửa hay bỏ.', 'Write the answer: continue, change or drop.']] },
];
export default lecture;
