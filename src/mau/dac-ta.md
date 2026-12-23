---
ten: Đặc tả một tính năng ‖ Feature specification
dung: Đủ rõ để lập trình viên làm và người kiểm thử biết thế nào là đúng. ‖ Clear enough to build from and to test against.
bai: game-design/u3
thu: 2
tieu-de: Đặt giữ sách tại hiệu
---
## Mục đích ‖ Purpose
? Giải quyết vấn đề gì, cho ai, đo bằng gì. ‖ Which problem, for whom, measured how.
= mục tiêu, goal, objective, bối cảnh, background, giới thiệu, vấn đề, tổng quan, overview
Khách gọi điện hỏi “còn cuốn này không” rồi tới nơi thì sách vừa bán hết. Tính năng cho khách giữ một cuốn trên web trong 24 giờ và trả tiền tại quầy.

**Đo bằng:** tỉ lệ lượt giữ được lấy tại quầy. Mục tiêu ban đầu là 60%, xem lại sau một tháng.

## Phạm vi ‖ Scope
? Làm gì trong bản này, và cố ý không làm gì. ‖ What is in this version and what is deliberately out.
= in scope, out of scope, ngoài phạm vi, giới hạn
| Có trong bản này | Chưa làm |
| --- | --- |
| Giữ tối đa 3 cuốn cho mỗi khách | Trả tiền trước |
| Tự hủy sau 24 giờ | Gia hạn giờ giữ |
| Nhân viên đánh dấu đã lấy | Giao tận nhà |

## Người dùng và tình huống ‖ Users and stories
? Viết theo dạng: Là …, tôi muốn …, để …. ‖ Use: As a …, I want …, so that ….
= user story, user stories, người dùng, câu chuyện người dùng, use case, use cases, đối tượng
1. Là **khách**, tôi muốn giữ cuốn sách đang xem, để chắc chắn còn sách khi tới nơi.
2. Là **nhân viên**, tôi muốn thấy danh sách cần để riêng, để chuẩn bị trước khi khách tới.

## Luồng chính ‖ Main flow
? Từng bước người dùng làm và hệ thống đáp lại. ‖ Step by step: what the user does and how the system answers.
= luồng, flow, user flow, quy trình, các bước, kịch bản chính, luồng xử lý, game flow
1. Khách mở trang sách còn hàng, bấm **Giữ tại hiệu**.
2. Hệ thống hỏi tên và số điện thoại, điền sẵn nếu đã đăng nhập.
3. Khách bấm **Xác nhận giữ**.
4. Hệ thống trừ 1 cuốn khỏi số có thể bán, hiện mã 6 ký tự và giờ hết hạn.
5. Tại quầy, khách đọc mã. Nhân viên bấm **Đã lấy**.

## Quy tắc ‖ Rules
? Con số, điều kiện, quyền hạn. ‖ Numbers, conditions and permissions.
= luật, quy định, business rules, logic, điều kiện, yêu cầu chức năng, functional requirements, cơ chế
| Mã | Quy tắc |
| --- | --- |
| R1 | Mỗi số điện thoại giữ tối đa 3 cuốn cùng lúc |
| R2 | Hết hạn đúng 24 giờ sau khi xác nhận |
| R3 | Sách còn từ 1 cuốn trở lên mới giữ được |
| R4 | Chỉ nhân viên và chủ hiệu thấy số điện thoại của khách |

## Giao diện và trạng thái ‖ UI and states
? Mỗi màn có những gì khi bình thường, đang tải, trống, lỗi. ‖ What each screen shows when normal, loading, empty or failing.
= giao diện, màn hình, ui, trạng thái, screens, states, wireframe
| Trạng thái | Người dùng thấy |
| --- | --- |
| Còn sách | Nút Giữ tại hiệu bấm được |
| Đang gửi | Nút mờ đi, chữ “Đang giữ sách…” |
| Thành công | Mã giữ, giờ hết hạn, địa chỉ hiệu |
| Vừa hết sách | “Cuốn này vừa có người giữ mất rồi”, gợi ý nhận tin khi có lại |

## Trường hợp biên ‖ Edge cases
? Trống, đầy, cùng lúc, mất mạng, bấm nhiều lần. ‖ Empty, full, simultaneous, offline, double taps.
= edge case, ngoại lệ, tình huống đặc biệt, exception, exceptions, lỗi
- Hai khách cùng giữ cuốn cuối: người xác nhận trước được, người sau thấy “Vừa hết sách”.
- Bấm Xác nhận hai lần: chỉ tạo một lượt giữ.
- Mất mạng sau khi bấm: mở lại trang thì hiện lượt giữ nếu đã tạo.
- Khách tới trễ 5 phút: hệ thống đã hủy; nhân viên bán bình thường nếu sách còn.

## Tiêu chí nghiệm thu ‖ Acceptance criteria
? Viết theo dạng Cho, Khi, Thì để kiểm tra được. ‖ Write Given, When, Then so each can be tested.
= nghiệm thu, acceptance, tiêu chí, definition of done, điều kiện hoàn thành
| Cho | Khi | Thì |
| --- | --- | --- |
| Sách còn 1 cuốn | Khách xác nhận giữ | Trang hiện mã, số có thể bán về 0 |
| Khách đang giữ 3 cuốn | Bấm giữ cuốn thứ 4 | Báo đã đủ 3 cuốn, không trừ kho |
| Lượt giữ tạo lúc 9:00 hôm nay | Tới 9:00 ngày mai | Lượt giữ hết hạn, sách bán lại được |

## Câu hỏi còn mở ‖ Open questions
? Điều chưa chốt, người trả lời, hạn. ‖ What is undecided, who answers, by when.
= câu hỏi mở, chưa chốt, vấn đề còn lại, rủi ro, risks
- Ngày nghỉ lễ có tính vào 24 giờ không? Chủ hiệu trả lời trước khi bắt đầu code.
