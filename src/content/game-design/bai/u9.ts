// Cân bằng & thiết kế màn: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u9.ts.
import lecture from '../bai-giang/u9';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Phần gần nhất với việc chỉnh số debuff và màn chơi của bạn.', 'Closest to tuning your debuffs and levels.'],
  src: ['balance', 'hayashida', 'ryan2'],
  tu: [
    { t: ['Cân bằng game', 'Game balance'], n: ['Chỉnh phần thưởng, thử thách và các thành phần để tạo ra trải nghiệm mình muốn.', 'Adjusting rewards, challenges and elements to create the intended experience.'], dung: ['Nói rõ “trải nghiệm mình muốn” trước, rồi mới chỉnh số.', 'State the intended experience first, then touch the numbers.'], vd: ['Left 4 Dead có một “đạo diễn AI” đổi lượng zombie theo tiến độ của nhóm người chơi.', 'Left 4 Dead’s “AI Director” changes zombie spawns by the team’s progress.'], loi: ['Nghĩ cân bằng là mọi thứ bằng nhau.', 'Thinking balance means everything is equal.'], src: ['wBal'] },
    { t: ['Buff và nerf', 'Buff and nerf'], n: ['Buff là chỉnh cho một thứ mạnh lên, nerf là chỉnh cho yếu đi.', 'A buff makes something stronger, a nerf makes it weaker.'], dung: ['Mỗi lần chỉ đổi một thứ và ghi lại số trước, số sau.', 'Change one thing at a time and log before and after.'], vd: ['Từ nerf xuất hiện lần đầu ở Ultima Online. Ở Anarchy Online, có lần nerf khiến người chơi biểu tình ngay trong game.', '“Nerf” first appeared in Ultima Online. In Anarchy Online, nerfs led to in-world protests.'], loi: ['Nerf món được yêu thích mà không giải thích lý do.', 'Nerfing a favourite without saying why.'], src: ['wBal'] },
    { t: ['Sát thương mỗi giây (DPS)', 'Damage per second (DPS)'], n: ['Số đo sức tấn công: trung bình gây bao nhiêu sát thương trong một giây.', 'A measure of offence: average damage dealt per second.'], dung: ['So thêm số đòn cần để hạ địch, vì đòn cuối thường thừa sát thương.', 'Also compare hits-to-kill; the last hit often wastes damage.'], vd: ['Ví dụ minh họa: 10 sát thương × 3 đòn mỗi giây = 30 DPS, bằng với 30 sát thương × 1 đòn. Gặp địch 25 máu, cách sau hạ trong một đòn.', 'Illustration: 10 damage × 3 hits = 30 DPS, same as 30 × 1. Against 25 health, the second kills in one hit.'], loi: ['Coi DPS bằng nhau là mạnh bằng nhau.', 'Assuming equal DPS means equal power.'], src: ['tGloss'] },
    { t: ['Dạy bằng màn chơi', 'Teaching through level design'], n: ['Cho người chơi học luật bằng chính cách sắp đặt màn, không cần chữ.', 'Letting the layout teach the rules without text.'], dung: ['Lần đầu gặp điều mới thì đặt ở chỗ sai cũng không mất gì nhiều.', 'Introduce new things where mistakes cost little.'], vd: ['Màn 1-1 của Super Mario Bros.: con Goomba đầu tiên đi chậm tới, bạn nhảy qua là học được. Bốn ống nước cao dần dạy giữ nút lâu thì nhảy cao hơn.', 'Super Mario Bros. World 1-1: the first Goomba walks slowly, so you learn to jump. Four pipes of different heights teach longer presses.'], loi: ['Dạy ba điều mới trong cùng một khúc.', 'Teaching three new things at once.'], src: ['w11'] },
  ],
  lecture,
  nho: [
    ['Cân bằng là không lựa chọn nào làm các lựa chọn khác thành thừa.', 'Balance means no option makes the others pointless.'],
    ['Nhìn TTK và số đòn, không chỉ DPS.', 'Look at TTK and hits to kill, not just DPS.'],
    ['Phần trăm cộng thẳng cần trần.', 'Flat stacking percentages need a cap.'],
    ['Đọc tỉ lệ chọn cùng tỉ lệ thắng, tách theo trình độ.', 'Read pick and win rates together, split by skill.'],
    ['Quy phần thưởng ra mỗi phút chơi.', 'Convert rewards to per minute played.'],
    ['Mỗi lần đổi một thứ, ghi lại trước và sau.', 'Change one thing at a time and log before and after.'],
  ],
  notes: [
    {
      h: ['Cân bằng là gì?', 'What is balance?'],
      tag: ['Schreiber', 'Schreiber'],
      p: ['Cân bằng bắc cầu: cái mạnh hơn thì đắt hơn (chi phí ↔ lợi ích). Cân bằng không bắc cầu: kiểu oẳn tù tì, không có lựa chọn tuyệt đối. Kẻ thù số 1: chiến thuật áp đảo (dominant strategy) khiến mọi lựa chọn khác vô nghĩa.', 'Transitive balance: stronger costs more (cost ↔ benefit). Intransitive: rock-paper-scissors, nothing is always best. Enemy no. 1: a dominant strategy that makes all other choices pointless.'],
      tip: ['Chỉnh từng biến một và ghi lại kết quả mô phỏng.', 'Change one variable at a time and log the simulation.'],
    },
    {
      h: ['Kishōtenketsu – 4 bước', 'Kishōtenketsu – 4 steps'],
      tag: ['Nintendo', 'Nintendo'],
      p: ['Cách Nintendo dựng màn Super Mario 3D Land: Giới thiệu cơ chế an toàn → Phát triển, thử thách hơn → Bước ngoặt bất ngờ → Kết, cho người chơi thể hiện.', 'How Nintendo built Super Mario 3D Land stages: Introduce a mechanic safely → Develop it with more challenge → Twist it unexpectedly → Conclude, letting the player show mastery.'],
      ex: {
        n: 'level.md',
        l: [
          ['Ki: Ice xuất hiện, dễ phá', 'Ki: Ice appears, easy to break'],
          ['Shō: Ice nhiều hơn, ít lượt', 'Shō: more Ice, fewer moves'],
          ['Ten: Ice + Fog cùng lúc', 'Ten: Ice + Fog together'],
          ['Ketsu: màn tổng kết', 'Ketsu: a finale stage'],
        ],
      },
    },
    {
      h: ['Nhịp giới thiệu yếu tố', 'Pacing new elements'],
      tag: ['Màn chơi', 'Levels'],
      p: ['Dùng Asset Revelation Schedule: mỗi màn chỉ giới thiệu ít yếu tố mới, để người chơi kịp học trước khi bị kết hợp.', 'Use an Asset Revelation Schedule: introduce few new elements per level so players learn each before they\'re combined.'],
    },
    { h: ['Luôn nhìn tới cấp cuối', 'Always look at the last level'], tag: ['Công thức', 'Formula'], p: ['Tăng cộng và tăng nhân giống nhau ở vài cấp đầu, rồi cách xa hàng trăm lần.', 'Linear and exponential growth look alike early, then differ by hundreds of times.'] },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Oẳn tù tì là ví dụ của cân bằng gì?', 'Rock-paper-scissors is which balance?'],
      o: [['Không bắc cầu', 'Intransitive'], ['Bắc cầu', 'Transitive'], ['Ngẫu nhiên', 'Random'], ['Không cân bằng', 'Unbalanced']],
      a: 0,
      e: ['Không có lựa chọn luôn thắng.', 'No option always wins.'],
    },
    {
      t: 'mc',
      q: ['Vì sao chiến thuật áp đảo là xấu?', 'Why is a dominant strategy bad?'],
      o: [
        ['Khiến các lựa chọn khác vô nghĩa', 'It makes other choices pointless'],
        ['Làm game quá đẹp', 'It makes the game too pretty'],
        ['Tốn RAM', 'It uses RAM'],
        ['Làm nhạc to', 'It makes music loud'],
      ],
      a: 0,
      e: ['Hết quyết định thú vị.', 'No more interesting decisions.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp 4 bước Kishōtenketsu:', 'Order the 4 Kishōtenketsu steps:'],
      items: [
        ['Giới thiệu an toàn', 'Introduce safely'],
        ['Phát triển thử thách', 'Develop the challenge'],
        ['Bước ngoặt', 'Twist'],
        ['Kết thúc, thể hiện', 'Conclude, show mastery'],
      ],
      e: ['Ki → Shō → Ten → Ketsu.', 'Ki → Shō → Ten → Ketsu.'],
    },
    {
      t: 'fill',
      q: ['Điền bước còn thiếu:', 'Fill in the missing step:'],
      doc: {
        n: 'level.md',
        l: [['Ki: giới thiệu', 'Ki: introduce'], ['Shō: phát triển', 'Shō: develop'], ['Ten: ___', 'Ten: ___'], ['Ketsu: kết', 'Ketsu: conclude']],
      },
      o: [['bước ngoặt', 'twist'], ['quảng cáo', 'ad break'], ['tải lại', 'reload'], ['thua', 'lose']],
      a: 0,
      e: ['Ten là bước ngoặt bất ngờ.', 'Ten is the twist.'],
    },
    {
      t: 'mc',
      q: ['Khi giới thiệu debuff mới, cách nào tốt nhất?', 'Best way to introduce a new debuff?'],
      o: [
        ['Cho riêng nó xuất hiện trước, rồi mới kết hợp', 'Show it alone first, combine later'],
        ['Tung cả 5 debuff cùng lúc', 'Drop all 5 at once'],
        ['Không giải thích gì', 'Never explain'],
        ['Chỉ ghi trong GDD', 'Only mention it in the GDD'],
      ],
      a: 0,
      e: ['Học từng khuôn mẫu một.', 'Learn one pattern at a time.'],
    },
    { t: 'mc', q: ['Giá tăng 1,5 lần mỗi cấp, cấp 1 là 100. Cấp 3 giá bao nhiêu?', 'Cost grows 1.5× per level and level 1 costs 100. Level 3 costs…'], o: ['225', '150', '300', '450'], a: 0, e: ['100 × 1,5 × 1,5 = 225.', '100 × 1.5 × 1.5 = 225.'] },
    { t: 'mc', q: ['Người chơi kiếm vàng tăng đều, còn giá nâng cấp tăng theo cấp số nhân. Điều gì chắc chắn xảy ra?', 'Income grows linearly, cost exponentially. What must happen?'], o: [['Người chơi giàu mãi', 'Players get richer forever'], ['Tới một cấp nào đó, việc nâng cấp chậm lại rất nhiều', 'At some level, upgrades slow to a crawl'], ['Không có gì', 'Nothing'], ['Giá sẽ giảm', 'Costs fall']], a: 1, e: ['Biết trước “bức tường” nằm ở đâu thì mới chủ động đặt nội dung mới ở đó.', 'Knowing where the wall is lets you place new content there.'] },
    { t: 'mc', q: ['Quân khắc chế thắng 100%. Hậu quả lớn nhất?', 'Counters win 100% of the time. The main result?'], o: [['Trận đấu dài hơn', 'Matches get longer'], ['Đồ họa xấu đi', 'Art gets worse'], ['Kết quả định sẵn từ lúc chọn quân, kỹ năng mất ý nghĩa', 'The match is decided at selection and skill stops mattering'], ['Dễ học hơn', 'It is easier to learn']], a: 2, e: ['Khắc chế nên tạo lợi thế, không nên viết sẵn kết quả.', 'A counter should be an edge, not a verdict.'] },
    { t: 'mc', q: ['Súng A: 100 sát thương, 1 phát/giây. Súng B: 50 sát thương, 2 phát/giây. Địch 60 máu. Súng nào hạ địch nhanh hơn, nếu phát đầu bắn ngay?', 'Gun A: 100 damage, 1 shot/s. Gun B: 50 damage, 2 shots/s. Enemy has 60 HP. Which kills faster if the first shot is instant?'], o: [['Súng B', 'Gun B'], ['Bằng nhau vì cùng 100 mỗi giây', 'Equal, both do 100 per second'], ['Không tính được', 'Impossible to say'], ['Súng A, hạ ngay phát đầu', 'Gun A, on the first shot']], a: 3, e: ['A cần 0 giây. B cần 2 phát, tức 0,5 giây. Cùng DPS mà khác hẳn.', 'A needs 0 s. B needs 2 shots, 0.5 s. Same DPS, different result.'] },
    { t: 'order', q: ['Quy trình chỉnh một vũ khí quá mạnh:', 'Fix an overpowered weapon:'], items: [['Xem dữ liệu: tỉ lệ dùng và tỉ lệ thắng', 'Check pick rate and win rate'], ['Tìm vì sao nó mạnh', 'Find why it is strong'], ['Đổi một chỉ số, một bước nhỏ', 'Change one stat a little'], ['Cho máy tự đấu hoặc chơi thử', 'Simulate or playtest'], ['Theo dõi sau khi cập nhật', 'Watch after the update']], e: ['Dùng nhiều chưa chắc là mạnh, có khi chỉ vì đẹp hoặc dễ dùng.', 'Popular is not always strong; it may just be pretty or easy.'] },
    { t: 'mc', q: ['Vũ khí được 70% người chơi chọn nhưng tỉ lệ thắng 50%. Đọc thế nào?', 'A weapon has a 70% pick rate and a 50% win rate. What does that suggest?'], o: [['Quá mạnh, giảm ngay', 'Overpowered, nerf now'], ['Có lẽ nó dễ dùng hoặc được thích, chưa chắc quá mạnh', 'It is probably easy or well liked, not clearly too strong'], ['Quá yếu', 'Too weak'], ['Dữ liệu sai', 'The data is wrong']], a: 1, e: ['Giảm sức mạnh thứ được yêu thích mà không quá mạnh sẽ làm người chơi giận vô cớ.', 'Nerfing something loved but fair angers players for nothing.'] },
  ],
};
export default unit;
