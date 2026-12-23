// Khung MDA: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u5.ts.
import lecture from '../bai-giang/u5';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['MDA là khung phân tích game được trích dẫn nhiều nhất. Nắm nó là nói chuyện được với mọi designer.', 'MDA is the most-cited game analysis framework. Know it and you can talk with any designer.'],
  src: ['mda'],
  tu: [
    { t: ['Cơ chế (mechanics)', 'Mechanics'], n: ['Phần thấp nhất của MDA: các thành phần của game ở mức dữ liệu và thuật toán, tức là luật.', 'MDA’s lowest layer: the game’s components as data and algorithms, i.e. the rules.'], dung: ['Đây là tầng duy nhất bạn sửa trực tiếp được.', 'This is the only layer you edit directly.'], vd: ['Trong bài gốc, cơ chế của game bài gồm xáo bài, ăn bài và đặt cược.', 'In the paper, card game mechanics include shuffling, trick-taking and betting.'], loi: ['Gọi “hồi hộp” là một cơ chế.', 'Calling “tension” a mechanic.'], src: ['mda'] },
    { t: ['Động lực (dynamics)', 'Dynamics'], n: ['Điều xảy ra khi luật gặp người chơi.', 'What happens when the rules meet the players.'], dung: ['Sau mỗi luật, viết: “vì vậy người chơi sẽ…”.', 'After each rule write “so players will…”.'], vd: ['Trong bài gốc, luật đặt cược làm nảy ra việc bịp bài. Không có luật nào ghi “hãy bịp”.', 'In the paper, betting gives rise to bluffing. No rule says “bluff”.'], loi: ['Tả điều mình mong, không tả điều người chơi thật sự làm.', 'Describing what you hope for, not what players do.'], src: ['mda'] },
    { t: ['Cảm xúc (aesthetics)', 'Aesthetics'], n: ['Phản ứng cảm xúc mà bạn muốn người chơi có. MDA nêu tám loại và nói rõ danh sách này chưa phải tất cả.', 'The emotional responses you want. MDA names eight and says the list is not complete.'], dung: ['Dùng tên cụ thể, đừng dừng ở chữ “vui”. Chọn một loại chính, một hai loại phụ.', 'Use specific names, not just “fun”. Pick one main and one or two others.'], vd: ['Bài gốc xếp Quake gồm thử thách, cảm giác, cạnh tranh, tưởng tượng; The Sims gồm khám phá, tưởng tượng, thể hiện, kể chuyện.', 'The paper lists Quake as challenge, sensation, competition, fantasy; The Sims as discovery, fantasy, expression, narrative.'], loi: ['Nghĩ aesthetics là hình vẽ đẹp.', 'Taking it to mean pretty art.'], src: ['mda'] },
    { t: ['Vòng phản hồi (feedback loop)', 'Feedback loop'], n: ['Kết quả quay lại ảnh hưởng chính nó. Vòng dương làm người dẫn càng dẫn, vòng âm kéo mọi người lại gần nhau.', 'A result feeds back into itself. Positive loops stretch a lead, negative loops pull players together.'], dung: ['Muốn trận kết thúc thì tăng vòng dương, muốn giữ hy vọng thì thêm vòng âm.', 'Add positive loops to end matches, negative ones to keep hope.'], vd: ['Cờ tỷ phú (Monopoly), ví dụ trong bài gốc: người dẫn đầu càng giàu thì phạt người khác càng nặng, nên người nghèo tụt xa thêm. Đó là vòng dương.', 'Monopoly, from the paper: the richer the leaders, the harder they penalise others, so the poor fall further behind. That is a positive loop.'], loi: ['Nghĩ vòng dương là tốt, vòng âm là xấu.', 'Reading positive as good and negative as bad.'], src: ['mda', 'wBal'] },
  ],
  lecture,
  nho: [
    ['Bạn chỉ viết được luật. Hành vi và cảm xúc tự nảy ra.', 'You only write rules. Behaviour and feelings emerge.'],
    ['Thiết kế đi từ cảm xúc về luật, kiểm tra đi từ luật tới cảm xúc.', 'Design from feeling back to rule, test from rule to feeling.'],
    ['Chọn một cảm xúc chính, một hai cảm xúc phụ.', 'Pick one main feeling and one or two support ones.'],
    ['Vòng dương kết thúc trận, vòng âm giữ hy vọng.', 'Positive loops end matches, negative loops keep hope.'],
    ['Người chơi chọn đường ít tốn sức nhất, hãy làm đường đó vui.', 'Players take the easiest path, so make that path fun.'],
    ['Mỗi lần chỉ đổi một luật rồi nhìn hành vi.', 'Change one rule at a time and watch behaviour.'],
  ],
  hoiDap: [
    { q: ['MDA có những cảm xúc nào cần để ý?', 'Which feelings does MDA list?'], b: [
      { k: 'p', t: ['Bài MDA gốc (Hunicke, LeBlanc, Zubek, 2004) liệt kê tám loại, và nói rõ danh sách này chưa đầy đủ:', 'The original MDA paper (Hunicke, LeBlanc, Zubek, 2004) lists eight and says the list is not complete:'] },
      { k: 'bang', head: [['Loại', 'Kind'], ['Người chơi thấy', 'Players feel'], ['Game thật', 'Real game']], rows: [
        ['Sensation', ['Đã mắt, đã tai', 'A treat for the senses'], 'Tetris Effect'],
        ['Fantasy', ['Được là người khác', 'Being someone else'], 'Skyrim'],
        ['Narrative', ['Bị cuốn vào câu chuyện', 'Pulled into a story'], 'The Last of Us'],
        ['Challenge', ['Vượt được cái khó', 'Overcoming difficulty'], 'Celeste'],
        ['Fellowship', ['Gắn bó với người khác', 'Bonding with others'], 'It Takes Two'],
        ['Discovery', ['Tìm ra điều mới', 'Finding something new'], 'Outer Wilds'],
        ['Expression', ['Thể hiện bản thân', 'Expressing yourself'], 'Minecraft'],
        ['Submission', ['Thư giãn, giết thời gian', 'Relaxing, passing time'], 'Stardew Valley'],
      ] },
      { k: 'p', t: ['**Cột game là gợi ý của bài, không có trong bài gốc**, và mỗi game chạm nhiều loại cùng lúc. Bài gốc xếp The Sims vào Discovery, Fantasy, Expression và Narrative. Sợ, buồn, có lỗi, tự hào là cảm xúc cụ thể hơn, bạn cứ đặt làm mục tiêu riêng.', '**The game column is our suggestion, not in the paper**, and each game touches several. The paper lists The Sims under Discovery, Fantasy, Expression and Narrative. Fear, sadness, guilt and pride are more specific; feel free to aim for them.'] },
    ] },
    { q: ['“Luật” trong MDA là gì?', 'What counts as a “rule” in MDA?'], b: [
      { k: 'p', t: ['Là mọi thứ **bạn đặt ra trực tiếp**: việc người chơi được làm, con số, điều kiện thắng thua, cách hệ thống đáp lại. Không chỉ là “luật chơi” in trong sách hướng dẫn.', 'Everything **you set directly**: allowed actions, numbers, win conditions, how systems respond. It is more than the rulebook.'] },
      { k: 'bang', head: [['', ''], 'Poker', ['Game kinh dị', 'Horror game']], rows: [
        [['Luật (M)', 'Rules (M)'], ['Giấu bài, được cược thêm', 'Hidden cards, raising'], ['Đạn ít, đèn pin hết pin', 'Little ammo, a dying torch']],
        [['Hành vi (D)', 'Behaviour (D)'], ['Nói dối, dò xét nhau', 'Bluffing, reading each other'], ['Né tránh, đi rón rén', 'Avoiding, sneaking']],
        [['Cảm xúc (A)', 'Feeling (A)'], ['Hồi hộp, đấu trí', 'Suspense, a battle of wits'], ['Sợ, thấy mình yếu', 'Fear, weakness']],
      ] },
      { k: 'p', t: ['Bạn chỉ sửa được hàng đầu. Muốn hết sợ thì cho thêm đạn, chứ không phải viết thêm lời thoại “đừng sợ”.', 'You can only edit the top row. To remove fear, hand out ammo; do not write “don’t be scared”.'] },
    ] },
    { q: ['Phải chọn những gì để luật, cảm xúc và truyện khớp nhau?', 'What should I choose so rules, feelings and story fit?'], b: [
      { k: 'p', t: ['Theo MDA, người thiết kế đi từ luật, còn người chơi gặp cảm xúc trước. Vì vậy hãy chọn cảm xúc trước, luật sau, truyện phục vụ cả hai. Bảng ghép đầy đủ nằm ở cuối bài **Kể chuyện qua lối chơi**, chương Viết truyện cho game.', 'Per MDA, designers start from rules while players meet the feeling first. So choose the feeling first, then rules, with the story serving both. The full matching table is at the end of **Storytelling through play** in the story chapter.'] },
    ] },
  ],
  notes: [
    {
      h: ['M – D – A', 'M – D – A'],
      tag: ['Định nghĩa', 'Definition'],
      p: ['Mechanics: luật và thành phần ở mức dữ liệu, thuật toán. Dynamics: hành vi nảy sinh khi người chơi tương tác với cơ chế theo thời gian. Aesthetics: cảm xúc người chơi nhận được.', 'Mechanics: rules and components at the level of data and algorithms. Dynamics: run-time behaviour when players act on the mechanics. Aesthetics: the emotional responses players feel.'],
      ex: {
        n: 'match3.md',
        l: [
          ['M: đổi chỗ 2 Tile, 3 ô cùng màu thì nổ', 'M: swap 2 tiles, 3 in a row clear'],
          ['D: Tile rơi tạo chuỗi combo', 'D: falling tiles chain into combos'],
          ['A: Thử thách + sướng tay', 'A: Challenge + Sensation'],
        ],
      },
    },
    {
      h: ['Hai góc nhìn ngược nhau', 'Two opposite views'],
      tag: ['Góc nhìn', 'Perspective'],
      p: ['Designer nhìn từ M → D → A: chỉnh cơ chế để tạo cảm xúc. Người chơi nhìn từ A → D → M: cảm nhận trước, hiểu luật sau.', 'Designers go M → D → A: tune mechanics to create feelings. Players go A → D → M: they feel first, understand rules later.'],
      tip: ['Chọn cảm xúc mục tiêu trước, rồi mới chọn cơ chế.', 'Pick the target aesthetic first, then the mechanics.'],
    },
    {
      h: ['8 kiểu “vui”', '8 kinds of fun'],
      tag: ['Aesthetics', 'Aesthetics'],
      p: ['Sensation (giác quan), Fantasy (tưởng tượng), Narrative (câu chuyện), Challenge (thử thách), Fellowship (bạn bè), Discovery (khám phá), Expression (thể hiện bản thân), Submission (thư giãn, giết thời gian).', 'Sensation, Fantasy, Narrative, Challenge, Fellowship, Discovery, Expression, Submission (pastime).'],
    },
    {
      h: ['Dùng MDA khi phân tích debuff', 'Using MDA on a debuff'],
      tag: ['Ứng dụng', 'Practice'],
      p: ['Hỏi 3 câu: cơ chế là gì? nó tạo hành vi gì khi chơi? người chơi cảm thấy gì? Nếu cảm xúc không đúng mục tiêu, sửa cơ chế chứ không sửa cảm xúc.', 'Ask: what\'s the mechanic? what behaviour does it create? how does the player feel? If the feeling misses the target, change the mechanic, not the feeling.'],
    },
    { h: ['Chỉnh số là đổi hành vi', 'Numbers change behaviour'], tag: ['Thực hành', 'Practice'], p: ['Đổi nhịp nước dâng từ 10 xuống 4 giây khiến người chơi thôi tham. Cùng luật, khác động lực.', 'Going from 10 to 4 seconds stops greed. Same rule, different dynamics.'] },
  ],
  ex: [
    {
      t: 'mc',
      q: ['“Tile rơi xuống tạo chuỗi combo” thuộc lớp nào?', '“Falling tiles chain into combos” is which layer?'],
      o: [['Mechanics', 'Mechanics'], ['Dynamics', 'Dynamics'], ['Aesthetics', 'Aesthetics'], ['Marketing', 'Marketing']],
      a: 1,
      e: ['Hành vi nảy sinh khi chơi = Dynamics.', 'Emergent run-time behaviour = Dynamics.'],
    },
    {
      t: 'fill',
      q: ['Điền lớp còn thiếu:', 'Fill in the missing layer:'],
      doc: {
        n: 'mda.md',
        l: [
          ['M: Mechanics – luật', 'M: Mechanics – rules'],
          ['D: Dynamics – hành vi', 'D: Dynamics – behaviour'],
          ['A: ___ – cảm xúc', 'A: ___ – feelings'],
        ],
      },
      o: [['Aesthetics', 'Aesthetics'], ['Animation', 'Animation'], ['Assets', 'Assets'], ['Audio', 'Audio']],
      a: 0,
      e: ['Aesthetics = phản hồi cảm xúc của người chơi.', 'Aesthetics = the player\'s emotional response.'],
    },
    {
      t: 'mc',
      q: ['Người chơi trải nghiệm game theo chiều nào?', 'In which direction do players experience a game?'],
      o: [['A → D → M', 'A → D → M'], ['M → D → A', 'M → D → A'], ['D → M → A', 'D → M → A'], ['Không theo chiều nào', 'None']],
      a: 0,
      e: ['Người chơi cảm nhận trước; designer đi ngược lại.', 'Players feel first; designers go the other way.'],
    },
    {
      t: 'mc',
      q: ['Chơi game xếp hình để thư giãn sau giờ học là kiểu vui nào?', 'Playing a puzzle game to unwind after class is which fun?'],
      o: [['Submission', 'Submission'], ['Fellowship', 'Fellowship'], ['Narrative', 'Narrative'], ['Expression', 'Expression']],
      a: 0,
      e: ['Submission = game như thú tiêu khiển.', 'Submission = game as pastime.'],
    },
    {
      t: 'mc',
      q: ['Debuff khiến người chơi bực bội thay vì hồi hộp. Nên làm gì?', 'A debuff makes players annoyed, not tense. What do you do?'],
      o: [
        ['Chỉnh cơ chế (tần suất, cảnh báo, giới hạn)', 'Tune the mechanic (frequency, warning, cap)'],
        ['Bảo người chơi đừng bực', 'Tell players not to be annoyed'],
        ['Đổi nhạc nền', 'Change the music'],
        ['Bỏ qua', 'Ignore it'],
      ],
      a: 0,
      e: ['Cảm xúc là kết quả; sửa từ cơ chế.', 'Feelings are outcomes; fix the mechanic.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp theo chiều của designer:', 'Order as the designer sees it:'],
      items: [['Mechanics', 'Mechanics'], ['Dynamics', 'Dynamics'], ['Aesthetics', 'Aesthetics']],
      e: ['M → D → A.', 'M → D → A.'],
    },
    { t: 'mc', q: ['“Người chơi hay gom quái lại một chỗ rồi mới đánh” thuộc lớp nào?', '“Players herd enemies together before attacking” is which layer?'], o: [['Động lực', 'Dynamics'], ['Cơ chế', 'Mechanics'], ['Cảm xúc', 'Aesthetics'], ['Đồ họa', 'Art']], a: 0, e: ['Không luật nào bảo họ gom. Đó là hành vi nảy ra từ luật sát thương theo vùng.', 'No rule says to herd. It emerges from area damage.'] },
    { t: 'mc', q: ['“Mỗi lượt rút 2 lá bài” thuộc lớp nào?', '“Draw 2 cards each turn” is which layer?'], o: [['Động lực', 'Dynamics'], ['Cơ chế', 'Mechanics'], ['Cảm xúc', 'Aesthetics'], ['Kiểu vui', 'A kind of fun']], a: 1, e: ['Đó là luật viết trực tiếp trong game.', 'It is a rule written into the game.'] },
    { t: 'mc', q: ['Muốn người chơi thấy mình là một đội, nên bắt đầu sửa từ đâu?', 'You want players to feel like a team. Where do you start?'], o: [['Ghi chữ “Hãy đoàn kết”', 'Write “Stick together”'], ['Đổi nhạc nền', 'Change the music'], ['Thêm luật khiến họ cần nhau, ví dụ chỉ người khác mới hồi sinh được bạn', 'Add rules that make them need each other, such as only teammates can revive you'], ['Thêm bảng xếp hạng cá nhân', 'Add a solo leaderboard']], a: 2, e: ['Cảm xúc đến từ hành vi, hành vi đến từ luật.', 'Feeling comes from behaviour, behaviour from rules.'] },
    { t: 'mc', q: ['Bảng xếp hạng thêm vào game thư giãn làm người chơi căng thẳng. Đọc theo MDA thế nào?', 'A leaderboard makes a relaxing game stressful. How does MDA read it?'], o: [['Bảng xếp hạng luôn xấu', 'Leaderboards are always bad'], ['Người chơi sai', 'Players are wrong'], ['Cần thêm màu', 'It needs more colour'], ['Cơ chế mới sinh ra động lực ganh đua, lệch với cảm xúc mục tiêu', 'A new mechanic creates rivalry that clashes with the target feeling']], a: 3, e: ['Tính năng tốt ở game này có thể hại game khác, vì cảm xúc đích khác nhau.', 'A feature that helps one game can hurt another with a different target feeling.'] },
    { t: 'order', q: ['Sửa một game theo MDA:', 'Fix a game with MDA:'], items: [['Nói rõ cảm xúc muốn có', 'Name the target feeling'], ['Quan sát người chơi đang làm gì', 'Watch what players do'], ['Tìm luật gây ra hành vi đó', 'Find the rule behind it'], ['Đổi một luật hoặc một con số', 'Change one rule or number'], ['Chơi thử lại', 'Playtest again']], e: ['Đổi từng thứ một mới biết thứ nào có tác dụng.', 'Change one thing at a time to know what worked.'] },
    { t: 'mc', q: ['Kiểu vui “khám phá” hợp với cơ chế nào nhất?', 'Which mechanic suits “discovery” fun best?'], o: [['Đếm ngược 60 giây', 'A 60-second countdown'], ['Bản đồ mở dần khi đi tới, có lối tắt giấu kín', 'A map that reveals as you walk, with hidden shortcuts'], ['Bấm nhanh để thắng', 'Mash to win'], ['Điểm danh nhận quà', 'Daily check-in']], a: 1, e: ['Khám phá cần có thứ chưa biết và quyền tự đi tìm.', 'Discovery needs unknowns and freedom to look for them.'] },
  ],
};
export default unit;
