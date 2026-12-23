// Bài giảng: Dựng màn và nhiệm vụ.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Khối xám trước, hình đẹp sau', 'Grey boxes first, art later'] },
  { k: 'p', t: ['Vẽ xong một lâu đài tuyệt đẹp rồi mới phát hiện hành lang quá hẹp để né đòn: phải đập đi làm lại. **Greybox** tránh chuyện đó. Bạn dựng màn bằng khối xám, chơi thử tới khi thấy vui, rồi mới trang trí.', 'Finish a gorgeous castle, then learn the hallway is too narrow to dodge in: you rebuild it all. A **greybox** avoids that. Build the level from grey blocks, play until it is fun, then decorate.'] },
  { k: 'list', num: true, items: [['**Mục tiêu:** một câu, ví dụ “người chơi học né đòn quét vòng”.', '**Goal:** one line, such as “players learn to dodge the spin attack”.'], ['**Phác giấy:** đường chính, ngõ phụ, điểm nghỉ.', '**Paper sketch:** main path, side paths, rest points.'], ['**Greybox:** khối xám, chưa có hình.', '**Greybox:** grey blocks, no art.'], ['**Chơi thử và sửa** nhiều vòng.', '**Playtest and fix** over several rounds.'], ['**Trang trí:** hình, âm thanh, hiệu ứng.', '**Decorate:** art, sound, effects.']] },
  { k: 'h', t: ['Nhịp độ là những con sóng', 'Pacing comes in waves'] },
  { k: 'p', t: ['Căng mãi thì mệt, thả mãi thì chán. Một màn tốt lên xuống, và đỉnh sau thường cao hơn đỉnh trước. Điểm nghỉ là chỗ người chơi mua đồ, nghe chuyện, và nhận ra mình vừa vượt qua điều gì.', 'Constant tension tires, constant calm bores. A good level rises and falls, each peak usually higher than the last. Rest points let players shop, hear the story and realise what they just survived.'] },
  { k: 'ma', n: 'nhip-do.txt', l: ['▲                               ★ boss', '│            ╱╲        ╱╲      ╱', '│    ╱╲     ╱  ╲  ╱╲  ╱  ╲    ╱', '│╱╲ ╱  ╲   ╱    ╲╱  ╲╱    ╲__╱', '│  ╲    ╲_╱', '└────────────────────────────────►'] },
  { k: 'h', t: ['Nhiệm vụ không phải danh sách việc vặt', 'Quests are not chores'] },
  { k: 'p', t: ['“Giết 10 con sói” chán không phải vì có sói, mà vì người chơi không có lý do, không có lựa chọn, và con thứ mười giống hệt con thứ nhất. Sửa ít nhất một trong ba điều đó.', '“Kill 10 wolves” is dull not because of the wolves but because there is no reason, no choice, and the tenth is the same as the first. Fix at least one of the three.'] },
  { k: 'so', bad: ['Giết 10 con sói. Thưởng 50 vàng.', 'Kill 10 wolves. Reward: 50 gold.'], good: ['Đàn sói bắt cừu mỗi đêm. Bạn có thể phục kích con đầu đàn, đặt bẫy, hoặc tìm ra thứ đã đuổi chúng khỏi rừng.', 'Wolves take sheep every night. Ambush the alpha, set traps, or find out what drove them from the forest.'] },
  { k: 'bang', head: [['Cần có', 'Needs'], ['Hỏi mình', 'Ask yourself']], rows: [
    [['Đúng người chơi', 'Right players'], ['Người thích khám phá có bí mật chưa? Người thích giao lưu có việc làm chung chưa?', 'Secrets for explorers? Shared tasks for socialisers?']],
    [['Quy tắc công bằng', 'Fair rules'], ['Mọi manh mối có trên màn hình chưa, hay phải đoán mò?', 'Are all clues on screen, or is it guesswork?']],
    [['Thưởng xứng công', 'Worthy reward'], ['Có gì ngoài vàng: lối tắt, cốt truyện, danh hiệu?', 'Anything besides gold: a shortcut, story, a title?']],
    [['Độ khó co giãn', 'Flexible difficulty'], ['Kẹt ba lần thì có gợi ý hoặc đường khác không?', 'After three failures, is there a hint or another route?']],
    [['Được làm mới', 'Freshness'], ['Lần thứ năm khác lần đầu ở đâu?', 'How is the fifth time different from the first?']],
  ] },
  { k: 'hoi', q: ['Trong bản greybox, 3 trên 4 người thử bị lạc ở ngã ba. Nên làm gì?', 'In your greybox, 3 of 4 testers get lost at a fork. What now?'], o: [['Bỏ qua, có hình đẹp vào sẽ hết', 'Ignore it, art will fix it'], ['Sửa bố cục ngay: đặt điểm mốc hoặc ánh sáng ở lối đúng rồi thử lại', 'Fix the layout now: add a landmark or light on the right path, then retest'], ['Thêm chữ “ĐI LỐI NÀY”', 'Add a “GO THIS WAY” sign']], a: 1, e: ['Sửa khối xám mất vài phút. Đó chính là lý do ta thử trước khi vẽ. Cách dẫn mắt có ở bài Level Design có ý đồ.', 'Moving grey blocks takes minutes, which is why we test before drawing. Guiding the eye is covered in Level design with intent.'] },
  { k: 'h', t: ['Tài liệu thiết kế một màn, bản mẫu', 'A sample level design document'] },
  { k: 'p', t: ['Bản mẫu tả một màn có gió. Chú ý bảng nhịp từng khu: mỗi khu có **vai trò** rõ ràng (báo trước, dạy, luyện, kiểm tra, nghỉ) và một con số căng thẳng.', 'The sample describes a windy level. Look at the beat table: every area has a clear **role** (foreshadow, teach, practise, test, rest) and a tension number.'] },
  { k: 'mau', id: 'thiet-ke-man' },
  { k: 'h', t: ['Bộ thước đo: biết trước khi dựng', 'Metrics: know them before building'] },
  { k: 'p', t: ['Mọi khoảng cách trong màn phải dựa vào khả năng của nhân vật. Đo một lần, ghi ra, rồi dùng cho mọi màn. Ví dụ:', 'Every distance depends on what the character can do. Measure once, write it down, use it everywhere. For example:'] },
  { k: 'bang', head: [['Thước đo', 'Metric'], ['Nhân vật làm được', 'Character can'], ['Dùng trong màn', 'Use in levels']], rows: [
      [['Nhảy xa', 'Jump distance'], ['4 ô', '4 tiles'], ['Hố dễ 2 ô, vừa 3 ô, khó 3,5 ô', 'Easy gap 2, medium 3, hard 3.5']],
      [['Nhảy cao', 'Jump height'], ['2 ô', '2 tiles'], ['Bậc 1 ô, tường chắn từ 3 ô', 'Steps 1, blocking walls 3 or more']],
      [['Tốc độ chạy', 'Run speed'], ['6 ô/giây', '6 tiles/s'], ['Hành lang 30 ô mất 5 giây', 'A 30-tile corridor takes 5 s']],
    ] },
  { k: 'nho', kind: 'luu-y', t: ['Đừng để hố đúng 4 ô. Người chơi phải nhảy hoàn hảo mới qua, còn nhìn bằng mắt thì không biết là qua được hay không.', 'Never make a gap exactly 4. It demands a perfect jump, and players cannot tell by eye whether it is possible.'] },
  { k: 'lam', h: ['Thực hành: một khu vực mới', 'Practice: a new area'], steps: [['Thiết kế trên giấy một khu cho game của bạn: 1 cơ chế mới, 1 quái mới, 1 điểm nghỉ, 1 bí mật.', 'Sketch an area for your game: 1 new mechanic, 1 new enemy, 1 rest point, 1 secret.'], ['Vẽ đường nhịp độ của nó, đánh dấu các đỉnh.', 'Draw its pacing curve and mark the peaks.'], ['Dựng greybox bằng Tiled, Godot hoặc công cụ bạn quen.', 'Greybox it in Tiled, Godot or a tool you know.'], ['Cho 3 người chơi mà không giải thích gì. Ghi chỗ họ lạc hoặc chết, sửa, rồi cho chơi lại.', 'Let 3 people play with no explanation. Note where they get lost or die, fix, and retest.']] },
];
export default lecture;
