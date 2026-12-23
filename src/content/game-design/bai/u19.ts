// Dựng màn và nhiệm vụ: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u19.ts.
import lecture from '../bai-giang/u19';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Màn chơi hay được dựng từ những khối xám xấu xí. Bài này đi từ tờ giấy phác tới một nhiệm vụ mà người chơi muốn làm.', 'Great levels start as ugly grey blocks. This lesson goes from a paper sketch to a quest people want to do.'],
  src: ['schell', 'fullerton', 'bartle'],
  lecture,
  notes: [
    { h: ['Greybox', 'Greybox'], tag: ['Quy trình', 'Process'], p: ['Dựng bằng khối xám, chơi thử tới khi vui rồi mới làm hình. Sửa lúc này rẻ nhất.', 'Build from grey blocks, test until fun, then make art. Changes are cheapest now.'] },
    { h: ['Sóng căng và thả', 'Tension and release'], tag: ['Nhịp độ', 'Pacing'], p: ['Đỉnh sau thường cao hơn đỉnh trước, giữa các đỉnh có điểm nghỉ.', 'Each peak usually tops the last, with rest points in between.'] },
    { h: ['Ba cách cứu “giết 10 con sói”', 'Three ways to save “kill 10 wolves”'], tag: ['Nhiệm vụ', 'Quests'], p: ['Thêm lý do, thêm lựa chọn, hoặc thêm biến đổi giữa đầu và cuối.', 'Add a reason, a choice, or variation from start to finish.'] },
    { h: ['Câu đố công bằng', 'Fair puzzles'], tag: ['Câu đố', 'Puzzles'], p: ['Mọi manh mối đã có sẵn. Khi biết đáp án, người chơi nên thốt lên “đúng rồi!”, không phải “sao mà biết được?”.', 'Every clue is available. On seeing the answer, players should say “of course!”, not “how could I know?”.'] },
  ],
  ex: [
    { t: 'order', q: ['Sắp xếp quy trình dựng một màn:', 'Order the level-building process:'], items: [['Viết mục tiêu của màn', 'Write the level goal'], ['Phác trên giấy', 'Sketch on paper'], ['Dựng greybox', 'Build a greybox'], ['Chơi thử và sửa', 'Playtest and fix'], ['Trang trí hình và âm thanh', 'Add art and sound']], e: ['Trang trí sau cùng, vì mọi thứ trước đó còn thay đổi.', 'Decorate last because everything before it still changes.'] },
    { t: 'mc', q: ['Vì sao không làm hình đẹp ngay từ đầu?', 'Why not make final art right away?'], o: [['Bố cục còn đổi nhiều, làm hình sớm dễ phải bỏ', 'The layout will change, so early art gets thrown away'], ['Hình đẹp làm game kém vui', 'Good art makes games less fun'], ['Họa sĩ không thích', 'Artists dislike it'], ['Khối xám nhẹ hơn khi phát hành', 'Grey blocks ship smaller']], a: 0, e: ['Bố cục và lối chơi phải vui trước đã.', 'Layout and play must be fun first.'] },
    { t: 'mc', q: ['Ngay sau trận boss căng nhất nên đặt gì?', 'What should follow the toughest boss?'], o: [['Một điểm nghỉ: phần thưởng, cốt truyện, cửa hàng', 'A rest point: reward, story, shop'], ['Một boss khó hơn nữa', 'An even harder boss'], ['Màn hình quảng cáo bắt buộc', 'A forced ad'], ['Bài hướng dẫn cơ bản', 'The basic tutorial']], a: 0, e: ['Khoảng thả giúp người chơi tận hưởng thành quả.', 'Release lets players enjoy what they achieved.'] },
    { t: 'mc', q: ['Câu đố chỉ giải được bằng cách thử hết 100 mã số. Vấn đề là gì?', 'A puzzle is only solvable by trying 100 codes. What is wrong?'], o: [['Thiếu manh mối nên không công bằng', 'No clues, so it is unfair'], ['Quá ngắn', 'Too short'], ['Quá nhiều phần thưởng', 'Too much reward'], ['Không có vấn đề', 'Nothing']], a: 0, e: ['Người chơi nên thua vì chưa nghĩ ra, không phải vì chưa đoán trúng.', 'Players should fail for not seeing it yet, not for guessing wrong.'] },
    { t: 'fill', q: ['Thêm LÝ DO cho nhiệm vụ:', 'Give the quest a REASON:'], doc: { n: 'quest.md', l: [['Việc: đuổi đàn sói', 'Task: drive off the wolves'], ['Vì sao: ___', 'Why: ___'], ['Cách làm: phục kích, đặt bẫy, hoặc tìm nguyên nhân', 'How: ambush, traps, or find the cause']] }, o: [['chúng bắt cừu của làng mỗi đêm', 'they take the village sheep every night'], ['được 50 vàng', 'it pays 50 gold'], ['đủ 10 con', 'ten of them'], ['cấp 5 trở lên', 'level 5 or above']], a: 0, e: ['Phần thưởng là giá, còn lý do là câu chuyện khiến người chơi muốn làm.', 'A reward is a price. A reason is a story that makes players want to act.'] },
  ],
};
export default unit;
