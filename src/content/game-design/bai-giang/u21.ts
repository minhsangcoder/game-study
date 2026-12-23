// Bài giảng: Cấu trúc cốt truyện.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Vì sao kể lại thì chán?', 'Why does the retelling fall flat?'] },
  { k: 'p', t: ['Bạn kể cho bạn bè nghe cốt truyện game mình đang nghĩ: “Nhân vật đến làng, rồi gặp ông lão, rồi đi vào rừng, rồi đánh trùm.” Người nghe gật đầu, và hỏi chuyện khác. Vấn đề nằm ở chữ **rồi**: các sự kiện đứng cạnh nhau mà không cái nào gây ra cái nào.', 'You tell friends the plot you have in mind: “The hero reaches a village, then meets an old man, then enters a forest, then beats a boss.” They nod and change the subject. The problem is the word **then**: events sit side by side and none causes the next.'] },
  { k: 'p', t: ['Lỗi này đã được gọi tên từ hơn hai nghìn năm trước. Trong Thi học, Aristotle viết rằng một câu chuyện trọn vẹn phải có “mở đầu, đoạn giữa và kết thúc” (chương 7), và cốt truyện tệ nhất là loại **rời từng hồi**, các đoạn nối nhau mà không cần đến nhau (chương 9).', 'This flaw was named over two thousand years ago. In the Poetics, Aristotle writes that a whole “has a beginning, a middle, and an end” (chapter 7), and that of all plots “the epeisodic are the worst” (chapter 9): episodes follow each other without needing each other.'] },
  { k: 'so', badH: ['Nối bằng “rồi”', 'Joined by “then”'], goodH: ['Nối bằng “vì thế” và “nhưng”', 'Joined by “so” and “but”'], bad: ['Vy đến ngọn hải đăng, rồi sửa đèn, rồi gặp bão, rồi tìm thấy lá thư.', 'Vy arrives at the lighthouse, then fixes the lamp, then meets a storm, then finds a letter.'], good: ['Đèn hỏng **nên** Vy phải mở phòng kho của bà. **Nhưng** trong kho có lá thư nói đèn đã bị tắt cố ý. **Vì thế** Vy phải chọn: sửa đèn, hay tìm hiểu vì sao bà tắt nó.', 'The lamp breaks, **so** Vy must open her grandmother’s storeroom. **But** a letter inside says it was switched off on purpose. **So** Vy must choose: fix it, or find out why.'] },
  { k: 'p', t: ['Từ đây cả chương dùng chung một game ví dụ tự đặt ra: **Trạm đèn cuối vịnh**. Vy, 19 tuổi, ra trông ngọn hải đăng thay bà ngoại trong một mùa bão.', 'This whole chapter uses one made-up example game: **The Last Light in the Bay**. Vy, 19, looks after her grandmother’s lighthouse for one storm season.'] },

  { k: 'h', t: ['Khung một câu để bắt đầu', 'A one-sentence frame to start with'] },
  { k: 'p', t: ['Emma Coats, họa sĩ phân cảnh từng làm ở Pixar, chia sẻ 22 lời khuyên kể chuyện trên Twitter. Lời khuyên số 4 là một khung điền chỗ trống. Chữ “vì thế” xuất hiện hai lần, nên khung này tự ép bạn nối sự kiện bằng nguyên nhân:', 'Emma Coats, a former Pixar storyboard artist, shared 22 storytelling tips on Twitter. Number 4 is a fill-in frame. “Because of that” appears twice, so it forces you to link events by cause:'] },
  { k: 'doc', doc: { n: 'xuong-song.md', l: [
    ['Ngày xửa ngày xưa có: Vy, lớn lên cạnh ngọn hải đăng của bà.', 'Once upon a time there was: Vy, raised beside her grandmother’s lighthouse.'],
    ['Mỗi ngày: bà thắp đèn đúng 6 giờ tối.', 'Every day: Grandma lit the lamp at 6 pm sharp.'],
    ['Một ngày kia: bà nằm viện, đèn tắt, Vy ra trông thay.', 'One day: Grandma is in hospital, the lamp is dark, Vy steps in.'],
    ['Vì thế: Vy lục đồ của bà để tìm cách sửa đèn.', 'Because of that: Vy searches her things to repair it.'],
    ['Vì thế: Vy biết bà từng tắt đèn đúng một đêm, và có thuyền không về.', 'Because of that: Vy learns Grandma once switched it off for a night, and a boat never returned.'],
    ['Cho đến khi: bão lớn tới, Vy phải tự quyết định thắp hay tắt.', 'Until finally: the great storm comes and Vy must choose to light it or not.'],
  ] } },
  { k: 'nho', t: ['Lời khuyên số 7 của Coats: nghĩ ra **kết thúc trước** khi lo đoạn giữa. Biết đích rồi thì cảnh nào thừa sẽ lộ ra ngay.', 'Coats’s tip 7: find your **ending before** your middle. Once you know the destination, extra scenes stand out.'] },

  { k: 'h', t: ['Ba hồi: dễ dùng nhất', 'Three acts: the easiest to use'] },
  { k: 'bang', head: [['Hồi', 'Act'], ['Việc phải làm', 'Its job'], ['Trong game ví dụ', 'In the example']], rows: [
    [['1. Mở đầu', '1. Setup'], ['Cho biết ai, ở đâu, muốn gì. Kết bằng một việc không quay lại được', 'Show who, where and what they want. End with a point of no return'], ['Vy nhận chìa khóa. Đêm đầu tiên, đèn không lên', 'Vy gets the keys. On night one the lamp will not start']],
    [['2. Đối đầu', '2. Confrontation'], ['Mỗi cách giải quyết lại sinh ra rắc rối lớn hơn', 'Every fix creates a bigger problem'], ['Sửa được đèn thì tìm ra bí mật của bà', 'Fixing the lamp reveals Grandma’s secret']],
    [['3. Kết', '3. Resolution'], ['Lựa chọn khó nhất, rồi cho thấy điều đã thay đổi', 'The hardest choice, then what has changed'], ['Đêm bão, và buổi sáng sau đó', 'The night of the storm, and the morning after']],
  ] },
  { k: 'p', t: ['Khi đưa vào game, hồi 1 còn phải gánh thêm **phần dạy chơi**. Hãy để hai việc giúp nhau: Vy chưa biết vận hành đèn, người chơi cũng vậy, nên cả hai cùng học từ cuốn sổ tay của bà.', 'In a game, act 1 also carries **the tutorial**. Let them help each other: Vy does not know how the lamp works and neither does the player, so both learn from Grandma’s notebook.'] },

  { k: 'h', t: ['Bốn đoạn Kishōtenketsu: không cần kẻ thù', 'Kishōtenketsu: no villain needed'] },
  { k: 'p', t: ['Cấu trúc này có gốc từ thơ Trung Hoa và được dùng ở nhiều nơi tại Đông Á. Theo bài nghiên cứu của Gabriel Oh (tạp chí TEXT, 2025), thứ đẩy truyện đi là **diễn biến và điều được hé lộ**, còn xung đột có thể có nhưng không bắt buộc. Bài này cũng nhắc hai điều hay bị hiểu nhầm: đoạn ba không nhất thiết là cú lật truyện, và đừng coi đây là đại diện cho mọi truyện Nhật.', 'It comes from Chinese poetry and is used across East Asia. According to Gabriel Oh (TEXT journal, 2025), what drives it is **development and revelation**; conflict may appear but is not required. The article also corrects two myths: the third part is not necessarily a plot twist, and it does not stand for all Japanese stories.'] },
  { k: 'vd', h: ['Một nhiệm vụ phụ bốn đoạn', 'A side quest in four parts'], t: [
    ['**Ki, giới thiệu:** mỗi sáng có một rổ cá để trước cửa trạm đèn.', '**Ki, introduction:** every morning a basket of fish appears at the door.'],
    ['**Shō, phát triển:** Vy để lại lọ mứt đáp lễ. Hôm sau lọ được rửa sạch, trả lại kèm vỏ ốc.', '**Shō, development:** Vy leaves jam in return. Next day the jar comes back clean, with a seashell.'],
    ['**Ten, chuyển:** cảnh chuyển sang nhà bác Tư ở bên kia vịnh. Tường nhà bác treo đầy vỏ ốc, mỗi cái ghi một ngày đèn sáng.', '**Ten, turn:** we cut to old Tu’s house across the bay. His wall is full of shells, each marked with a night the lamp was lit.'],
    ['**Ketsu, kết:** Vy hiểu rổ cá là lời cảm ơn dành cho bà. Tối đó người chơi thắp đèn, và lần này biết ai đang nhìn.', '**Ketsu, conclusion:** Vy realises the fish are thanks meant for Grandma. That night the player lights the lamp, now knowing who is watching.'],
  ] },
  { k: 'p', t: ['Không ai chống lại ai, nhưng hành động thắp đèn đã mang nghĩa khác. Bạn cũng gặp bốn bước này ở bài Cân bằng và thiết kế màn, nơi Nintendo dùng nó để dạy cơ chế.', 'Nobody fights anybody, yet lighting the lamp now means something else. You also met these four steps in the balance and level design lesson, where Nintendo uses them to teach mechanics.'] },
  { k: 'hoi', q: ['Bạn làm game 15 phút về hai người hàng xóm trao nhau đồ ăn, không có ai xấu. Nên bắt đầu từ cấu trúc nào?', 'You are making a 15-minute game about two neighbours swapping food, with no bad guy. Which structure first?'], o: [['Hành trình anh hùng 12 chặng', 'The 12-stage hero’s journey'], ['Kishōtenketsu', 'Kishōtenketsu'], ['Không cần cấu trúc vì truyện ngắn', 'None, it is short']], a: 1, e: ['Truyện đi bằng điều được hé lộ, vừa với bốn đoạn. Mười hai chặng thì quá nhiều cho 15 phút và cần một thử thách lớn.', 'The story runs on revelation, which fits four parts. Twelve stages are too many for 15 minutes and expect a big ordeal.'] },

  { k: 'h', t: ['Hành trình anh hùng: hợp game nhập vai dài', 'The hero’s journey: good for long RPGs'] },
  { k: 'p', t: ['Christopher Vogler rút gọn nghiên cứu thần thoại của Joseph Campbell thành 12 chặng: rời nhà, qua thử thách, trở về với một điều quý giá cho mọi người. Nhưng chính Vogler cảnh báo rằng bám khuôn quá cứng sẽ cho ra một cấu trúc “gượng và không tự nhiên”. Các chặng có thể bỏ bớt, thêm vào hoặc đổi chỗ.', 'Christopher Vogler condensed Joseph Campbell’s study of myths into 12 stages: leave home, face trials, return with something of value. But Vogler himself warns that following it too rigidly “can lead to a stiff, unnatural structure”. Stages can be dropped, added or reordered.'] },
  { k: 'bang', head: [['Bạn đang làm', 'You are making'], ['Thử trước', 'Try first'], ['Vì sao', 'Why']], rows: [
    [['Game ngắn, đời thường', 'A short, everyday game'], ['Kishōtenketsu', 'Kishōtenketsu'], ['Không cần phản diện', 'No villain needed']],
    [['Game cốt truyện vài giờ', 'A story game of a few hours'], ['Ba hồi', 'Three acts'], ['Dễ kiểm tra chỗ chùng', 'Slack parts are easy to spot']],
    [['Nhập vai dài, nhiều vùng đất', 'A long RPG with many regions'], ['Hành trình anh hùng', 'Hero’s journey'], ['Mỗi vùng là một thử thách', 'Each region is a trial']],
    [['Game chơi lại nhiều lần', 'A game replayed many times'], ['Mảnh truyện rời, xem bài Lựa chọn và nhánh', 'Storylets, see the branching lesson'], ['Người chơi không đi theo một đường', 'Players do not follow one line']],
  ] },

  { k: 'them', b: [
    { k: 'h', t: ['Đủ 12 chặng, kèm việc người chơi làm', 'All 12 stages with player actions'] },
    { k: 'p', t: ['Tên chặng theo sách The Writer’s Journey của Vogler. Cột phải là ví dụ cho game Trạm đèn, để thấy mỗi chặng cần **một thao tác**, không chỉ một đoạn phim.', 'Stage names follow Vogler’s The Writer’s Journey. The right column applies them to the lighthouse game, to show that each stage needs **an action**, not just a cutscene.'] },
    { k: 'bang', head: [['Chặng', 'Stage'], ['Người chơi làm gì', 'What the player does']], rows: [
      [['1. Thế giới thường ngày', '1. Ordinary world'], ['Phụ bà gói bánh ở nhà', 'Help Grandma wrap cakes at home']],
      [['2. Tiếng gọi', '2. Call to adventure'], ['Nghe cuộc gọi từ bệnh viện', 'Take the call from the hospital']],
      [['3. Chối từ', '3. Refusal'], ['Được phép quay lưng, nhưng đèn tối trong cửa sổ', 'You may turn away, but the dark lamp shows in the window']],
      [['4. Gặp người dẫn đường', '4. Mentor'], ['Mở cuốn sổ tay của bà', 'Open Grandma’s notebook']],
      [['5. Qua ngưỡng', '5. First threshold'], ['Chèo thuyền ra đảo, không có chuyến về trong tuần', 'Row out; no boat back this week']],
      [['6. Thử thách, bạn, thù', '6. Tests, allies, enemies'], ['Học từng bộ phận của đèn, làm quen người trong vịnh', 'Learn each part of the lamp, meet the bay']],
      [['7. Tới gần hang sâu', '7. Approach'], ['Tìm chìa khóa tầng hầm', 'Find the cellar key']],
      [['8. Thử thách lớn nhất', '8. Ordeal'], ['Đọc nhật ký về đêm đèn tắt', 'Read the log of the dark night']],
      [['9. Phần thưởng', '9. Reward'], ['Có mảnh kính thay cho đèn', 'Gain the spare lens']],
      [['10. Đường về', '10. The road back'], ['Bão tới, việc dồn lại', 'The storm comes, tasks pile up']],
      [['11. Tái sinh', '11. Resurrection'], ['Một mình giữ đèn sáng suốt đêm', 'Keep the lamp alive alone, all night']],
      [['12. Trở về với điều quý giá', '12. Return with the elixir'], ['Kể cho bà nghe, và chọn kể đến đâu', 'Tell Grandma, choosing how much']],
    ] },
    { k: 'h', t: ['Bảng nhịp: truyện và lối chơi đi cùng nhau', 'A beat sheet: story and play side by side'] },
    { k: 'p', t: ['Người viết phim chỉ cần cột thứ hai. Người thiết kế game cần cả bốn cột. Ô trống ở cột “người chơi làm” nghĩa là đoạn đó người chơi đang ngồi xem. Thời lượng dưới đây là số minh họa.', 'A screenwriter needs only the second column. A game designer needs all four. An empty “player does” cell means the player is just watching. Durations are illustrative.'] },
    { k: 'bang', head: [['Phút', 'Min'], ['Sự kiện', 'Event'], ['Người chơi làm', 'Player does'], ['Độ căng 1–5', 'Tension 1–5']], rows: [
      ['0–8', ['Nhận trạm đèn', 'Takes over the station'], ['Đi lại, mở cửa, đọc sổ tay', 'Walk, open doors, read'], '1'],
      ['8–20', ['Đèn không lên', 'The lamp fails'], ['Lắp lại 3 bộ phận', 'Refit 3 parts'], '3'],
      ['20–30', ['Rổ cá trước cửa', 'Fish at the door'], ['Chọn món đáp lễ', 'Choose a gift in return'], '1'],
      ['30–50', ['Tầng hầm và cuốn nhật ký', 'The cellar log'], ['Ghép các trang theo ngày', 'Order the pages by date'], '4'],
      ['50–60', ['Nói chuyện với bác Tư', 'Talking to old Tu'], ['Hỏi, hoặc giấu điều đã biết', 'Ask, or hide what you know'], '2'],
      ['60–85', ['Đêm bão', 'The storm'], ['Mọi kỹ năng đã học, cùng lúc', 'Every skill at once'], '5'],
      ['85–90', ['Buổi sáng', 'Morning'], ['Tắt đèn bằng tay', 'Switch the lamp off by hand'], '1'],
    ] },
    { k: 'p', t: ['Đọc cột độ căng từ trên xuống: 1, 3, 1, 4, 2, 5, 1. Đỉnh sau cao hơn đỉnh trước, và sau mỗi đỉnh có chỗ thở. Nếu cột của bạn là 4, 4, 4, 4 thì người chơi sẽ mệt rồi thấy chai.', 'Read the tension column down: 1, 3, 1, 4, 2, 5, 1. Each peak tops the last, with room to breathe after. If yours reads 4, 4, 4, 4, players tire and go numb.'] },
    { k: 'h', t: ['Ngẫu nhiên: được gây họa, không được cứu', 'Coincidence may hurt, not save'] },
    { k: 'p', t: ['Lời khuyên số 19 của Coats: tình cờ đẩy nhân vật vào rắc rối thì hay, tình cờ kéo họ ra là ăn gian. Với game, câu này càng đúng: nếu đội cứu hộ bất ngờ tới, người chơi mất luôn cảm giác mình đã làm được.', 'Coats’s tip 19: coincidences that cause trouble are great, coincidences that solve it are cheating. In games it matters even more: if rescue arrives by chance, players lose the feeling that they did it.'] },
    { k: 'hoi', q: ['Bản nháp có 40 phút đầu toàn hội thoại rồi mới tới thao tác đầu tiên. Sửa gì trước?', 'Your draft has 40 minutes of dialogue before the first action. What do you fix first?'], o: [['Cho nhiều nhạc hơn', 'Add music'], ['Viết thoại hay hơn', 'Write better dialogue'], ['Để vài thông tin lộ ra khi người chơi đang làm việc', 'Let some facts surface while the player is doing things'], ['Thêm nút tua nhanh là đủ', 'A fast-forward button is enough']], a: 2, e: ['Lỗi nằm ở cấu trúc: cột “người chơi làm” trống suốt 40 phút. Câu chữ hay hơn vẫn để trống cột đó.', 'It is structural: the “player does” column is empty for 40 minutes. Better lines still leave it empty.'] },
  ] },
  { k: 'lam', h: ['Thực hành: cốt truyện một trang', 'Practice: a one-page plot'], steps: [
    ['Điền khung sáu dòng của Emma Coats cho ý tưởng game của bạn.', 'Fill Emma Coats’s six-line frame for your game idea.'],
    ['Viết lại thành 8 đến 10 sự kiện. Giữa hai sự kiện liền nhau phải đặt được “vì thế” hoặc “nhưng”. Chỗ nào chỉ đặt được “rồi” thì sửa hoặc cắt.', 'Expand it to 8–10 events. Between any two you must be able to say “so” or “but”. Where only “then” fits, fix or cut.'],
    ['Lập bảng nhịp bốn cột. Tô đậm mọi ô “người chơi làm” đang trống.', 'Make the four-column beat sheet. Highlight every empty “player does” cell.'],
    ['Kể miệng cho một người trong 1 phút. Ghi lại chỗ họ hỏi “rồi sao nữa?”.', 'Tell it aloud in one minute. Note where they ask “and then what?”.'],
  ] },
];
export default lecture;
