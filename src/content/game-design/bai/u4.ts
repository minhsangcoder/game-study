// Canvas & MVP: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u4.ts.
import lecture from '../bai-giang/u4';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Cách Đại học Tartu dạy sinh viên viết GDD ngắn gọn cho dự án đầu tay.', 'How the University of Tartu teaches a short GDD for a first project.'],
  src: ['ut'],
  lecture,
  notes: [
    {
      h: ['Tóm tắt bằng 6 câu hỏi', 'Summary in 6 questions'],
      tag: ['Tóm tắt', 'Summary'],
      p: ['Mục tiêu của người chơi? Bắt đầu thế nào, làm gì? Game phản hồi hành động ra sao? Game thay đổi theo thời gian, tiến độ thế nào? Người chơi phải làm gì để theo kịp? Thắng, thua thế nào?', 'What is the player\'s aim? How do they start and what do they do? How does the game respond? How does it change over time or progress? What must the player do to keep up? How do they fail and succeed?'],
    },
    {
      h: ['Game Design Canvas', 'Game Design Canvas'],
      tag: ['Công cụ', 'Tool'],
      p: ['Một trang chia ô để nhìn toàn cảnh. Các ô cần mô tả kỹ: nghiên cứu thị trường (kèm ảnh game tương tự), meta-game, cốt truyện/bối cảnh/chủ đề, phong cách hình ảnh, mockup màn đầu.', 'A one-page grid for the big picture. Cells to detail: market research (with screenshots of similar games), meta-game, story/setting/theme, visual style, first-level mockup.'],
    },
    {
      h: ['MVP', 'MVP'],
      tag: ['Phạm vi', 'Scope'],
      p: ['Minimum Viable Product: bản nhỏ nhất chơi được để kiểm chứng ý tưởng. GDD kết thúc bằng danh sách việc cần làm cho MVP.', 'Minimum Viable Product: the smallest playable build that tests the idea. The GDD ends with a task list for the MVP.'],
      tip: ['Prototype giấy: nêu ý định, phạm vi, mục đích, quy mô rồi mới làm.', 'Paper prototype: state intention, scope, purpose and scale first.'],
    },
    {
      h: ['Pitch 3 phút', 'The 3-minute pitch'],
      tag: ['Thuyết trình', 'Pitch'],
      p: ['2–4 slide, 3 phút nói về: đội, ý tưởng game, MVP dự kiến cho mốc đầu; 1 phút hỏi đáp.', '2–4 slides, 3 minutes on: the team, the game idea, the planned MVP for the first milestone; 1 minute Q&A.'],
    },
  ],
  ex: [
    {
      t: 'mc',
      q: ['MVP là gì?', 'What is an MVP?'],
      o: [
        ['Bản nhỏ nhất chơi được để kiểm chứng ý tưởng', 'Smallest playable build that tests the idea'],
        ['Người chơi giỏi nhất', 'Most valuable player'],
        ['Bản đầy đủ mọi tính năng', 'Build with every feature'],
        ['Trailer quảng cáo', 'A trailer'],
      ],
      a: 0,
      e: ['Minimum Viable Product.', 'Minimum Viable Product.'],
    },
    {
      t: 'fill',
      q: ['Hoàn thành câu hỏi tóm tắt còn thiếu:', 'Complete the missing summary question:'],
      doc: {
        n: 'summary.md',
        l: [['1. Mục tiêu của người chơi?', '1. The player\'s aim?'], ['...', '...'], ['6. Người chơi ___ thế nào?', '6. How does the player ___?']],
      },
      o: [['thắng và thua', 'fail and succeed'], ['mua skin', 'buy skins'], ['đổi tên', 'rename'], ['đăng nhập', 'log in']],
      a: 0,
      e: ['Điều kiện thắng/thua luôn phải rõ.', 'Win and lose conditions must be clear.'],
    },
    {
      t: 'mc',
      q: ['Ô “nghiên cứu thị trường” nên kèm gì?', 'What goes with the “market research” cell?'],
      o: [
        ['Ảnh chụp game tương tự', 'Screenshots of similar games'],
        ['Mã nguồn', 'Source code'],
        ['Hóa đơn', 'Invoices'],
        ['Nhạc nền', 'Background music'],
      ],
      a: 0,
      e: ['So sánh với game cùng loại để thấy chỗ đứng.', 'Compare with similar games to find your place.'],
    },
    {
      t: 'mc',
      q: ['Pitch 3 phút nói về những gì?', 'What does the 3-minute pitch cover?'],
      o: [
        ['Đội, ý tưởng, MVP mốc đầu', 'Team, idea, first-milestone MVP'],
        ['Toàn bộ code', 'All the code'],
        ['Lịch sử ngành game', 'Game industry history'],
        ['Giá cổ phiếu', 'Stock price'],
      ],
      a: 0,
      e: ['Ngắn, đúng 3 ý.', 'Short, three points.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp các mục của GDD kiểu Tartu:', 'Order the Tartu-style GDD:'],
      items: [
        ['Tên game và thành viên', 'Game name and members'],
        ['Tóm tắt 6 câu hỏi', '6-question summary'],
        ['Game Design Canvas', 'Game Design Canvas'],
        ['Mô tả chi tiết các ô', 'Detailed cell descriptions'],
        ['Danh sách việc cho MVP', 'MVP task list'],
      ],
      e: ['Từ tổng quan đến việc cụ thể.', 'From overview to concrete tasks.'],
    },
  ],
};
export default unit;
