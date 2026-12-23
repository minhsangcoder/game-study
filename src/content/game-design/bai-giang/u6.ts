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
  { k: 'lam', h: ['Thực hành: sửa trò oẳn tù tì', 'Practice: fix rock-paper-scissors'], steps: [['Oẳn tù tì gần như chọn mù. Thêm đúng một luật để người chơi có thông tin mà suy luận.', 'Rock-paper-scissors is nearly a blind choice. Add exactly one rule that gives players something to reason about.'], ['Gợi ý: thắng bằng Búa được 3 điểm, thắng bằng Kéo hoặc Bao được 1 điểm.', 'Hint: winning with Rock is worth 3 points, others 1.'], ['Chơi 10 lượt với một người bạn, ghi lại lúc cả hai bắt đầu đoán ý nhau.', 'Play 10 rounds and note when you start reading each other.']] },
];
export default lecture;
