// Kiếm tiền và giữ chân: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u14.ts.
import lecture from '../bai-giang/u14';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Mọi tính năng phải trả lời: người chơi được gì, và game nhận lại gì.', 'Every feature must answer: what does the player get, and what does the game get back?'],
  src: ['teddy'],
  tu: [
    { t: ['Giữ chân (retention)', 'Retention'], n: ['Phần trăm người còn mở game sau N ngày kể từ lần đầu. Ngày 1, 7 và 30 hay được xem nhất.', 'The share of users who open the game N days after their first visit; days 1, 7 and 30 are common.'], dung: ['Ngày 1 thấp thì xem lại phần mở đầu, ngày 7 thấp thì xem lại mục tiêu tiếp theo.', 'Low day 1, check the opening; low day 7, check what comes next.'], vd: ['Ví dụ minh họa: 1.000 người cài hôm nay, ngày mai 350 người mở lại, vậy ngày 1 là 35%.', 'Illustration: 1,000 install today, 350 return tomorrow: day-1 retention is 35%.'], loi: ['So với con số của thể loại khác.', 'Comparing with another genre’s number.'], src: ['devto'] },
    { t: ['Giá trị trọn đời (LTV)', 'Lifetime value (LTV)'], n: ['Số tiền trung bình một người mang lại trong suốt thời gian họ còn chơi.', 'Average money from one user over their whole time in the game.'], dung: ['Đặt cạnh CPI, tức giá để có một lượt cài. LTV phải cao hơn.', 'Put it beside CPI, the cost of an install. LTV must be higher.'], vd: ['Ví dụ minh họa: LTV 3.000đ, CPI 2.500đ thì mỗi người còn dư 500đ trước các khoản phí khác.', 'Illustration: LTV 3,000đ and CPI 2,500đ leave 500đ per user before other fees.'], loi: ['Đoán LTV cả năm từ ba ngày đầu.', 'Guessing a year’s LTV from three days.'], src: ['devto'] },
    { t: ['Trả tiền để thắng (pay-to-win)', 'Pay-to-win'], n: ['Game mà người trả tiền có lợi thế hơn người không trả.', 'A game where paying players gain advantages over others.'], dung: ['Với mỗi món bán ra, hỏi: người mua có dễ thắng người không mua hơn không?', 'For each item ask: does buying it make beating others easier?'], vd: ['Dota 2 và Fortnite Battle Royale bán đồ chỉ để làm đẹp. Năm 2013, World of Tanks cam kết không bán lợi thế trong trận.', 'Dota 2 and Fortnite Battle Royale sell cosmetics only. In 2013 World of Tanks pledged not to sell gameplay advantages.'], loi: ['Nói “cày cũng có được” khi phải cày cả năm.', 'Saying “you can earn it” when that takes a year.'], src: ['wF2p'] },
    { t: ['Vòi và cống (faucet, sink)', 'Faucets and sinks'], n: ['Vòi là nơi tiền trong game sinh ra, cống là nơi tiền biến mất. Hai bên phải cân nhau.', 'Faucets create in-game money, sinks remove it. The two must balance.'], dung: ['Lập bảng: mỗi ngày một người chơi nhận bao nhiêu, tiêu bao nhiêu.', 'Make a table: how much a player gets and spends per day.'], vd: ['Ở game nhiều người chơi, tiền ra nhiều mà ít chỗ tiêu thì giá hàng hóa cứ tăng mãi. Người chơi MMO có hẳn từ “mudflation” cho chuyện này.', 'In MMOs, too much money and few sinks push prices up forever; players even have a word, “mudflation”.'], loi: ['Tăng thưởng để người chơi vui mà quên thêm chỗ tiêu.', 'Raising rewards without adding things to spend on.'], src: ['wEcon'] },
  ],
  lecture,
  nho: [
    ['Giữ chân trước, kiếm tiền sau.', 'Retention first, revenue second.'],
    ['D1 nói về lần đầu, D7 về lý do quay lại, D30 về chiều sâu.', 'D1 is the first session, D7 the reason to return, D30 the depth.'],
    ['LTV phải lớn hơn CPI, có chừa phần dư.', 'LTV must beat CPI with room to spare.'],
    ['Vòi nhiều hơn cống thì phần thưởng mất nghĩa.', 'More faucet than sink makes rewards meaningless.'],
    ['1% quay 100 lần vẫn có hơn một phần ba tay trắng, nên cần bảo hiểm.', 'At 1%, over a third get nothing after 100 pulls, so add pity.'],
    ['Quảng cáo có thưởng đặt đúng lúc đang cần.', 'Put rewarded ads where the need is.'],
  ],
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
    { h: ['LTV so với giá một lượt cài', 'LTV versus cost per install'], tag: ['Con số', 'Numbers'], p: ['LTV phải lớn hơn CPI thì chạy quảng cáo mới có lãi. Cải thiện giữ chân trước, vì nó kéo dài số ngày.', 'LTV must exceed CPI for ads to pay. Fix retention first, since it adds days.'] },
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
    { t: 'mc', q: ['20.000 người chơi, doanh thu ngày 6.000.000 đ. ARPDAU là bao nhiêu?', '20,000 players and 6,000,000 đ a day. ARPDAU is…'], o: ['300 đ', ['3.000 đ', '3,000 đ'], '30 đ', '600 đ'], a: 0, e: ['6.000.000 ÷ 20.000 = 300.', '6,000,000 ÷ 20,000 = 300.'] },
    { t: 'mc', q: ['LTV là 3.600 đ, giá một lượt cài 5.000 đ. Nên làm gì?', 'LTV is 3,600 đ and an install costs 5,000 đ. You should…'], o: [['Tăng gấp đôi quảng cáo', 'Double the ads'], ['Dừng tăng quảng cáo, cải thiện giữ chân trước', 'Stop scaling ads and improve retention first'], ['Không làm gì', 'Do nothing'], ['Giảm chất lượng game', 'Lower quality']], a: 1, e: ['Mỗi lượt cài đang lỗ 1.400 đ.', 'Each install loses 1,400 đ.'] },
    { t: 'mc', q: ['D7 = 12% nghĩa là gì?', 'D7 = 12% means…'], o: [['Game giảm giá 12%', 'A 12% discount'], ['12% người trả tiền sau 7 ngày', '12% pay after 7 days'], ['Trong số người cài ngày 0, 12% còn chơi vào ngày thứ 7', '12% of day-0 installs play on day 7'], ['Mỗi ngày mất 7%', '7% leave daily']], a: 2, e: ['Luôn tính trên cùng một nhóm người cài.', 'Always measured on the same install cohort.'] },
    { t: 'mc', q: ['Vàng vào 700, vàng ra 200 mỗi ngày. Hệ quả sau một tháng?', '700 gold in, 200 out per day. After a month…'], o: [['Người chơi hết vàng', 'Players run out'], ['Giá tự giảm', 'Prices fall'], ['Không đổi gì', 'Nothing changes'], ['Vàng dư 15.000, phần thưởng vàng mất ý nghĩa', '15,000 idle gold, and gold rewards mean nothing']], a: 3, e: ['500 × 30 = 15.000. Cần thêm chỗ tiêu đáng muốn.', '500 × 30 = 15,000. Add sinks worth wanting.'] },
    { t: 'mc', q: ['Tỉ lệ gacha 1% mỗi lượt, không bảo hiểm. Quay 100 lượt, khả năng không trúng lần nào là khoảng?', '1% per pull, no pity. After 100 pulls, the chance of nothing is about…'], o: ['37%', '0%', '1%', '90%'], a: 0, e: ['0,99 mũ 100 ≈ 0,366. Hơn một phần ba số người trắng tay.', '0.99^100 ≈ 0.366. Over a third get nothing.'] },
    { t: 'order', q: ['Thứ tự ưu tiên khi game mới ra còn yếu:', 'Priorities for a weak new release:'], items: [['Vui ngay phút đầu', 'Fun in the first minute'], ['Có lý do quay lại ngày mai', 'A reason to return tomorrow'], ['Có mục tiêu cho cả tuần', 'A goal for the week'], ['Cách thu tiền tôn trọng người chơi', 'Respectful monetization'], ['Tăng quảng cáo', 'Scale ads']], e: ['Đổ người vào một cái xô thủng thì tốn tiền vô ích.', 'Pouring players into a leaky bucket wastes money.'] },
  ],
};
export default unit;
