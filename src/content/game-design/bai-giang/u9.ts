// Bài giảng: Cân bằng và thiết kế màn.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Cân bằng là giữ cho lựa chọn còn sống', 'Balance keeps choices alive'] },
  { k: 'p', t: ['Cân bằng không có nghĩa là mọi thứ ngang nhau. Nó nghĩa là **không có lựa chọn nào khiến các lựa chọn khác thành thừa**. Khi có một cách chơi luôn tốt nhất, game phức tạp của bạn thu lại còn một nút bấm.', 'Balance does not mean everything is equal. It means **no option makes the others pointless**. When one way is always best, your complex game shrinks to a single button.'] },
  { k: 'bang', head: [['Kiểu', 'Type'], ['Ý tưởng', 'Idea'], ['Cách chỉnh', 'How to tune']], rows: [
    [['Bắc cầu', 'Transitive'], ['Mạnh hơn thì đắt hơn', 'Stronger costs more'], ['Vẽ đường giá trị trên chi phí', 'Plot value against cost']],
    [['Không bắc cầu', 'Intransitive'], ['A thắng B, B thắng C, C thắng A', 'A beats B beats C beats A'], ['Bảng thắng thua từng cặp', 'A matchup table']],
    [['Khác loại', 'Incomparable'], ['Bay, tàng hình, hồi máu', 'Flying, stealth, healing'], ['Chỉ playtest mới biết', 'Only playtesting tells']],
  ] },
  { k: 'h', t: ['DPS nói dối ra sao', 'How DPS lies'] },
  { k: 'p', t: ['Người mới thường cân bằng vũ khí bằng DPS (sát thương mỗi giây). Nhưng địch chết theo **số đòn nguyên**, nên đòn cuối luôn thừa sát thương. Cái người chơi cảm nhận là **TTK**, thời gian hạ gục.', 'Beginners balance weapons by DPS. But enemies die in **whole hits**, so the last hit wastes damage. What players feel is **TTK**, time to kill.'] },
  { k: 'doc', doc: { n: 'ttk.md', l: [['số đòn = làm tròn lên(máu ÷ sát thương)', 'hits = round up(HP ÷ damage)'], ['TTK = (số đòn - 1) ÷ số đòn mỗi giây', 'TTK = (hits - 1) ÷ hits per second']] } },
  { k: 'lab', id: 'can-bang' },
  { k: 'p', t: ['Bạn sẽ thấy các **điểm gãy**: máu từ 100 lên 101 khiến búa cần thêm hẳn một đòn. Đó là lý do tăng 1% chỉ số đôi khi đảo lộn cả game, còn tăng 10% lại không ai để ý.', 'You will find **breakpoints**: going from 100 to 101 HP costs the hammer a whole extra hit. That is why a 1% change can flip a game while 10% goes unnoticed.'] },
  { k: 'list', items: [['Mỗi lần chỉ đổi **một** thứ, ghi lại trước và sau.', 'Change **one** thing at a time and log before and after.'], ['Chưa biết đúng hướng thì chỉnh mạnh tay: gấp đôi hoặc giảm nửa. Thấy được tác dụng rồi mới tinh chỉnh.', 'When unsure, change boldly: double or halve. Fine-tune once you see the effect.'], ['Ưu tiên nâng thứ yếu trước khi hạ thứ được yêu thích.', 'Prefer buffing the weak before nerfing the beloved.']] },
  { k: 'h', t: ['Từ công thức tới máy tự đấu', 'From formulas to simulation'] },
  { k: 'p', t: ['Vài công thức gọn để bắt đầu. Con số là ví dụ, hãy thay bằng số của bạn trong bảng tính:', 'A few compact formulas to start from. The numbers are examples, so swap in your own:'] },
  { k: 'list', items: [['**EXP cần để lên cấp:** 100 × cấp^1,5. Cấp 1 cần 100, cấp 10 cần khoảng 3.162, cấp 30 cần khoảng 16.432.', '**EXP to level up:** 100 × level^1.5. Level 1 needs 100, level 10 about 3,162, level 30 about 16,432.'], ['**Sát thương sau giáp:** tấn công × 100 ÷ (100 + giáp). Giáp 100 giảm một nửa, giáp 300 giảm 75%, không bao giờ về 0.', '**Damage after armour:** attack × 100 ÷ (100 + armour). 100 armour halves it, 300 cuts 75%, never reaching 0.'], ['**Máu quái thường:** sát thương trung bình của người chơi × 4, để chết sau khoảng 4 đòn.', '**Normal enemy HP:** average player damage × 4, so it dies in about 4 hits.']] },
  { k: 'p', t: ['Hai nghề đánh nhau ai thắng? Đừng đoán, cho máy đấu 10.000 trận rồi đếm:', 'Which class wins? Do not guess. Let the computer fight 10,000 duels:'] },
  { k: 'ma', n: 'mo-phong.js', l: [
    'const hit = (x, y) => x.atk * (100 / (100 + y.def)) * (Math.random() < x.crit ? 2 : 1);',
    '',
    'function duel(a, b) {',
    '  let hpA = a.hp, hpB = b.hp, turnA = Math.random() < 0.5;  // tung xu xem ai đánh trước',
    '  while (hpA > 0 && hpB > 0) {',
    '    if (turnA) hpB -= hit(a, b); else hpA -= hit(b, a);',
    '    turnA = !turnA;',
    '  }',
    '  return hpA > 0;',
    '}',
    '',
    'let wins = 0;',
    'for (let i = 0; i < 10000; i++) if (duel(swordsman, mage)) wins++;',
    'console.log(wins / 100 + "%");  // ví dụ mục tiêu: 45 đến 55%',
  ] },
  { k: 'h', t: ['Dạy bằng màn chơi: 4 bước', 'Teaching through levels: 4 steps'] },
  { k: 'vd', h: ['Bệ gỗ sập khi đứng lên', 'A platform that collapses'], t: [['**Giới thiệu:** bệ sập nằm sát mặt đất. Rơi cũng không sao, người chơi tự hiểu.', '**Introduce:** it sits just above ground. Falling is harmless and players learn alone.'], ['**Phát triển:** ba bệ liên tiếp trên hố.', '**Develop:** three in a row over a pit.'], ['**Bước ngoặt:** phải cố tình làm sập để rơi xuống lối bí mật.', '**Twist:** you must collapse it on purpose to reach a secret path.'], ['**Kết:** một đoạn dài kết hợp mọi thứ, kết thúc bằng phần thưởng.', '**Conclude:** a long stretch combining everything, ending in a reward.']] },
  { k: 'hoi', q: ['Thống kê cho thấy súng ngắm có tỉ lệ thắng 48% nhưng chỉ 3% người dùng. Nên nghĩ gì?', 'The sniper rifle wins 48% but only 3% use it. What should you think?'], o: [['Nó cân bằng tuyệt đối, xong việc', 'Perfectly balanced, done'], ['Có thể nó khó dùng hoặc không vui, dù sức mạnh ổn', 'It may be hard to use or not fun, though its power is fine'], ['Nó quá mạnh, giảm sát thương', 'It is too strong, cut damage']], a: 1, e: ['Luôn đọc tỉ lệ thắng cùng tỉ lệ chọn. Nhóm 3% đó có thể toàn người rất giỏi, nên con số 48% dễ gây hiểu nhầm.', 'Read win rate together with pick rate. That 3% may all be experts, which makes 48% misleading.'] },
  { k: 'lam', h: ['Thực hành: bảng cân bằng đầu tiên', 'Practice: a first balance sheet'], steps: [['Mở Google Sheets, tạo 4 vũ khí với sát thương, tốc độ, giá.', 'In Google Sheets create 4 weapons with damage, speed and price.'], ['Thêm cột DPS và cột TTK với 3 loại địch: 50, 120, 300 máu.', 'Add DPS and TTK columns for 3 enemies: 50, 120 and 300 HP.'], ['Tìm vũ khí nào không bao giờ là tốt nhất, rồi cho nó một lý do để tồn tại.', 'Find the weapon that is never best and give it a reason to exist.']] },
];
export default lecture;
