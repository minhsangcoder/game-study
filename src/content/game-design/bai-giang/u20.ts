// Bài giảng: Game sống lâu năm (Game as a Service).
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Quán ăn và hộp cơm', 'A restaurant and a lunch box'] },
  { k: 'p', t: ['Bán hộp cơm: nấu xong, giao xong, hết việc. Mở quán ăn: ngày khai trương mới là ngày đầu tiên. Mai khách còn quay lại không, thực đơn có gì mới, bếp có dư đồ không, đó mới là công việc hằng ngày.', 'Sell a lunch box: cook, deliver, done. Open a restaurant: opening day is only day one. Will guests return tomorrow, what is new on the menu, is the kitchen overstocked? That is the daily job.'] },
  { k: 'p', t: ['Game cũng vậy. **Game as a Product (GaaP)** là hộp cơm: làm trọn vẹn rồi phát hành. **Game as a Service (GaaS)** là quán ăn: ngày phát hành là **ngày số 0**, và designer thiết kế cho nhiều năm sau đó.', 'Games are the same. A **Game as a Product (GaaP)** is the lunch box: finish it, then ship. A **Game as a Service (GaaS)** is the restaurant: launch is **day 0**, and you design for the years after it.'] },
  { k: 'bang', head: [['Phần việc', 'Area'], ['Sản phẩm (GaaP)', 'Product (GaaP)'], ['Dịch vụ (GaaS)', 'Service (GaaS)']], rows: [
    [['Ngày ra mắt', 'Launch'], ['Vạch đích', 'Finish line'], ['Ngày số 0', 'Day 0']],
    [['Nhịp chơi', 'Pacing'], ['Mở, leo thang, cao trào, kết', 'Opening, rise, climax, end'], ['Nhiều vòng lặp lồng nhau', 'Nested loops']],
    [['Kinh tế', 'Economy'], ['Lạm phát chỉ ảnh hưởng một người', 'Inflation affects one player'], ['Lạm phát làm hỏng game của mọi người', 'Inflation hurts everyone']],
    [['Kiếm tiền', 'Revenue'], ['Trả một lần để vào', 'Pay once to enter'], ['Nằm trong vòng lặp chơi', 'Part of the play loop']],
    [['Cân bằng', 'Balance'], ['Chỉnh tới lúc ổn định', 'Tune until stable'], ['Chỉnh đều để meta xoay vòng', 'Keep tuning so the meta rotates']],
    [['Quyết định', 'Decisions'], ['Kinh nghiệm và playtest', 'Experience and playtests'], ['Thêm dữ liệu từ người chơi thật', 'Plus data from live players']],
  ] },
  { k: 'nho', t: ['GaaS không phải bản nâng cấp của GaaP. Một game kể chuyện 20 giờ, kết thúc đẹp, không cần nhiệm vụ hằng ngày. Hãy chọn mô hình theo trải nghiệm bạn muốn tạo ra.', 'GaaS is not an upgrade of GaaP. A 20-hour story with a great ending needs no daily quests. Choose the model that fits the experience.'] },

  { k: 'h', t: ['1. Vòng lặp nhiều tầng', '1. Loops within loops'] },
  { k: 'p', t: ['God of War (2018) đi theo một đường: học cơ chế, thử thách tăng dần, trùm cuối, hết. Game dịch vụ không có “hết”, nên cần nhiều vòng lặp với độ dài khác nhau. Vòng ngắn cho niềm vui ngay, vòng dài cho lý do quay lại.', 'God of War (2018) follows one line: learn, escalate, final boss, end. A service has no “end”, so it needs loops of different lengths. Short loops give fun now; long loops give a reason to return.'] },
  { k: 'bang', head: [['Vòng', 'Loop'], ['Dài', 'Length'], ['Ví dụ: Genshin Impact', 'Example: Genshin Impact']], rows: [
    [['Nhỏ (micro)', 'Micro'], ['Vài phút', 'Minutes'], ['Khám phá, giải đố, đánh bằng phản ứng nguyên tố', 'Explore, solve puzzles, fight with elemental reactions']],
    [['Ngày (daily)', 'Daily'], ['Một ngày', 'One day'], ['4 nhiệm vụ ủy thác, tiêu Nhựa Nguyên Chất (Original Resin)', '4 daily commissions, spend Original Resin']],
    [['Tháng', 'Monthly'], ['Một tháng', 'One month'], ['La Hoàn Thâm Cảnh (Spiral Abyss) làm mới', 'The Spiral Abyss resets']],
    [['Lớn (macro)', 'Macro'], ['Khoảng 6 tuần', 'About 6 weeks'], ['Phiên bản mới: nhân vật, sự kiện, có khi cả vùng đất', 'A new version: characters, events, sometimes a region']],
  ] },
  { k: 'h', t: ['Phanh điều tốc: vì sao có thể lực?', 'The brake: why energy exists'] },
  { k: 'p', t: ['Nội dung làm 6 tuần, người cày khỏe có thể ăn hết trong vài ngày rồi bỏ đi vì không còn gì chơi. **Năng lượng** (stamina, resin) giới hạn phần thưởng lấy được mỗi ngày, nên nó đổi “cày dồn một lần” thành “ghé đều mỗi ngày”.', 'Six weeks of work can be eaten in days by a dedicated player, who then leaves with nothing to do. **Energy** (stamina, resin) caps the rewards per day, turning “one long binge” into “a short visit every day”.'] },
  { k: 'doc', doc: { n: 'nhua-genshin.md', l: [['Trần: 200 nhựa (trước bản 4.7 là 160)', 'Cap: 200 resin (160 before version 4.7)'], ['Hồi: 1 nhựa mỗi 8 phút', 'Recharge: 1 resin per 8 minutes'], ['Đầy từ 0: 200 × 8 = 1.600 phút ≈ 26 giờ 40 phút', 'Empty to full: 200 × 8 = 1,600 min ≈ 26 h 40 min'], ['Hồi trong một ngày: 1.440 ÷ 8 = 180 nhựa', 'Regained per day: 1,440 ÷ 8 = 180 resin'], ['→ Ghé mỗi ngày một lần là không phí giọt nào', '→ One visit a day wastes nothing']] } },
  { k: 'p', t: ['Con số 26 giờ 40 phút là một quyết định thiết kế. Trần cũ 160 đầy sau 21 giờ 20 phút: hôm nay chơi 8 giờ tối, mai 8 giờ tối mới vào lại là đã phí. Nâng trần lên quá 24 giờ thì người có giờ chơi cố định không còn bị phạt.', 'That 26 h 40 min is a design decision. The old cap of 160 filled in 21 h 20 min: play at 8 pm today and 8 pm tomorrow, and some was wasted. Going past 24 hours stops punishing people with a fixed play time.'] },
  { k: 'so', bad: ['Hết thể lực là không được chơi gì nữa, trừ khi nạp tiền.', 'Out of energy means you cannot play at all unless you pay.'], good: ['Hết thể lực chỉ hết phần thưởng cày. Khám phá, cốt truyện, chơi với bạn vẫn mở.', 'Out of energy only stops farming rewards. Exploring, story and playing with friends stay open.'] },

  { k: 'h', t: ['2. Vòi, cống và lạm phát', '2. Taps, sinks and inflation'] },
  { k: 'p', t: ['Trong game chơi một mình, tìm ra mẹo farm tiền vô hạn chỉ làm một người quá giàu. Trong game dịch vụ, khi số đông dư tài nguyên thì sự kiện hết hấp dẫn, cửa hàng hết người mua, và phần thưởng nào cũng nhạt. Designer phải theo dõi **vòi** (nguồn sinh ra) và **cống** (chỗ tiêu đi) suốt đời game. Cách lập bảng thu chi một ngày có ở bài Kiếm tiền và giữ chân. Ở đây ta nhìn xa 180 ngày.', 'In a solo game, an infinite money trick makes one person rich. In a service, when most players have a surplus, events lose appeal, shops lose buyers and every reward feels dull. You watch **taps** (sources) and **sinks** (uses) for the life of the game. The one-day ledger is in Monetization & retention. Here we look 180 days ahead.'] },
  { k: 'lab', id: 'kinh-te' },
  { k: 'vd', h: ['Clash Royale: mở thêm tầng khi người chơi chạm trần', 'Clash Royale: adding floors when players hit the ceiling'], t: [
    ['Sau nhiều năm, người chơi lâu năm có đội hình tối đa và vàng nằm không. Supercell nhiều lần nâng trần cấp thẻ: cấp 14, rồi **cấp 15 Elite** cùng thẻ Tiến hóa năm 2023, rồi **cấp 16** từ 24/11/2025.', 'After years, veterans had maxed decks and idle gold. Supercell raised the card cap several times: level 14, then **Elite Level 15** alongside Evolutions in 2023, then **level 16** from 24 November 2025.'],
    ['Lên cấp 16 tốn 120.000 vàng mỗi thẻ. Đội 8 thẻ là 960.000 vàng: một cái hố rất sâu.', 'Level 16 costs 120,000 gold per card. A deck of 8 is 960,000 gold: a very deep sink.'],
    ['Bài học hay hơn nằm ở chỗ họ **bỏ** Elite Wild Card, loại tiền riêng để lên cấp 15. Supercell thừa nhận nó gây rối và khiến nhiều người thấy kẹt ở đỉnh. Hố tiêu mà không vui thì cũng là hố hỏng.', 'The better lesson is that they **removed** Elite Wild Cards, the special currency for level 15. Supercell said it was confusing and left many feeling stuck at the top. A sink that is no fun is a broken sink.'],
  ] },
  { k: 'h', t: ['Đồ trùng không được thành rác', 'Duplicates must not be trash'] },
  { k: 'p', t: ['Quay gacha 10 lần, phần lớn là đồ thường. Nếu chúng vô dụng, 9 lượt kia là 9 lần thất vọng. Genshin đổi vũ khí 3 sao thành tiền phụ, còn nhân vật 4 sao trùng thì mở thêm Cung Mệnh cho chính nhân vật đó. Lượt nào cũng để lại một chút gì.', 'In a 10-pull most results are common. If they are useless, that is nine disappointments. Genshin turns 3-star weapons into a side currency, and a duplicate 4-star unlocks a Constellation for that character. Every pull leaves something behind.'] },
  { k: 'p', t: ['Về bảo hiểm, tỉ lệ 5 sao cơ bản là 0,6%. Lượt 90 chắc chắn ra (**hard pity**). Người chơi thống kê thấy tỉ lệ tăng mạnh từ khoảng lượt 74 (**soft pity**), dù nhà phát hành không ghi rõ mốc này. Thử tính: 0,994 mũ 73 ≈ 0,64, tức khoảng 64% người chơi phải đi tới vùng đó. Vậy ngân sách thật là “khoảng 75 đến 90 lượt”, không phải “may thì 1 lượt”.', 'On pity: the base 5-star rate is 0.6%. Pull 90 is guaranteed (**hard pity**). Player statistics show rates climbing from about pull 74 (**soft pity**), though the publisher does not state that point. Do the sum: 0.994^73 ≈ 0.64, so about 64% of players reach that zone. The honest budget is “75 to 90 pulls”, not “maybe just one”.'] },
  { k: 'nho', kind: 'luu-y', t: ['Càng tích lũy nhiều, người chơi càng khó bỏ, kể cả khi hết vui. Đó là **chi phí chìm**. Nếu lý do duy nhất để ở lại là “bỏ thì tiếc”, bạn đang giữ tài khoản chứ không giữ người chơi.', 'The more players accumulate, the harder it is to leave, even when the fun is gone. That is **sunk cost**. If the only reason to stay is “it would be a waste to quit”, you are keeping accounts, not players.'] },

  { k: 'h', t: ['3. Kiếm tiền nằm trong lối chơi', '3. Revenue inside the play loop'] },
  { k: 'p', t: ['Bán đĩa game thì tiền xong ở quầy. Game miễn phí thì mỗi ngày phải trả lời: vì sao người ta trả tiền mà người không trả vẫn thấy công bằng? Bán sức mạnh thì mất công bằng. Quá hiền thì không đủ tiền nuôi máy chủ và đội làm nội dung.', 'With boxed games the sale ends at the counter. A free game must answer daily: why would someone pay while non-payers still feel it is fair? Sell power and fairness dies. Be too soft and you cannot fund servers and content.'] },
  { k: 'p', t: ['**Battle Pass** là một câu trả lời: trả một khoản nhỏ mỗi mùa, chơi để mở dần quà, chủ yếu là đồ trang trí. Dota 2 đã bán vé kiểu này từ 2013, nhưng Fortnite làm nó thành chuẩn chung.', 'The **Battle Pass** is one answer: pay a little each season and unlock mostly cosmetic rewards by playing. Dota 2 sold this kind of pass from 2013, but Fortnite made it the standard.'] },
  { k: 'bang', head: [['Fortnite Battle Pass', 'Fortnite Battle Pass'], ['Giá', 'Price'], ['Chơi hết thì nhận lại', 'Earned back if finished']], rows: [
    [['Trước 19/3/2026', 'Before 19 March 2026'], '1.000 V-Bucks', ['Tới 1.500 V-Bucks', 'Up to 1,500 V-Bucks']],
    [['Từ 19/3/2026', 'From 19 March 2026'], '800 V-Bucks', ['800 V-Bucks, vừa đủ mua mùa sau', '800 V-Bucks, just enough for the next one']],
  ] },
  { k: 'p', t: ['Vì sao chịu trả lại đủ tiền vé?', 'Why give the whole price back?'] },
  { k: 'list', items: [
    ['**Sợ mất.** Đã mua vé mà không chơi đủ thì thấy phí, nên họ quay lại.', '**Loss aversion.** Having paid, players feel they waste it unless they play, so they return.'],
    ['**Luôn đủ người ghép trận.** Người chơi đều đặn giữ cho hàng chờ ngắn, ai cũng được lợi.', '**Full matchmaking.** Regulars keep queues short, which helps everyone.'],
    ['**Có sân khấu.** Đông người thì trang phục hiếm trong cửa hàng mới có người ngắm.', '**A stage.** Rare outfits from the shop need an audience.'],
  ] },
  { k: 'nho', t: ['Lần đổi giá năm 2026 cho thấy kinh tế game là thứ sống. Bớt 700 V-Bucks trả lại mỗi mùa chính là **siết vòi**. Khi học một con số từ game đang chạy, luôn ghi kèm ngày bạn xem nó.', 'The 2026 change shows an economy is alive. Returning 700 fewer V-Bucks a season is **tightening the tap**. When you note a number from a live game, write down the date too.'] },

  { k: 'h', t: ['4. Cân bằng để xoay vòng', '4. Balancing to rotate'] },
  { k: 'p', t: ['StarCraft: Brood War nhận bản chỉnh cân bằng cuối vào năm 2001, sau đó người chơi tự tìm ra chiến thuật mới qua nhiều năm và qua các bản đồ mới. Đó là trường hợp hiếm. Với đa số game, khi **meta** (cách chơi mạnh nhất lúc đó) đã giải xong, trận nào cũng giống nhau.', 'StarCraft: Brood War got its last balance patch in 2001, and players kept finding new strategies for years, helped by new maps. That is rare. In most games, once the **meta** (the strongest way to play right now) is solved, every match looks the same.'] },
  { k: 'p', t: ['League of Legends ra bản cập nhật khoảng 2 tuần một lần. Một phần để sửa thứ quá mạnh, một phần để mọi người có câu đố mới: tướng nào lên, trang bị nào đổi, bản đồ mùa này khác gì.', 'League of Legends patches about every 2 weeks. Partly to fix what is too strong, partly to hand everyone a new puzzle: which champions rose, which items changed, how the map differs this season.'] },
  { k: 'bang', head: [['Được gì', 'Benefit'], ['Rủi ro đi kèm', 'The risk']], rows: [
    [['Người cũ phải học lại, thấy mới', 'Veterans relearn, and it feels fresh'], ['Đổi quá nhanh thì người bận không theo kịp', 'Too fast and busy players fall behind']],
    [['Cộng đồng có chuyện để bàn, làm video', 'The community has things to discuss and film'], ['Bản vá tệ cũng lan nhanh như thế', 'A bad patch spreads just as fast']],
    [['Nhân vật ít dùng được sống lại', 'Neglected characters return'], ['Giảm sức mạnh món vừa bán thì mất lòng tin', 'Weakening what you just sold breaks trust']],
  ] },
  { k: 'nho', kind: 'luu-y', t: ['Xoay vòng khác với **tăng sức mạnh mãi** (power creep). Xoay vòng: thứ khác được dùng. Power creep: đồ mới luôn mạnh hơn đồ cũ, công sức cũ mất giá.', 'Rotation is not **power creep**. Rotation: different things become useful. Power creep: new always beats old, and past effort loses value.'] },

  { k: 'h', t: ['5. Dữ liệu và LiveOps', '5. Data and LiveOps'] },
  { k: 'p', t: ['**FTUE** (trải nghiệm lần đầu) quyết định rất nhiều. Hãy đếm người qua từng bước để thấy chỗ rò. Số minh họa:', 'The **FTUE** (first-time user experience) decides a lot. Count people through each step to find the leak. Illustrative numbers:'] },
  { k: 'bang', head: [['Bước', 'Step'], ['Còn lại', 'Remaining'], ['Rơi ở bước này', 'Lost here']], rows: [
    [['Mở game', 'Open the game'], '1.000', '-'],
    [['1. Tải xong', '1. Loaded'], '900', '10%'],
    [['2. Đi và nhảy', '2. Move and jump'], '860', '4%'],
    [['3. Đoạn thoại dài', '3. Long dialogue'], '688', '**20%**'],
    [['4. Trận đầu', '4. First fight'], '660', '4%'],
  ] },
  { k: 'hoi', q: ['Nhìn bảng trên, việc đầu tiên nên làm là gì?', 'Looking at the table, what comes first?'], o: [['Thêm quà ngày 7', 'Add a day-7 gift'], ['Rút ngắn đoạn thoại, đưa trận đầu lên sớm, rồi đo lại', 'Shorten the dialogue, bring the first fight forward, measure again'], ['Mua thêm quảng cáo cho đông người', 'Buy more ads']], a: 1, e: ['Bước 3 rơi (860 − 688) ÷ 860 = 20%, gấp mấy lần các bước cạnh nó. Quà ngày 7 không giúp được người đã đi từ phút thứ ba.', 'Step 3 loses (860 − 688) ÷ 860 = 20%, several times its neighbours. A day-7 gift cannot help someone who left in minute three.'] },
  { k: 'p', t: ['**Soft launch** là mở game ở vài nước trước để đo thật. Supercell nổi tiếng vì dám dừng: **Clash Mini** đóng năm 2024 khi vẫn chưa ra mắt toàn cầu. Họ viết rằng game hay nhưng chưa đạt mức chất lượng họ đặt ra, và không công bố số giữ chân. Dừng sớm rẻ hơn nuôi nhiều năm một game không đứng được.', 'A **soft launch** opens the game in a few countries first to measure for real. Supercell is known for daring to stop: **Clash Mini** closed in 2024 before a global launch. They wrote that it was a good game but below their quality bar, and published no retention figures. Stopping early is cheaper than feeding a game that cannot stand.'] },
  { k: 'p', t: ['**LiveOps** là vận hành trực tiếp: sự kiện cuối tuần, giải đấu bang, hòa nhạc trong game. Buổi diễn Travis Scott trong Fortnite tháng 4/2020 có 12,3 triệu người cùng lúc ở suất đầu. Muốn làm được đều, hệ thống phải là **mô-đun** bật tắt được bằng cấu hình, không cần cập nhật game.', '**LiveOps** means running the live game: weekend events, clan tournaments, in-game concerts. Travis Scott’s Fortnite show in April 2020 drew 12.3 million concurrent players at the first showing. To do this regularly, systems must be **modules** switched by configuration, with no game update.'] },
  { k: 'ma', n: 'su-kien-cuoi-tuan.json', l: ['{', '  "id": "double_gold_w52",', '  "start": "2026-12-26T00:00:00+07:00",', '  "end": "2026-12-28T00:00:00+07:00",', '  "min_level": 5,', '  "modifiers": { "gold_reward": 2.0 },', '  "daily_cap": 2000,', '  "sink": "shop_new_year",', '  "kill_switch": true', '}'] },
  { k: 'p', t: ['Đọc từng dòng: có giờ kết thúc thật, có trần mỗi ngày để vòi không vỡ, có cửa hàng đi kèm để hút vàng ra, và có nút tắt khẩn cấp khi phát hiện lỗi.', 'Line by line: a real end time, a daily cap so the tap does not burst, a shop to drain the gold, and an emergency switch if something breaks.'] },
  { k: 'h', t: ['Mẫu đề bài sự kiện', 'A sample event brief'] },
  { k: 'doc', doc: { n: 'su-kien.md', l: [
    ['Tên: Cuối tuần vàng đôi', 'Name: Double Gold Weekend'],
    ['Vấn đề: người chơi nghỉ 7 ngày trở lên tăng', 'Problem: more players absent 7+ days'],
    ['Giả thuyết: mục tiêu ngắn 2 ngày kéo họ về', 'Hypothesis: a 2-day goal brings them back'],
    ['Người chơi được gì: vàng × 2, trần 2.000/ngày', 'Player gets: gold × 2, cap 2,000/day'],
    ['Cống đi kèm: cửa hàng năm mới, 5 món trang trí', 'Paired sink: New Year shop, 5 cosmetics'],
    ['Đo: % người nghỉ quay lại; D7 của họ sau sự kiện', 'Measure: % of lapsed who return; their D7 after'],
    ['Dừng nếu: vàng tồn trung bình tăng quá 10%', 'Stop if: average gold stock grows over 10%'],
  ] } },
  { k: 'nho', kind: 'luu-y', t: ['Sự kiện có hạn tạo **FOMO** (sợ bỏ lỡ). Dùng liên tục thì người chơi kiệt sức. Hãy chừa tuần trống, cho phần thưởng cũ quay lại, và ghi rõ ngày kết thúc.', 'Limited events create **FOMO** (fear of missing out). Nonstop use burns players out. Leave quiet weeks, let old rewards return, and state the end date clearly.'] },
  { k: 'lam', h: ['Thực hành: mổ xẻ một game dịch vụ', 'Practice: dissect a live game'], steps: [
    ['Chọn một game bạn chơi đều. Vẽ vòng vài phút, vòng ngày, vòng tuần hoặc mùa của nó.', 'Pick a game you play regularly. Draw its minute, day and week or season loops.'],
    ['Tìm cái phanh: năng lượng, lượt vào, trần thưởng? Tính xem từ 0 tới đầy mất mấy giờ.', 'Find the brake: energy, entries, reward caps? Work out hours from empty to full.'],
    ['Liệt kê 3 vòi, 3 cống. Bạn đang dư tài nguyên nào, và game có chỗ tiêu nó không?', 'List 3 taps and 3 sinks. Which resource do you have too much of, and is there a use for it?'],
    ['Viết một sự kiện cuối tuần theo mẫu trên: có cống đi kèm, có số đo, có điều kiện dừng.', 'Write a weekend event using the brief above: a paired sink, a metric, a stop condition.'],
  ] },
];
export default lecture;
