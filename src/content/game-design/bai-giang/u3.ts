// Bài giảng: Đặc tả chức năng và kỹ thuật.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Cùng một tính năng, hai tài liệu', 'One feature, two documents'] },
  { k: 'p', t: ['**Functional spec** tả điều người chơi nhìn thấy và làm được. **Technical spec** tả cách hệ thống tạo ra điều đó. Tách hai việc giúp designer không vô tình khóa tay lập trình viên, và lập trình viên không phải đoán ý định thiết kế.', 'A **functional spec** describes what the player sees and can do. A **technical spec** describes how the system does it. Splitting them stops designers from tying programmers’ hands, and programmers from guessing intent.'] },
  { k: 'bang', head: [['Tính năng rương thưởng', 'Reward chest'], 'Functional', 'Technical'], rows: [
    [['Mở rương', 'Opening'], ['Chạm rương, rung 0,5 giây, bật nắp, 3 món bay ra', 'Tap, shake 0.5 s, lid opens, 3 items fly out'], ['Máy chủ bốc thưởng, máy người chơi chỉ diễn hoạt ảnh', 'Server rolls the reward, client only plays the animation']],
    [['Mất mạng', 'Offline'], ['Hiện “Đang nối lại”, không mất rương', 'Show “Reconnecting”, chest is kept'], ['Mỗi lần mở có mã riêng, gửi lại không bị cộng hai lần', 'Each opening has an ID so a retry is not paid twice']],
    [['Túi đầy', 'Bag full'], ['Món thừa vào hộp thư 7 ngày', 'Extra items go to mail for 7 days'], ['Ghi vào bảng thư kèm hạn dùng', 'Insert into mail table with an expiry']],
  ] },
  { k: 'h', t: ['Vẽ luồng màn hình trước', 'Draw the screen flow first'] },
  { k: 'p', t: ['Trước khi tả từng nút, hãy vẽ sơ đồ: màn nào mở ra màn nào, bằng hành động gì. Sơ đồ lộ ra lỗi mà chữ che mất: màn không có đường quay lại, nút dẫn tới ngõ cụt, hoặc ba cách khác nhau để vào cùng một chỗ.', 'Before describing buttons, draw which screen opens which, by what action. The diagram reveals what text hides: screens with no way back, dead ends, or three routes to one place.'] },
  { k: 'doc', doc: { n: 'game-flow.txt', l: [['Mở game → Trang chính', 'Launch → Home'], ['Trang chính → [Chơi] → Chọn màn → [Màn 5] → Trong màn', 'Home → [Play] → Level select → [Level 5] → In level'], ['Trong màn → Thắng → [Màn sau] hoặc [Trang chính]', 'In level → Win → [Next] or [Home]'], ['Trong màn → Thua → [Chơi lại] hoặc [+5 lượt] hoặc [Trang chính]', 'In level → Lose → [Retry], [+5 moves] or [Home]']] } },
  { k: 'h', t: ['Săn trường hợp biên', 'Hunt the edge cases'] },
  { k: 'p', t: ['Phần lớn lỗi nằm ở chỗ không ai viết ra. Với mỗi tính năng, đi qua danh sách này:', 'Most bugs live where nobody wrote anything. Walk every feature through this list:'] },
  { k: 'list', items: [['**Không có gì:** danh sách trống, 0 vàng, chưa có bạn bè.', '**Nothing:** empty list, 0 gold, no friends.'], ['**Đầy:** túi đầy, máu đầy, cấp tối đa.', '**Full:** full bag, full HP, max level.'], ['**Cùng lúc:** vừa chết vừa thắng thì tính là gì?', '**At once:** if you die and win in the same frame, which counts?'], ['**Ngắt giữa chừng:** có cuộc gọi, mất mạng, hết pin.', '**Interrupted:** phone call, no network, dead battery.'], ['**Bấm thật nhanh:** chạm nút mua 5 lần trong 1 giây.', '**Spam:** tap Buy five times in a second.']] },
  { k: 'hoi', q: ['Câu nào KHÔNG nên có trong functional spec?', 'Which line does NOT belong in a functional spec?'], o: [['Quái rơi 1 trong 3 món theo bảng tỉ lệ', 'Enemies drop 1 of 3 items from a rate table'], ['Dùng vòng lặp for và lưu mảng trong Redis', 'Use a for loop and store the array in Redis'], ['Vàng bay về góc phải trong 0,4 giây', 'Coins fly to the top right in 0.4 s']], a: 1, e: ['Đó là cách làm, thuộc technical spec. Lập trình viên có thể có cách tốt hơn.', 'That is implementation and belongs in the technical spec. The programmer may know a better way.'] },
  { k: 'nho', t: ['Khi cãi nhau về cách làm, quay về câu hỏi: “người chơi cần cảm thấy gì ở đây?”. Nếu cả hai cách đều cho cùng cảm giác, chọn cách rẻ hơn.', 'When arguing about implementation, ask “what should the player feel here?”. If both options feel the same, take the cheaper one.'] },
  { k: 'h', t: ['Một bản đặc tả tính năng hoàn chỉnh', 'A complete feature spec'] },
  { k: 'p', t: ['Bản mẫu này là một tính năng của web hiệu sách, vì cách viết giống hệt cho game và cho web. Hãy đọc mục Trường hợp biên và Tiêu chí nghiệm thu kỹ nhất: đó là chỗ người mới hay bỏ trống.', 'This sample is a feature for a bookshop site, because the method is the same for games and web. Read Edge cases and Acceptance criteria most carefully: beginners often leave them empty.'] },
  { k: 'mau', id: 'dac-ta' },
  { k: 'h', t: ['Cho, Khi, Thì: viết để kiểm tra được', 'Given, When, Then: write what can be checked'] },
  { k: 'p', t: ['Một câu nghiệm thu gồm ba phần: tình huống ban đầu, hành động, kết quả nhìn thấy. Viết xong, người kiểm thử làm theo được mà không cần hỏi bạn.', 'An acceptance line has three parts: the starting situation, the action, the visible result. A tester can follow it without asking you.'] },
  { k: 'vd', h: ['Rương thưởng hằng ngày', 'Daily reward chest'], t: [['**Cho** người chơi đã nhận rương hôm nay. **Khi** họ chỉnh giờ điện thoại sang ngày mai rồi mở game. **Thì** rương vẫn khóa, vì ngày tính theo máy chủ.', '**Given** the player already claimed today. **When** they set the phone clock to tomorrow and reopen. **Then** the chest stays locked, because the server decides the date.'], ['Chỉ một câu này đã chốt được: ai giữ đồng hồ, và gian lận kiểu phổ biến nhất bị chặn ra sao.', 'This one line settles who owns the clock and how the most common cheat is blocked.']] },
  { k: 'h', t: ['Vẽ sơ đồ luồng bằng công cụ nào?', 'Which tool for flow diagrams?'] },
  { k: 'bang', head: [['Công cụ', 'Tool'], ['Hợp khi', 'Good when'], ['Cách bắt đầu', 'How to start']], rows: [
      ['draw.io (diagrams.net)', ['Cần sơ đồ rõ, miễn phí, lưu thành file', 'You need a clear free diagram saved as a file'], ['Mẫu Flowchart, kéo hình chữ nhật cho màn, hình thoi cho câu hỏi', 'Flowchart template: rectangles for screens, diamonds for questions']],
      ['Figma, FigJam', ['Cả nhóm vẽ chung, dán ảnh màn hình', 'The team draws together and pastes screens'], ['Mỗi khung một màn, nối bằng Connector', 'One frame per screen, joined with connectors']],
      ['Mermaid', ['Sơ đồ nằm trong tài liệu Markdown, sửa bằng chữ', 'The diagram lives in Markdown and is edited as text'], ['Chép đoạn dưới vào README trên GitHub', 'Paste the snippet below into a GitHub README']],
    ] },
  { k: 'ma', n: 'luong-qua.mmd', l: [
      'flowchart TD',
      '  A[Trang chính] --> B{Đã nhận quà hôm nay?}',
      '  B -- Chưa --> C[Popup nhận quà]',
      '  B -- Rồi --> D[Không hiện gì]',
      '  C -- Nhận --> E[Quà bay vào túi]',
      '  C -- Đóng --> A',
      '  E --> A',
    ] },
  { k: 'lam', h: ['Thực hành: mổ một popup', 'Practice: dissect one popup'], steps: [['Mở một game di động, chọn popup nhận quà hằng ngày.', 'Open a mobile game and find its daily reward popup.'], ['Viết functional spec: mở khi nào, có những nút gì, mỗi nút làm gì, đóng ra sao.', 'Write the functional spec: when it opens, its buttons, what each does, how it closes.'], ['Viết ít nhất 5 trường hợp biên, ví dụ đổi giờ điện thoại.', 'List at least 5 edge cases, such as changing the phone clock.']] },
];
export default lecture;
