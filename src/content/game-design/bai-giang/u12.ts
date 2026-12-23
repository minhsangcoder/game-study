// Bài giảng: Level Design có ý đồ.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Level là một cuộc trò chuyện', 'A level is a conversation'] },
  { k: 'p', t: ['Mỗi level nói với người chơi một điều: “hãy để ý góc này”, “kết hợp hai thứ đó thử xem”. Nếu bạn không nói được level của mình muốn nói gì, người chơi cũng không cảm thấy gì. **Ý đồ** là câu đó, viết ra trước khi xếp ô.', 'Every level tells the player something: “watch this corner”, “try combining those two”. If you cannot say what yours says, players will feel nothing. **Intent** is that sentence, written before you place a tile.'] },
  { k: 'doc', doc: { n: 'level-24.md', l: [['Ý đồ: dạy rằng phá Băng ở giữa trước sẽ mở cả hai bên', 'Intent: breaking the middle ice first opens both sides'], ['Nội dung: 12 Băng, 2 Xích, 22 lượt', 'Content: 12 ice, 2 chains, 22 moves'], ['Độ khó dự kiến: 46/100, tỉ lệ thua 35%', 'Target difficulty: 46/100, 35% fail rate'], ['Khoảnh khắc đắt giá: Băng giữa vỡ, hai bên sập theo', 'Key moment: the middle breaks and both sides collapse'], ['Đo sau khi thử: ______', 'Measured after testing: ______']] } },
  { k: 'h', t: ['Đo độ khó bằng số', 'Measure difficulty with numbers'] },
  { k: 'p', t: ['“Hơi khó” với bạn là “dễ ợt” với tester và “bó tay” với người mới. Cần một thang chung. Cách làm: chọn vài yếu tố ảnh hưởng, gán trọng số, cộng lại, rồi **so với tỉ lệ thua thật** để chỉnh trọng số.', '“A bit hard” to you is trivial to a tester and hopeless to a beginner. You need a shared scale. Pick a few factors, weight them, add up, then **compare with the real fail rate** to correct the weights.'] },
  { k: 'doc', doc: { n: 'diem-do-kho.md', l: [['DP = số vật cản × 2 + số loại vật cản × 6 + lượt thiếu × 3', 'DP = obstacles × 2 + obstacle types × 6 + missing moves × 3'], ['Level 24: 14 × 2 + 2 × 6 + 2 × 3 = 46', 'Level 24: 14 × 2 + 2 × 6 + 2 × 3 = 46']] } },
  { k: 'p', t: ['Công thức trên là ví dụ. Công thức của bạn sẽ khác, và sẽ sai ở lần đầu. Điều quan trọng là nó cho bạn thứ để so sánh. Vẽ điểm từng level ra, bạn sẽ có đường cong như trong ô dưới:', 'That formula is only an example. Yours will differ and will be wrong at first. What matters is having something to compare. Plot each level and you get a curve like this:'] },
  { k: 'lab', id: 'do-kho' },
  { k: 'h', t: ['Nhịp trong một level', 'Rhythm inside a level'] },
  { k: 'p', t: ['Cùng một độ khó, đặt áp lực ở đầu hay cuối cho cảm giác khác hẳn:', 'With equal difficulty, placing pressure early or late feels completely different:'] },
  { k: 'bang', head: [['', ''], ['Khó dồn về cuối', 'Hard at the end'], ['Khó ngay từ đầu', 'Hard at the start']], rows: [
    [['Cảm giác', 'Feeling'], ['Hồi hộp tăng dần', 'Rising tension'], ['Bí, rồi vỡ òa', 'Stuck, then release']],
    [['Khi thua', 'When losing'], ['Tiếc vì đã gần xong', 'So close'], ['Muốn thử cách khác ngay', 'Retry with a new idea']],
    [['Trợ giúp nên hiện', 'Offer help'], ['Vài lượt cuối', 'In the last moves'], ['Đầu hoặc giữa màn', 'Early or midway']],
  ] },
  { k: 'h', t: ['Dẫn mắt mà không cần mũi tên', 'Guide without arrows'] },
  { k: 'list', items: [['**Ánh sáng và tương phản:** mắt luôn tìm chỗ sáng hoặc khác màu nhất.', '**Light and contrast:** eyes go to the brightest or most different spot.'], ['**Đường nét:** con đường, hàng rào, ống nước chỉ về một phía.', '**Lines:** paths, fences and pipes pointing one way.'], ['**Phần thưởng làm vụn bánh mì:** vài đồng xu dẫn tới lối đi.', '**Breadcrumbs:** a few coins leading to the route.'], ['**Cho thấy trước:** rương nằm sau song sắt khiến người chơi tự hỏi vào bằng đường nào.', '**Foreshadow:** a chest behind bars makes players look for a way in.']] },
  { k: 'hoi', q: ['Tester qua level 24 theo cách bạn không ngờ, nhanh gấp đôi. Phản ứng đầu tiên nên là gì?', 'A tester beats level 24 in an unexpected way, twice as fast. First reaction?'], o: [['Chặn ngay cách đó', 'Block it at once'], ['Xem cách đó có vui không, rồi mới quyết định chặn hay giữ', 'Ask whether it is fun, then decide'], ['Bỏ level', 'Delete the level']], a: 1, e: ['Cách giải bất ngờ mà vui là món quà. Chỉ chặn khi nó làm mọi cách khác thành thừa.', 'A fun surprise solution is a gift. Block it only if it makes every other approach pointless.'] },
  { k: 'lam', h: ['Thực hành: 5 level liền mạch', 'Practice: 5 connected levels'], steps: [['Chọn một vật cản và viết ý đồ một câu cho 5 level.', 'Pick one obstacle and write one-line intents for 5 levels.'], ['Theo thứ tự: giới thiệu, luyện, kết hợp, thử thách, nghỉ.', 'Order: introduce, practise, combine, challenge, rest.'], ['Vẽ ra giấy và chấm điểm độ khó.', 'Sketch on paper and score difficulty.'], ['Cho người khác chơi mà không đưa bản ý đồ. So điều họ nói với điều bạn viết.', 'Let someone play without seeing the intents, then compare.']] },
];
export default lecture;
