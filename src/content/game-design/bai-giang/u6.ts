// Bài giảng: Yếu tố hình thức và Quyết định.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Tháo một game ra', 'Taking a game apart'] },
  { k: 'p', t: ['Tám yếu tố hình thức giống danh sách phụ tùng. Khi game có gì đó sai mà không biết ở đâu, đi qua từng yếu tố sẽ nhanh hơn ngồi đoán.', 'The eight formal elements are a parts list. When something feels off, walking through them beats guessing.'] },
  { k: 'bang', head: [['Yếu tố', 'Element'], ['Cờ caro', 'Gomoku'], ['Khi bị hỏng', 'When it is broken']], rows: [
    [['Người chơi', 'Players'], ['2 người, đối kháng', '2, competing'], ['Người thứ ba ngồi chờ', 'A third person just waits']],
    [['Mục tiêu', 'Objective'], ['5 quân thẳng hàng', '5 in a row'], ['Không biết phải làm gì', 'Nobody knows what to do']],
    [['Thủ tục', 'Procedures'], ['Lần lượt đặt 1 quân', 'Take turns placing 1 piece'], ['Thao tác rườm rà', 'Clumsy steps']],
    [['Luật', 'Rules'], ['Không đặt vào ô đã có', 'No occupied cells'], ['Kẽ hở để ăn gian', 'Exploitable gaps']],
    [['Tài nguyên', 'Resources'], ['Ô trống', 'Empty cells'], ['Dư thừa nên không cần chọn', 'So plentiful there is no choice']],
    [['Xung đột', 'Conflict'], ['Đối thủ chặn đường', 'The rival blocks you'], ['Đi một mạch là thắng', 'Nothing in the way']],
    [['Ranh giới', 'Boundaries'], ['Bàn cờ', 'The board'], ['Chạy khỏi bản đồ được', 'You can leave the map']],
    [['Kết quả', 'Outcome'], ['Thắng, thua, hòa', 'Win, lose, draw'], ['Biết trước ai thắng', 'The winner is known early']],
  ] },
  { k: 'h', t: ['Thế nào là quyết định thú vị?', 'What makes a decision interesting?'] },
  { k: 'p', t: ['Một lựa chọn chỉ đáng gọi là quyết định khi có đủ ba điều: người chơi **hiểu** các lựa chọn, mỗi lựa chọn **được và mất** thứ gì đó, và **hậu quả** nhìn thấy được về sau.', 'A choice deserves to be called a decision when players **understand** the options, each option **gains and costs** something, and the **consequences** show later.'] },
  { k: 'so', bad: ['Kiếm A: 10 sát thương. Kiếm B: 15 sát thương, cùng giá. Không ai phải nghĩ.', 'Sword A: 10 damage. Sword B: 15 damage, same price. Nobody has to think.'], good: ['Kiếm A: 10 sát thương, đánh nhanh. Kiếm B: 25 sát thương, vung chậm và hở sườn. Tùy địch và tùy tay bạn.', 'Sword A: 10 damage, fast. Sword B: 25 damage, slow and leaves you open. It depends on the enemy and on you.'], badH: ['Lựa chọn giả', 'Fake choice'], goodH: ['Quyết định thật', 'Real decision'] },
  { k: 'p', t: ['Bốn công thức tạo quyết định hay dùng:', 'Four recipes for good decisions:'] },
  { k: 'list', items: [['**Rủi ro và phần thưởng:** cửa trái chắc chắn 50 vàng, cửa phải 0 hoặc 150.', '**Risk and reward:** left door is a sure 50 gold, right door 0 or 150.'], ['**Bây giờ hay để dành:** dùng bom ngay hay giữ cho boss.', '**Now or later:** use the bomb now or save it for the boss.'], ['**Một trong hai:** chỉ cứu được một người.', '**One of two:** you can save only one person.'], ['**Thiếu thông tin vừa đủ:** nghe tiếng động sau cửa nhưng chưa biết là gì.', '**Just enough uncertainty:** a noise behind the door, but no certainty.']] },
  { k: 'h', t: ['Vòng lặp cốt lõi nằm trong vòng lặp lớn', 'The core loop sits inside bigger loops'] },
  { k: 'p', t: ['Mỗi vòng lặp trả lời “vì sao làm tiếp?” ở một thang thời gian. Vòng nhỏ chán thì vòng lớn không cứu được.', 'Each loop answers “why continue?” at one time scale. If the small loop is dull, bigger ones cannot save it.'] },
  { k: 'doc', doc: { n: 'loops.md', l: [['Vài giây: né → đánh → quái nổ tung', 'Seconds: dodge → hit → enemy bursts'], ['Vài phút: xong phòng → nhặt đồ → chọn nâng cấp', 'Minutes: clear room → loot → pick upgrade'], ['Vài ngày: đủ nguyên liệu → mở nhân vật mới → cách đánh mới', 'Days: gather → unlock hero → new way to fight']] } },
  { k: 'hoi', q: ['Trong game nhập vai, 95% người chơi chọn cùng một kỹ năng đầu tiên. Điều này gợi ý gì?', 'In an RPG, 95% of players take the same first skill. What does this suggest?'], o: [['Kỹ năng đó được yêu thích, để yên', 'It is loved, leave it'], ['Đây có thể là lựa chọn giả: các kỹ năng kia quá yếu hoặc khó hiểu', 'It may be a fake choice: others are too weak or unclear'], ['Cần thêm 10 kỹ năng nữa', 'Add 10 more skills']], a: 1, e: ['Trước khi thêm nội dung, kiểm tra vì sao các lựa chọn kia bị bỏ: yếu, tả khó hiểu, hay hậu quả không thấy được.', 'Before adding content, check why others are ignored: weak, badly explained, or invisible results.'] },
  { k: 'h', t: ['Mổ một trò chơi bạn đã biết: cờ caro', 'Dissecting a game you know: five in a row'] },
  { k: 'bang', head: [['Yếu tố', 'Element'], ['Trong cờ caro', 'In five in a row'], ['Đổi thử', 'Try changing it']], rows: [
      [['Người chơi', 'Players'], ['2 người đối đầu', '2 opponents'], ['2 đội, mỗi đội 2 người, không được bàn', '2 teams of 2, no talking']],
      [['Mục tiêu', 'Objective'], ['5 quân liền nhau', '5 in a row'], ['5 quân thành hình chữ thập', '5 in a cross']],
      [['Luật', 'Rules'], ['Mỗi lượt một quân', 'One piece per turn'], ['Mỗi lượt hai quân, trừ lượt đầu', 'Two per turn, except the first']],
      [['Tài nguyên', 'Resources'], ['Quân không giới hạn', 'Unlimited pieces'], ['Mỗi người 12 quân, hết thì dời quân cũ', '12 pieces each, then move old ones']],
      [['Ranh giới', 'Boundaries'], ['Bàn 15 × 15', '15 × 15 board'], ['Bàn 9 × 9', '9 × 9 board']],
    ] },
  { k: 'p', t: ['Mỗi ô ở cột cuối là một game mới. Lấy một game quen, đổi đúng **một** yếu tố, chơi thử bằng giấy. Đây là bài tập rẻ nhất để thấy yếu tố nào đang gánh cả trò chơi.', 'Each cell in the last column is a new game. Take a game you know, change exactly **one** element and play it on paper. It is the cheapest way to see which element carries the game.'] },
  { k: 'h', t: ['Kiểm tra một quyết định bằng 3 câu hỏi', 'Test a decision with 3 questions'] },
  { k: 'list', items: [['**Có đủ thông tin để đoán không?** Không biết gì thì chỉ là tung xu.', '**Is there enough information to guess?** With none it is a coin flip.'], ['**Có cái giá không?** Chọn bên nào cũng được cả thì không cần nghĩ.', '**Is there a cost?** If you get everything either way there is nothing to think about.'], ['**Kết quả có thấy được không?** Không thấy khác biệt thì lần sau chọn bừa.', '**Is the result visible?** If you cannot see a difference you choose at random next time.']] },
  { k: 'vd', h: ['Hai cánh cửa', 'Two doors'], t: [['Bản A: hai cửa giống hệt. Không có thông tin, nên không phải quyết định.', 'Version A: identical doors. No information, so no decision.'], ['Bản B: cửa trái nghe tiếng thở của quái, bên dưới khe cửa có ánh vàng. Cửa phải im lặng. Giờ người chơi cân giữa thưởng và nguy hiểm.', 'Version B: breathing behind the left door and a golden glow under it. The right one is silent. Now players weigh reward against danger.']] },
  { k: 'lam', h: ['Thực hành: sửa trò oẳn tù tì', 'Practice: fix rock-paper-scissors'], steps: [['Oẳn tù tì gần như chọn mù. Thêm đúng một luật để người chơi có thông tin mà suy luận.', 'Rock-paper-scissors is nearly a blind choice. Add exactly one rule that gives players something to reason about.'], ['Gợi ý: thắng bằng Búa được 3 điểm, thắng bằng Kéo hoặc Bao được 1 điểm.', 'Hint: winning with Rock is worth 3 points, others 1.'], ['Chơi 10 lượt với một người bạn, ghi lại lúc cả hai bắt đầu đoán ý nhau.', 'Play 10 rounds and note when you start reading each other.']] },
];
export default lecture;
