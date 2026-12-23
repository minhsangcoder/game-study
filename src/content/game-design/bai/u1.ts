// Tài liệu thiết kế game (GDD): thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u1.ts.
import lecture from '../bai-giang/u1';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Ba người cùng gật đầu nhưng đang nghĩ tới ba game khác nhau. GDD sinh ra để chữa chuyện đó.', 'Three people nod while picturing three different games. The GDD exists to fix that.'],
  src: ['uci'],
  tu: [
    { t: ['Tài liệu thiết kế game (GDD)', 'Game design document (GDD)'], n: ['Tài liệu mô tả chi tiết thiết kế của một game, để cả nhóm làm cùng một thứ.', 'A document describing a game’s design in detail, so the team builds one thing.'], dung: ['Mỗi luật ghi đủ con số, giới hạn và ngoại lệ. Mở tài liệu ra là làm được, không phải hỏi lại.', 'Give every rule a number, a limit and its exceptions, so nobody has to ask.'], vd: ['Khóa CS 113 của UC Irvine đưa cho sinh viên một dàn ý tài liệu thiết kế, bạn mở nguồn bên dưới để xem.', 'UC Irvine’s CS 113 course gives students a design document outline; open the source below.'], loi: ['Viết thật dày trước khi có bản chơi thử.', 'Writing a thick one before any playable test.'], src: ['wGdd', 'uci'] },
    { t: ['Tài liệu sống (living document)', 'Living document'], n: ['Tài liệu được sửa liên tục trong suốt lúc làm game, không viết một lần rồi thôi.', 'A document improved throughout the project, not written once.'], dung: ['Đổi luật trong game thì sửa ngay trong ngày, ghi ngày và lý do. Chỉ giữ một đường dẫn.', 'Change the rule, change the document that day, with a date and reason. Keep one link.'], vd: ['Team Fortress 2 làm từ 1998 tới 2007, và người làm nói đã đi qua “chừng ba, bốn game khác nhau”. Tài liệu viết một lần không theo nổi kiểu làm đó.', 'Team Fortress 2 was built from 1998 to 2007 through “probably three or four different games”. A write-once document could not keep up.'], loi: ['Để tài liệu nói một đằng, bản game chạy một nẻo.', 'Letting the document and the build disagree.'], src: ['wGdd'] },
    { t: ['Trường hợp biên (edge case)', 'Edge case'], n: ['Tình huống chỉ xảy ra khi một giá trị ở mức lớn nhất hoặc nhỏ nhất.', 'A situation that occurs only when a value is at its maximum or minimum.'], dung: ['Với mỗi con số, hỏi: bằng 0 thì sao, đầy thì sao, vượt thì sao?', 'For each number ask: what at zero, at full, beyond?'], vd: ['Donkey Kong bản máy thùng không thể qua màn 22, vì thời gian tính ra là 260 trong khi ô nhớ chỉ chứa tới 255.', 'Arcade Donkey Kong cannot pass level 22: the timer works out to 260, and the memory cell only holds up to 255.'], loi: ['Chỉ tả lúc mọi thứ bình thường.', 'Describing only the normal case.'], src: ['wEdge', 'wOver'] },
    { t: ['Mở rộng phạm vi (scope creep)', 'Scope creep'], n: ['Khối lượng việc cứ phình ra sau khi dự án đã bắt đầu, vì phạm vi không được chốt hoặc không được giữ.', 'Work keeps growing after a project starts because scope was not defined or controlled.'], dung: ['Viết sẵn mục “chưa làm”. Thêm một thứ thì bỏ ra một thứ cùng cỡ.', 'Keep a “not doing” list. To add something, drop something of equal size.'], vd: ['Ví dụ minh họa: game ghép ô định làm trong một tháng, rồi thêm bang hội, chat, đấu trường. Từng thứ đều nhỏ, cộng lại thành một năm.', 'Illustration: a one-month match-3 gains guilds, chat, an arena. Each is small; together they take a year.'], loi: ['Gọi mọi thay đổi là scope creep. Đổi mà có cân nhắc và có bỏ bớt thì không phải.', 'Calling every change scope creep. A weighed trade is not.'], src: ['wScope'] },
  ],
  lecture,
  nho: [
    ['Tài liệu tồn tại để mọi người làm cùng một game, không phải để dày.', 'Documents exist so everyone builds the same game, not to be thick.'],
    ['Câu tốt có con số, giới hạn và ngoại lệ.', 'A good line has a number, a limit and an exception.'],
    ['Pillar tốt là thứ khiến bạn từ chối được một ý hay.', 'A good pillar lets you turn down a good idea.'],
    ['Một đường dẫn duy nhất, có ngày và lý do khi đổi.', 'One link only, with a date and a reason for each change.'],
    ['Viết một trang, làm thử, rồi mới viết tiếp.', 'Write a page, prototype, then write more.'],
    ['Mỗi tính năng kèm một cách đo xem nó có hoạt động không.', 'Every feature carries a way to tell if it works.'],
  ],
  notes: [
    {
      h: ['Tài liệu sống', 'A living document'],
      tag: ['Tư duy', 'Mindset'],
      p: ['GDD là kim chỉ nam của cả dự án. Nó được cập nhật liên tục, và có thể mô tả nhiều hơn những gì team kịp làm, miễn là ghi rõ phần nào sẽ hoàn thành.', 'The GDD is the project\'s guide. It is updated all the time and may describe more than the team can build, as long as it says which parts will actually be finished.'],
      tip: ['Ghi ngày sửa và lý do ở đầu mỗi mục thay đổi để cả team theo kịp.', 'Date each change and note why, so the whole team can keep up.'],
    },
    {
      h: ['4 phần chính', 'The 4 main parts'],
      tag: ['Cấu trúc', 'Structure'],
      p: ['Một GDD gồm: Tổng quan, Đặc tả Game, Đặc tả Kỹ thuật, Lịch trình và Nhân sự. Dàn ý tối đa 3 cấp, nằm ở một đường dẫn duy nhất.', 'A GDD has: Overview, Game Specification, Technical Specification, Schedule and Personnel. Outline at most 3 levels deep, all at one single URL.'],
      ex: {
        n: 'gdd.md',
        l: [
          ['1. Tổng quan (Overview)', '1. Overview'],
          ['2. Đặc tả Game (Game Spec)', '2. Game Specification'],
          ['3. Đặc tả Kỹ thuật (Tech Spec)', '3. Technical Specification'],
          ['4. Lịch trình & Nhân sự', '4. Schedule & Personnel'],
        ],
      },
    },
    {
      h: ['Tổng quan đúng 1 trang', 'A one-page overview'],
      tag: ['Tổng quan', 'Overview'],
      p: ['Đặt ở đầu tài liệu, dài đúng 1 trang: tên game, team, gameplay, tính năng chính, điều kiện thắng, thể loại, game ảnh hưởng, cốt truyện, mỹ thuật, nền tảng. Người đọc chỉ cần trang này là hình dung được game.', 'At the top, exactly one page: title, team, gameplay, key features, win conditions, genre, influences, story, art, platform. A reader should picture the game from this page alone.'],
    },
    {
      h: ['Đặc tả kỹ thuật phải đo được', 'Tech specs must be exact'],
      tag: ['Đặc tả', 'Spec'],
      p: ['Biến luật chơi thành mô tả lập trình được, có ngoại lệ và giới hạn chính xác.', 'Turn rules into something a programmer can build, with exceptions and exact limits.'],
      ex: {
        n: 'speed.md',
        l: [
          ['✗ Nhấn ↑ để tăng tốc', '✗ Press ↑ to speed up'],
          ['✓ Mỗi lần nhấn ↑: tốc độ × 1.01', '✓ Each ↑ press: speed × 1.01'],
          ['✓ Tối đa 500 khi tiến, -100 khi lùi', '✓ Max 500 forward, -100 reverse'],
        ],
      },
      tip: ['Blood Moon: “Ice mỗi 5 bước đóng băng 3 Tile, tối đa 6 ô” là kiểu viết đúng.', 'Blood Moon: “Ice freezes 3 tiles every 5 moves, max 6” is the right style.'],
    },
    {
      h: ['Deliverable cụ thể', 'Concrete deliverables'],
      tag: ['Lịch trình', 'Schedule'],
      p: ['Mỗi người có vai trò rõ và việc theo tuần. “Dọn dẹp” không chấp nhận, “Làm AI” còn yếu, “Hoàn thành AI cho lính quái” là tốt. Làm gameplay cốt lõi trước, có bản chơi thử nhỏ sớm. Cuối cùng mọi thành viên đều soát lỗi.', 'Each person gets a clear role and weekly tasks. “Clean up” is rejected, “Work on AI” is weak, “Complete AI for enemy minions” is good. Core gameplay first, a playable mini-version early. Everyone proofreads at the end.'],
    },
    { h: ['Kiểu tiêu đề là khung xương', 'Heading styles are the skeleton'], tag: ['Định dạng', 'Format'], p: ['Dùng Heading 1, 2, 3 cho tiêu đề. Mục lục, khung bài và công cụ đọc file đều dựa vào chúng.', 'Use Heading 1, 2, 3 for titles. The table of contents, outline and file-reading tools all rely on them.'], tip: ['Heading 1 cho mục lớn, Heading 2 cho mục con, đừng nhảy cấp.', 'Heading 1 for sections, Heading 2 for subsections, never skip a level.'] },
  ],
  ex: [
    {
      t: 'mc',
      q: ['GDD được gọi là “tài liệu sống” vì sao?', 'Why is the GDD called a “living document”?'],
      o: [
        ['Vì nó được cập nhật suốt dự án', 'It is updated throughout the project'],
        ['Vì chỉ viết một lần lúc đầu', 'It is written once at the start'],
        ['Vì chỉ producer được đọc', 'Only the producer may read it'],
        ['Vì nó thay thế mọi cuộc họp', 'It replaces all meetings'],
      ],
      a: 0,
      e: ['Tài liệu thay đổi cùng dự án; ghi rõ phần nào sẽ hoàn thành.', 'It changes with the project; mark what will be finished.'],
    },
    {
      t: 'fill',
      q: ['Điền phần còn thiếu của khung GDD:', 'Fill in the missing GDD part:'],
      doc: {
        n: 'gdd.md',
        l: [
          ['1. Tổng quan', '1. Overview'],
          ['2. Đặc tả Game', '2. Game Specification'],
          ['3. ___', '3. ___'],
          ['4. Lịch trình & Nhân sự', '4. Schedule & Personnel'],
        ],
      },
      o: [['Đặc tả Kỹ thuật', 'Technical Specification'], ['Kế hoạch Marketing', 'Marketing Plan'], ['Nhật ký Bug', 'Bug Log'], ['Fanart', 'Fan Art']],
      a: 0,
      e: ['Phần 3 biến luật chơi thành mô tả lập trình được.', 'Part 3 turns rules into buildable descriptions.'],
    },
    {
      t: 'mc',
      q: ['Phần Tổng quan nên dài bao nhiêu?', 'How long should the Overview be?'],
      o: [['Đúng 1 trang', 'Exactly one page'], ['Càng dài càng tốt', 'As long as possible'], ['Nửa dòng', 'Half a line'], ['10 trang', '10 pages']],
      a: 0,
      e: ['Đúng 1 trang, đặt ở đầu tài liệu.', 'Exactly one page, at the top.'],
    },
    {
      t: 'mc',
      q: ['Câu nào là đặc tả kỹ thuật tốt?', 'Which is a good technical spec line?'],
      o: [
        ['Tile rơi nhanh và mượt', 'Tiles fall fast and smooth'],
        ['Tile rơi 0.12s mỗi ô, nảy 1 lần cao 8px', 'Tiles fall 0.12s per cell, bounce once 8px high'],
        ['Tile rơi giống game kia', 'Tiles fall like that other game'],
        ['Tile rơi tùy lập trình viên', 'Tiles fall however the coder likes'],
      ],
      a: 1,
      e: ['Có số liệu và giới hạn chính xác thì lập trình được.', 'Exact numbers and limits make it buildable.'],
    },
    {
      t: 'mc',
      q: ['Deliverable nào được viết tốt nhất?', 'Which deliverable is written best?'],
      o: [
        ['Làm debuff', 'Work on debuffs'],
        ['Dọn dẹp', 'Clean up'],
        ['Hoàn thành GIF + mô tả 3 câu cho Drill', 'Finish the GIF + 3-sentence spec for Drill'],
        ['Cố gắng hơn', 'Try harder'],
      ],
      a: 2,
      e: ['Cụ thể, kiểm tra được là xong hay chưa.', 'Specific and checkable.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp 4 phần của GDD theo đúng thứ tự:', 'Put the 4 GDD parts in order:'],
      items: [
        ['Tổng quan', 'Overview'],
        ['Đặc tả Game', 'Game Specification'],
        ['Đặc tả Kỹ thuật', 'Technical Specification'],
        ['Lịch trình & Nhân sự', 'Schedule & Personnel'],
      ],
      e: ['Tổng quan → Game → Kỹ thuật → Lịch trình.', 'Overview → Game → Technical → Schedule.'],
    },
    { t: 'mc', q: ['Vì sao nên dùng Heading 1 thay vì tô đậm chữ to?', 'Why use Heading 1 rather than big bold text?'], o: [['Mục lục và khung bài tự nhận ra tiêu đề', 'The contents and outline detect it'], ['File nhẹ hơn nhiều', 'The file is much smaller'], ['Chữ in ra đẹp hơn', 'It prints better'], ['Người khác không sửa được', 'Nobody else can edit it']], a: 0, e: ['Heading là thông tin về cấu trúc, tô đậm chỉ là hình thức.', 'A heading carries structure, bold is only looks.'] },
    { t: 'mc', q: ['Dòng nào nên nằm ở mục “Rủi ro và câu hỏi còn mở”?', 'Which line belongs in “Risks and open questions”?'], o: [['Gương xoay 90 độ mỗi lần chạm', 'A mirror turns 90 degrees per tap'], ['Chưa biết không có thua thì người chơi có chán không, sẽ thử với 8 người', 'Unsure if having no fail state is boring, will test with 8 people'], ['Nền xanh đêm, chữ kem', 'Night-blue background, cream text'], ['Khu 1 có 12 màn', 'Area 1 has 12 levels']], a: 1, e: ['Rủi ro tốt gồm điều chưa chắc kèm cách kiểm tra.', 'A good risk entry has the unknown and how you will test it.'] },
    { t: 'mc', q: ['Bạn đổi luật tính điểm vào thứ ba. Khi nào sửa GDD?', 'You change the scoring rule on Tuesday. When do you update the GDD?'], o: [['Trước khi phát hành', 'Before release'], ['Khi có người hỏi', 'When someone asks'], ['Ngay hôm đó, kèm một dòng trong lịch sử thay đổi', 'The same day, with a line in the change log'], ['Không cần, code đã đúng', 'Never, the code is right']], a: 2, e: ['Tài liệu sai còn hại hơn không có, vì người khác làm theo nó.', 'A wrong document is worse than none, because people follow it.'] },
    { t: 'mc', q: ['Mục “Không làm” trong phần tầm nhìn có ích gì?', 'What is the “will not do” list for?'], o: [['Làm tài liệu dài hơn', 'It makes the document longer'], ['Khoe là mình đã nghĩ kỹ', 'It shows off'], ['Thay cho phần rủi ro', 'It replaces the risk section'], ['Chặn những ý tưởng hay nhưng lạc hướng', 'It blocks good ideas that point the wrong way']], a: 3, e: ['Nói rõ điều không làm giúp cả nhóm từ chối nhanh mà không phải tranh luận lại.', 'Saying no in advance lets the team decline quickly without re-arguing.'] },
    { t: 'fill', q: ['Điền con số còn thiếu để luật đo được:', 'Make the rule measurable:'], doc: { n: 'luat.md', l: [['Chạm vào gương thì nó xoay 90 độ,', 'Tapping a mirror turns it 90 degrees,'], ['mất ___.', 'taking ___.']] }, o: [['0,15 giây', '0.15 seconds'], ['rất nhanh', 'very little time'], ['vừa đủ mượt', 'just long enough'], ['tùy lập trình viên', 'whatever the coder likes']], a: 0, e: ['Con số cho phép người làm và người kiểm thử cùng hiểu một ý.', 'A number means the builder and the tester read the same thing.'] },
    { t: 'mc', q: ['Bản GDD 60 trang nhưng cả nhóm vẫn hỏi lại bạn mỗi ngày. Nên làm gì trước?', 'Your GDD has 60 pages, yet the team still asks you daily. What first?'], o: [['Viết thêm 20 trang', 'Write 20 more pages'], ['Ghi lại các câu hỏi, xem mục nào khó tìm hoặc mơ hồ rồi sửa mục đó', 'Log the questions, find which sections are hard to find or vague, fix those'], ['Yêu cầu mọi người đọc lại từ đầu', 'Tell everyone to re-read it'], ['Bỏ GDD', 'Drop the GDD']], a: 1, e: ['Câu hỏi lặp lại là dữ liệu playtest cho tài liệu của bạn.', 'Repeated questions are playtest data for your document.'] },
  ],
};
export default unit;
