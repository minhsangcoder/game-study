// Bài giảng: Bối cảnh và thế giới game.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['“Mình đang ở đâu?”', '“Where am I?”'] },
  { k: 'p', t: ['Bạn mở một game mới. Tuyết phủ kín, ở giữa có một cái lò khổng lồ, một nhóm nhỏ người sống sót đứng quanh đó. Chưa ai nói gì, bạn đã biết ba điều: trời rất lạnh, cái lò là tất cả, và số người này không nhiều. Đó là tình thế mở đầu của **Frostpunk** (2018).', 'You open a new game. Snow everywhere, a giant furnace in the middle, a small group of survivors around it. Nobody has spoken, yet you know three things: it is freezing, the furnace is everything, and there are not many of you. That is the opening situation of **Frostpunk** (2018).'] },
  { k: 'p', t: ['Don Carson, người từng thiết kế công viên giải trí, viết năm 2000 rằng người chơi phải trả lời được câu “Mình đang ở đâu?” trong khoảng **15 giây** đầu. Nếu không, họ dò đường thay vì sống trong thế giới của bạn.', 'Don Carson, a former theme park designer, wrote in 2000 that players should be able to answer “Where am I?” within about the first **15 seconds**. Otherwise they are finding their feet, not living in your world.'] },

  { k: 'h', t: ['Bốn chữ hay bị trộn lẫn', 'Four words people mix up'] },
  { k: 'bang', head: [['Chữ', 'Word'], ['Trả lời câu hỏi', 'Answers'], ['Trong Hollow Knight (2017)', 'In Hollow Knight (2017)']], rows: [
    [['**Bối cảnh** (setting)', '**Setting**'], ['Ở đâu, lúc nào?', 'Where and when?'], ['Một vương quốc côn trùng dưới lòng đất, sau khi đã sụp đổ', 'An underground insect kingdom after its fall']],
    [['**Thế giới** (world)', '**World**'], ['Ở đây mọi thứ vận hành ra sao?', 'How do things work here?'], ['Một bệnh dịch làm cư dân mất trí, bạn đi được tới đâu tùy vào khả năng đang có', 'An infection takes minds; how far you go depends on your abilities']],
    [['**Lore**', '**Lore**'], ['Trước khi mình tới đã có chuyện gì?', 'What happened before I came?'], ['Nhà vua đã làm gì để chặn bệnh dịch', 'What the king did to stop the infection']],
    [['**Cốt truyện** (plot)', '**Plot**'], ['Lúc này đang xảy ra gì?', 'What is happening now?'], ['Bạn đi xuống sâu dần và quyết định số phận của nó', 'You descend and decide how it ends']],
  ] },
  { k: 'p', t: ['**Worldbuilding** là việc dựng ba dòng đầu. Lưu ý: lore nhiều không cứu được một cốt truyện yếu. Người chơi quan tâm tới chuyện đang xảy ra trước, rồi mới tò mò về chuyện đã qua.', '**Worldbuilding** is the work of building the first three rows. Note that lots of lore cannot save a weak plot. Players care about what is happening first, and only then about the past.'] },

  { k: 'h', t: ['Bối cảnh tốt làm được bốn việc', 'A good setting does four jobs'] },
  { k: 'bang', head: [['Việc', 'Job'], ['Câu tự hỏi', 'Ask yourself'], ['Game thật', 'Real game']], rows: [
    [['Sinh ra xung đột', 'Creates conflict'], ['Nơi này thiếu thứ gì ai cũng cần?', 'What does everyone here lack?'], ['Frostpunk: than. Hết than là chết cóng', 'Frostpunk: coal. No coal, everyone freezes']],
    [['Đặt giới hạn', 'Sets limits'], ['Ở đây không làm được việc gì?', 'What can you not do here?'], ['Papers, Please: bạn chỉ có một ô cửa và một con dấu', 'Papers, Please: all you have is a window and a stamp']],
    [['Mang chủ đề', 'Carries the theme'], ['Nơi này là hình ảnh của ý tưởng nào?', 'What idea does this place embody?'], ['BioShock: thành phố dưới đáy biển của người tin rằng không ai nợ ai điều gì', 'BioShock: an undersea city by a man who believed nobody owes anyone anything']],
    [['Giải thích lối chơi', 'Justifies the play'], ['Vì sao luật chơi lại như vậy?', 'Why are the rules like this?'], ['Hades: ở địa ngục thì chết rồi về nhà là chuyện thường', 'Hades: in the Underworld, dying and going home is normal']],
  ] },
  { k: 'p', t: ['Thử bỏ bối cảnh đi, thay bằng một nơi khác. Nếu game vẫn y nguyên thì bối cảnh của bạn đang là **tấm phông**, chưa phải thế giới.', 'Try swapping your setting for another. If the game stays the same, your setting is a **backdrop**, not yet a world.'] },
  { k: 'hoi', q: ['Game đua xe của bạn đặt trên sao Hỏa, nhưng xe chạy y như trên đường nhựa. Sửa thế nào để bối cảnh có việc làm?', 'Your racing game is on Mars, yet cars handle like on tarmac. How do you give the setting a job?'], o: [['Vẽ thêm đá đỏ', 'Add more red rocks'], ['Viết 10 trang lịch sử sao Hỏa', 'Write 10 pages of Martian history'], ['Trọng lực thấp: xe bay xa sau mỗi cú nhảy và khó phanh', 'Low gravity: cars fly far off jumps and brake badly']], a: 2, e: ['Bối cảnh bây giờ đổi cách chơi. Hai cách kia chỉ đổi hình và chữ.', 'Now the setting changes how you play. The other two only change pictures and text.'] },

  { k: 'h', t: ['Giới hạn thú vị hơn sức mạnh', 'Limits beat powers'] },
  { k: 'p', t: ['Nhà văn Brandon Sanderson có một “định luật” về phép thuật: **giới hạn > sức mạnh**. Điều nhân vật không làm được, điểm yếu của phép, và cái giá phải trả tạo ra nhiều chuyện hơn điều họ làm được. Luật này hợp với mọi hệ thống trong game.', 'Novelist Brandon Sanderson has a “law” of magic: **limitations > powers**. What characters cannot do, a power’s weaknesses and its costs create more story than what they can do. It fits any game system.'] },
  { k: 'so', badH: ['Chỉ có sức mạnh', 'Power only'], goodH: ['Có giới hạn và giá', 'Limits and a price'], bad: ['Bác sĩ của làng chữa được mọi bệnh bằng phép.', 'The village healer cures anything by magic.'], good: ['Bác sĩ chữa được mọi bệnh, nhưng mỗi lần chữa thì quên một khuôn mặt. Hôm qua, bà hỏi con trai mình là ai.', 'The healer cures anything, but forgets one face each time. Yesterday she asked her son who he was.'] },
  { k: 'p', t: ['Bản sau sinh ra câu hỏi ngay: ai được chữa trước? Bà có nên dừng? Con trai bà muốn gì? Trong Frostpunk cũng vậy. Luật **ca làm 24 giờ** giúp làm ra nhiều hơn ngay lúc cần, đổi lại người dân bất mãn.', 'The second raises questions at once: who gets healed first? Should she stop? What does her son want? Frostpunk works the same way. The **24-hour shift** boosts output when you need it, at the cost of discontent.'] },

  { k: 'h', t: ['Xây từ trên xuống hay từ dưới lên', 'Top-down or bottom-up'] },
  { k: 'bang', head: [['', ''], ['Từ trên xuống', 'Top-down'], ['Từ dưới lên', 'Bottom-up']], rows: [
    [['Bắt đầu từ', 'Start from'], ['Bản đồ, lịch sử, thần linh', 'Map, history, gods'], ['Một căn phòng, một người, một việc', 'One room, one person, one job']],
    [['Được', 'Gain'], ['Mọi thứ khớp nhau', 'Everything fits together'], ['Dùng được ngay, đỡ viết thừa', 'Useful at once, little waste']],
    [['Mất', 'Cost'], ['Rất nhiều việc trước khi chơi được gì', 'Lots of work before anything plays'], ['Dễ mâu thuẫn khi mở rộng', 'Prone to contradictions as it grows']],
    [['Hợp với', 'Suits'], ['Game nhập vai lớn, nhiều người viết', 'Big RPGs, many writers'], ['Đội nhỏ, game đầu tay', 'Small teams, a first game']],
  ] },
  { k: 'nho', t: ['Cách đi giữa cho đội nhỏ: viết **một trang** luật chung của thế giới, rồi dựng từ dưới lên. Mỗi lần thêm gì thì mở trang đó ra soát.', 'A middle path for small teams: write **one page** of world rules, then build bottom-up, checking each addition against that page.'] },

  { k: 'h', t: ['Hình dạng của không gian', 'Shapes of space'] },
  { k: 'p', t: ['Bản đồ quyết định người chơi gặp câu chuyện theo thứ tự nào. Chọn hình dạng là chọn cách kể.', 'The map decides the order in which players meet your story. Choosing a shape means choosing how to tell it.'] },
  { k: 'bang', head: [['Hình dạng', 'Shape'], ['Game', 'Game'], ['Kể chuyện kiểu gì', 'How it tells']], rows: [
    [['Đường thẳng', 'Linear'], 'Portal', ['Bạn kiểm soát từng nhịp', 'You control every beat']],
    [['Trạm trung tâm (hub)', 'Hub'], 'Hades', ['Về nhà là gặp người, nghe chuyện mới', 'Coming home means people and news']],
    [['Mở dần (Metroidvania)', 'Metroidvania'], 'Hollow Knight', ['Có khả năng mới thì chỗ cũ có nghĩa mới', 'A new ability gives old places new meaning']],
    [['Móc nối vào nhau', 'Interlocked'], 'Dark Souls', ['Các vùng nối nhau bằng lối tắt mở được, nên đi mãi lại gặp chỗ quen', 'Regions linked by unlockable shortcuts, so you keep arriving somewhere familiar']],
    [['Thế giới mở', 'Open world'], 'Breath of the Wild', ['Truyện chia mảnh, tìm theo thứ tự nào cũng hiểu', 'Pieces that make sense in any order']],
    [['Tự sinh', 'Procedural'], 'RimWorld', ['Người chơi tự có chuyện của mình', 'Players get their own story']],
  ] },
  { k: 'vd', h: ['Breath of the Wild giữ truyện trong thế giới mở thế nào', 'How Breath of the Wild keeps a story in an open world'], t: [
    ['Mục tiêu cuối hiện ra **ngay từ đầu**: lâu đài thấy được từ vùng xuất phát và từ nhiều chỗ cao. Miyamoto nói người chơi tới được đoạn cuối dù có làm hết các việc hay không.', 'The final goal is visible **from the start**: a castle seen from the starting plateau and many high places. Miyamoto said players can reach the end whether or not they do everything.'],
    ['Chuyện quá khứ nằm trong các **ký ức**, tìm theo thứ tự nào cũng được, bỏ qua cũng được. Mỗi ký ức tự đứng được một mình.', 'The past sits in **memories** you may find in any order or skip. Each stands alone.'],
    ['Luật của thế giới nhất quán: gỗ thì cháy, kim loại thì hút sét. Nên người chơi dám thử, và chuyện của chính họ sinh ra từ đó.', 'The world’s rules are consistent: wood burns, metal attracts lightning. So players experiment, and their own stories come from that.'],
  ] },

  { k: 'h', t: ['Đưa lore ra mà không bắt đọc', 'Sharing lore without homework'] },
  { k: 'p', t: ['Chia thứ bạn biết thành ba lớp. Người vội chỉ cần lớp 1. Người mê sẽ tự đào lớp 3.', 'Split what you know into three layers. Hurried players need only layer 1. Fans will dig for layer 3.'] },
  { k: 'list', num: true, items: [
    ['**Phải biết để chơi:** nói qua lối chơi và một hai câu thoại. “Hết than thì lò tắt.”', '**Needed to play:** told through play and a line or two. “No coal, no furnace.”'],
    ['**Nhìn quanh là thấy:** áp phích, quần áo, đồ ăn, cách người ta chào nhau.', '**Seen by looking:** posters, clothes, food, greetings.'],
    ['**Dành cho người tò mò:** mô tả vật phẩm, thư từ. Dark Souls đặt phần lớn chuyện cũ ở đây.', '**For the curious:** item descriptions, letters. Dark Souls puts most of its past here.'],
  ] },

  { k: 'them', b: [
    { k: 'h', t: ['Bảy bước dựng thế giới cho một game nhỏ', 'Seven steps to a world for a small game'] },
    { k: 'p', t: ['Bảy bước này là gợi ý do bài tự tổng hợp, không lấy từ một nguồn nào.', 'These seven steps are this lesson’s own suggestion, not from a single source.'] },
    { k: 'list', num: true, items: [
      ['**Một điều khác thường.** Thế giới này khác thế giới thật ở đúng một điểm nào?', '**One strange thing.** In which single way does this world differ from ours?'],
      ['**Hệ quả hằng ngày.** Vì điều đó, người ta ăn gì, ngủ đâu, sợ gì?', '**Daily consequences.** Because of it, what do people eat, where do they sleep, what do they fear?'],
      ['**Thứ khan hiếm.** Ai cũng cần mà không đủ. Xung đột nằm ở đây.', '**The scarce thing.** Needed by all, never enough. Conflict lives here.'],
      ['**Ai có, ai không.** Hai nhóm nhìn cùng một việc theo hai cách, và cả hai đều có lý.', '**Haves and have-nots.** Two groups see one thing two ways, both with a point.'],
      ['**Vết sẹo.** Một việc đã xảy ra mà ai cũng còn mang dấu vết.', '**The scar.** One past event that still marks everybody.'],
      ['**Luật và giá.** Ba điều không ai làm được, và giá của việc phạm luật.', '**Rules and prices.** Three things nobody can do, and the price of breaking them.'],
      ['**Đưa vào lối chơi.** Mỗi điều ở trên phải chạm tới ít nhất một việc người chơi làm. Không chạm thì bỏ.', '**Put it into play.** Each point must touch something the player does. If not, cut it.'],
    ] },
    { k: 'bang', head: [['Bước', 'Step'], ['Đọc Frostpunk theo bảy bước', 'Frostpunk in seven steps']], rows: [
      ['1', ['Năm 1886, một mùa đông núi lửa không dứt', '1886, a volcanic winter without end']],
      ['2', ['Sống quanh một cái lò, mùa màng đã mất', 'Life around a furnace, with no harvests']],
      ['3', ['Than và hơi ấm', 'Coal and heat']],
      ['4', ['Hai hướng để giữ lòng dân: Trật tự hoặc Đức tin, đẩy xa thì cả hai đều thành độc đoán', 'Two ways to hold people together, Order or Faith, both of which can turn totalitarian']],
      ['5', ['Winterhome, thành phố phải bỏ đi vì lò hỏng', 'Winterhome, a city abandoned when its generator failed']],
      ['6', ['Mỗi đạo luật cứu người hôm nay và lấy đi thứ gì đó', 'Every law saves people today and takes something away']],
      ['7', ['Bạn là người ký các đạo luật ấy', 'You are the one signing them']],
    ] },
    { k: 'h', t: ['Đào sâu trước khi thêm mới', 'Go deeper before you add'] },
    { k: 'p', t: ['Định luật thứ ba của Sanderson: **mở rộng thứ bạn đã có trước khi thêm thứ mới**. Thêm một vương quốc thứ năm rất dễ, và thường làm bốn vương quốc kia nhạt đi. Ba cách đào sâu:', 'Sanderson’s third law: **expand what you already have before you add something new**. A fifth kingdom is easy to add and usually makes the other four thinner. Three ways to go deeper:'] },
    { k: 'list', items: [
      ['**Suy tiếp:** nếu có phép chữa bệnh thì nghề bác sĩ còn không? Giá thuốc ra sao?', '**Extrapolate:** if healing magic exists, are there still doctors? What does medicine cost?'],
      ['**Nối lại:** hai phe ghét nhau nhưng cùng phải mua muối ở một chỗ.', '**Interconnect:** two factions hate each other yet must buy salt from the same place.'],
      ['**Gộp:** ba vị thần có vai trò gần giống nhau thì gộp làm một.', '**Streamline:** three gods with similar roles become one.'],
    ] },
    { k: 'h', t: ['Chừa chỗ trống có chủ ý', 'Leaving gaps on purpose'] },
    { k: 'p', t: ['Hidetaka Miyazaki, người làm Dark Souls, kể rằng hồi nhỏ ông mượn sách khó ở thư viện, đoạn nào không hiểu thì nhìn tranh minh họa rồi tự nghĩ ra phần thiếu. Game của ông cũng để người chơi làm việc đó.', 'Hidetaka Miyazaki, who made Dark Souls, has said that as a child he borrowed library books too hard for him and used the illustrations to imagine what he could not read. His games let players do the same.'] },
    { k: 'p', t: ['Khoảng trống khác với lỗ hổng: **bạn biết câu trả lời**, chỉ là không nói ra. Ghi câu trả lời vào tài liệu nội bộ, để các manh mối không đá nhau.', 'A gap is not a hole: **you know the answer** and choose not to tell. Write it in an internal document so clues never contradict.'] },
    { k: 'h', t: ['Soát thế giới trong 10 phút', 'A 10-minute world check'] },
    { k: 'list', items: [
      ['Vì sao chuyện này xảy ra **bây giờ**, không phải 10 năm trước?', 'Why is this happening **now** and not ten years ago?'],
      ['Người bình thường ở đây kiếm ăn bằng gì? Người chơi có thấy không?', 'How do ordinary people earn a living, and does the player see it?'],
      ['Nếu có phép hoặc công nghệ lạ, sao người ta chưa dùng nó để giải quyết luôn vấn đề chính?', 'If there is magic or strange technology, why has nobody used it to solve the main problem?'],
      ['Có luật nào bạn tự phá vì tiện cho cốt truyện không? Carson nhấn mạnh: đừng phá luật của chính mình.', 'Did you break a rule because the plot needed it? Carson insists: never break your own rules.'],
      ['Chỗ nào người chơi thấy **quen**? Thế giới càng lạ càng cần một điểm quen để bám vào.', 'What feels **familiar**? The stranger the world, the more players need an anchor.'],
      ['Bao nhiêu phần trăm lore của bạn chưa bao giờ chạm tới lối chơi?', 'How much of your lore never touches play?'],
    ] },
    { k: 'h', t: ['Giao diện cũng thuộc về thế giới', 'The interface belongs to the world too'] },
    { k: 'p', t: ['Trong **Dead Space** (2008), thanh máu nằm dọc sống lưng bộ đồ của Isaac, và mọi bảng chọn đều do bộ đồ chiếu ra. Người trong truyện cũng nhìn thấy chúng, nên giới làm game gọi là giao diện **diegetic**. Bù lại, thông tin kiểu này khó đọc nhanh hơn, vì vậy đừng áp dụng cho mọi con số.', 'In **Dead Space** (2008) the health meter runs down the spine of Isaac’s suit, and every menu is projected by the suit. People in the story can see them too, so the interface is called **diegetic**. The trade-off is that such information is slower to read, so do not use it for every number.'] },
    { k: 'hoi', q: ['Thế giới của bạn có phép dịch chuyển tức thời, nhưng cốt truyện là chuyến đi bộ ba tháng để đưa thư. Sửa gì trước?', 'Your world has teleportation, but the plot is a three-month walk to deliver a letter. What do you fix first?'], o: [['Đặt giới hạn: phép không mang theo được giấy có chữ viết', 'Add a limit: the spell cannot carry written paper'], ['Hy vọng không ai để ý', 'Hope nobody notices'], ['Thêm một loại phép nữa', 'Add another kind of magic']], a: 0, e: ['Một giới hạn vừa vá lỗ hổng, vừa làm bức thư quan trọng hơn: có người đã cố tình viết tay.', 'One limit closes the hole and makes the letter matter more: someone chose to write it by hand.'] },
  ] },
  { k: 'lam', h: ['Thực hành: một trang thế giới', 'Practice: a one-page world'], steps: [
    ['Viết một câu cho bối cảnh: ở đâu, lúc nào, thiếu thứ gì.', 'Write one sentence for the setting: where, when, and what is scarce.'],
    ['Viết ba luật của thế giới, mỗi luật kèm một cái giá.', 'Write three rules of the world, each with a price.'],
    ['Với mỗi luật, ghi một việc người chơi làm vì nó. Luật nào không có thì xóa.', 'For each rule, note something the player does because of it. Delete rules with none.'],
    ['Vẽ khung hình đầu tiên của game. Đưa cho một người xem 15 giây rồi hỏi: “Đây là đâu, ở đây người ta cần gì?”', 'Sketch the first frame. Show it for 15 seconds and ask “Where is this, and what do people here need?”'],
  ] },
];
export default lecture;
