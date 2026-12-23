// Bài giảng: Lựa chọn, nhánh và mảnh truyện rời.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Trái hay phải?', 'Left or right?'] },
  { k: 'p', t: ['Màn hình hiện: “Đi trái” hoặc “Đi phải”. Bạn chọn trái và rơi xuống vực. Bạn có thấy mình **chọn sai** không? Không, bạn chỉ thấy xui. Becky Slitt (Choice of Games) dùng đúng kiểu ví dụ này để nói về lựa chọn không có chủ ý: người chơi thiếu thông tin nên chỉ còn cách đoán.', 'The screen says “Go left” or “Go right”. You pick left and fall off a cliff. Do you feel you **chose wrong**? No, just unlucky. Becky Slitt (Choice of Games) uses this kind of example for unintentional choices: without information, players can only guess.'] },
  { k: 'p', t: ['Bài Kể chuyện qua lối chơi đã nói vì sao nhánh hay phình và cách cho chúng tụ lại. Bài này đi tiếp: viết một lựa chọn cho ra lựa chọn, chọn đúng hình dạng nhánh, và khi nào nên bỏ hẳn cây nhánh.', 'The lesson on storytelling through play covered why branches explode and how to rejoin them. This one goes on: writing choices that are choices, picking the right shape, and knowing when to drop the tree altogether.'] },

  { k: 'h', t: ['Lựa chọn có chủ ý', 'Intentional choices'] },
  { k: 'p', t: ['Theo Slitt, trước khi chọn, người chơi cần đoán được ba điều: truyện có thể đi về đâu, chọn vậy thì **cần sở trường nào**, và cái nào khó hơn. Không cần nói trắng kết quả, chỉ cần đủ dấu hiệu để đánh đổi.', 'According to Slitt, before choosing players should be able to guess three things: where the story may go, **which skill is tested**, and which option is harder. Do not reveal the result, just give enough signs to weigh a trade.'] },
  { k: 'so', badH: ['Chọn mù', 'Blind'], goodH: ['Có chủ ý', 'Intentional'], bad: ['Bão sắp tới. **[Lên đỉnh tháp]** hay **[Xuống bến]**?', 'The storm is near. **[Climb the tower]** or **[Go to the dock]**?'], good: ['Cửa kính trên đỉnh tháp đang rung, vỡ là hỏng đèn. Dưới bến, dây neo thuyền bác Tư sắp đứt. Chỉ kịp làm một việc. **[Lên chằng cửa kính]** hay **[Xuống buộc lại thuyền]**?', 'The tower’s glass is rattling; if it breaks, the lamp is lost. At the dock, old Tu’s mooring rope is fraying. There is time for one. **[Brace the glass]** or **[Tie the boat]**?'] },
  { k: 'p', t: ['Bản sau dài hơn hai câu, nhưng người chơi biết mình **đánh đổi cái gì**: cái đèn, hay thuyền của người đã đưa cá mỗi sáng.', 'The second is two sentences longer, but players know **what they trade**: the lamp, or the boat of the man who brings fish each morning.'] },
  { k: 'hoi', q: ['Muốn người chơi bất ngờ về hậu quả mà vẫn thấy công bằng, làm thế nào?', 'How can a consequence surprise players yet feel fair?'], o: [['Đổi kết quả ngẫu nhiên', 'Randomise it'], ['Giấu hết mọi dấu hiệu', 'Hide every sign'], ['Cho dấu hiệu từ trước, để khi nhìn lại thì thấy hợp lý', 'Plant signs early so it makes sense in hindsight']], a: 2, e: ['Bất ngờ mà có dấu hiệu thì người chơi nghĩ “lẽ ra mình phải thấy”. Không có dấu hiệu thì họ nghĩ “game ăn gian”.', 'With signs, players think “I should have seen it”. Without, they think “the game cheated”.'] },

  { k: 'h', t: ['Các hình dạng nhánh thường gặp', 'Common branching shapes'] },
  { k: 'p', t: ['Sam Kabo Ashwell đọc nhiều truyện lựa chọn rồi đặt tên cho những hình dạng hay gặp. Đây là năm dạng nên biết trước:', 'Sam Kabo Ashwell studied many choice-based works and named their recurring shapes. Know these five first:'] },
  { k: 'bang', head: [['Hình dạng', 'Shape'], ['Trông thế nào', 'What it looks like'], ['Hợp với', 'Good for'], ['Coi chừng', 'Watch out']], rows: [
    [['Hang thời gian (Time Cave)', 'Time Cave'], ['Nhánh tách mãi, hiếm khi gặp lại', 'Splits forever, rarely rejoins'], ['Truyện ngắn, chơi lại nhiều lần', 'Short, replayable stories'], ['Phần lớn nội dung không ai thấy', 'Most content goes unseen']],
    [['Đường thử thách (Gauntlet)', 'Gauntlet'], ['Một trục chính, nhánh phụ chết hoặc quay về ngay', 'One spine, side branches die or return'], ['Người mới viết, truyện có một ý chính', 'New writers, one strong idea'], ['Người chơi dễ thấy mình bị dẫn', 'The rails show']],
    [['Tách rồi tụ (Branch and Bottleneck)', 'Branch and Bottleneck'], ['Tách ra, gặp lại ở sự kiện chung, nhớ bằng biến', 'Splits, meets at shared events, tracks state'], ['Nhân vật trưởng thành dần', 'A character who grows'], ['Cần truyện đủ dài để khác biệt tích lại', 'Needs length for change to build up']],
    [['Chia đường sớm (Sorting Hat)', 'Sorting Hat'], ['Đoạn đầu quyết định bạn vào tuyến nào', 'Early choices sort you into a route'], ['Truyện theo phe, theo tuyến nhân vật', 'Factions, character routes'], ['Gần như viết nhiều game', 'Close to writing several games']],
    [['Lặp và lớn dần (Loop and Grow)', 'Loop and Grow'], ['Quay lại một điểm, mỗi vòng mở thêm', 'Returns to a point, opening more each time'], ['Ngày lặp lại, nhà tù, trạm đèn mỗi đêm', 'Repeating days, prisons, a nightly lamp'], ['Phải có lý do để lặp', 'The loop needs a reason']],
  ] },
  { k: 'p', t: ['Game Trạm đèn hợp với **lặp và lớn dần**: đêm nào cũng thắp đèn, nhưng mỗi đêm Vy biết thêm một điều. Lý do lặp có sẵn trong nghề giữ đèn.', 'The lighthouse game suits **loop and grow**: every night you light the lamp, and every night Vy knows a little more. The job itself explains the loop.'] },

  { k: 'h', t: ['Mảnh truyện rời: khi cây nhánh hết chỗ', 'Storylets: when the tree runs out'] },
  { k: 'p', t: ['Bạn có 12 chuyện nhỏ xảy ra trong mùa bão và không muốn ép thứ tự. Vẽ cây nhánh cho mọi thứ tự là vô vọng: riêng số cách xếp 12 chuyện đã là 12! = 479.001.600. Emily Short gọi cách khác là **storylet**. Mỗi mảnh có ba phần:', 'You have 12 small events in the storm season and no fixed order. A tree for every order is hopeless: 12 events can be arranged in 12! = 479,001,600 ways. Emily Short describes another way, the **storylet**. Each has three parts:'] },
  { k: 'list', num: true, items: [
    ['**Nội dung:** một cảnh, một câu thoại, một đoạn hoạt hình.', '**Content:** a scene, a line, an animation.'],
    ['**Điều kiện:** khi nào mảnh này được phép xảy ra.', '**Prerequisites:** when it may play.'],
    ['**Tác động:** thế giới đổi gì sau đó.', '**Effects:** what changes afterwards.'],
  ] },
  { k: 'bang', head: [['Mảnh', 'Storylet'], ['Điều kiện', 'Prerequisite'], ['Tác động', 'Effect']], rows: [
    [['Rổ cá trước cửa', 'Fish at the door'], ['Đã thắp đèn từ 2 đêm', 'Lamp lit 2+ nights'], ['thân với bác Tư +1', 'Tu’s trust +1']],
    [['Chìa khóa trong hũ gạo', 'Key in the rice jar'], ['thân từ 2 trở lên', 'trust 2+'], ['có chìa khóa hầm', 'gain cellar key']],
    [['Đọc nhật ký đêm đèn tắt', 'Reading the dark night’s log'], ['có chìa khóa hầm', 'has cellar key'], ['biết bí mật', 'knows the secret']],
    [['Bác Tư vá lưới', 'Old Tu mends nets'], ['chưa biết bí mật', 'secret unknown'], ['thân +1', 'trust +1']],
  ] },
  { k: 'p', t: ['Không có mũi tên nào nối các mảnh, nhưng điều kiện tự tạo ra thứ tự hợp lý. Muốn thêm chuyện thứ 13 thì viết một dòng, không phải sửa 12 chuyện cũ. Đây là cách Fallen London vận hành.', 'No arrows connect them, yet the conditions create a sensible order. A 13th event is one new row, with no change to the other 12. Fallen London works this way.'] },

  { k: 'them', b: [
    { k: 'h', t: ['Ba dạng còn lại của Ashwell', 'Ashwell’s other three shapes'] },
    { k: 'list', items: [
      ['**Nhiệm vụ (Quest):** nhiều cụm nhánh ghép lại, dẫn tới số ít kết thúc thắng. Hợp chuyến đi, cần theo dõi trạng thái và một độ dài tối thiểu khá lớn.', '**Quest:** clusters of branches leading to a few winning endings. Good for journeys; needs state tracking and a large minimum size.'],
      ['**Bản đồ mở (Open Map):** đi lại tự do giữa các nơi. Người chơi thong thả khám phá, đổi lại nhịp chậm và truyện kém định hướng.', '**Open Map:** travel freely between places. Players explore at leisure, at the cost of pace and direction.'],
      ['**Mô-đun trôi (Floating Modules):** không có cây, từng cảnh hiện ra khi đủ điều kiện, rất gần storylet. Ashwell lưu ý: ít nội dung quá thì nó xẹp thành một đường thẳng.', '**Floating Modules:** no tree; scenes appear when conditions fit, much like storylets. Ashwell warns that with little content it collapses into a line.'],
    ] },
    { k: 'h', t: ['Ai chọn mảnh tiếp theo: người chơi hay hệ thống?', 'Who picks the next piece: player or system?'] },
    { k: 'bang', head: [['Cách', 'Approach'], ['Hoạt động', 'How it works'], ['Được', 'Gain'], ['Mất', 'Cost']], rows: [
      [['Theo chỉ số (quality-based)', 'Quality-based'], ['Hiện các mảnh đủ điều kiện để người chơi chọn', 'Shows unlocked pieces and the player picks'], ['Người chơi tự đan các chuyện', 'Players weave threads'], ['Danh sách dài dễ ngợp', 'Long lists overwhelm']],
      [['Theo độ hợp (salience-based)', 'Salience-based'], ['Hệ thống tự lấy mảnh khớp nhất', 'The system plays the best match'], ['Liền mạch, dễ viết thêm', 'Seamless, easy to extend'], ['Có lúc chọn mảnh không đúng ý', 'Sometimes picks oddly']],
    ] },
    { k: 'p', t: ['Hai tên này của Emily Short. Hệ thống bark ở bài Nhân vật và lời thoại thuộc loại thứ hai. Nhiều game dùng cả hai: chuyện lớn cho chọn, câu buột miệng để máy lo.', 'Both terms come from Emily Short’s article. The bark system in the character lesson is the second kind. The two combine well: players choose big events, the system handles small lines.'] },
    { k: 'h', t: ['Viết storylet bằng code', 'Storylets in code'] },
    { k: 'ma', n: 'manh-truyen.js', l: [
      'const storylets = [',
      "  { id: 'fish',  when: s => s.nights >= 2,          run: s => { s.trust += 1; } },",
      "  { id: 'nets',  when: s => !s.secret,              run: s => { s.trust += 1; } },",
      "  { id: 'key',   when: s => s.trust >= 2,           run: s => { s.key = true; } },",
      "  { id: 'log',   when: s => s.key,                  run: s => { s.secret = true; } },",
      "  { id: 'storm', when: s => s.nights >= 5,          run: s => { s.end = true; } },",
      '];',
      '',
      '// Các mảnh đủ điều kiện và chưa xảy ra',
      'const open = s => storylets.filter(x => !s.seen.includes(x.id) && x.when(s));',
      '',
      'const s = { nights: 2, trust: 0, key: false, secret: false, end: false, seen: [] };',
      "console.log(open(s).map(x => x.id));   // [ 'fish', 'nets' ]",
    ] },
    { k: 'p', t: ['Chỗ dễ hỏng: có lúc **không còn mảnh nào mở**. Luôn chuẩn bị vài mảnh không cần điều kiện, như ngồi nghe sóng hay lau kính đèn. Và viết một bài kiểm thử cho máy chơi ngẫu nhiên hàng nghìn lượt, đếm xem có lượt nào kẹt trước đêm bão không.', 'The usual failure: **nothing is unlocked**. Always keep a few unconditional pieces, such as listening to the waves or cleaning the glass. Then write a test that plays thousands of random runs and counts any that get stuck before the storm.'] },
    { k: 'h', t: ['Theo dõi biến trước khi chúng thành rừng', 'Track variables before they become a jungle'] },
    { k: 'p', t: ['Ghi mọi biến vào một bảng. Biến nào **không có chỗ đọc** thì lựa chọn đó chưa có hậu quả.', 'List every variable in one table. A variable **nobody reads** means that choice has no consequence yet.'] },
    { k: 'bang', head: [['Biến', 'Variable'], ['Đổi ở đâu', 'Set where'], ['Đọc ở đâu', 'Read where']], rows: [
      [['`cuu_thuyen`', '`saved_boat`'], ['Đêm 4', 'Night 4'], ['Sáng đêm 4, đêm bão, đoạn kết', 'Morning after, storm, ending']],
      [['`than_bac_tu`', '`trust_tu`'], ['5 cảnh', '5 scenes'], ['Chìa khóa, đêm bão', 'Key, storm']],
      [['`thich_tra`', '`likes_tea`'], ['Đêm 1', 'Night 1'], ['**Chưa có!** Thêm một câu, hoặc bỏ lựa chọn', '**Nowhere!** Add a line or cut the choice']],
    ] },
    { k: 'hoi', q: ['Bạn có 60 sự kiện nhỏ, đa số không cần thứ tự, và sẽ thêm hằng tháng. Chọn cách nào?', 'You have 60 small events, mostly unordered, with more added monthly. Which approach?'], o: [['Hang thời gian', 'Time Cave'], ['Storylet', 'Storylets'], ['Chia đường sớm', 'Sorting Hat']], a: 1, e: ['Mảnh rời thêm được mà không sửa mảnh cũ, hợp game cập nhật lâu dài.', 'Pieces can be added without touching old ones, which suits long-lived games.'] },
  ] },
  { k: 'lam', h: ['Thực hành: sáu mảnh truyện', 'Practice: six storylets'], steps: [
    ['Tìm một lựa chọn mù trong bản nháp của bạn. Viết lại để người chơi biết mình đánh đổi gì.', 'Find a blind choice in your draft. Rewrite it so players see the trade.'],
    ['Viết sáu storylet lên sáu tờ giấy: nội dung, điều kiện, tác động.', 'Write six storylets on six cards: content, prerequisites, effects.'],
    ['Chơi thử bằng tay ba lượt, mỗi lượt bốc một mảnh đang mở. Ghi lại lượt nào bị kẹt.', 'Play three runs by hand, drawing an open card each time. Note any run that gets stuck.'],
    ['Lập bảng biến ba cột. Xóa hoặc dùng mọi biến không có chỗ đọc.', 'Make the three-column variable table. Use or delete each variable nobody reads.'],
  ] },
];
export default lecture;
