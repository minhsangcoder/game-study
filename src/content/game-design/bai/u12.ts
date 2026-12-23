// Level Design có ý đồ: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u12.ts.
import lecture from '../bai-giang/u12';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Mỗi level phải có ý đồ, và độ khó phải đo được.', 'Every level needs intent, and difficulty must be measurable.'],
  src: ['teddy'],
  lecture,
  nho: [
    ['Mỗi level nói một điều.', 'Each level says one thing.'],
    ['Ghép hai kỹ năng khác nhau, đừng chồng hai thứ giống nhau.', 'Combine different skills, do not stack the same one.'],
    ['Đo bằng tỉ lệ qua và tỉ lệ chơi lại.', 'Measure pass rate and retry rate.'],
    ['Đỉnh khó phải có chủ ý và có chỗ nghỉ sau.', 'Peaks are deliberate and followed by rest.'],
    ['Máy cho số, người cho cảm giác.', 'Bots give numbers, people give feelings.'],
    ['Màn dạy luật thì không để may rủi xen vào.', 'Keep luck out of teaching levels.'],
  ],
  notes: [
    {
      h: ['File Ý đồ Level', 'The level-intent file'],
      tag: ['Ý đồ', 'Intent'],
      p: ['Ghi rõ: content dùng (Blocker, Enemy, Booster...), số lượng theo Diffcurve, chiến thuật dựa trên tâm lý người chơi, và Hook của level ở đâu. Có file này thì level tốt nhân rộng được, level hỏng khoanh vùng được.', 'State: content used (blockers, enemies, boosters...), amounts per the diffcurve, tactics based on player psychology, and where the level\'s hook is. With it, good levels can be repeated and bad ones diagnosed.'],
      tip: ['Đừng cho Tester xem file ý đồ; để họ tự nói vấn đề rồi đối chiếu.', 'Don\'t show testers the intent file; let them report, then compare.'],
    },
    {
      h: ['Diffcurve thang 1–100', 'A 1–100 diffcurve'],
      tag: ['Độ khó', 'Difficulty'],
      p: ['Tự định nghĩa công thức đổi dữ liệu level thành Difficulty Point (DP), rồi vẽ đường cong độ khó. Thang 1–10 khó thấy lệch, nên dùng 1–100. “Giải được” và “đúng độ khó” là hai bài toán khác nhau.', 'Define your own formula turning level data into Difficulty Points (DP), then plot the curve. A 1–10 scale hides deviations, so use 1–100. “Solvable” and “right difficulty” are separate problems.'],
    },
    {
      h: ['Tiền vận và hậu vận', 'Front-loaded vs back-loaded'],
      tag: ['Puzzle', 'Puzzle'],
      p: ['Hậu vận: dễ đầu, khó dần về cuối (Seat Away); booster dùng cuối level. Tiền vận: khó đầu rồi thoáng dần vì vật được giải sẽ biến mất (Color Block Jam); booster dùng đầu-giữa, tỉ lệ chơi lại cao. Không kiểu nào tốt hơn tuyệt đối.', 'Back-loaded: easy start, harder toward the end (Seat Away); boosters used late. Front-loaded: hard start that opens up as solved objects vanish (Color Block Jam); boosters early-mid, high retry. Neither is always better.'],
    },
    {
      h: ['Tinh chỉnh tiểu tiết', 'Micro-tuning'],
      tag: ['Tinh tế', 'Finesse'],
      p: ['Bớt 3 lượt đi có thể đổi hẳn tỉ lệ thua. Chuỗi nổ dài nên chồng delay 0.5s. Mở khóa Blocker mới sớm 1 level để rơi vào cuối phiên chơi, tránh trùng mốc mở tính năng khác.', 'Removing 3 moves can change the fail rate a lot. Long chain explosions should overlap with 0.5s delays. Unlock a new blocker one level early so it lands at session end, away from other unlocks.'],
      tip: ['Blood Moon: mỗi debuff là một Blocker; mỗi phase nên có file ý đồ riêng.', 'Blood Moon: each debuff is a blocker; each phase deserves its own intent file.'],
    },
    { h: ['Tỉ lệ thắng cần đi kèm tỉ lệ bỏ', 'Win rate needs quit rate'], tag: ['Dữ liệu', 'Data'], p: ['Level khó mà người chơi vẫn thử lại là thử thách. Level khó mà họ rời đi là lỗi thiết kế.', 'A hard level people retry is a challenge. One they leave is a design problem.'] },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Seat Away (dễ đầu, càng về sau càng bí) thuộc kiểu nào?', 'Seat Away (easy start, harder later) is...'],
      o: [['Hậu vận (khó cuối)', 'Back-loaded'], ['Tiền vận (khó đầu)', 'Front-loaded'], ['Ngẫu nhiên', 'Random'], ['Không có độ khó', 'No difficulty']],
      a: 0,
      e: ['Booster thường được dùng ở cuối level.', 'Boosters are usually used at the end.'],
    },
    {
      t: 'fill',
      q: ['Hoàn thành file Ý đồ Level:', 'Complete the level-intent file:'],
      doc: {
        n: 'y-do-level.md',
        l: [
          ['Content: Ice, Fog', 'Content: Ice, Fog'],
          ['Số lượng: theo Diffcurve', 'Amount: per diffcurve'],
          ['Chiến thuật: dựa trên tâm lý', 'Tactic: based on psychology'],
          ['___ của level: ở đâu?', 'Level ___: where?'],
        ],
      },
      o: [['Hook', 'Hook'], ['Logo', 'Logo'], ['Font', 'Font'], ['Credit', 'Credits']],
      a: 0,
      e: ['Hook là điểm nút tạo cảm giác “giải xong thì sướng”.', 'The hook is the knot that feels great to break.'],
    },
    {
      t: 'mc',
      q: ['Vì sao nên chấm độ khó thang 1–100 thay vì 1–10?', 'Why use a 1–100 difficulty scale over 1–10?'],
      o: [
        ['Thang 1–10 khó thấy độ lệch', '1–10 hides deviations'],
        ['Số to trông chuyên nghiệp', 'Big numbers look pro'],
        ['Excel bắt buộc', 'Excel requires it'],
        ['Người chơi thích số to', 'Players like big numbers'],
      ],
      a: 0,
      e: ['Dao động mạnh hơn nhưng nhìn ra vấn đề.', 'More jumpy, but problems show.'],
    },
    {
      t: 'mc',
      q: ['Bot giải được level. Vậy level đã đúng độ khó chưa?', 'A bot solved the level. Is the difficulty right?'],
      o: [
        ['Chưa chắc, phải kiểm tra cảm nhận người chơi', 'Not necessarily; check how players feel'],
        ['Chắc chắn đúng', 'Definitely right'],
        ['Level quá dễ', 'It\'s too easy'],
        ['Phải xóa level', 'Delete it'],
      ],
      a: 0,
      e: ['“Giải được” và “đúng độ khó” là hai bài toán khác nhau.', 'Solvable and right difficulty are separate problems.'],
    },
    {
      t: 'mc',
      q: ['Nên mở khóa debuff mới ở đâu?', 'Where should a new debuff unlock?'],
      o: [
        ['Sớm 1 level, rơi vào cuối phiên chơi', 'One level early, at session end'],
        ['Cùng lúc mở tính năng khác', 'With another feature unlock'],
        ['Đều đặn mỗi 10 level bất kể', 'Every 10 levels no matter what'],
        ['Ngay level 1', 'At level 1'],
      ],
      a: 0,
      e: ['Người chơi cố thêm một chút để xem cái mới.', 'Players push a bit more to see the new thing.'],
    },
    { t: 'mc', q: ['Level 7 có 31% qua lần đầu, hai level bên cạnh trên 80%. Việc đầu tiên nên làm?', 'Level 7 has 31% first-try wins, its neighbours over 80%. First step?'], o: [['Xem người thua chơi lại hay bỏ, và có luật mới chưa dạy không', 'See whether losers retry or quit, and whether a rule is untaught'], ['Xóa level', 'Delete it'], ['Bán vật phẩm hỗ trợ ngay', 'Sell boosters there'], ['Làm level 8 khó hơn', 'Make level 8 harder']], a: 0, e: ['Con số chỉ chỗ cần nhìn, chưa cho biết phải sửa gì.', 'The number says where to look, not what to fix.'] },
    { t: 'mc', q: ['Sau một level rất khó, level tiếp theo nên thế nào?', 'What should follow a very hard level?'], o: [['Khó hơn nữa', 'Even harder'], ['Dễ và sướng tay để người chơi thở', 'Easy and satisfying, to let players breathe'], ['Y hệt', 'Identical'], ['Không có level nào', 'None']], a: 1, e: ['Khó liên tục làm mất cảm giác khó.', 'Constant difficulty stops feeling difficult.'] },
    { t: 'mc', q: ['Hai level cùng 50 điểm khó. Một cái khó vì phải tính trước 5 bước, một cái vì may rủi. Khác nhau thế nào?', 'Two levels both rate 50. One needs planning, the other luck. The difference?'], o: [['Giống hệt', 'None'], ['May rủi luôn tốt hơn', 'Luck is always better'], ['Khó do tính toán cho cảm giác giỏi lên, khó do may rủi thì không', 'Planning makes players feel skilled; luck does not'], ['Tính toán luôn chán', 'Planning is always dull']], a: 2, e: ['Ghi thêm “khó vì sao” bên cạnh con số.', 'Note why it is hard beside the number.'] },
    { t: 'mc', q: ['Muốn hướng mắt người chơi tới lối ra, cách nào ít lộ liễu nhất?', 'The subtlest way to guide eyes to the exit?'], o: [['Chữ “ĐI LỐI NÀY” nhấp nháy', 'Blinking “GO HERE” text'], ['Khóa camera', 'Lock the camera'], ['Popup hướng dẫn', 'A tutorial popup'], ['Ánh sáng ấm và đường nét dẫn về phía đó', 'Warm light and lines leading there']], a: 3, e: ['Mắt người bị hút bởi tương phản, chuyển động và đường dẫn.', 'Eyes follow contrast, motion and leading lines.'] },
    { t: 'order', q: ['Xếp cụm 5 level theo nhịp tốt:', 'Order a 5-level set with good rhythm:'], items: [['Dạy luật mới ở chỗ an toàn', 'Teach the rule safely'], ['Luyện vài lần', 'Practise it'], ['Ghép với luật cũ', 'Mix with an old rule'], ['Level đỉnh, kiểm tra', 'Peak level, the test'], ['Level nghỉ', 'Rest level']], e: ['Dạy, luyện, ghép, kiểm tra, thả.', 'Teach, practise, mix, test, release.'] },
    { t: 'mc', q: ['Bot giải level trung bình mất 14 lượt, bạn cho 15 lượt. Người mới sẽ thấy sao?', 'A bot needs 14 moves on average and you allow 15. New players will find it…'], o: [['Rất dễ', 'Very easy'], ['Có lẽ rất khó, vì họ chơi kém tối ưu hơn bot', 'Likely very hard, as they play less optimally'], ['Vừa sức chắc chắn', 'Surely just right'], ['Không liên quan', 'Unrelated']], a: 1, e: ['Bot cho một mốc so sánh. Cần đo khoảng cách bot với người bằng dữ liệu thật.', 'A bot is a benchmark; measure the gap to humans with real data.'] },
  ],
};
export default unit;
