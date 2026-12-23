// Kiếm tiền và giữ chân: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u14.ts.
import lecture from '../bai-giang/u14';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Mọi tính năng phải trả lời: người chơi được gì, và game nhận lại gì.', 'Every feature must answer: what does the player get, and what does the game get back?'],
  src: ['teddy'],
  lecture,
  notes: [
    {
      h: ['Người chơi được gì, game nhận gì', 'Win-win features'],
      tag: ['Nguyên tắc', 'Principle'],
      p: ['Tính năng bơm quá nhiều Gold mà không có chỗ tiêu sẽ gây lạm phát và làm mất nhu cầu xem Ads hay nạp tiền, khi đó thà không làm. Luôn có tracking để so trước và sau.', 'A feature that pumps Gold with nowhere to spend it causes inflation and kills the need for ads or purchases; better not to build it. Always track to compare before and after.'],
    },
    {
      h: ['Retention: sướng rồi thành thói quen', 'Retention: delight, then habit'],
      tag: ['Giữ chân', 'Retention'],
      p: ['Thông báo và quà hằng ngày là cần nhưng không phải phép thần. Hôm trước phải “sướng” (mắt, não, tay), vài lần sau mới thành thói quen. Level đầu chạy băng băng, thỉnh thoảng khó một chút; mai có gì để chờ đợi.', 'Notifications and daily rewards are needed but not magic. Yesterday must feel great (eyes, brain, hands); repeated, it becomes habit. Early levels fly by with the odd hard one; give players something for tomorrow.'],
    },
    {
      h: ['Gói nạp đúng', 'Getting IAP packs right'],
      tag: ['IAP', 'IAP'],
      p: ['“Gói không ai mua là gói sai.” Thiết kế gói theo dữ liệu (booster nào dùng nhiều nhất), cảm giác rẻ và đúng vấn đề, và đúng thời điểm: khi thua, khi giữ chuỗi thắng, khi đua top. Đừng hiện mọi gói cùng lúc.', '“A pack nobody buys is a wrong pack.” Design from data (most-used boosters), make it feel cheap and on-point, and time it: after a loss, to keep a streak, in a race. Don\'t show every pack at once.'],
    },
    {
      h: ['Gacha và Leaderboard', 'Gacha and leaderboards'],
      tag: ['Cảm xúc', 'Emotion'],
      p: ['Gacha random thuần dễ làm người xui bỏ game, người hên khỏi nạp; cần cân bằng cảm xúc. Leaderboard như cuộc đua: đối thủ quá mạnh hay quá yếu đều khiến người chơi bỏ. Board giả với bot bám sát người chơi tạo cảm giác “cay”.', 'Pure-random gacha drives unlucky players away and lets lucky ones skip paying; balance the emotions. A leaderboard is a race: rivals too strong or too weak both make players quit. Fake boards with bots that shadow the player create a close race.'],
      tip: ['Wheel of Fate của Blood Moon giống Lucky Spin: kiểm soát phần thưởng để không phá kết quả level.', 'Blood Moon\'s Wheel of Fate is like a lucky spin: control rewards so they don\'t break levels.'],
    },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Tính năng tặng nhiều Gold nhưng không có chỗ tiêu dẫn tới gì?', 'A feature that gives lots of Gold with nowhere to spend it leads to...'],
      o: [
        ['Lạm phát, giảm nhu cầu Ads/IAP', 'Inflation, less need for ads/IAP'],
        ['Doanh thu tăng chắc chắn', 'Guaranteed revenue growth'],
        ['Không ảnh hưởng gì', 'No effect'],
        ['Người chơi nạp nhiều hơn', 'More purchases'],
      ],
      a: 0,
      e: ['Game phải nhận lại được gì đó.', 'The game must get something back.'],
    },
    {
      t: 'mc',
      q: ['Thời điểm nào hợp để mời mua gói?', 'When is a good time to offer a pack?'],
      o: [
        ['Khi vừa thua hoặc sắp mất chuỗi thắng', 'Right after a loss or when a streak is at risk'],
        ['Ngay lúc mở game lần đầu', 'On first launch'],
        ['Hiện tất cả gói mọi lúc', 'Show every pack all the time'],
        ['Giữa đoạn cao trào', 'In the middle of the climax'],
      ],
      a: 0,
      e: ['Đúng người, đúng giá, đúng lúc.', 'Right player, right price, right time.'],
    },
    {
      t: 'fill',
      q: ['Điền câu của thầy về gói nạp:', 'Fill in the saying about packs:'],
      doc: { n: 'iap.md', l: [['“Gói không ai mua', '“A pack nobody buys'], ['là gói ___.”', 'is a ___ pack.”']] },
      o: [['sai', 'wrong'], ['hiếm', 'rare'], ['đẹp', 'pretty'], ['cao cấp', 'premium']],
      a: 0,
      e: ['Sửa gói theo dữ liệu thật.', 'Redesign from real data.'],
    },
    {
      t: 'mc',
      q: ['Đối thủ trên Leaderboard thế nào thì người chơi ở lại?', 'Which rivals keep players in a leaderboard?'],
      o: [
        ['Vừa tầm, bám sát người chơi', 'Close to their level, shadowing them'],
        ['Mạnh vô đối', 'Unbeatable'],
        ['Rất yếu', 'Very weak'],
        ['Không có đối thủ', 'No rivals'],
      ],
      a: 0,
      e: ['Như cuộc chạy: chặng vừa sức, đối thủ vừa tầm, thưởng xứng đáng.', 'Like a race: fair distance, fair rivals, worthy prize.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp cách giữ chân người chơi:', 'Order how retention forms:'],
      items: [
        ['Lần đầu chơi thấy “sướng”', 'First play feels great'],
        ['Lặp lại vài lần', 'Repeat a few times'],
        ['Thành thói quen', 'It becomes a habit'],
        ['Quà hằng ngày, event giữ nhịp', 'Daily rewards and events keep the rhythm'],
      ],
      e: ['Không “sướng” thì quà hằng ngày cũng không cứu được.', 'Without delight, daily rewards can\'t save it.'],
    },
  ],
};
export default unit;
