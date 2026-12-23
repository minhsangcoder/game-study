// Yếu tố hình thức & Quyết định: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u6.ts.
import lecture from '../bai-giang/u6';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Ba nguồn kinh điển: Fullerton, Salen & Zimmerman và Sid Meier.', 'Three classics: Fullerton, Salen & Zimmerman and Sid Meier.'],
  src: ['fullerton', 'rules', 'meier'],
  lecture,
  notes: [
    {
      h: ['8 yếu tố hình thức', '8 formal elements'],
      tag: ['Fullerton', 'Fullerton'],
      p: ['Người chơi, Mục tiêu, Thủ tục (hành động được phép), Luật, Tài nguyên, Xung đột, Ranh giới, Kết quả. Thiếu một yếu tố thì thường chưa phải là game.', 'Players, Objectives, Procedures (allowed actions), Rules, Resources, Conflict, Boundaries, Outcome. Missing one usually means it isn\'t a game yet.'],
    },
    {
      h: ['Chơi có ý nghĩa', 'Meaningful play'],
      tag: ['Rules of Play', 'Rules of Play'],
      p: ['Hành động có ý nghĩa khi kết quả của nó nhận ra được (người chơi thấy ngay) và gắn kết (ảnh hưởng tới diễn biến về sau).', 'An action is meaningful when its outcome is discernible (the player can see it) and integrated (it affects the larger game later).'],
      tip: ['Mỗi lượt ghép phải có phản hồi rõ: điểm, hiệu ứng, âm thanh.', 'Every match needs clear feedback: score, effect, sound.'],
    },
    {
      h: ['Chuỗi quyết định thú vị', 'A series of interesting decisions'],
      tag: ['Sid Meier', 'Sid Meier'],
      p: ['Sid Meier (GDC 2012): game là chuỗi quyết định thú vị. Quyết định nhàm khi một lựa chọn luôn đúng rõ ràng, hoặc khi chọn mù không có thông tin. Quyết định hay có đánh đổi và phụ thuộc tình huống.', 'Sid Meier (GDC 2012): a game is a series of interesting decisions. A choice is dull if one option is obviously best or if it\'s a blind guess. Good choices have trade-offs and depend on the situation.'],
    },
    {
      h: ['Vòng lặp cốt lõi', 'The core loop'],
      tag: ['Thực hành', 'Practice'],
      p: ['Chuỗi hành động lặp lại nhiều nhất: hành động → phản hồi/phần thưởng → tiến bộ → lặp lại. Thuật ngữ phổ biến trong ngành, không thuộc một tác giả cụ thể.', 'The most repeated chain of actions: act → feedback/reward → progress → repeat. A common industry term, not from one author.'],
      ex: {
        n: 'core-loop.md',
        l: [
          ['Ghép Tile → nổ, cộng điểm', 'Match tiles → clear, score'],
          ['→ tạo Special Tile', '→ create a Special Tile'],
          ['→ đạt mốc, qua phase', '→ hit target, next phase'],
        ],
      },
    },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Yếu tố nào KHÔNG thuộc 8 yếu tố hình thức của Fullerton?', 'Which is NOT one of Fullerton\'s 8 formal elements?'],
      o: [['Đồ họa 3D', '3D graphics'], ['Xung đột', 'Conflict'], ['Tài nguyên', 'Resources'], ['Ranh giới', 'Boundaries']],
      a: 0,
      e: ['Đồ họa là trình bày, không phải yếu tố hình thức.', 'Graphics are presentation, not a formal element.'],
    },
    {
      t: 'mc',
      q: ['Theo Sid Meier, quyết định nào là nhàm chán?', 'Per Sid Meier, which decision is dull?'],
      o: [
        ['Một lựa chọn luôn đúng rõ ràng', 'One option is always obviously best'],
        ['Đánh đổi giữa rủi ro và phần thưởng', 'Trading risk for reward'],
        ['Lựa chọn phụ thuộc tình huống', 'A choice that depends on context'],
        ['Lựa chọn có hệ quả lâu dài', 'A choice with lasting effects'],
      ],
      a: 0,
      e: ['Không có đánh đổi thì không cần suy nghĩ.', 'No trade-off means no thinking.'],
    },
    {
      t: 'fill',
      q: ['Hoàn thành định nghĩa chơi có ý nghĩa:', 'Complete the definition of meaningful play:'],
      doc: { n: 'meaningful.md', l: [['Kết quả phải ___', 'Outcomes must be ___'], ['và gắn kết với game.', 'and integrated into the game.']] },
      o: [['nhận ra được', 'discernible'], ['ngẫu nhiên', 'random'], ['ẩn đi', 'hidden'], ['trả phí', 'paid']],
      a: 0,
      e: ['Người chơi phải thấy được hành động của mình gây ra gì.', 'Players must see what their action did.'],
    },
    {
      t: 'mc',
      q: ['“Hết 7 giây chưa nổ thì thua” thuộc yếu tố nào?', '“Lose if nothing clears within 7 seconds” is which element?'],
      o: [['Luật (Rules)', 'Rules'], ['Người chơi', 'Players'], ['Ranh giới', 'Boundaries'], ['Tài nguyên', 'Resources']],
      a: 0,
      e: ['Đó là luật giới hạn hành động và quyết định kết quả.', 'It\'s a rule that constrains play.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp một vòng lặp cốt lõi:', 'Order a core loop:'],
      items: [['Hành động', 'Act'], ['Phản hồi / phần thưởng', 'Feedback / reward'], ['Tiến bộ', 'Progress'], ['Lặp lại', 'Repeat']],
      e: ['Hành động → phần thưởng → tiến bộ → lặp lại.', 'Act → reward → progress → repeat.'],
    },
  ],
};
export default unit;
