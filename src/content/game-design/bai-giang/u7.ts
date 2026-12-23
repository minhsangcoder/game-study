// Bài giảng: Tâm lý người chơi.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Flow: vùng ở giữa chán và nản', 'Flow: between bored and stressed'] },
  { k: 'p', t: ['Bạn từng ngẩng lên và thấy đã 2 giờ sáng. Csikszentmihalyi gọi trạng thái đó là **flow**. Nó cần ba điều: mục tiêu rõ, phản hồi tức thì, và thử thách vừa khớp kỹ năng.', 'You look up and it is 2 a.m. Csikszentmihalyi called that state **flow**. It needs clear goals, immediate feedback, and a challenge that matches skill.'] },
  { k: 'p', t: ['Điều khó là kỹ năng luôn tăng. Độ khó đứng yên thì hôm nay vừa sức, tuần sau đã chán. Hãy tự kéo thử:', 'The tricky part is that skill keeps growing. Fixed difficulty fits today and bores next week. Try it yourself:'] },
  { k: 'lab', id: 'do-kho' },
  { k: 'p', t: ['Khi bật nhịp răng cưa, vài màn khó được theo sau bởi một màn dễ. Màn dễ đó không thừa: nó cho người chơi thấy mình đã giỏi lên.', 'With the sawtooth on, hard levels are followed by an easy one. That easy level is not waste: it lets players feel how much they improved.'] },
  { k: 'h', t: ['Vui là lúc não học được', 'Fun is the brain learning'] },
  { k: 'p', t: ['Raph Koster cho rằng niềm vui của game là niềm vui nhận ra khuôn mẫu. Cờ caro 3×3 vui khi bạn còn nhỏ và hết vui đúng lúc bạn hiểu rằng đi đúng thì luôn hòa. Game không đổi, chỉ có não bạn đã học xong.', 'Raph Koster argues that game fun is the joy of grasping patterns. Tic-tac-toe is fun as a child and dies the moment you see that good play always draws. The game did not change; your brain finished it.'] },
  { k: 'list', items: [['Quá nhiều khuôn mẫu cùng lúc: thấy **ồn**, bỏ cuộc.', 'Too many patterns at once feels like **noise**, and players quit.'], ['Không còn khuôn mẫu mới: thấy **nhàm**, bỏ cuộc.', 'No new patterns feels **stale**, and players quit.'], ['Mỗi lần thêm một khuôn mẫu, rồi trộn với khuôn mẫu cũ: người chơi ở lại.', 'One new pattern at a time, then mixed with old ones, keeps them.']] },
  { k: 'h', t: ['Động lực bên trong và bên ngoài', 'Intrinsic and extrinsic motivation'] },
  { k: 'p', t: ['Thuyết tự quyết (Deci và Ryan) nói con người gắn bó khi thấy mình **tự chủ** (được chọn), **có năng lực** (giỏi lên) và **gắn kết** (thuộc về một nhóm). Phần thưởng bên ngoài như quà đăng nhập kéo người ta vào cửa, nhưng nếu chỉ có quà thì hết quà là hết chơi.', 'Self-determination theory (Deci and Ryan) says people stay when they feel **autonomy** (choice), **competence** (growth) and **relatedness** (belonging). Extrinsic rewards such as login gifts bring people to the door, but if gifts are all there is, they leave when gifts stop.'] },
  { k: 'h', t: ['Bốn kiểu người chơi của Bartle', 'Bartle’s four player types'] },
  { k: 'bang', head: [['Kiểu', 'Type'], ['Muốn', 'Wants'], ['Trong một bang hội', 'In a guild']], rows: [
    ['Achiever', ['Hoàn thành, sưu tầm', 'Completion, collection'], ['Đua chỉ tiêu tuần', 'Chases the weekly goal']],
    ['Explorer', ['Hiểu hệ thống, tìm bí mật', 'Systems and secrets'], ['Viết hướng dẫn cho người khác', 'Writes guides']],
    ['Socializer', ['Trò chuyện, giúp đỡ', 'Chat and help'], ['Giữ cho nhóm vui', 'Keeps the group alive']],
    ['Killer', ['Tác động lên người khác', 'Impact on others'], ['Dẫn đầu bang chiến', 'Leads guild wars']],
  ] },
  { k: 'nho', kind: 'luu-y', t: ['Một người thường pha nhiều kiểu và đổi theo ngày. Hãy dùng bảng này để kiểm tra game có bỏ quên ai không, đừng dùng để dán nhãn từng người.', 'People mix types and change by the day. Use the table to check whom your game forgets, not to label individuals.'] },
  { k: 'hoi', q: ['Người chơi giỏi than game chán, người mới than game khó. Cách nào hợp lý nhất?', 'Experts are bored and newcomers are stuck. What is the most sensible fix?'], o: [['Lấy độ khó trung bình cho tất cả', 'Average the difficulty for everyone'], ['Để mục tiêu chính vừa sức, thêm mục tiêu phụ khó cho người giỏi', 'Keep the main goal fair and add hard optional goals'], ['Tăng thưởng đăng nhập', 'Raise login rewards']], a: 1, e: ['Mục tiêu phụ như 3 sao hay huy hiệu để người chơi tự chọn mức thử thách, vừa có flow vừa có cảm giác tự chủ.', 'Optional goals such as 3 stars let players choose their challenge, giving both flow and autonomy.'] },
  { k: 'lam', h: ['Thực hành: nhật ký cảm xúc', 'Practice: an emotion diary'], steps: [['Chơi một game mới trong 20 phút.', 'Play a new game for 20 minutes.'], ['Mỗi 2 phút chấm một điểm từ -2 (nản hoặc chán) đến +2 (cuốn).', 'Every 2 minutes rate from -2 (stressed or bored) to +2 (absorbed).'], ['Nối các điểm thành đường. Ở chỗ thấp nhất, ghi rõ là do quá khó hay quá dễ.', 'Join the points. At the lowest one, note whether it was too hard or too easy.']] },
];
export default lecture;
