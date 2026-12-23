// Kể chuyện qua lối chơi: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u18.ts.
import lecture from '../bai-giang/u18';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Bạn quên lời thoại rất nhanh, nhưng nhớ mãi lần tự tay chọn sai. Bài này dạy cách để lối chơi kể chuyện thay cho chữ.', 'You forget dialogue quickly but remember the time you chose wrong. This lesson lets gameplay tell the story instead of text.'],
  src: ['schell', 'sdt', 'itviec', 'ink', 'gPapers', 'mda', 'coats', 'pearls', 'pearls2'],
  tu: [
    { t: ['Quyền tác động của người chơi (player agency)', 'Player agency'], n: ['Cảm giác việc mình làm có nghĩa, và thấy được kết quả của nó. Khái niệm agency do Janet Murray đưa vào giới kể chuyện số năm 1997.', 'The feeling that your actions mean something and that you can see their results. Janet Murray brought “agency” to digital storytelling in 1997.'], dung: ['Với mỗi lựa chọn, hỏi hai câu: người chơi có hiểu mình đang chọn gì không, và lúc nào họ thấy thế giới đáp lại?', 'For every choice ask two things: do players understand it, and when do they see the world respond?'], vd: ['Trong Undertale, tha hay giết từng con quái đổi cả lời thoại, bản nhạc và cái kết.', 'In Undertale, sparing or killing each monster changes the dialogue, the music and the ending.'], loi: ['Nghĩ rằng nhiều lựa chọn là nhiều quyền. Mười lựa chọn dẫn tới cùng một câu trả lời thì quyền bằng không.', 'Thinking more options means more agency. Ten options with the same reply give none.'], src: ['murray', 'gUndertale'] },
    { t: ['Truyện chọi lối chơi (ludonarrative dissonance)', 'Ludonarrative dissonance'], n: ['Truyện nói một điều, luật chơi thưởng cho điều ngược lại. Clint Hocking đặt ra từ này năm 2007.', 'The story says one thing while the rules reward the opposite. Clint Hocking coined it in 2007.'], dung: ['Viết hai câu cạnh nhau: “luật thưởng cho…” và “truyện khen…”. Ngược nhau thì sửa luật trước.', 'Write two lines side by side: “the rules reward…” and “the story praises…”. If they clash, fix the rules first.'], vd: ['Hocking phê bình BioShock: luật mời người chơi lo cho sức mạnh của mình, truyện lại bắt giúp người khác vô điều kiện.', 'Hocking’s critique of BioShock: the rules invite you to seek power, the plot demands you help someone selflessly.'], loi: ['Dùng từ này để chê mọi thứ vô lý trong game. Nó chỉ nói về chỗ luật và truyện đá nhau.', 'Using it for anything unrealistic. It is only about rules and story clashing.'], src: ['hocking'] },
    { t: ['Phim cắt cảnh (cutscene)', 'Cutscene'], n: ['Đoạn phim người chơi chỉ xem, tay không điều khiển được.', 'A scene the player watches without control.'], dung: ['Để dành cho việc không thể đặt vào tay người chơi: đổi góc nhìn, nhảy thời gian, một nét mặt.', 'Save it for what cannot be put in the player’s hands: a new viewpoint, a time jump, a face.'], vd: ['Half-Life (1998) chủ yếu kể bằng những cảnh dàn dựng ngay trong lúc bạn đang chơi, cả game chỉ có một cutscene ngắn.', 'Half-Life (1998) tells its story mostly through scripted sequences during play, with only one short cutscene.'], loi: ['Để nhân vật làm điều ngầu nhất trong phim, còn người chơi thì chỉ được dọn đường tới đó.', 'Letting the hero do the coolest thing in the film while the player only walks there.'], src: ['tCut', 'gHalf'] },
    { t: ['Cảnh lớn (set piece)', 'Set piece'], n: ['Một đoạn chơi hoành tráng, dựng riêng, chỉ xảy ra một lần.', 'A big, custom-built sequence that happens once.'], dung: ['Đặt ở điểm ngoặt của truyện, sau một đoạn yên. Cho dùng lại kỹ năng đã học, đừng bắt học điều khiển mới.', 'Put it at a turning point after a quiet stretch. Reuse learned skills instead of teaching new controls.'], vd: ['Uncharted 2: Drake đánh dọc đoàn tàu đang chạy, rồi làm nổ cho nó trật bánh ở vách núi.', 'Uncharted 2: Drake fights along a moving train, then derails it over a cliff with an explosion.'], loi: ['Đặt liền nhau. Cảnh nào cũng to thì không cảnh nào to.', 'Stacking them. If everything is big, nothing is.'], src: ['tSet', 'gUnch'] },
    { t: ['Nhân vật chính câm (silent protagonist)', 'Silent protagonist'], n: ['Nhân vật chính không nói, để người chơi tự lấp vào suy nghĩ của mình.', 'A lead who never speaks, so players supply their own thoughts.'], dung: ['Hợp khi người chơi nên thấy đó là mình. Khi đó người khác phải nói đủ phần của hai người.', 'Good when players should feel “that is me”. Other characters must then carry the talk.'], vd: ['Link trong Zelda và Gordon Freeman trong Half-Life.', 'Link in Zelda and Gordon Freeman in Half-Life.'], loi: ['Chọn câm vì ngại viết thoại, rồi cốt truyện lại cần nhân vật có ý kiến.', 'Choosing silence to avoid writing, then needing the hero to have opinions.'], src: ['tSilent', 'gHalf'] },
    { t: ['Đường chính (critical path)', 'Critical path'], n: ['Những việc tối thiểu phải làm để đi hết game.', 'The minimum you must do to finish the game.'], dung: ['Mọi điều cần để hiểu truyện phải nằm trên đường này. Phần thêm để ở nhánh phụ.', 'Everything needed to understand the story must sit on it. Extras go on side paths.'], vd: ['Breath of the Wild: theo Miyamoto, người chơi tới được đoạn cuối dù có làm hết các việc hay không.', 'Breath of the Wild: per Miyamoto, players can reach the end whether or not they complete all the tasks.'], loi: ['Giấu manh mối quyết định trong nhiệm vụ phụ.', 'Hiding the deciding clue in a side quest.'], src: ['tPath', 'botwEnd'] },
  ],
  lecture,
  nho: [
    ['Người chơi nhớ việc mình làm hơn điều mình xem.', 'Players remember what they did more than what they watched.'],
    ['Tụ nhánh lại và dùng biến để đáp lại.', 'Rejoin branches and use flags to respond.'],
    ['Lựa chọn hay là hai điều tốt chọi nhau.', 'Good choices pit two good things against each other.'],
    ['Đáp lại ngay, sau vài cảnh, và ở cuối.', 'Respond now, a few scenes later, and at the end.'],
    ['Đồ vật và cơ chế kể thay lời thoại.', 'Objects and mechanics speak for dialogue.'],
    ['Đọc to mọi câu thoại.', 'Read every line aloud.'],
  ],
  hoiDap: [
    { q: ['String of Pearls (chuỗi ngọc trai) là gì, thuộc nhóm thuật ngữ nào?', 'What is a string of pearls, and which group of terms is it in?'], b: [
      { k: 'p', t: ['Là một **cấu trúc truyện tương tác**, thuộc loại **tuyến tính**. Truyện đi thẳng từ đầu tới cuối. Mỗi hạt ngọc là một đoạn bạn được chơi theo cách của mình; làm xong việc cần làm thì sợi dây, tức phần truyện viết sẵn, dẫn sang hạt tiếp theo.', 'It is an **interactive narrative structure** of the **linear** kind. The plot runs straight through. Each pearl is a stretch you play your own way; finish what is needed and the string, the fixed story, leads to the next.'] },
      { k: 'doc', doc: { n: 'chuoi-ngoc-trai', l: [['truyện → (chơi tự do) → truyện → (chơi tự do) → kết', 'story → (free play) → story → (free play) → ending']] } },
      { k: 'list', items: [
        ['**Tên khác:** Rivers and Lakes, sông và hồ.', '**Also called:** Rivers and Lakes.'],
        ['**Ví dụ của SF Encyclopedia:** The Longest Journey (1999), Xenogears (1998). Trang này cho rằng cụm từ có vẻ bắt nguồn từ nhà thiết kế Jane Jensen.', '**SF Encyclopedia’s examples:** The Longest Journey (1999), Xenogears (1998). It says the phrase appears to come from designer Jane Jensen.'],
        ['**Được:** đơn giản, và người chơi tự do trong từng hạt. **Mất:** một số người thấy bị gò bó, vì chỉ được tự do giữa các sự kiện chính.', '**Gain:** simple, with freedom inside each pearl. **Cost:** some players feel confined, being free only between key events.'],
        ['**Khác ba hồi:** ba hồi nói truyện có những phần gì, chuỗi ngọc trai nói truyện và phần chơi xếp xen nhau ra sao. Dùng chung được.', '**Versus three acts:** acts say what parts a story has; pearls say how story and play alternate. They combine.'],
      ] },
    ] },
    { q: ['Bắt đầu viết truyện game thì xác định mục chính nào trước, mục phụ nào để sau?', 'Starting a game story: what is essential first, and what can wait?'], b: [
      { k: 'p', t: ['**Cách chia chính và phụ này là gợi ý của bài, không có nguồn.** Chỗ nào lấy từ nguồn thì có ghi tên.', '**This split is this lesson’s own suggestion, with no source.** Parts taken from a source name it.'] },
      { k: 'p', t: ['**Sáu mục chính, làm theo thứ tự:**', '**Six essentials, in order:**'] },
      { k: 'list', num: true, items: [
        ['**Cảm xúc (aesthetics):** người chơi thấy gì khi chơi? Xem 8 loại trong MDA.', '**Aesthetics:** what should players feel? See MDA’s eight.'],
        ['**Nhân vật chính và điều họ muốn (want):** ai, muốn gì?', '**Protagonist and want:** who, and what do they want?'],
        ['**Xung đột và cái giá (conflict, stakes):** điều gì cản họ, thất bại thì mất gì?', '**Conflict and stakes:** what stops them, and what is lost on failure?'],
        ['**Kết thúc (ending):** cuối cùng ra sao? Emma Coats khuyên nghĩ ra kết trước khi nghĩ đoạn giữa.', '**Ending:** how does it end? Emma Coats advises finding the ending before the middle.'],
        ['**Bối cảnh (setting):** ở đâu, khi nào, có gì khác thường?', '**Setting:** where, when, and what is unusual?'],
        ['**Luật chính (core mechanic):** người chơi làm việc gì nhiều nhất?', '**Core mechanic:** what do players do most?'],
      ] },
      { k: 'p', t: ['Điền sáu dòng này, mỗi dòng một câu, chưa hay cũng được. Xong thì gom lại thành Story Spine tám dòng, đó là bản nháp đầu tiên.', 'Fill in these six lines, one sentence each, rough is fine. Then turn them into an eight-line Story Spine: your first draft.'] },
      { k: 'doc', doc: { n: 'khung-bat-dau', l: [
        ['1. Tôi muốn người chơi cảm thấy ___.', '1. I want players to feel ___.'],
        ['2. Nhân vật chính là ___, họ muốn ___.', '2. The protagonist is ___, who wants ___.'],
        ['3. Nhưng ___ cản họ. Nếu thất bại, họ mất ___.', '3. But ___ stops them. If they fail, they lose ___.'],
        ['4. Cuối cùng, ___.', '4. In the end, ___.'],
        ['5. Chuyện xảy ra ở ___, nơi mà ___.', '5. It happens in ___, where ___.'],
        ['6. Phần lớn thời gian, người chơi sẽ ___.', '6. Most of the time, players will ___.'],
      ] } },
      { k: 'p', t: ['**Mục phụ, làm sau khi có bản nháp:**', '**Secondary, after the draft:**'] },
      { k: 'list', items: [
        ['**Làm ngay sau đó:** chủ đề; điều nhân vật cần và điểm yếu; khung ba hồi hoặc Kishōtenketsu; cách xếp truyện với phần chơi, như chuỗi ngọc trai; nhân vật phụ.', '**Next:** theme; need and flaw; a frame such as three acts or Kishōtenketsu; how story and play alternate, such as a string of pearls; supporting cast.'],
        ['**Chỉ thêm khi cần:** gài và trả, cú lật, manh mối giả, mở đầu giữa chừng; nhánh, cờ trạng thái, nhiều kết; lịch sử và phe phái; ẩn ý, câu buột miệng, bảng thoại.', '**Only when needed:** setup and payoff, twists, red herrings, in medias res; branches, flags, multiple endings; lore and factions; subtext, barks, dialogue sheets.'],
      ] },
    ] },
    { q: ['Phải chọn gì để cảm xúc, luật chơi và cốt truyện khớp với nhau?', 'What should I pick so feeling, rules and plot match?'], b: [
      { k: 'p', t: ['**Gợi ý do bài tự tổng hợp, không có nguồn.** Chọn theo thứ tự, cái sau phục vụ cái trước: **cảm xúc chính → chủ đề → luật chơi → khung truyện → kỹ thuật kể**. Lấy một cảm xúc chính, một hoặc hai cảm xúc phụ. Bảng dưới để bắt đầu, không phải công thức:', '**This lesson’s own suggestion, no source.** Go in order, each step serving the one before: **main feeling → theme → rules → plot frame → techniques**. One main feeling, one or two minor ones. The table is a starting point, not a formula:'] },
      { k: 'bang', head: [['Cảm xúc', 'Feeling'], ['Luật nên có', 'Rules'], ['Khung truyện', 'Frame'], ['Kỹ thuật kể', 'Techniques']], rows: [
        [['Sợ', 'Fear'], ['Thiếu đồ, tầm nhìn hẹp', 'Scarcity, narrow view'], ['Ba hồi', 'Three acts'], ['Cài và trả, kể qua đồ vật', 'Setup and payoff, props']],
        [['Khám phá', 'Discovery'], ['Đi tự do, hiểu biết là chìa khóa', 'Free roaming, knowledge as the key'], ['Truyện cài sẵn, không thứ tự', 'Embedded, any order'], ['Lore ẩn, điểm mốc', 'Hidden lore, landmarks']],
        [['Thử thách', 'Challenge'], ['Chết nhanh, thử lại nhanh', 'Quick death, quick retry'], ['Truyện gọn, một mục tiêu', 'Lean, one goal'], ['Bark, đoạn nghỉ ngắn', 'Barks, short rests']],
        [['Ấm áp', 'Warmth'], ['Không phạt nặng, tặng quà, chăm sóc', 'Gentle, gifts, care'], 'Kishōtenketsu', ['Ẩn ý, nhân vật có đời riêng', 'Subtext, NPCs with lives']],
        [['Day dứt', 'Guilt'], ['Chọn bên nào cũng mất', 'Every option costs'], ['Tách rồi tụ', 'Branch and bottleneck'], ['Cờ nhớ, hậu quả đến muộn', 'Flags, late consequences']],
        [['Gắn bó', 'Bonding'], ['Phải phối hợp mới qua', 'Cooperation required'], ['Ba hồi, hai nhân vật chính', 'Three acts, two leads'], ['Nhân vật tương phản, thoại khi đang chơi', 'Foils, talk during play']],
      ] },
      { k: 'p', t: ['**Câu kiểm tra.** Điền vào, chỗ nào gượng là chỗ lệch: “Người chơi thấy ___, vì luật buộc họ ___, và câu chuyện cho họ biết điều đó nghĩa là ___.”', '**The test.** Fill it in; wherever it feels forced is the mismatch: “Players feel ___ because the rules make them ___, and the story tells them it means ___.”'] },
      { k: 'p', t: ['Papers, Please: người chơi thấy **day dứt**, vì luật buộc họ **từ chối người khác để nuôi nhà mình**, và câu chuyện cho họ biết **chế độ hà khắc sống nhờ những người bình thường làm đúng việc**.', 'Papers, Please: players feel **guilt**, because the rules make them **turn others away to feed their own**, and the story says **a harsh regime runs on ordinary people doing their job**.'] },
    ] },
    { q: ['Những thứ nào hay chọi nhau?', 'Which things usually clash?'], b: [
      { k: 'list', items: [
        ['Sợ và nhiều đạn: có sức mạnh thì hết sợ.', 'Fear and plenty of ammo: power ends fear.'],
        ['Truyện gấp gáp và thế giới đầy việc phụ: “thế giới sắp diệt vong” mà vẫn đi câu cá.', 'An urgent plot and a world of errands: “the world is ending”, yet you go fishing.'],
        ['Cảnh buồn và phần thưởng nổ pháo hoa.', 'A sad scene and a firework reward.'],
        ['Khám phá và bản đồ đánh dấu sẵn mọi thứ.', 'Discovery and a map with everything marked.'],
      ] },
      { k: 'p', t: ['Gặp cặp như vậy thì bỏ một bên, hoặc tách chúng ra theo thời điểm.', 'When you find such a pair, drop one side or separate them in time.'] },
    ] },
  ],
  notes: [
    { h: ['Bắt đầu từ cảm xúc còn lại', 'Start from what stays'], tag: ['Thông điệp', 'Message'], p: ['Viết một dòng: người chơi mang theo điều gì sau khi tắt máy? Cảnh nào không phục vụ dòng đó thì cắt.', 'Write one line: what stays after the screen goes dark? Cut scenes that do not serve it.'] },
    { h: ['Nhánh tụ lại, biến ghi nhớ', 'Rejoin branches, store variables'], tag: ['Cấu trúc', 'Structure'], p: ['Đừng tách hẳn mọi nhánh. Cho chúng gặp lại ở cảnh chính và nhớ lựa chọn bằng biến.', 'Do not split every branch for good. Rejoin at key scenes and remember choices in variables.'] },
    { h: ['Kể qua môi trường', 'Environmental storytelling'], tag: ['Kỹ thuật', 'Technique'], p: ['Để đồ vật nói thay lời thoại. Điều người chơi tự suy ra thì họ tin hơn.', 'Let objects speak. Players believe what they work out themselves.'] },
    { h: ['Ludonarrative', 'Ludonarrative'], tag: ['Thuật ngữ', 'Term'], p: ['Quan hệ giữa lời kể và lối chơi. Hai thứ ngược nhau thì người chơi thấy lệch.', 'How story and play relate. When they clash, players feel the mismatch.'], tip: ['Hỏi: nếu tắt hết thoại, cơ chế còn kể đúng chuyện đó không?', 'Ask: with all dialogue off, do the mechanics still tell the same story?'] },
    { h: ['Tụ lại nhưng còn nhớ', 'Merge but remember'], tag: ['Kỹ thuật', 'Technique'], p: ['Cho các nhánh gặp lại ở một cảnh, dùng biến để cảnh đó đổi một vài chi tiết.', 'Let branches meet in one scene and use a variable to change a few details.'] },
  ],
  ex: [
    { t: 'mc', q: ['Truyện nói nhân vật yêu hòa bình, còn nhiệm vụ nào cũng bắt đánh giết. Lỗi này gọi là gì?', 'The hero loves peace but every quest is killing. What is this called?'], o: [['Ludonarrative dissonance', 'Ludonarrative dissonance'], ['Coyote time', 'Coyote time'], ['Lạm phát', 'Inflation'], ['Near miss', 'Near miss']], a: 0, e: ['Lời kể và lối chơi kéo về hai hướng khác nhau.', 'Story and play pull in different directions.'] },
    { t: 'mc', q: ['Đâu là kể chuyện qua môi trường?', 'Which one is environmental storytelling?'], o: [['Hai cái ly trên bàn, một cái phủ bụi', 'Two cups on a desk, one covered in dust'], ['Người dẫn chuyện đọc tiểu sử', 'A narrator reading a biography'], ['Màn hình chờ có mẹo chơi', 'A loading screen tip'], ['Danh sách tên đội làm game', 'The credits']], a: 0, e: ['Đồ vật gợi ra chuyện mà không cần lời.', 'Objects hint at a story without words.'] },
    { t: 'mc', q: ['5 lựa chọn liên tiếp, mỗi lựa chọn 2 hướng, tách hẳn nhau. Phải viết bao nhiêu kết cục?', '5 choices in a row, 2 options each, fully separate. How many endings?'], o: [['32', '32'], ['10', '10'], ['7', '7'], ['25', '25']], a: 0, e: ['2 nhân với chính nó 5 lần là 32. Vì vậy hãy cho các nhánh tụ lại.', '2 multiplied by itself 5 times is 32. That is why branches should rejoin.'] },
    { t: 'fill', q: ['Hoàn thành mẫu lựa chọn có hậu quả:', 'Complete the choice-with-consequence pattern:'], doc: { n: 'canh-3.ink', l: [['Chia hết bánh → lòng tin +1, lương thực -1', 'Share the bread → trust +1, food -1'], ['Cất bánh đi → lương thực +1, ___', 'Hide the bread → food +1, ___']] }, o: [['lòng tin -1', 'trust -1'], ['không đổi gì cả', 'nothing changes'], ['thắng game', 'win the game'], ['đổi nhạc nền', 'change music']], a: 0, e: ['Mỗi lựa chọn được một thứ và mất một thứ thì mới đáng nghĩ.', 'A choice is worth thinking about when it gains one thing and costs another.'] },
    { t: 'order', q: ['Sắp xếp cách đưa câu chuyện vào lối chơi:', 'Order the steps for building story into play:'], items: [['Viết thông điệp thành một dòng', 'Write the message in one line'], ['Chọn cấu trúc: tuyến tính, nhánh hay mở', 'Pick a structure: linear, branching or open'], ['Tìm cơ chế thể hiện thông điệp', 'Find mechanics that express it'], ['Thêm chi tiết môi trường và thoại', 'Add environment details and dialogue'], ['Cho người chơi thử và hỏi họ nhớ gì', 'Playtest and ask what they remember']], e: ['Thoại đi sau cơ chế, để lời không phải gánh hết câu chuyện.', 'Dialogue comes after mechanics so words need not carry everything.'] },
    { t: 'mc', q: ['Trong Ink, dòng bắt đầu bằng `+` là gì?', 'In Ink, what does a line starting with `+` mean?'], o: [['Một lựa chọn của người chơi', 'A player choice'], ['Phép cộng', 'Addition'], ['Ghi chú', 'A comment'], ['Kết thúc truyện', 'The end']], a: 0, e: ['`+` là lựa chọn dùng lại được, `*` là lựa chọn chỉ chọn một lần.', '`+` is a repeatable choice; `*` can be chosen once.'] },
    { t: 'mc', q: ['Vì sao cho hai nhánh tụ lại một cảnh?', 'Why let two branches meet?'], o: [['Để lừa người chơi', 'To trick players'], ['Giữ khối lượng viết trong tầm tay mà lựa chọn vẫn có dấu vết', 'It keeps writing manageable while choices still leave a mark'], ['Vì công cụ bắt buộc', 'The tool requires it'], ['Để truyện ngắn hơn', 'To shorten the story']], a: 1, e: ['Nhánh tách hẳn thì khối lượng tăng gấp đôi sau mỗi lựa chọn.', 'Fully split branches double the work at every choice.'] },
    { t: 'mc', q: ['Câu nào cho thấy nhân vật buồn mà không nói ra?', 'Which line shows sadness without stating it?'], o: [['Bà rất buồn', 'She is very sad'], ['“Tôi buồn quá”', '“I am so sad”'], ['Bà vẫn dọn hai cái bát mỗi bữa', 'She still sets two bowls at every meal'], ['Bà buồn vì ở một mình', 'She is sad because she lives alone']], a: 2, e: ['Hành động để người chơi tự hiểu sẽ ở lại lâu hơn.', 'An action the player interprets stays longer.'] },
    { t: 'mc', q: ['Có 3 lựa chọn, mỗi lựa chọn 2 hướng, tách hẳn. Có bao nhiêu kết cục?', '3 fully split choices of 2 options give how many endings?'], o: ['6', '5', '9', '8'], a: 3, e: ['Mỗi lựa chọn nhân đôi: 2 × 2 × 2 = 8.', 'Each choice doubles it: 2 × 2 × 2 = 8.'] },
    { t: 'fill', q: ['Điền để cảnh sau nhớ lựa chọn cũ:', 'Make the later scene remember:'], doc: { n: 'nho.ink', l: [['+ [Kể thật]', '+ [Tell the truth]'], '~ ___'] }, o: ['tin_nhau = tin_nhau + 1', '-> END', ['VAR ten = "Hòa"', 'VAR name = "Hoa"'], ['=== het ===', '=== end ===']], a: 0, e: ['Dấu `~` đổi giá trị biến, cảnh sau đọc biến đó.', '`~` changes a variable that a later scene reads.'] },
    { t: 'mc', q: ['Lựa chọn của người chơi không dẫn tới khác biệt nào. Họ sẽ cảm thấy gì khi nhận ra?', 'A choice leads to no difference at all. When players notice they feel…'], o: [['Vui hơn', 'Happier'], ['Bị lừa, và đọc lướt các lựa chọn sau', 'Cheated, and skim later choices'], ['Không quan tâm', 'Nothing'], ['Muốn mua thêm', 'Keen to buy']], a: 1, e: ['Chỉ một câu thoại nhắc lại cũng đủ cho thấy game có nhớ.', 'Even one line referring back proves the game remembers.'] },
  ],
};
export default unit;
