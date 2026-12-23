// Yếu tố hình thức & Quyết định: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u6.ts.
import lecture from '../bai-giang/u6';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Ba nguồn kinh điển: Fullerton, Salen & Zimmerman và Sid Meier.', 'Three classics: Fullerton, Salen & Zimmerman and Sid Meier.'],
  src: ['fullerton', 'rules', 'meier'],
  tu: [
    { t: ['Quyết định thú vị', 'Interesting decision'], n: ['Lựa chọn không có đáp án hiển nhiên: mỗi bên được và mất một thứ.', 'A choice with no obvious answer, where each side gains and loses something.'], dung: ['Hỏi người thử vì sao họ chọn. Ai cũng trả lời giống nhau thì đó không phải quyết định.', 'Ask testers why they chose. If all answers match, it was no decision.'], vd: ['Sid Meier dành cả bài nói ở GDC 2012, tên là Interesting Decisions, cho ý này.', 'Sid Meier gave a whole GDC 2012 talk, “Interesting Decisions”, to this idea.'], loi: ['Cho chọn giữa hai thứ mà một thứ hơn hẳn.', 'Offering two options where one is clearly better.'], src: ['meier'] },
    { t: ['Chiến lược trội (dominant strategy)', 'Dominant strategy'], n: ['Cách chơi luôn cho kết quả tốt hơn cách khác, dù đối thủ làm gì.', 'A way of playing that always beats another, whatever the opponent does.'], dung: ['Lập bảng từng cặp. Hàng nào không thua ai thì phải thêm cái giá cho nó.', 'Make a table of pairs. Any row that never loses needs a cost.'], vd: ['Ví dụ minh họa: kiếm B hơn kiếm A mọi mặt mà cùng giá, vậy kiếm A coi như không có trong game.', 'Illustration: sword B beats sword A in everything at the same price, so A might as well not exist.'], loi: ['Tưởng nó chỉ là “chiến thuật mạnh”. Mạnh mà có lúc thua thì không phải trội.', 'Using it for any strong tactic. If it sometimes loses, it is not dominant.'], src: ['wDom'] },
    { t: ['Oẳn tù tì (quan hệ vòng tròn)', 'Rock-paper-scissors (intransitivity)'], n: ['Cách cân bằng mà A thắng B, B thắng C, nhưng C lại thắng A.', 'Balance where A beats B, B beats C, yet C beats A.'], dung: ['Để người chơi đoán được phần nào đối thủ sẽ ra gì. Không đoán được thì chỉ còn may rủi.', 'Let players partly read the opponent, or it is pure luck.'], vd: ['Trò oẳn tù tì là ví dụ gốc: không tay nào mạnh nhất.', 'The hand game itself: no sign is strongest.'], loi: ['Làm mỗi mặt mạnh tuyệt đối, chọn sai là thua ngay.', 'Making each side win totally, so one wrong pick ends it.'], src: ['wBal'] },
    { t: ['Vòng tròn ma thuật (magic circle)', 'Magic circle'], n: ['Khoảng không gian mà luật của trò chơi thay cho luật ngoài đời, trong lúc đang chơi.', 'The space where a game’s rules replace everyday ones while you play.'], dung: ['Dùng để nghĩ xem người chơi bước vào và bước ra khỏi game lúc nào.', 'Use it to think about how players enter and leave.'], vd: ['Salen và Zimmerman đưa cụm từ này vào thiết kế game trong Rules of Play (2003), mượn từ Huizinga.', 'Salen and Zimmerman brought the phrase into game design in Rules of Play (2003), borrowing from Huizinga.'], loi: ['Quên rằng tiền thật và bạn bè thật vẫn lọt vào trong vòng.', 'Forgetting that real money and real friends leak into the circle.'], src: ['wMagic', 'rules'] },
  ],
  lecture,
  nho: [
    ['Tám yếu tố hình thức là bảng kiểm khi game có gì đó sai.', 'The formal elements are a checklist when something feels off.'],
    ['Quyết định cần thông tin, cái giá và hậu quả.', 'A decision needs information, a cost and a consequence.'],
    ['Ngẫu nhiên trước khi chọn tạo bài toán, sau khi chọn tạo hồi hộp.', 'Randomness before a choice makes puzzles, after it makes tension.'],
    ['Hàng nào không thua ai thì các hàng khác sẽ biến mất.', 'A row that never loses erases the others.'],
    ['Ba lựa chọn khác hẳn nhau hơn mười lựa chọn na ná.', 'Three distinct options beat ten similar ones.'],
    ['Đổi một yếu tố của game quen là cách rẻ nhất để có ý mới.', 'Changing one element of a known game is the cheapest new idea.'],
  ],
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
    { h: ['3 câu hỏi cho quyết định', '3 questions for a decision'], tag: ['Kiểm tra', 'Check'], p: ['Có thông tin không, có cái giá không, kết quả có thấy được không.', 'Is there information, is there a cost, is the result visible.'] },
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
    { t: 'mc', q: ['Hai cánh cửa giống hệt nhau, chọn một. Vì sao đây chưa phải quyết định thú vị?', 'Two identical doors, pick one. Why is it not an interesting decision?'], o: [['Người chơi không có thông tin để cân nhắc', 'Players have nothing to weigh'], ['Có quá ít cửa', 'There are too few doors'], ['Cửa không đẹp', 'The doors are ugly'], ['Không có thời gian giới hạn', 'There is no time limit']], a: 0, e: ['Thêm tiếng thở hoặc ánh sáng là có thông tin để đoán.', 'Add breathing or light and there is something to reason about.'] },
    { t: 'mc', q: ['Cờ caro cho mỗi người đúng 12 quân là đổi yếu tố nào?', 'Giving each player exactly 12 pieces changes which element?'], o: [['Người chơi', 'Players'], ['Tài nguyên', 'Resources'], ['Kết quả', 'Outcome'], ['Ranh giới', 'Boundaries']], a: 1, e: ['Quân trở thành thứ có hạn nên phải tính toán.', 'Pieces become scarce, so they must be budgeted.'] },
    { t: 'mc', q: ['Vũ khí mới mạnh hơn, rẻ hơn, nhẹ hơn cây cũ. Vấn đề là gì?', 'A new weapon is stronger, cheaper and lighter. What is wrong?'], o: [['Quá đẹp', 'It is too pretty'], ['Quá nhiều thông tin', 'Too much information'], ['Không còn quyết định, ai cũng chọn nó', 'No decision remains; everyone picks it'], ['Không có vấn đề', 'Nothing']], a: 2, e: ['Một lựa chọn hơn mọi mặt thì xóa các lựa chọn còn lại.', 'An option better in every way erases the others.'] },
    { t: 'mc', q: ['“Chơi có ý nghĩa” cần hành động của người chơi có kết quả thế nào?', '“Meaningful play” needs outcomes that are…'], o: [['Luôn có lợi', 'Always beneficial'], ['Luôn bất ngờ', 'Always surprising'], ['Ẩn đi để bí ẩn', 'Hidden for mystery'], ['Thấy được và gắn với toàn bộ trò chơi', 'Discernible and integrated into the larger game']], a: 3, e: ['Salen và Zimmerman dùng hai từ: discernable và integrated.', 'Salen and Zimmerman use the words discernable and integrated.'] },
    { t: 'order', q: ['Làm một biến thể từ game cũ:', 'Make a variant of an old game:'], items: [['Liệt kê các yếu tố hình thức', 'List the formal elements'], ['Chọn đúng một yếu tố để đổi', 'Pick exactly one to change'], ['Chơi thử bằng giấy 3 ván', 'Play 3 rounds on paper'], ['Ghi hành vi mới xuất hiện', 'Note new behaviour'], ['Giữ, đổi tiếp hoặc bỏ', 'Keep, change again or drop']], e: ['Đổi hai thứ cùng lúc thì không biết thứ nào tạo ra khác biệt.', 'Change two things and you cannot tell which made the difference.'] },
    { t: 'mc', q: ['Vòng lặp cốt lõi của game trồng trọt là gì?', 'What is the core loop of a farming game?'], o: [['Mở game, xem quảng cáo', 'Launch, watch an ad'], ['Trồng, chờ, thu hoạch, bán, mua hạt mới', 'Plant, wait, harvest, sell, buy seeds'], ['Màn 1, màn 2, màn 3', 'Level 1, 2, 3'], ['Đọc cốt truyện một lần', 'Read the story once']], a: 1, e: ['Vòng lặp là chuỗi việc lặp lại, bước cuối nuôi bước đầu.', 'A loop repeats, and its last step feeds the first.'] },
  ],
};
export default unit;
