// Bài giảng: Lặp, playtest và cảm giác game.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Không ai thiết kế đúng ngay lần đầu', 'Nobody designs it right the first time'] },
  { k: 'p', t: ['Thiết kế game là đoán xem người khác sẽ cảm thấy gì, và ta đoán sai rất nhiều. Vì vậy chất lượng cuối cùng phụ thuộc vào **số vòng thử và sửa**. Vòng càng rẻ, bạn càng có nhiều vòng.', 'Game design means guessing what others will feel, and we guess wrong a lot. Final quality depends on **how many test-and-fix rounds** you get. The cheaper each round, the more you have.'] },
  { k: 'h', t: ['Tổ chức một buổi playtest', 'Running a playtest'] },
  { k: 'list', num: true, items: [['Viết trước **một câu hỏi**: “Người mới có tự tìm ra cách ghép không?”', 'Write **one question** first: “Can a newcomer discover matching alone?”'], ['Nói với người chơi: “Mình thử game, không thử bạn. Bạn cứ nghĩ gì nói nấy.”', 'Tell them: “I am testing the game, not you. Please think aloud.”'], ['Im lặng. Khi họ mắc kẹt, đếm thầm tới 30 rồi mới gợi ý, và ghi lại đó là một lỗi.', 'Stay silent. If they are stuck, count to 30 before helping, and log it as a defect.'], ['Ghi điều họ **làm**, sau đó mới tới điều họ **nói**.', 'Record what they **do** first, then what they **say**.'], ['Kết thúc, hỏi: “Lúc nào bạn thấy bực nhất? Kể lại luật chơi cho mình nghe.”', 'At the end ask: “When were you most annoyed? Explain the rules to me.”']] },
  { k: 'so', bad: ['“Bạn thấy game có vui không?” Người ta sẽ lịch sự nói có.', '“Is it fun?” People politely say yes.'], good: ['“Lúc ở màn 3 bạn dừng lại khá lâu, khi đó bạn đang nghĩ gì?” Câu này hỏi về việc có thật.', '“You paused for a while on level 3, what were you thinking?” It asks about something real.'], badH: ['Câu hỏi dẫn', 'Leading'], goodH: ['Câu hỏi mở', 'Open'] },
  { k: 'p', t: ['Người chơi rất giỏi chỉ ra **chỗ có vấn đề**, và thường kém khi đề xuất **cách sửa**. Nghe “cho nhân vật chạy nhanh hơn đi”, hãy hiểu là “đoạn đường này trống quá”.', 'Players are great at showing **where** it hurts and often poor at **how** to fix it. Hear “make the hero faster” as “this stretch is empty”.'] },
  { k: 'h', t: ['Game feel: sờ vào mới hiểu', 'Game feel: you have to touch it'] },
  { k: 'p', t: ['Dưới đây là một cú nhảy với bốn thứ hỗ trợ âm thầm. Người chơi gần như không bao giờ biết chúng tồn tại, họ chỉ nói “game này điều khiển sướng”.', 'Below is a jump with four silent helpers. Players almost never know they exist; they just say “this controls well”.'] },
  { k: 'lab', id: 'nhay' },
  { k: 'list', items: [['**Coyote time:** vừa bước hụt khỏi mép vẫn nhảy được trong khoảng một phần mười giây.', '**Coyote time:** you can still jump for about a tenth of a second after leaving a ledge.'], ['**Jump buffer:** bấm nhảy hơi sớm trước khi chạm đất vẫn được tính.', '**Jump buffer:** a jump pressed slightly before landing still counts.'], ['**Nhảy theo lực giữ:** bấm nhẹ nhảy thấp, giữ lâu nhảy cao.', '**Variable height:** tap for a hop, hold for a high jump.'], ['**Juice:** bẹp xuống khi chạm đất, bụi bay, rung nhẹ.', '**Juice:** squash on landing, dust, a small shake.']] },
  { k: 'nho', kind: 'luu-y', t: ['Juice làm rõ hành động, không che lỗi thiết kế. Rung màn hình liên tục gây mỏi mắt và chóng mặt, nên luôn có nút tắt.', 'Juice clarifies actions; it does not hide bad design. Constant shake tires eyes and causes nausea, so always offer an off switch.'] },
  { k: 'p', t: ['Đây là một cú đánh “đã tay” viết bằng Phaser: khựng 60 ms, rung nhẹ, nháy trắng, số sát thương bay lên. Chỉ số không đổi, cảm giác đổi hẳn.', 'A punchy hit in Phaser: 60 ms freeze, light shake, white flash, floating damage. No stats change, yet it feels different.'] },
  { k: 'ma', n: 'hit-stop.js', l: [
    'onHit(enemy, dmg) {',
    '  this.physics.world.pause();',
    '  this.time.delayedCall(60, () => this.physics.world.resume());',
    '  this.cameras.main.shake(80, 0.004);',
    '  enemy.setTintFill(0xffffff);',
    '  this.time.delayedCall(70, () => enemy.clearTint());',
    '  this.showDamageNumber(enemy.x, enemy.y, dmg);',
    '}',
  ] },
  { k: 'h', t: ['Khi kỹ thuật không cho phép', 'When the tech says no'] },
  { k: 'p', t: ['Hỏi lập trình viên sớm: “phần nào khó, phần nào rẻ?”. Khi đụng giới hạn, **giữ cảm xúc và đổi cách làm**. Máy không chịu nổi 100 quái cùng lúc thì 10 quái mạnh hơn, kèm tiếng gầm từ xa, vẫn cho cảm giác bị vây.', 'Ask engineers early: “what is hard, what is cheap?”. When you hit a limit, **keep the feeling and change the method**. If 100 enemies are too many, 10 stronger ones plus distant roars still feel like a siege.'] },
  { k: 'hoi', q: ['Người chơi kêu “bấm nhảy rồi mà nó không nhảy” ở mép vực. Nên làm gì trước?', 'Players say “I pressed jump but it did not jump” at ledges. What first?'], o: [['Nói họ bấm sớm hơn', 'Tell them to press earlier'], ['Thêm coyote time và jump buffer rồi thử lại', 'Add coyote time and jump buffer, then retest'], ['Thêm mạng', 'Add lives']], a: 1, e: ['Trong đầu người chơi, họ đã bấm đúng lúc. Game nên theo ý định của họ, lệch vài khung hình thì bỏ qua.', 'In their mind they pressed in time. The game should follow intent and forgive a few frames.'] },
  { k: 'h', t: ['Báo cáo chơi thử mẫu', 'A sample playtest report'] },
  { k: 'p', t: ['Buổi chơi thử chỉ có ích khi biến thành việc cần sửa. Bản mẫu tách rõ ba tầng: **thấy gì**, **vì sao**, **làm gì**. Trộn ba tầng lại là lỗi hay gặp nhất.', 'A playtest only helps when it becomes a list of fixes. The sample keeps three layers apart: **what we saw**, **why**, **what to do**. Mixing them is the most common mistake.'] },
  { k: 'mau', id: 'playtest' },
  { k: 'h', t: ['Hỏi sao để không dắt câu trả lời', 'Asking without leading'] },
  { k: 'bang', head: [['Đừng hỏi', 'Avoid'], ['Hãy hỏi', 'Ask'], ['Vì sao', 'Why']], rows: [
      [['Bạn có thích nhân vật không?', 'Do you like the character?'], ['Bạn nhớ nhất đoạn nào?', 'Which moment do you remember most?'], ['Câu có/không làm người ta trả lời lịch sự', 'Yes/no questions invite politeness']],
      [['Nút này khó thấy đúng không?', 'That button is hard to see, right?'], ['Lúc đó bạn đang tìm gì?', 'What were you looking for then?'], ['Câu đầu đã gài sẵn đáp án', 'The first already contains the answer']],
      [['Bạn có mua game này không?', 'Would you buy this?'], ['Game gần nhất bạn trả tiền là gì, vì sao?', 'What game did you last pay for, and why?'], ['Việc đã làm đáng tin hơn lời hứa', 'Past behaviour beats promises']],
    ] },
  { k: 'h', t: ['Năm con số tạo nên một cú đánh', 'Five numbers behind one hit'] },
  { k: 'p', t: ['Để đòn đánh “nặng tay”, thử chỉnh theo thứ tự này. Các số là điểm bắt đầu để thử, không phải chuẩn chung.', 'To make a hit feel heavy, tune in this order. These numbers are starting points, not standards.'] },
  { k: 'list', items: [['**Dừng hình:** cả hai đứng yên 0,05 đến 0,1 giây lúc chạm.', '**Hit stop:** both freeze for 0.05 to 0.1 s on contact.'], ['**Đẩy lùi:** kẻ địch bật ra nửa ô, chậm dần.', '**Knockback:** the enemy slides half a tile, easing out.'], ['**Chớp trắng:** một đến ba khung hình.', '**Flash:** one to three frames of white.'], ['**Rung màn hình:** nhỏ, tắt nhanh, và cho người chơi tắt hẳn được.', '**Screen shake:** small, short, and players can turn it off.'], ['**Âm thanh:** đổi cao độ chút ít mỗi lần để không nghe như máy.', '**Sound:** vary the pitch slightly so it does not sound robotic.']] },
  { k: 'lam', h: ['Thực hành: playtest đầu tiên', 'Practice: your first playtest'], steps: [['Lấy bản thử của bạn, hoặc một game bạn chưa ai quanh bạn từng chơi.', 'Take your prototype, or a game nobody around you has played.'], ['Nhờ một người chơi 10 phút, bạn không nói gì.', 'Have someone play for 10 minutes while you stay silent.'], ['Ghi 3 lúc họ dừng lại lâu nhất và đoán nguyên nhân.', 'Log their 3 longest pauses and guess why.'], ['Sửa một chỗ, thử với người khác.', 'Fix one thing and test with another person.']] },
];
export default lecture;
