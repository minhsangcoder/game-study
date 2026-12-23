// Dựng màn và nhiệm vụ: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u19.ts.
import lecture from '../bai-giang/u19';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Màn chơi hay được dựng từ những khối xám xấu xí. Bài này đi từ tờ giấy phác tới một nhiệm vụ mà người chơi muốn làm.', 'Great levels start as ugly grey blocks. This lesson goes from a paper sketch to a quest people want to do.'],
  src: ['schell', 'fullerton', 'bartle'],
  lecture,
  nho: [
    ['Khối xám vui rồi mới vẽ đẹp.', 'Fun in grey boxes first, art later.'],
    ['Nhịp căng và nghỉ xen nhau, đỉnh sau cao hơn đỉnh trước.', 'Alternate tension and rest, with rising peaks.'],
    ['Mọi khoảng cách dựa vào bộ thước đo của nhân vật.', 'Every distance comes from the character’s metrics.'],
    ['Vật mốc giúp người chơi tự biết đường.', 'Landmarks let players navigate alone.'],
    ['Trận hay ghép nhiều vai quái, không chỉ thêm số lượng.', 'Good fights mix enemy roles, not just numbers.'],
    ['Kiểm tra mọi chỗ có thể kẹt vĩnh viễn.', 'Check everywhere players could get stuck forever.'],
    ['Nhiệm vụ cần lý do, lựa chọn và dư âm.', 'Quests need a reason, a choice and an echo.'],
  ],
  notes: [
    { h: ['Greybox', 'Greybox'], tag: ['Quy trình', 'Process'], p: ['Dựng bằng khối xám, chơi thử tới khi vui rồi mới làm hình. Sửa lúc này rẻ nhất.', 'Build from grey blocks, test until fun, then make art. Changes are cheapest now.'] },
    { h: ['Sóng căng và thả', 'Tension and release'], tag: ['Nhịp độ', 'Pacing'], p: ['Đỉnh sau thường cao hơn đỉnh trước, giữa các đỉnh có điểm nghỉ.', 'Each peak usually tops the last, with rest points in between.'] },
    { h: ['Ba cách cứu “giết 10 con sói”', 'Three ways to save “kill 10 wolves”'], tag: ['Nhiệm vụ', 'Quests'], p: ['Thêm lý do, thêm lựa chọn, hoặc thêm biến đổi giữa đầu và cuối.', 'Add a reason, a choice, or variation from start to finish.'] },
    { h: ['Câu đố công bằng', 'Fair puzzles'], tag: ['Câu đố', 'Puzzles'], p: ['Mọi manh mối đã có sẵn. Khi biết đáp án, người chơi nên thốt lên “đúng rồi!”, không phải “sao mà biết được?”.', 'Every clue is available. On seeing the answer, players should say “of course!”, not “how could I know?”.'] },
    { h: ['Đo trước, dựng sau', 'Measure, then build'], tag: ['Thước đo', 'Metrics'], p: ['Ghi khả năng nhảy, chạy, tầm đánh rồi mới đặt khoảng cách. Đổi thông số nhân vật thì phải soát lại mọi màn.', 'Record jump, run and reach before placing gaps. Change the character and every level needs a recheck.'] },
  ],
  ex: [
    { t: 'order', q: ['Sắp xếp quy trình dựng một màn:', 'Order the level-building process:'], items: [['Viết mục tiêu của màn', 'Write the level goal'], ['Phác trên giấy', 'Sketch on paper'], ['Dựng greybox', 'Build a greybox'], ['Chơi thử và sửa', 'Playtest and fix'], ['Trang trí hình và âm thanh', 'Add art and sound']], e: ['Trang trí sau cùng, vì mọi thứ trước đó còn thay đổi.', 'Decorate last because everything before it still changes.'] },
    { t: 'mc', q: ['Vì sao không làm hình đẹp ngay từ đầu?', 'Why not make final art right away?'], o: [['Bố cục còn đổi nhiều, làm hình sớm dễ phải bỏ', 'The layout will change, so early art gets thrown away'], ['Hình đẹp làm game kém vui', 'Good art makes games less fun'], ['Họa sĩ không thích', 'Artists dislike it'], ['Khối xám nhẹ hơn khi phát hành', 'Grey blocks ship smaller']], a: 0, e: ['Bố cục và lối chơi phải vui trước đã.', 'Layout and play must be fun first.'] },
    { t: 'mc', q: ['Ngay sau trận boss căng nhất nên đặt gì?', 'What should follow the toughest boss?'], o: [['Một điểm nghỉ: phần thưởng, cốt truyện, cửa hàng', 'A rest point: reward, story, shop'], ['Một boss khó hơn nữa', 'An even harder boss'], ['Màn hình quảng cáo bắt buộc', 'A forced ad'], ['Bài hướng dẫn cơ bản', 'The basic tutorial']], a: 0, e: ['Khoảng thả giúp người chơi tận hưởng thành quả.', 'Release lets players enjoy what they achieved.'] },
    { t: 'mc', q: ['Câu đố chỉ giải được bằng cách thử hết 100 mã số. Vấn đề là gì?', 'A puzzle is only solvable by trying 100 codes. What is wrong?'], o: [['Thiếu manh mối nên không công bằng', 'No clues, so it is unfair'], ['Quá ngắn', 'Too short'], ['Quá nhiều phần thưởng', 'Too much reward'], ['Không có vấn đề', 'Nothing']], a: 0, e: ['Người chơi nên thua vì chưa nghĩ ra, không phải vì chưa đoán trúng.', 'Players should fail for not seeing it yet, not for guessing wrong.'] },
    { t: 'fill', q: ['Thêm LÝ DO cho nhiệm vụ:', 'Give the quest a REASON:'], doc: { n: 'quest.md', l: [['Việc: đuổi đàn sói', 'Task: drive off the wolves'], ['Vì sao: ___', 'Why: ___'], ['Cách làm: phục kích, đặt bẫy, hoặc tìm nguyên nhân', 'How: ambush, traps, or find the cause']] }, o: [['chúng bắt cừu của làng mỗi đêm', 'they take the village sheep every night'], ['được 50 vàng', 'it pays 50 gold'], ['đủ 10 con', 'ten of them'], ['cấp 5 trở lên', 'level 5 or above']], a: 0, e: ['Phần thưởng là giá, còn lý do là câu chuyện khiến người chơi muốn làm.', 'A reward is a price. A reason is a story that makes players want to act.'] },
    { t: 'mc', q: ['Nhân vật nhảy xa tối đa 4 ô. Hố nào hợp cho người mới?', 'Max jump is 4 tiles. Which gap suits beginners?'], o: [['2 ô', '2 tiles'], ['4 ô', '4 tiles'], ['4,5 ô', '4.5 tiles'], ['3,9 ô', '3.9 tiles']], a: 0, e: ['Chừa khoảng sai số lớn khi người chơi còn đang học.', 'Leave a wide margin while players are learning.'] },
    { t: 'mc', q: ['Lập trình viên đổi tốc độ chạy từ 6 lên 7 ô/giây. Việc cần làm với các màn đã dựng?', 'Run speed goes from 6 to 7 tiles/s. What about existing levels?'], o: [['Không cần gì', 'Nothing'], ['Soát lại mọi chỗ nhảy có đà và các đoạn đuổi bắt', 'Recheck running jumps and chase sections'], ['Xóa hết', 'Delete them'], ['Đổi màu nền', 'Change the background']], a: 1, e: ['Tốc độ đổi thì tầm nhảy khi chạy và nhịp cũng đổi.', 'Speed changes running jump distance and pacing.'] },
    { t: 'mc', q: ['Hành lang 30 ô, chạy 6 ô/giây. Mất bao lâu?', 'A 30-tile corridor at 6 tiles/s takes…'], o: [['3 giây', '3 seconds'], ['6 giây', '6 seconds'], ['5 giây', '5 seconds'], ['18 giây', '18 seconds']], a: 2, e: ['30 ÷ 6 = 5. Hành lang trống 5 giây là khá dài, nên có gì đó để nhìn.', '30 ÷ 6 = 5. Five empty seconds is long, so give players something to see.'] },
    { t: 'mc', q: ['Khu đầu tiên có luật mới nên đặt trong hoàn cảnh nào?', 'Where should a new rule first appear?'], o: [['Giữa trận boss', 'Mid boss fight'], ['Trên vực sâu', 'Over a deadly pit'], ['Sau khi hết giờ', 'After time runs out'], ['Chỗ an toàn, ngã không mất gì', 'Somewhere safe where failing costs nothing']], a: 3, e: ['Người chơi cần thử sai để học.', 'Players learn by trying and failing.'] },
    { t: 'order', q: ['Sắp xếp vai trò các khu trong một màn:', 'Order the area roles in a level:'], items: [['Báo trước', 'Foreshadow'], ['Dạy', 'Teach'], ['Luyện', 'Practise'], ['Kiểm tra', 'Test'], ['Nghỉ', 'Rest']], e: ['Như bảng nhịp của tài liệu mẫu.', 'As in the sample’s beat table.'] },
    { t: 'mc', q: ['Người chơi thử đi lạc vào góc trống 40 giây. Sửa thế nào mà không thêm mũi tên?', 'Testers wander into an empty corner for 40 seconds. Fix it without an arrow:'], o: [['Khóa hẳn camera', 'Lock the camera'], ['Làm góc đó tối hơn, cho mốc đích hiện rõ từ xa', 'Darken the corner and make the goal landmark visible from afar'], ['Thêm popup', 'Add a popup'], ['Cho họ chết', 'Kill them']], a: 1, e: ['Ánh sáng và mốc cao giúp người chơi tự định hướng.', 'Light and tall landmarks let players orient themselves.'] },
  ],
};
export default unit;
