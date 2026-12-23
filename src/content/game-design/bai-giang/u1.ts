// Bài giảng: Tài liệu thiết kế game (GDD).
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Vì sao phải viết ra giấy?', 'Why write it down?'] },
  { k: 'p', t: ['Khi bạn nói “nhân vật nhảy cao”, lập trình viên nghĩ tới con số, họa sĩ nghĩ tới dáng nhảy, còn bạn nghĩ tới cảm giác. Ba người gật đầu, nhưng trong đầu là ba game khác nhau. **GDD (Game Design Document)** tồn tại để cả nhóm cùng nhìn vào một thứ.', 'Say “the hero jumps high” and the programmer pictures a number, the artist a pose, and you a feeling. Everyone nods while imagining three different games. The **GDD (Game Design Document)** exists so the whole team looks at one thing.'] },
  { k: 'p', t: ['Làm một mình cũng cần. Sau hai tuần, bạn sẽ quên vì sao mình chọn máu là 80 chứ không phải 100. Tài liệu là cách bạn nói chuyện với chính mình của tháng sau.', 'You need one even when working alone. In two weeks you will forget why HP is 80 and not 100. The document is how you talk to yourself next month.'] },
  { k: 'h', t: ['Bốn phần, bốn người đọc', 'Four parts, four readers'] },
  { k: 'bang', head: [['Phần', 'Part'], ['Trả lời câu hỏi', 'Question it answers'], ['Ai đọc nhiều nhất', 'Main reader']], rows: [
    [['Tổng quan', 'Overview'], ['Game này là gì, vui ở đâu?', 'What is it and why is it fun?'], ['Mọi người', 'Everyone']],
    [['Đặc tả Game', 'Game spec'], ['Người chơi thấy gì, làm được gì?', 'What can the player see and do?'], ['Designer, họa sĩ', 'Designers, artists']],
    [['Đặc tả Kỹ thuật', 'Technical spec'], ['Máy phải tính thế nào?', 'What must the machine compute?'], ['Lập trình viên', 'Programmers']],
    [['Lịch trình và Nhân sự', 'Schedule and people'], ['Ai làm gì, bao giờ xong?', 'Who does what by when?'], ['Người quản lý', 'Producer']],
  ] },
  { k: 'h', t: ['Viết sao cho làm được', 'Write so it can be built'] },
  { k: 'p', t: ['Phép thử đơn giản: đưa câu của bạn cho một người chưa từng nghe về game. Nếu họ phải hỏi lại “nhanh là bao nhiêu?”, câu đó chưa xong. Một câu tốt có **con số, đơn vị, giới hạn và ngoại lệ**.', 'A simple test: hand your sentence to someone who has never heard of the game. If they ask “how fast is fast?”, it is not finished. A good line has **a number, a unit, a limit and the exceptions**.'] },
  { k: 'so', bad: ['Quái đuổi theo người chơi khi lại gần.', 'Enemies chase the player when close.'], good: ['Quái bắt đầu đuổi khi người chơi cách dưới 5 ô và không bị tường che. Tốc độ 3 ô/giây. Bỏ cuộc sau 4 giây không nhìn thấy, rồi quay về chỗ cũ.', 'Enemies chase when the player is within 5 tiles and not behind a wall. Speed 3 tiles/s. They give up after 4 s without sight and walk back.'] },
  { k: 'hoi', q: ['Câu nào còn thiếu để lập trình được: “Thuốc hồi 30 máu, dùng xong chờ 10 giây”?', 'What is still missing from: “The potion heals 30 HP, 10 s cooldown”?'], o: [['Màu của lọ thuốc', 'The bottle colour'], ['Chuyện gì xảy ra khi máu gần đầy', 'What happens when HP is nearly full'], ['Tên người viết', 'The author']], a: 1, e: ['Đó là ngoại lệ hay bị quên: máu đang 90/100 thì hồi lên 100 hay 120, và có cho uống khi đang đầy máu không?', 'That is the forgotten edge case: at 90/100, does it stop at 100 or reach 120, and can you drink at full HP?'] },
  { k: 'h', t: ['Giữ tài liệu sống', 'Keep it alive'] },
  { k: 'p', t: ['GDD chết khi nó nói một đằng mà bản game chạy một nẻo. Lúc đó không ai tin và không ai mở nữa. Ba thói quen giữ nó sống:', 'A GDD dies when it says one thing and the build does another. Nobody trusts or opens it again. Three habits keep it alive:'] },
  { k: 'list', items: [['Chỉ có **một** đường dẫn. Không gửi file “GDD_final_v3” qua chat.', 'Keep **one** link. Never send “GDD_final_v3” in chat.'], ['Đổi luật trong game thì sửa tài liệu ngay hôm đó, ghi ngày và lý do.', 'When a rule changes, update the doc the same day with date and reason.'], ['Đánh dấu rõ phần **chắc chắn làm** và phần **nếu kịp**.', 'Mark what is **committed** and what is **nice to have**.']] },
  { k: 'nho', kind: 'luu-y', t: ['Đừng viết 60 trang trước khi có bản chơi thử. Viết một trang tổng quan, làm thử phần cốt lõi, rồi viết tiếp phần đã chứng minh là vui.', 'Do not write 60 pages before anything is playable. Write the one-page overview, prototype the core, then document what proved fun.'] },
  { k: 'lam', h: ['Thực hành 15 phút', '15-minute practice'], steps: [['Chọn một game bạn chơi tuần này.', 'Pick a game you played this week.'], ['Viết phần Tổng quan của nó trong nửa trang.', 'Write its Overview in half a page.'], ['Chọn một cơ chế và viết 3 câu đặc tả có đủ số, giới hạn, ngoại lệ.', 'Pick one mechanic and write 3 spec lines with numbers, limits and exceptions.'], ['Đưa cho một người bạn đọc. Mỗi câu họ hỏi lại là một chỗ cần sửa.', 'Give it to a friend. Every question they ask marks a line to fix.']] },
];
export default lecture;
