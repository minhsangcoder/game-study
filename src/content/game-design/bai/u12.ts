// Level Design có ý đồ: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u12.ts.
import lecture from '../bai-giang/u12';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Mỗi level phải có ý đồ, và độ khó phải đo được.', 'Every level needs intent, and difficulty must be measurable.'],
  src: ['teddy'],
  lecture,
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
  ],
};
export default unit;
