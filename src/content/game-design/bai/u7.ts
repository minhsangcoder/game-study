// Tâm lý người chơi: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u7.ts.
import lecture from '../bai-giang/u7';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Hiểu vì sao người ta chơi tiếp hay bỏ game.', 'Why people keep playing, or quit.'],
  src: ['flow', 'koster', 'bartle', 'sdt'],
  tu: [
    { t: ['Dòng chảy (flow)', 'Flow'], n: ['Trạng thái tập trung trọn vẹn vào việc đang làm. Cần mục tiêu rõ, phản hồi ngay, và thử thách vừa với kỹ năng.', 'Full absorption in a task. It needs clear goals, feedback, and challenge matched to skill.'], dung: ['Người chơi giỏi lên thì thử thách phải tăng theo, có nhấp nhô chứ không thẳng tắp.', 'As skill rises raise the challenge, in waves rather than a straight line.'], vd: ['Mihaly Csikszentmihalyi trình bày khái niệm này lần đầu năm 1975.', 'Mihaly Csikszentmihalyi first presented the concept in 1975.'], loi: ['Nghĩ flow là dễ chơi, trôi chảy.', 'Thinking flow means easy and smooth.'], src: ['wFlow', 'flow'] },
    { t: ['Độ khó tự điều chỉnh (DDA)', 'Dynamic difficulty adjustment (DDA)'], n: ['Game đổi thông số ngay trong lúc chơi theo trình độ của người chơi, để không chán và không nản.', 'The game changes its settings live to match the player’s ability, avoiding boredom and frustration.'], dung: ['Chỉnh kín đáo và có giới hạn. Người chơi thấy mình được nhường thì mất vui.', 'Adjust quietly and within limits. Being visibly let off spoils it.'], vd: ['Resident Evil 4 chấm người chơi từ 1 đến 10 rồi đổi sức mạnh kẻ địch. Phần lớn người chơi không hề biết.', 'Resident Evil 4 grades players from 1 to 10 and changes enemies accordingly. Most players never noticed.'], loi: ['Chỉnh quá tay. Xe máy trong game đua chậm lại chờ bạn thì bạn biết ngay.', 'Overdoing it. When AI cars slow down to wait, players notice.'], src: ['wDda'] },
    { t: ['Tự quyết (self-determination theory)', 'Self-determination theory'], n: ['Thuyết của Ryan và Deci: con người tự muốn làm một việc khi thấy mình tự chủ, có năng lực và gắn kết với người khác.', 'Ryan and Deci’s theory: people are self-motivated when they feel autonomy, competence and relatedness.'], dung: ['Game đủ tính năng mà nhạt thì soi ba nhu cầu này, xem thiếu cái nào.', 'When a full-featured game feels flat, check which of the three is missing.'], vd: ['Ví dụ minh họa: cho chọn đường đi là tự chủ, đánh trúng có tiếng rõ là năng lực, cùng bạn hạ boss là gắn kết.', 'Illustration: choosing a route is autonomy, a crisp hit sound is competence, beating a boss with friends is relatedness.'], loi: ['Thay cả ba bằng quà đăng nhập.', 'Replacing all three with login gifts.'], src: ['sdt'] },
    { t: ['Bốn kiểu người chơi của Bartle', 'Bartle’s player types'], n: ['Achiever thích đạt mục tiêu, Explorer thích tìm hiểu thế giới, Socialiser thích giao lưu, Killer thích áp mình lên người khác.', 'Achievers pursue goals, Explorers study the world, Socialisers mix with people, Killers impose on others.'], dung: ['Dùng làm bảng kiểm: game có việc cho kiểu nào, bỏ quên kiểu nào?', 'Use as a checklist: whom does the game serve, whom does it forget?'], vd: ['Richard Bartle rút ra bốn kiểu này từ người chơi MUD, loại game nhiều người bằng chữ (bài viết năm 1996).', 'Richard Bartle drew them from players of MUDs, text-based multiplayer games (1996).'], loi: ['Áp cho mọi game. Bài gốc nói về MUD, và một người có thể pha nhiều kiểu.', 'Applying it to every game. The paper is about MUDs, and one person can mix types.'], src: ['bartle'] },
  ],
  lecture,
  nho: [
    ['Flow nằm giữa chán và nản, và kỹ năng luôn tăng.', 'Flow sits between boredom and frustration, and skill keeps rising.'],
    ['Vui là lúc nhận ra khuôn mẫu mới.', 'Fun is noticing a new pattern.'],
    ['Ba nhu cầu: tự chủ, năng lực, gắn kết.', 'Three needs: autonomy, competence, relatedness.'],
    ['Thua phải hiểu vì sao và quay lại nhanh.', 'After losing, know why and get back fast.'],
    ['Dạy từng điều một, đúng lúc cần dùng.', 'Teach one thing at a time, when it is needed.'],
    ['Tùy chọn trợ giúp làm game mở cho nhiều người hơn.', 'Assist options open the game to more people.'],
  ],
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
    { h: ['Tự chủ, năng lực, gắn kết', 'Autonomy, competence, relatedness'], tag: ['Động lực', 'Motivation'], p: ['Ba nhu cầu trong thuyết tự quyết. Game nhạt thường thiếu một trong ba.', 'The three needs of self-determination theory. A flat game usually lacks one.'] },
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
    { t: 'mc', q: ['Game cho 3 cách qua một cây cầu gãy. Nó nuôi nhu cầu nào?', 'A game offers 3 ways across a broken bridge. Which need does it feed?'], o: [['Tự chủ', 'Autonomy'], ['Gắn kết', 'Relatedness'], ['May mắn', 'Luck'], ['Sưu tập', 'Collection']], a: 0, e: ['Được chọn cách của mình là tự chủ.', 'Choosing your own way is autonomy.'] },
    { t: 'mc', q: ['Thắng thua hoàn toàn do tung xúc xắc làm hỏng nhu cầu nào nhất?', 'Pure dice results hurt which need most?'], o: [['Gắn kết', 'Relatedness'], ['Năng lực', 'Competence'], ['Tự chủ', 'Autonomy'], ['Không nhu cầu nào', 'None']], a: 1, e: ['Không thấy mình giỏi lên thì không có lý do luyện tiếp.', 'Without improvement there is no reason to practise.'] },
    { t: 'mc', q: ['Trả tiền thưởng cho việc người chơi vốn thích làm có thể gây gì?', 'Rewarding something players already enjoy can…'], o: [['Luôn làm họ thích hơn', 'Always increase enjoyment'], ['Không ảnh hưởng gì', 'Never matter'], ['Làm họ bớt thích việc đó khi hết thưởng', 'Make them enjoy it less once rewards stop'], ['Làm game khó hơn', 'Make it harder']], a: 2, e: ['Động lực bên ngoài có thể lấn át động lực bên trong, nhất là phần thưởng biết trước và gắn với việc phải làm.', 'External reward can crowd out internal drive, especially expected rewards tied to doing the task.'] },
    { t: 'mc', q: ['Một người chơi thích đọc mọi mẩu giấy, thử mọi ngõ cụt. Theo Bartle là kiểu nào?', 'A player reads every note and tries every dead end. Which Bartle type?'], o: [['Killer, người áp đảo', 'Killer'], ['Achiever, người chinh phục', 'Achiever'], ['Socializer, người giao lưu', 'Socializer'], ['Explorer, người khám phá', 'Explorer']], a: 3, e: ['Phần thưởng của họ là hiểu thế giới.', 'Their reward is understanding the world.'] },
    { t: 'mc', q: ['Vì sao không nên coi 4 kiểu Bartle là hộp phân loại cứng?', 'Why not treat Bartle’s types as rigid boxes?'], o: [['Một người đổi kiểu theo game, theo ngày, và mô hình gốc viết cho game nhập vai nhiều người', 'People shift by game and by day, and the model was written for multiplayer worlds'], ['Vì chỉ có 2 kiểu', 'There are only two types'], ['Vì đã bị cấm', 'It is banned'], ['Vì chỉ đúng cho cờ', 'It only fits chess']], a: 0, e: ['Dùng nó để hỏi “mình đang bỏ quên ai?”, không phải để dán nhãn.', 'Use it to ask “who am I ignoring?”, not to label people.'] },
    { t: 'fill', q: ['Điền nhu cầu còn thiếu:', 'Fill in the missing need:'], doc: { n: 'nhu-cau.md', l: [['Tự chủ', 'Autonomy'], ['Năng lực', 'Competence'], '___'] }, o: [['Gắn kết', 'Relatedness'], ['Giàu có', 'Wealth'], ['Tốc độ', 'Speed'], ['Nổi tiếng', 'Fame']], a: 0, e: ['Ba nhu cầu của Ryan và Deci.', 'Ryan and Deci’s three needs.'] },
  ],
};
export default unit;
