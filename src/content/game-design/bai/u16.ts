// Kiến thức nền đi phỏng vấn: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u16.ts.
import lecture from '../bai-giang/u16';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Những khái niệm nhà tuyển dụng hỏi nhiều nhất. Mỗi ý hãy nhớ kèm một ví dụ từ game của bạn.', 'The concepts interviewers ask about most. Pair each idea with an example from your own game.'],
  src: ['itviec', 'swink', 'mda'],
  tu: [
    { t: ['Vòng lặp cốt lõi (core loop)', 'Core loop'], n: ['Chuỗi hành động ngắn người chơi lặp lại nhiều nhất: gặp thử thách, hành động, nhận thưởng, rồi lại tiếp.', 'The short cycle players repeat most: challenge, action, reward, repeat.'], dung: ['Trả lời phỏng vấn bằng ba, bốn động từ nối nhau, rồi nói vòng sau có gì hơn vòng trước.', 'Answer with three or four linked verbs, then say how the next loop is richer.'], vd: ['Theo Unity, game nông trại lặp trồng, thu hoạch, bán. Game ghép ba lặp đổi ô, tính nước tiếp, nhìn bàn đầy lại.', 'Per Unity, farming games loop plant, harvest, sell; match-3 loops swap, plan, watch the board refill.'], loi: ['Kể cả hệ thống lớn mà không nói người chơi làm gì trong 30 giây.', 'Describing systems without saying what players do in 30 seconds.'], src: ['unityLoop'] },
    { t: ['Game siêu nhẹ (hypercasual)', 'Hypercasual game'], n: ['Game di động rất dễ chơi, giao diện tối giản, vào là chơi ngay, sống chủ yếu nhờ quảng cáo.', 'Very simple mobile games with minimal interfaces, playable at once and funded mostly by ads.'], dung: ['Khi bàn về nó, nói tới giá một lượt cài và quảng cáo, không chỉ luật chơi.', 'When discussing it, mention install cost and ads, not just rules.'], vd: ['Flappy Bird và Paper.io.', 'Flappy Bird and Paper.io.'], loi: ['Nghĩ đơn giản là dễ làm hay.', 'Assuming simple means easy to make well.'], src: ['wHyper'] },
    { t: ['Thử A/B', 'A/B test'], n: ['Chia người dùng ngẫu nhiên thành hai nhóm, mỗi nhóm thấy một bản, rồi so kết quả.', 'Split users randomly into two groups, show each a version, compare results.'], dung: ['Chọn trước một số đo để quyết định. Mỗi lần chỉ đổi một thứ.', 'Pick the deciding metric first and change one thing.'], vd: ['Năm 2012, một nhân viên Bing thử cách hiện tiêu đề quảng cáo khác. Doanh thu tăng 12% mà trải nghiệm không giảm.', 'In 2012 a Bing employee tested a different ad headline format: revenue rose 12% with no harm to user experience.'], loi: ['Dừng ngay khi thấy bản mình thích đang dẫn.', 'Stopping once your favourite is ahead.'], src: ['wAb'] },
  ],
  lecture,
  nho: [
    ['Mỗi câu trả lời: định nghĩa ngắn, ví dụ, việc mình đã làm.', 'Each answer: short definition, example, something you did.'],
    ['Con số cho biết chuyện gì, giả thuyết cho biết vì sao.', 'Numbers say what, hypotheses say why.'],
    ['Kể chuyện theo tình huống, việc, hành động, kết quả.', 'Tell stories as situation, task, action, result.'],
    ['Số đòn làm tròn lên khi tính TTK.', 'Round hits up when computing TTK.'],
    ['Không biết thì nói thật và cho thấy cách tìm ra.', 'If you do not know, say so and show how you would find out.'],
    ['Một bản chơi được nhỏ hơn mười trang ý tưởng.', 'One small playable beats ten pages of ideas.'],
  ],
  notes: [
    {
      h: ['Game Designer làm gì?', 'What does a GD do?'],
      tag: ['Vai trò', 'Role'],
      p: ['Xây trải nghiệm người chơi qua quy tắc, thử thách, phần thưởng, nhân vật và câu chuyện. Việc hằng ngày: viết tài liệu, làm prototype, cân bằng thông số, tổ chức playtest, chỉnh theo dữ liệu, và “dịch” trải nghiệm thành yêu cầu cho lập trình, art, âm thanh.', 'Builds the player experience through rules, challenges, rewards, characters and story. Daily work: write docs, prototype, balance numbers, run playtests, tune from data, and translate the experience into requests for code, art and audio.'],
      tip: ['Các hướng chuyên sâu: System/Combat, Level, Narrative/Writer, UX/UI, Economy. Gần nghề: Character Designer, VFX, Sound, QA Tester.', 'Specialisations: System/Combat, Level, Narrative/Writer, UX/UI, Economy. Close roles: Character Designer, VFX, Sound, QA Tester.'],
    },
    {
      h: ['Cơ chế và vòng lặp cốt lõi', 'Mechanics and core loop'],
      tag: ['Nền tảng', 'Basics'],
      p: ['Cơ chế là quy tắc vận hành (nhảy cao bao nhiêu, sát thương tính thế nào). Vòng lặp cốt lõi là chuỗi hành động người chơi lặp lại. Đây là 2 phần chính của mọi bản thiết kế: cơ chế là viên gạch, vòng lặp là cách xếp gạch để người chơi muốn chơi tiếp.', 'Mechanics are the operating rules (jump height, damage formula). The core loop is the chain of actions players repeat. These are the two main parts of any design: mechanics are bricks, the loop is how you stack them so players keep going.'],
      ex: {
        n: 'core-loop.md',
        l: [
          ['Đánh quái → nhận EXP, đồ', 'Fight → get EXP, loot'],
          ['→ lên cấp, mặc đồ mạnh', '→ level up, gear up'],
          ['→ mở khu khó hơn → đánh quái', '→ unlock harder zone → fight'],
        ],
      },
    },
    {
      h: ['Game feel: 3 yếu tố', 'Game feel: 3 parts'],
      tag: ['Cảm giác', 'Feel'],
      p: ['Cảm giác khi điều khiển gồm: phản hồi nhanh (bấm là phản ứng ngay), trực giác (không cần đọc hướng dẫn) và bản năng (giữ nút lâu thì nhảy cao hơn, đúng như mình nghĩ). Cú nhảy điều chỉnh được độ cao trong game platformer là ví dụ kinh điển.', 'How control feels: responsiveness (press, instant reaction), intuition (no manual needed) and instinct (hold longer, jump higher, as you\'d expect). The variable-height platformer jump is the classic example.'],
      tip: ['Kỹ thuật “juice”: hit stop 50–80 ms, rung màn hình nhẹ, nháy trắng, coyote time, input buffer.', '“Juice” tricks: 50–80 ms hit stop, light screen shake, white flash, coyote time, input buffer.'],
    },
    {
      h: ['Casual, Mid-core, Hardcore', 'Casual, Mid-core, Hardcore'],
      tag: ['Dòng game', 'Genres'],
      p: ['So theo 3 trục: đối tượng, độ phức tạp, mức cam kết. Casual: đại chúng, 1 cơ chế, phiên 1–5 phút. Mid-core: đã quen game, nhiều hệ thống, phiên 15–40 phút. Hardcore: đam mê, hệ thống chồng nhau, chơi hàng giờ, đòi kỹ năng cao.', 'Compare on 3 axes: audience, complexity, commitment. Casual: mass market, one mechanic, 1–5 minute sessions. Mid-core: experienced players, several systems, 15–40 minutes. Hardcore: devoted, stacked systems, hours of play, high skill.'],
    },
    {
      h: ['Tài liệu và công cụ', 'Documents and tools'],
      tag: ['Công cụ', 'Tools'],
      p: ['3 lớp tài liệu: Pitch (thuyết phục xin đầu tư), Vision Document (tầm nhìn chung, ít kỹ thuật), Specs (yêu cầu chi tiết để làm). Công cụ: Sheets/Excel cân bằng; Balsamiq, Draw.io wireframe; Miro, Lucidchart sơ đồ luồng; Figma giao diện; Unity Visual Scripting, Unreal Blueprints làm prototype; Notion, Obsidian lưu tài liệu.', '3 layers of docs: Pitch (win funding), Vision Document (shared vision, little tech), Specs (detailed build requirements). Tools: Sheets/Excel for balance; Balsamiq, Draw.io for wireframes; Miro, Lucidchart for flows; Figma for UI; Unity Visual Scripting, Unreal Blueprints for prototypes; Notion, Obsidian for docs.'],
    },
    {
      h: ['Chỉ số cân bằng', 'Balance metrics'],
      tag: ['Chỉ số', 'Metrics'],
      p: ['Retention (D1, D7, D30), độ khó, tỉ lệ thắng, tần suất chọn (pick rate), tiến độ người chơi qua từng màn. Với thứ khó đo như “vui”, dùng chỉ số gián tiếp: thời lượng phiên, tỉ lệ chơi lại sau khi thua, tỉ lệ bỏ giữa chừng.', 'Retention (D1, D7, D30), difficulty, win rate, pick rate, player progress per level. For hard-to-measure things like “fun”, use proxies: session length, replay-after-loss rate, quit rate.'],
    },
    { h: ['Trả lời bằng 3 mảnh', 'Answer in 3 parts'], tag: ['Phỏng vấn', 'Interview'], p: ['Định nghĩa ngắn, ví dụ cụ thể, việc mình đã làm. Khoảng 40 giây.', 'Short definition, concrete example, something you did. About 40 seconds.'] },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Bản thiết kế game cần 2 phần chính nào?', 'Which two parts does a game design need?'],
      o: [
        ['Cơ chế và vòng lặp cốt lõi', 'Mechanics and the core loop'],
        ['Cốt truyện và nhạc nền', 'Story and soundtrack'],
        ['Logo và màn hình chờ', 'Logo and loading screen'],
        ['Ngân sách và lịch họp', 'Budget and meeting schedule'],
      ],
      a: 0,
      e: ['Cơ chế là quy tắc, vòng lặp nối các cơ chế thành chuỗi hành động lặp lại.', 'Mechanics are rules; the loop chains them into repeated actions.'],
    },
    {
      t: 'mc',
      q: ['Giữ nút lâu thì nhân vật nhảy cao hơn, đúng như người chơi nghĩ. Đây là yếu tố nào của game feel?', 'Hold longer, jump higher, as the player expects. Which part of game feel?'],
      o: [['Bản năng', 'Instinct'], ['Kiếm tiền', 'Monetization'], ['Cốt truyện', 'Narrative'], ['Đồ hoạ', 'Graphics']],
      a: 0,
      e: ['Điều khiển khớp với kỳ vọng tự nhiên của người chơi.', 'Controls match the player\'s natural expectation.'],
    },
    {
      t: 'mc',
      q: ['Game có 1 cơ chế, phiên chơi 2 phút, ai cũng chơi được thuộc dòng nào?', 'One mechanic, 2-minute sessions, anyone can play. Which category?'],
      o: [['Casual', 'Casual'], ['Mid-core', 'Mid-core'], ['Hardcore', 'Hardcore'], ['eSports', 'eSports']],
      a: 0,
      e: ['Casual: đại chúng, đơn giản, cam kết thấp.', 'Casual: mass market, simple, low commitment.'],
    },
    {
      t: 'fill',
      q: ['Hoàn thành 3 lớp tài liệu:', 'Complete the 3 document layers:'],
      doc: {
        n: 'docs.md',
        l: [
          ['Pitch: thuyết phục xin đầu tư', 'Pitch: win funding'],
          ['Vision: tầm nhìn chung', 'Vision: shared vision'],
          ['___: yêu cầu chi tiết để làm', '___: detailed build requirements'],
        ],
      },
      o: [['Specs', 'Specs'], ['Trailer', 'Trailer'], ['Patch note', 'Patch notes'], ['Fanpage', 'Fan page']],
      a: 0,
      e: ['Specs là nơi lập trình và art đọc để làm.', 'Specs are what code and art build from.'],
    },
    {
      t: 'mc',
      q: ['Muốn đo “độ vui” của một màn chơi, chỉ số gián tiếp nào hợp nhất?', 'To measure how “fun” a level is, which proxy fits best?'],
      o: [
        ['Tỉ lệ chơi lại sau khi thua', 'Replay-after-loss rate'],
        ['Dung lượng file cài đặt', 'Install file size'],
        ['Số màu trong bảng màu', 'Number of palette colours'],
        ['Số dòng code', 'Lines of code'],
      ],
      a: 0,
      e: ['Người chơi thua mà vẫn chơi lại nghĩa là thử thách còn hấp dẫn.', 'Players who retry after losing still find the challenge appealing.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp vòng lặp cốt lõi của một game nhập vai:', 'Order an RPG core loop:'],
      items: [
        ['Đánh quái', 'Fight monsters'],
        ['Nhận EXP và đồ', 'Get EXP and loot'],
        ['Lên cấp, mặc đồ mạnh hơn', 'Level up, equip better gear'],
        ['Mở khu vực khó hơn', 'Unlock a harder zone'],
      ],
      e: ['Khu mới lại dẫn về đánh quái, vòng lặp khép kín.', 'The new zone leads back to fighting, closing the loop.'],
    },
    { t: 'mc', q: ['Câu trả lời phỏng vấn nào mạnh nhất về playtest?', 'Which interview answer about playtesting is strongest?'], o: [['“Em cho 6 người chơi, 4 người kẹt ở màn 3 nên em bỏ hiệu ứng nhấp nháy, vòng sau chỉ 1 người kẹt”', '“6 people tried it, 4 got stuck on level 3, I removed a blinking effect, and next round only 1 did”'], ['“Playtest rất quan trọng”', '“Playtesting is vital”'], ['“Em luôn lắng nghe người chơi”', '“I always listen to players”'], ['“Em chưa cần vì game dễ”', '“Not needed, the game is easy”']], a: 0, e: ['Có con số, hành động và kết quả.', 'It has numbers, an action and a result.'] },
    { t: 'mc', q: ['Portfolio có 1 game nhỏ chơi được và 5 bản ý tưởng dở dang. Nên đặt gì lên đầu?', 'You have 1 small finished game and 5 unfinished ideas. What goes first?'], o: [['Ý tưởng lớn nhất', 'The biggest idea'], ['Game nhỏ đã xong', 'The finished small game'], ['Cả 6 ngang nhau', 'All equally'], ['Không đưa gì', 'Nothing']], a: 1, e: ['Làm xong một thứ nhỏ hiếm hơn có một ý tưởng lớn.', 'Finishing something small is rarer than a big idea.'] },
    { t: 'mc', q: ['Người phỏng vấn hỏi về công cụ bạn chưa dùng. Trả lời thế nào?', 'You are asked about a tool you have not used. You say…'], o: [['“Em dùng thành thạo”', '“I am an expert”'], ['Im lặng', 'Silence'], ['“Em chưa dùng, nhưng đã dùng công cụ tương tự và cách em học là…”', '“I have not used it, but I used a similar one, and here is how I learn…”'], ['“Công cụ đó không quan trọng”', '“That tool does not matter”']], a: 2, e: ['Nói dối về công cụ lộ ngay ở câu hỏi thứ hai.', 'A lie about tools collapses at the second question.'] },
    { t: 'mc', q: ['Bảng cân bằng trong portfolio nên có gì để ghi điểm?', 'What makes a balance sheet impressive?'], o: [['Thật nhiều màu', 'Many colours'], ['Chỉ số cuối cùng', 'Only final numbers'], ['Ảnh chụp mờ', 'A blurry screenshot'], ['Công thức, biểu đồ và lý do chọn con số', 'Formulas, a chart and reasons for the numbers']], a: 3, e: ['Người xem muốn thấy cách bạn nghĩ, không chỉ kết quả.', 'Reviewers want your thinking, not only the result.'] },
    { t: 'mc', q: ['Vì sao kể về một thất bại lại có thể ghi điểm?', 'Why can a failure story score points?'], o: [['Nó cho thấy bạn nhận ra vấn đề và biết đổi cách làm', 'It shows you noticed a problem and adapted'], ['Người ta thích chuyện buồn', 'People like sad stories'], ['Nó kéo dài thời gian', 'It fills time'], ['Không bao giờ ghi điểm', 'It never does']], a: 0, e: ['Cần kết bằng điều bạn làm khác đi ở lần sau.', 'End with what you did differently next time.'] },
    { t: 'fill', q: ['Hoàn thành công thức trả lời:', 'Complete the answer formula:'], doc: { n: 'tra-loi.md', l: [['Định nghĩa ngắn', 'Short definition'], '___'] }, o: [['ví dụ cụ thể', 'a concrete example'], ['lời khen công ty', 'praise for the company'], ['một thuật ngữ khó hơn', 'a harder term'], ['xin lỗi trước', 'an apology']], a: 0, e: ['Ví dụ chứng minh bạn hiểu, định nghĩa thì ai cũng thuộc được.', 'An example proves understanding; anyone can memorise a definition.'] },
  ],
};
export default unit;
