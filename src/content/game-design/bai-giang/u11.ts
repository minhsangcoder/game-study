// Bài giảng: Viết GDD chuẩn studio.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Vì sao tách thành nhiều file?', 'Why split into several files?'] },
  { k: 'p', t: ['Họa sĩ không cần đọc công thức sát thương, lập trình viên không cần mô tả bảng màu. Tách file để mỗi người mở đúng thứ mình cần, và để hai người sửa cùng lúc mà không giẫm chân nhau. **GDD là xương sống**, các file khác bám vào nó.', 'Artists do not need damage formulas and programmers do not need colour notes. Splitting lets each person open what they need and lets two people edit at once. **The GDD is the spine**; other files hang from it.'] },
  { k: 'bang', head: ['File', ['Chứa gì', 'Contains'], ['Dấu hiệu làm tốt', 'Sign of quality']], rows: [
    ['01 GDD', ['Luật và chức năng', 'Rules and features'], ['Đọc một mình vẫn hiểu', 'Clear on its own']],
    ['02 UI/Wireframe', ['Bố cục từng màn', 'Screen layouts'], ['Có cả trạng thái trống, lỗi, đầy', 'Shows empty, error and full states']],
    ['03 Art, Anim, FX, Music', ['Danh sách cần vẽ, cần làm tiếng', 'Asset lists'], ['Có kích thước, số khung hình, ảnh mẫu', 'Sizes, frame counts, references']],
    ['04 Data', ['Bảng số', 'Number tables'], ['Đổi số không phải sửa code', 'Numbers change without code']],
    ['05 Flowchart', ['Luồng xử lý', 'Logic flows'], ['Mọi nhánh đều có điểm kết', 'Every branch ends']],
    [['06 Khác', '06 Other'], ['Tracking, cốt truyện, tutorial', 'Tracking, story, tutorial'], ['Mỗi event ghi rõ để trả lời câu hỏi gì', 'Each event states its question']],
  ] },
  { k: 'p', t: ['Mỗi tính năng nên vừa trong một trang như thế này. Hai dòng cuối hay bị quên nhất, và cũng cứu bạn nhiều nhất:', 'Each feature should fit one page like this. The last two lines are the most forgotten and the most useful:'] },
  { k: 'doc', doc: { n: 'to-doi.md', l: [['Mục tiêu: người chơi rủ nhau đánh boss', 'Goal: players team up for bosses'], ['Quy tắc: tối đa 4 người, EXP chia đều, thêm 10% mỗi thành viên', 'Rules: up to 4, EXP split evenly, +10% per member'], ['Giao diện: nút Mời khi bấm vào người chơi', 'UI: an Invite button on tapping a player'], ['Trường hợp lạ: rớt mạng 60 giây vẫn giữ chỗ', 'Edge case: keep the slot for 60 s after a disconnect'], ['Thành công khi: ít nhất 50% trận boss có tổ đội sau 2 tuần', 'Success: at least 50% of boss fights use parties after 2 weeks'], ['Chưa làm: chat thoại, tìm tổ đội tự động', 'Out of scope: voice chat, auto matchmaking']] } },
  { k: 'h', t: ['Tách số ra khỏi luật', 'Separate numbers from rules'] },
  { k: 'p', t: ['Nếu GDD ghi “sát thương 12” ở năm chỗ, khi đổi thành 14 bạn sẽ sót một chỗ. Hãy viết **tên biến** trong GDD và để con số ở đúng một bảng dữ liệu.', 'If the GDD says “12 damage” in five places, you will miss one when it becomes 14. Write the **variable name** in the GDD and keep the number in a single data table.'] },
  { k: 'so', bad: ['Quả cầu lửa gây 12 sát thương. (và ở trang 9: gây 14 sát thương)', 'Fireball deals 12 damage. (and on page 9: deals 14)'], good: ['S_FireBlast gây `dmg_base` sát thương, xem bảng Skill, cột D.', 'S_FireBlast deals `dmg_base`, see the Skill table, column D.'] },
  { k: 'h', t: ['Làm tròn: chuyện nhỏ gây lỗi lớn', 'Rounding: small rule, big bugs'] },
  { k: 'p', t: ['Sát thương 7,2 nhân đôi. Làm tròn trước rồi nhân: 7 × 2 = 14. Nhân trước rồi làm tròn: 14,4 → 14. Có vẻ giống nhau? Thử 7,6: làm tròn trước cho 8 × 2 = **16**, làm tròn sau cho 15,2 → **15**. Hai lập trình viên làm hai kiểu là ra lỗi “lúc đúng lúc sai”.', 'Damage 7.2 doubled. Round first: 7 × 2 = 14. Round last: 14.4 → 14. The same? Try 7.6: rounding first gives 8 × 2 = **16**, rounding last gives 15.2 → **15**. Two programmers, two orders, one “sometimes wrong” bug.'] },
  { k: 'nho', t: ['Quy tắc dễ nhớ: giữ số lẻ trong lúc tính, chỉ làm tròn **một lần ở cuối**, và số hiện trên màn hình phải đúng bằng số bị trừ thật.', 'A simple rule: keep decimals while computing, round **once at the end**, and show exactly the number that is subtracted.'] },
  { k: 'h', t: ['Vẽ flowchart cho chỗ có nhiều nhánh', 'Flowchart anything with branches'] },
  { k: 'doc', doc: { n: 'mua-do.txt', l: [['Bấm Mua → đủ tiền?', 'Tap Buy → enough money?'], ['Không → hiện gói nạp → đóng → về cửa hàng', 'No → show top-up → close → shop'], ['Có → túi còn chỗ?', 'Yes → bag has room?'], ['Không → báo đầy, KHÔNG trừ tiền → về cửa hàng', 'No → say full, do NOT charge → shop'], ['Có → trừ tiền + thêm đồ cùng lúc → số vàng nhảy, đồ gắn nhãn Mới', 'Yes → charge + add item together → gold ticks, New badge']] } },
  { k: 'hoi', q: ['Trong GDD lúc viết “Zombie”, lúc “quái thường”, lúc “Enemy 1”. Hậu quả dễ gặp nhất?', 'The GDD says “Zombie”, “normal enemy” and “Enemy 1” for one thing. Most likely result?'], o: [['Tài liệu dài hơn một chút', 'A slightly longer doc'], ['Lập trình viên tạo ba loại quái khác nhau', 'Programmers build three different enemies'], ['Không sao, ai cũng hiểu', 'Nothing, everyone understands']], a: 1, e: ['Một vật, một tên, dùng xuyên suốt GDD, bảng dữ liệu và code.', 'One thing, one name, across the GDD, data and code.'] },
  { k: 'h', t: ['Bảng số chuẩn để dev nạp thẳng vào game', 'A data sheet devs can load directly'] },
  { k: 'p', t: ['File số tốt là file máy đọc được. Quy tắc: hàng đầu là tên cột viết liền không dấu, mỗi hàng một vật, mỗi ô một giá trị, không gộp ô, không ghi đơn vị trong ô.', 'A good number file is machine-readable: first row holds plain column names, one item per row, one value per cell, no merged cells, no units inside cells.'] },
  { k: 'bang', head: ['id', 'name_key', 'hp', 'speed', 'gold_drop', 'unlock_level'], rows: [
      ['slime_01', 'enemy.slime', '30', '1.2', '5', '1'],
      ['bat_01', 'enemy.bat', '18', '2.5', '4', '3'],
      ['golem_01', 'enemy.golem', '220', '0.6', '40', '8'],
    ] },
  { k: 'so', bad: ['Ô ghi “30 máu (khoảng)”, tên quái gộp 3 hàng, màu đỏ nghĩa là chưa chốt.', 'Cells such as “30 HP (ish)”, enemy names merged over 3 rows, red meaning not final.'], good: ['Ô ghi 30. Cột `status` ghi `draft` hoặc `final`. Ghi chú nằm ở cột `note` riêng.', 'The cell says 30. A `status` column says `draft` or `final`. Notes go in their own `note` column.'] },
  { k: 'p', t: ['Dùng **Data validation** trong Google Sheets hoặc Excel để ô chỉ nhận giá trị hợp lệ. Ví dụ `speed` phải từ 0,1 đến 5. Gõ nhầm 25 thay vì 2,5 sẽ bị báo ngay, không phải chờ con dơi bay xuyên bản đồ.', 'Use **Data validation** in Sheets or Excel so cells accept only legal values, for example `speed` from 0.1 to 5. Typing 25 instead of 2.5 is flagged at once, not when a bat flies through the map.'] },
  { k: 'h', t: ['Lịch sử thay đổi giữ cả nhóm cùng một bản', 'A change log keeps everyone on one version'] },
  { k: 'bang', head: [['Phiên bản', 'Version'], ['Ngày', 'Date'], ['Đổi gì', 'Change'], ['Vì sao', 'Why'], ['Ai cần biết', 'Who needs to know']], rows: [
      ['1.3', '12/03', '`golem_01.hp` 260 → 220', ['5/6 người thua ở màn 8', '5 of 6 testers lost at level 8'], 'Dev, QA'],
      ['1.2', '08/03', ['Thêm luật túi đầy', 'Added full-bag rule'], ['Dev hỏi khi làm rương', 'Dev asked while building chests'], 'Dev, Art'],
    ] },
  { k: 'mau', id: 'gdd' },
  { k: 'lam', h: ['Thực hành: chuyển GDD thành bộ file', 'Practice: split your GDD'], steps: [['Lấy đặc tả bạn viết ở bài 1.', 'Take the spec from lesson 1.'], ['Gom mọi con số sang một bảng tính, đặt tên biến cho từng số.', 'Move every number to a sheet and name each one.'], ['Vẽ flowchart cho tính năng nhiều nhánh nhất.', 'Flowchart the feature with the most branches.'], ['Tìm hai từ khác nhau cùng chỉ một thứ và thống nhất lại.', 'Find two words for one thing and unify them.']] },
];
export default lecture;
