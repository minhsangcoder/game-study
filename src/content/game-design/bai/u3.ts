// Đặc tả chức năng & kỹ thuật: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u3.ts.
import lecture from '../bai-giang/u3';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Đây là phần GD viết nhiều nhất. Nhớ câu: chức năng = CÁI GÌ, kỹ thuật = NHƯ THẾ NÀO.', 'This is what a GD writes most. Remember: functional = WHAT, technical = HOW.'],
  src: ['ryan2'],
  lecture,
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
  ],
};
export default unit;
