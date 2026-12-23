// Đặc tả chức năng & kỹ thuật: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u3.ts.
import lecture from '../bai-giang/u3';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Đây là phần GD viết nhiều nhất. Nhớ câu: chức năng = CÁI GÌ, kỹ thuật = NHƯ THẾ NÀO.', 'This is what a GD writes most. Remember: functional = WHAT, technical = HOW.'],
  src: ['ryan2'],
  tu: [
    { t: ['Đặc tả chức năng (functional spec)', 'Functional specification'], n: ['Tài liệu nói hệ thống phải làm được gì: đưa gì vào, nhận gì ra. Không nói bên trong làm thế nào.', 'States what a system must do, its inputs and outputs, not how it works inside.'], dung: ['Viết từ phía người chơi: thấy gì, bấm gì, xảy ra gì.', 'Write from the player’s side: what they see, press, and get.'], vd: ['Tim Ryan viết hẳn một bài (1999) hướng dẫn hai loại đặc tả của game: chức năng và kỹ thuật.', 'Tim Ryan’s 1999 article is a guide to a game’s two specs, functional and technical.'], loi: ['Ghi luôn cách lập trình, làm mất đường chọn cách tốt hơn.', 'Dictating the code and closing off better solutions.'], src: ['wFunc', 'ryan2'] },
    { t: ['Đặc tả kỹ thuật (technical spec)', 'Technical specification'], n: ['Tài liệu nói các chức năng đó sẽ được làm ra bằng cách nào.', 'States how those functions will be built.'], dung: ['Lập trình viên viết, designer đọc để biết chỗ nào đắt, chỗ nào rẻ.', 'Programmers write it; designers read it to learn what is costly.'], vd: ['Đặc tả chức năng của Donkey Kong có thể ghi “màn càng cao càng nhiều thời gian”. Con số đó lưu trong ô nhớ to bao nhiêu là việc của đặc tả kỹ thuật, và đúng chỗ đó đã gây lỗi ở màn 22.', 'A functional line for Donkey Kong might read “later levels give more time”. How big the memory cell is belongs in the technical spec, and that is what broke level 22.'], loi: ['Bỏ hẳn vì nhóm nhỏ. Ít nhất hãy ghi giới hạn của dữ liệu.', 'Skipping it on a small team. At least note data limits.'], src: ['ryan2', 'wFunc', 'wOver'] },
    { t: ['Cho, Khi, Thì (Given-When-Then)', 'Given-When-Then'], n: ['Cách viết một trường hợp kiểm thử thành ba phần: điều kiện ban đầu, hành động, kết quả. Dan North đề xuất năm 2006.', 'A way to write a test case in three parts: starting state, action, result. Proposed by Dan North in 2006.'], dung: ['Mỗi câu chỉ một hành động và một kết quả nhìn thấy được.', 'One action and one visible result each.'], vd: ['Ví dụ minh họa: **Cho** túi đã đầy. **Khi** người chơi mở rương. **Thì** món thừa vào hộp thư.', 'Illustration: **Given** a full bag, **when** the player opens a chest, **then** the extra item goes to the mailbox.'], loi: ['Viết “thì chạy đúng”. Đúng là thế nào?', 'Writing “then it works”. Works how?'], src: ['wGwt'] },
    { t: ['Trường hợp góc (corner case)', 'Corner case'], n: ['Lỗi chỉ hiện khi nhiều điều kiện cùng ở mức cực hạn một lúc. Trường hợp biên thì chỉ cần một.', 'A problem that appears only when several conditions are extreme at once. An edge case needs just one.'], dung: ['Lấy hai trường hợp biên bất kỳ rồi hỏi: xảy ra cùng lúc thì sao?', 'Take any two edge cases and ask: what if both happen?'], vd: ['Ví dụ minh họa: túi đầy là trường hợp biên. Túi đầy, đúng lúc mất mạng, đúng lúc rương vừa mở là trường hợp góc.', 'Illustration: a full bag is an edge case. A full bag, while the network drops, as a chest opens, is a corner case.'], loi: ['Lo trường hợp góc khi các trường hợp biên còn chưa viết.', 'Worrying about corners before the edges are written.'], src: ['wEdge'] },
  ],
  lecture,
  nho: [
    ['Functional là thấy gì và làm gì, technical là làm bằng cách nào.', 'Functional is what players see and do, technical is how it is built.'],
    ['Bảng trạng thái làm lộ những ô bị quên.', 'A state table exposes the forgotten cells.'],
    ['Màn hình nào cũng có lúc trống, đang tải, lỗi và quá đầy.', 'Every screen can be empty, loading, broken or overfull.'],
    ['Viết nghiệm thu bằng Cho, Khi, Thì.', 'Write acceptance as Given, When, Then.'],
    ['Yêu cầu hiệu năng, ngôn ngữ, tiếp cận nói từ đầu.', 'State performance, language and accessibility needs up front.'],
    ['Sự kiện đo lường nằm trong đặc tả, không thêm sau.', 'Analytics events belong in the spec, not after it.'],
  ],
  notes: [
    {
      h: ['Hai loại đặc tả', 'Two kinds of spec'],
      tag: ['Khái niệm', 'Concept'],
      p: ['Functional spec: game có gì, làm gì, nhìn từ người chơi; lead designer viết. Technical spec: chạy thế nào, nhìn từ hệ thống; lead programmer viết dựa trên bản functional đã duyệt.', 'Functional spec: what the game contains and does, from the player\'s view; the lead designer writes it. Technical spec: how it works, from the system\'s view; the lead programmer writes it from the approved functional spec.'],
      tip: ['Functional spec không nên dặn lập trình viên cách code.', 'A functional spec shouldn\'t tell programmers how to code.'],
    },
    {
      h: ['Các mục của Functional spec', 'Functional spec sections'],
      tag: ['Cấu trúc', 'Structure'],
      p: ['Cơ chế game (core gameplay, game flow, nhân vật, phần tử tương tác, vật lý, AI, multiplayer), Giao diện (sơ đồ màn hình, yêu cầu, mockup, GUI objects), Mỹ thuật & video, Âm thanh & nhạc, Cốt truyện, Yêu cầu màn chơi.', 'Game mechanics (core gameplay, game flow, characters, gameplay elements, physics, AI, multiplayer), UI (flowchart, requirements, mockups, GUI objects), Art & video, Sound & music, Story, Level requirements.'],
      ex: {
        n: 'game-flow.md',
        l: [
          ['✓ Người chơi ghép 3 Tile cùng màu', '✓ The player matches 3 same-colour tiles'],
          ['✗ Người chơi kéo chuột từ ô A sang ô B', '✗ The player drags the mouse from A to B'],
        ],
      },
      tip: ['Game flow dùng động từ hành động (ghép, chọn, bắn), không dùng từ giao diện (click, kéo).', 'Game flow uses action verbs (match, select, shoot), not UI words (click, drag).'],
    },
    {
      h: ['Yêu cầu màn chơi', 'Level requirements'],
      tag: ['Màn chơi', 'Levels'],
      p: ['Sơ đồ màn (tuyến tính, phân nhánh, thế giới mở); Lịch xuất hiện tài nguyên (bảng: mỗi hàng 1 màn, mỗi cột 1 loại như vũ khí, kẻ địch, bẫy) để giới thiệu dần; Hạt giống thiết kế màn: mục tiêu, gameplay, liên kết truyện, độ khó.', 'Level diagram (linear, branching, open world); Asset revelation schedule (table: a row per level, a column per asset type such as weapons, enemies, traps) to pace new things; Level design seeds: goals, gameplay, story link, difficulty.'],
    },
    {
      h: ['Lỗi và quy trình', 'Mistakes and process'],
      tag: ['Lỗi', 'Mistakes'],
      p: ['Lỗi: thiếu chi tiết, dạy đời đồng đội, mơ hồ/mâu thuẫn, “GDD từ địa ngục” (quá nhiều thứ), coi thiết kế là của riêng mình, tầm nhìn trôi dạt. Thiết kế màn trên giấy 5 bước: phác + bàn → bản giấy chi tiết → dựng lõi → thêm chi tiết → playtest. Mốc: Concept → Design → Production (Alpha = đủ chức năng) → Testing (Beta, Gold Master).', 'Mistakes: missing detail, patronising, ambiguous/contradictory, the “design document from hell” (too much), owning the design personally, wandering vision. Paper level design in 5 steps: thumbnail + talk → detailed paper → build the core → finer details → playtest. Milestones: Concept → Design → Production (Alpha = functionally complete) → Testing (Beta, Gold Master).'],
    },
    { h: ['Cho, Khi, Thì', 'Given, When, Then'], tag: ['Nghiệm thu', 'Acceptance'], p: ['Tình huống ban đầu, hành động, kết quả thấy được. Mỗi luật quan trọng cần ít nhất một câu như vậy.', 'Starting state, action, visible result. Each important rule needs at least one.'], tip: ['Câu có chữ “hợp lý” hay “mượt” thì chưa kiểm tra được.', 'Words like “reasonable” or “smooth” cannot be checked.'] },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Functional spec viết từ góc nhìn của ai?', 'Whose view does the functional spec take?'],
      o: [['Người chơi', 'The player'], ['Hệ thống', 'The system'], ['Nhà đầu tư', 'The investor'], ['Trình biên dịch', 'The compiler']],
      a: 0,
      e: ['Chức năng = cái gì, nhìn từ người chơi.', 'Functional = what, from the player\'s view.'],
    },
    {
      t: 'fill',
      q: ['Chọn cách viết Game flow đúng:', 'Pick the right game-flow wording:'],
      doc: { n: 'game-flow.md', l: [['Người chơi ___ 3 Tile cùng màu', 'The player ___ 3 same-colour tiles'], ['để tạo combo.', 'to make a combo.']] },
      o: [['ghép', 'matches'], ['click chuột trái vào', 'left-clicks'], ['kéo chuột qua', 'mouse-drags'], ['nhấn phím Enter với', 'presses Enter on']],
      a: 0,
      e: ['Dùng động từ hành động, không dùng thao tác giao diện.', 'Use action verbs, not UI actions.'],
    },
    {
      t: 'mc',
      q: ['Bảng có mỗi hàng 1 màn, mỗi cột 1 loại vật cản dùng để làm gì?', 'A table with a row per level and a column per obstacle type is for...'],
      o: [
        ['Giới thiệu yếu tố mới đúng nhịp', 'Pacing when new elements appear'],
        ['Tính lương', 'Payroll'],
        ['Lưu điểm cao', 'Storing high scores'],
        ['Liệt kê bug', 'Listing bugs'],
      ],
      a: 0,
      e: ['Đó là Asset Revelation Schedule.', 'That\'s the Asset Revelation Schedule.'],
    },
    {
      t: 'mc',
      q: ['Alpha nghĩa là gì?', 'What does Alpha mean?'],
      o: [
        ['Đủ chức năng (functionally complete)', 'Functionally complete'],
        ['Bản phát hành cuối', 'Final release'],
        ['Chỉ có ý tưởng', 'Only an idea'],
        ['Bản marketing', 'Marketing build'],
      ],
      a: 0,
      e: ['Alpha đủ chức năng; Beta là bản có thể phát hành đầu tiên; Gold Master là bản phát hành.', 'Alpha is feature-complete; Beta is the first potential release; Gold Master ships.'],
    },
    {
      t: 'mc',
      q: ['“GDD từ địa ngục” là lỗi gì?', 'What is the “design document from hell”?'],
      o: [
        ['Quá nhiều nội dung, cần cắt bớt', 'Too much content, needs cutting'],
        ['Font chữ xấu', 'Ugly font'],
        ['Thiếu ảnh', 'No pictures'],
        ['Viết bằng tiếng Anh', 'Written in English'],
      ],
      a: 0,
      e: ['Cắt tính năng không cần thiết hoặc để dành cho phần sau.', 'Cut non-essential features or save them for a sequel.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp 5 bước thiết kế màn trên giấy:', 'Order the 5 paper level design steps:'],
      items: [
        ['Phác nhanh và bàn với lead', 'Thumbnail and discuss with the lead'],
        ['Vẽ bản giấy chi tiết đúng tỉ lệ', 'Detailed to-scale paper map'],
        ['Dựng phần lõi của màn', 'Build the level\'s core'],
        ['Thêm chi tiết và trau chuốt', 'Add finer details'],
        ['Playtest', 'Play test'],
      ],
      e: ['Phác → chi tiết → lõi → trau chuốt → playtest.', 'Thumbnail → detail → core → polish → playtest.'],
    },
    { t: 'mc', q: ['Câu nghiệm thu nào kiểm tra được?', 'Which acceptance line can be checked?'], o: [['Cho túi đầy, khi mở rương, thì món thừa vào hộp thư', 'Given a full bag, when a chest opens, then extra items go to mail'], ['Rương mở ra phải thật đã', 'Opening must feel great'], ['Hệ thống xử lý hợp lý khi túi đầy', 'A full bag is handled sensibly'], ['Không có lỗi', 'There are no bugs']], a: 0, e: ['Có tình huống, hành động và kết quả nhìn thấy.', 'It has a state, an action and a visible result.'] },
    { t: 'mc', q: ['Trong flowchart, hình thoi dùng cho gì?', 'In a flowchart, what is a diamond for?'], o: [['Màn hình', 'A screen'], ['Câu hỏi có nhiều nhánh trả lời', 'A question with several answers'], ['Điểm kết thúc', 'The end'], ['Ghi chú', 'A note']], a: 1, e: ['Mỗi nhánh đi ra từ hình thoi cần một nhãn như Có hoặc Không.', 'Label every branch leaving it, such as Yes or No.'] },
    { t: 'mc', q: ['Người chơi bấm nút Mua 5 lần trong một giây. Đặc tả nên ghi gì?', 'A player taps Buy five times in a second. What should the spec say?'], o: [['Mua 5 lần cho nhanh', 'Buy five times'], ['Không cần ghi vì hiếm', 'Nothing, it is rare'], ['Chỉ mua một lần, nút khóa cho tới khi có kết quả', 'One purchase only; the button locks until a result arrives'], ['Để lập trình viên tự quyết', 'Let the coder decide']], a: 2, e: ['Bấm nhiều lần là chuyện hằng ngày trên điện thoại, nhất là khi mạng chậm.', 'Repeated taps are everyday behaviour on phones, especially on slow networks.'] },
    { t: 'mc', q: ['Mục “Ngoài phạm vi” có tác dụng gì?', 'What does “Out of scope” do?'], o: [['Liệt kê lỗi đã biết', 'Lists known bugs'], ['Ghi tên người nghỉ', 'Lists absentees'], ['Dành cho ý tưởng không ai thích', 'Stores unloved ideas'], ['Nói trước điều cố ý chưa làm, tránh hiểu lầm là quên', 'States what is left out on purpose, so nobody thinks you forgot']], a: 3, e: ['Một dòng ngoài phạm vi tiết kiệm được một cuộc họp.', 'One out-of-scope line can save a meeting.'] },
    { t: 'fill', q: ['Hoàn thành câu nghiệm thu:', 'Complete the acceptance line:'], doc: { n: 'nghiem-thu.md', l: [['Cho người chơi còn 0 mạng', 'Given the player has 0 lives'], ['Khi bấm Chơi', 'When they tap Play'], ['Thì ___', 'Then ___']] }, o: [['hiện popup hồi mạng, không vào màn', 'the refill popup shows and the level does not start'], ['game xử lý phù hợp', 'the game reacts properly'], ['người chơi thấy vui', 'the player is happy'], ['dùng hàm checkLives()', 'call checkLives()']], a: 0, e: ['“Thì” phải là điều nhìn thấy được, không phải cảm giác hay tên hàm.', '“Then” is something visible, not a feeling or a function name.'] },
    { t: 'mc', q: ['Khi hai mục trong đặc tả nói ngược nhau, lập trình viên nên làm gì?', 'Two spec sections contradict each other. What should the programmer do?'], o: [['Chọn cách dễ code hơn và im lặng', 'Pick the easier one silently'], ['Hỏi người viết rồi sửa tài liệu cho khớp', 'Ask the author, then fix the document'], ['Làm cả hai', 'Build both'], ['Bỏ tính năng', 'Drop the feature']], a: 1, e: ['Đoán im lặng biến một lỗi chữ thành một lỗi trong game.', 'A silent guess turns a text bug into a game bug.'] },
  ],
};
export default unit;
