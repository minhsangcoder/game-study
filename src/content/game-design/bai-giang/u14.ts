// Bài giảng: Kiếm tiền và giữ chân.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Giữ chân trước, kiếm tiền sau', 'Retention before revenue'] },
  { k: 'p', t: ['Người đã bỏ game thì không mua gì nữa. Vì vậy hãy nhìn theo thứ tự: họ có quay lại không, có chơi đều không, rồi mới tới có trả tiền không.', 'People who left buy nothing. So look in order: do they come back, do they play regularly, and only then do they pay.'] },
  { k: 'bang', head: [['Chỉ số', 'Metric'], ['Nghĩa', 'Meaning'], ['Thấp thì xem lại', 'If low, check']], rows: [
    ['D1', ['% người mới quay lại hôm sau', '% of new players back next day'], ['5 phút đầu, hướng dẫn', 'First 5 minutes, tutorial']],
    ['D7', ['% quay lại sau 7 ngày', '% back after 7 days'], ['Mục tiêu trung hạn, nội dung mới', 'Mid-term goals, new content']],
    ['D30', ['% quay lại sau 30 ngày', '% back after 30 days'], ['Cộng đồng, chiều sâu', 'Community, depth']],
    ['ARPDAU', ['Doanh thu chia số người chơi trong ngày', 'Daily revenue ÷ daily players'], ['Gói nạp, vị trí quảng cáo', 'Offers, ad placement']],
    ['LTV', ['Tổng tiền một người mang lại', 'Total value of one player'], ['Phải cao hơn chi phí có được họ (CPI)', 'Must exceed cost to acquire (CPI)']],
  ] },
  { k: 'h', t: ['Cách thu tiền đổi cả thiết kế', 'How you charge changes the design'] },
  { k: 'bang', head: [['Mô hình', 'Model'], ['Kéo theo điều gì', 'What it demands']], rows: [
    [['Mua đứt', 'Pay once'], ['Trải nghiệm trọn vẹn, không cần mẹo giữ chân', 'A complete experience, no retention tricks']],
    [['Miễn phí, bán thêm', 'Free with purchases'], ['Người không trả tiền vẫn phải thấy vui', 'Non-payers must still have fun']],
    [['Mỹ phẩm', 'Cosmetics'], ['Công bằng nhất, vì không bán sức mạnh', 'Fairest, as no power is sold']],
    [['Gacha', 'Gacha'], ['Cần bảo hiểm và công khai tỉ lệ, dễ thành trả tiền để thắng', 'Needs pity and public odds, can slide into pay-to-win']],
    [['Battle pass', 'Battle pass'], ['Phải có nội dung mới đều đặn', 'Needs a steady flow of content']],
    [['Quảng cáo', 'Ads'], ['Đặt ở điểm nghỉ, không giữa lúc căng', 'Place at rest points, never mid-tension']],
  ] },
  { k: 'h', t: ['Kinh tế trong game: vòi và cống', 'Game economy: taps and drains'] },
  { k: 'p', t: ['**Vòi** đổ tiền vào: thưởng màn, quà ngày, xem quảng cáo. **Cống** hút ra: nâng cấp, mua đồ, vào cửa. Vòi mạnh hơn cống lâu ngày thì vàng mất giá, phần thưởng hết ý nghĩa. Cống mạnh quá thì người chơi thấy mình làm mãi vẫn nghèo.', '**Taps** pour currency in: rewards, daily gifts, ads. **Drains** take it out: upgrades, shops, entry fees. If taps outrun drains, gold loses value and rewards feel empty. If drains win, players feel poor forever.'] },
  { k: 'doc', doc: { n: 'kinh-te-ngay.md', l: [['Vòi: 10 màn × 50 + quà ngày 200 + 3 quảng cáo × 100 = 1.000', 'Taps: 10 levels × 50 + daily 200 + 3 ads × 100 = 1,000'], ['Cống: 2 nâng cấp × 350 + 1 lượt sự kiện 200 = 900', 'Drains: 2 upgrades × 350 + 1 event entry 200 = 900'], ['Dư 100 mỗi ngày: 10 ngày mua được món 1.000', '100 saved daily: 10 days to afford a 1,000 item']] } },
  { k: 'h', t: ['Gacha: con số trung bình lừa ta thế nào', 'Gacha: how averages mislead'] },
  { k: 'p', t: ['Tỉ lệ 1% nghe như “quay 100 lần là ra”. Thực ra sau 100 lượt chỉ khoảng **63%** người chơi có món đó. Hơn một phần ba vẫn trắng tay, và họ là những người viết đánh giá giận dữ.', 'A 1% rate sounds like “100 pulls and you get it”. In fact only about **63%** of players own it after 100 pulls. More than a third have nothing, and they write the angry reviews.'] },
  { k: 'lab', id: 'gacha' },
  { k: 'p', t: ['**Bảo hiểm (pity)** cắt phần đuôi xui xẻo đó: quay đủ số lượt thì chắc chắn ra. Người may gần như không thấy khác, còn người xui được bảo vệ.', 'A **pity** system cuts that unlucky tail: after enough pulls the item is guaranteed. Lucky players barely notice; unlucky ones are protected.'] },
  { k: 'nho', kind: 'luu-y', t: ['Nhiều cửa hàng ứng dụng yêu cầu công bố tỉ lệ rơi của hộp quà trả tiền, và một số nước hạn chế chúng. Kiểm tra quy định mới nhất của nơi bạn phát hành trước khi thiết kế.', 'Many app stores require disclosed odds for paid loot boxes, and some countries restrict them. Check current rules where you publish before designing one.'] },
  { k: 'h', t: ['Gói nạp và quảng cáo đúng chỗ', 'Offers and ads in the right place'] },
  { k: 'list', items: [['**Quảng cáo có thưởng** nên giải quyết đúng vấn đề đang có: thiếu lượt thì cho lượt.', '**Rewarded ads** should solve the current problem: out of moves gives moves.'], ['**Quảng cáo chen ngang** không bao giờ đặt giữa lúc đang tập trung.', '**Interstitials** never belong in the middle of focus.'], ['**Gói đầu tiên** nên rẻ và rất hời. Mục đích là lần đầu trả tiền thấy xứng đáng.', 'The **first offer** should be cheap and generous, so the first purchase feels worth it.'], ['**Không bán chiến thắng** trong game đối kháng. Bán ngoại hình, tiện lợi, nội dung.', '**Do not sell victory** in competitive games. Sell looks, convenience, content.']] },
  { k: 'hoi', q: ['Sau khi tặng gấp đôi vàng, số người xem quảng cáo giảm mạnh. Vì sao?', 'After doubling free gold, ad views dropped sharply. Why?'], o: [['Quảng cáo bị lỗi', 'Ads are broken'], ['Vòi miễn phí quá mạnh nên không còn ai thiếu vàng', 'The free tap is so strong that nobody lacks gold'], ['Người chơi ghét vàng', 'Players hate gold']], a: 1, e: ['Hết nhu cầu thì hết lý do xem quảng cáo. Tăng vòi thì phải nghĩ tới cống cùng lúc.', 'No need, no reason to watch. When you open a tap, plan the drain too.'] },
  { k: 'h', t: ['Tính thử: một người chơi mang về bao nhiêu?', 'Worked example: what is a player worth?'] },
  { k: 'p', t: ['Ba con số hay gặp, tính bằng số minh họa cho một ngày:', 'Three common metrics, with illustrative numbers for one day:'] },
  { k: 'bang', head: [['Chỉ số', 'Metric'], ['Công thức', 'Formula'], ['Ví dụ', 'Example']], rows: [
      ['ARPDAU', ['Doanh thu ngày ÷ người chơi trong ngày', 'Daily revenue ÷ daily players'], ['4.000.000 đ ÷ 10.000 = 400 đ', '4,000,000 đ ÷ 10,000 = 400 đ']],
      [['Tỉ lệ trả tiền', 'Conversion'], ['Người trả tiền ÷ người chơi', 'Payers ÷ players'], ['200 ÷ 10.000 = 2%', '200 ÷ 10,000 = 2%']],
      [['Tỉ lệ giữ chân D7', 'D7 retention'], ['Người còn chơi vào ngày 7 ÷ người cài ngày 0', 'Players on day 7 ÷ installs on day 0'], ['120 ÷ 1.000 = 12%', '120 ÷ 1,000 = 12%']],
    ] },
  { k: 'p', t: ['Muốn ước lượng **LTV** (tiền một người mang về cả vòng đời), nhân ARPDAU với số ngày chơi trung bình: 400 đ × 9 ngày = 3.600 đ. Nếu mất 5.000 đ quảng cáo để có một người cài, bạn đang lỗ 1.400 đ mỗi người, và quảng cáo thêm chỉ làm lỗ nhanh hơn.', 'To estimate **LTV** (lifetime value) multiply ARPDAU by average days played: 400 đ × 9 days = 3,600 đ. If an install costs 5,000 đ in ads you lose 1,400 đ each, and more ads only lose it faster.'] },
  { k: 'h', t: ['Cân vòi và cống bằng một bảng', 'Balancing taps and sinks in one table'] },
  { k: 'bang', head: [['Mỗi ngày', 'Per day'], ['Vàng vào', 'Gold in'], ['Vàng ra', 'Gold out']], rows: [
      [['Qua 10 màn', '10 levels'], '500', ''],
      [['Nhiệm vụ', 'Quests'], '200', ''],
      [['Nâng cấp 1 lần', '1 upgrade'], '', '450'],
      [['Vật phẩm hỗ trợ', 'Boosters'], '', '150'],
      [['**Tổng**', '**Total**'], '**700**', '**600**'],
    ] },
  { k: 'p', t: ['Dư 100 vàng mỗi ngày. Sau 30 ngày có 3.000 vàng nằm không. Dư một chút thì người chơi thấy thoải mái. Dư nhiều thì vàng mất giá trị và phần thưởng vàng không còn làm ai vui.', 'A surplus of 100 a day means 3,000 idle gold after 30 days. A little slack feels generous. A lot makes gold worthless and gold rewards dull.'] },
  { k: 'lam', h: ['Thực hành: sổ thu chi một ngày', 'Practice: one-day ledger'], steps: [['Chơi một game có vàng trong một ngày, ghi mọi khoản vào và ra.', 'Play a game with currency for a day and log every gain and spend.'], ['Tính số dư. Bạn đang thừa hay thiếu?', 'Compute the balance. Surplus or shortage?'], ['Tìm lúc game mời bạn nạp. Có đúng lúc bạn đang thiếu không?', 'Find when it offered a purchase. Was it when you were short?']] },
];
export default lecture;
