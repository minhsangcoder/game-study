// Tâm lý người chơi: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u7.ts.
import lecture from '../bai-giang/u7';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Hiểu vì sao người ta chơi tiếp hay bỏ game.', 'Why people keep playing, or quit.'],
  src: ['flow', 'koster', 'bartle', 'sdt'],
  lecture,
  notes: [
    {
      h: ['Flow', 'Flow'],
      tag: ['Csikszentmihalyi', 'Csikszentmihalyi'],
      p: ['Trạng thái đắm chìm khi thử thách vừa khớp kỹ năng. Khó quá → lo âu; dễ quá → chán. Độ khó nên tăng theo kỹ năng, kiểu răng cưa: tăng dần rồi có quãng nghỉ.', 'Total absorption when challenge matches skill. Too hard → anxiety; too easy → boredom. Difficulty should rise with skill, in a sawtooth: climb, then a breather.'],
      ex: {
        n: 'flow.md',
        l: [
          ['Khó > Kỹ năng → Lo âu', 'Challenge > Skill → Anxiety'],
          ['Khó ≈ Kỹ năng → Flow', 'Challenge ≈ Skill → Flow'],
          ['Khó < Kỹ năng → Chán', 'Challenge < Skill → Boredom'],
        ],
      },
    },
    {
      h: ['Vui là học', 'Fun is learning'],
      tag: ['Koster', 'Koster'],
      p: ['Raph Koster: niềm vui đến từ việc não học và làm chủ khuôn mẫu. Khi đã làm chủ hết, game thành nhàm. Vì vậy cần thêm khuôn mẫu mới theo thời gian.', 'Raph Koster: fun comes from the brain learning and mastering patterns. Once mastered, the game gets boring, so keep adding new patterns over time.'],
      tip: ['Mỗi debuff mới là một khuôn mẫu mới để người chơi học.', 'Each new debuff is a new pattern to learn.'],
    },
    {
      h: ['4 kiểu người chơi Bartle', 'Bartle\'s 4 player types'],
      tag: ['Bartle', 'Bartle'],
      p: ['Achiever (thành tích), Explorer (khám phá), Socializer (giao lưu), Killer (áp đảo người khác). Lưu ý: rút ra từ game MUD nhiều người chơi, không phải thang đo khoa học cho mọi game.', 'Achiever, Explorer, Socializer, Killer. Note: drawn from multiplayer MUDs, not a scientific scale for every game.'],
    },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Thử thách cao hơn nhiều so với kỹ năng gây ra gì?', 'Challenge far above skill causes...'],
      o: [['Lo âu', 'Anxiety'], ['Flow', 'Flow'], ['Chán', 'Boredom'], ['Thư giãn', 'Relaxation']],
      a: 0,
      e: ['Lệch lên trên kênh Flow là lo âu.', 'Above the flow channel is anxiety.'],
    },
    {
      t: 'mc',
      q: ['Theo Koster, vì sao game trở nên nhàm?', 'Per Koster, why does a game get boring?'],
      o: [
        ['Người chơi đã làm chủ hết khuôn mẫu', 'The player mastered all its patterns'],
        ['Đồ họa cũ', 'Old graphics'],
        ['Thiếu quảng cáo', 'Not enough ads'],
        ['Quá nhiều màu', 'Too many colours'],
      ],
      a: 0,
      e: ['Hết thứ để học là hết vui.', 'Nothing left to learn, no more fun.'],
    },
    {
      t: 'mc',
      q: ['Người chơi thích leo bảng xếp hạng, gom huy hiệu là kiểu nào?', 'A player who loves leaderboards and badges is...'],
      o: [['Achiever', 'Achiever'], ['Explorer', 'Explorer'], ['Socializer', 'Socializer'], ['Killer', 'Killer']],
      a: 0,
      e: ['Achiever tìm thành tích.', 'Achievers chase accomplishment.'],
    },
    {
      t: 'fill',
      q: ['Điền trạng thái còn thiếu:', 'Fill in the missing state:'],
      doc: {
        n: 'flow.md',
        l: [
          ['Khó > Kỹ năng → Lo âu', 'Challenge > Skill → Anxiety'],
          ['Khó ≈ Kỹ năng → ___', 'Challenge ≈ Skill → ___'],
          ['Khó < Kỹ năng → Chán', 'Challenge < Skill → Boredom'],
        ],
      },
      o: [['Flow', 'Flow'], ['Giận dữ', 'Rage'], ['Ngủ', 'Sleep'], ['Thua', 'Losing']],
      a: 0,
      e: ['Cân bằng khó và kỹ năng → Flow.', 'Balanced challenge and skill → Flow.'],
    },
    {
      t: 'mc',
      q: ['Đường độ khó tốt thường có hình gì?', 'A good difficulty curve usually looks like...'],
      o: [
        ['Răng cưa đi lên: tăng rồi nghỉ', 'A rising sawtooth: climb, then rest'],
        ['Đường thẳng đứng', 'A vertical line'],
        ['Phẳng hoàn toàn', 'Completely flat'],
        ['Ngẫu nhiên', 'Random'],
      ],
      a: 0,
      e: ['Có quãng nghỉ để người chơi thở và tận hưởng kỹ năng mới.', 'Breathers let players enjoy new skill.'],
    },
  ],
};
export default unit;
