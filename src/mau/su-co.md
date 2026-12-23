---
ten: Báo cáo sau sự cố ‖ Incident post-mortem
dung: Học từ sự cố mà không đổ lỗi cho ai. ‖ Learns from an incident without blaming anyone.
bai: ha-tang/giam-sat
thu: 11
tieu-de: Web hiệu sách ngừng 45 phút sáng 12/11
---
## Tóm tắt ‖ Summary
? Chuyện gì, bao lâu, ai bị ảnh hưởng, đã ổn chưa. ‖ What, how long, who was affected, is it over.
= tổng quan, overview, mô tả, mô tả sự cố, description
Từ 9:05 đến 9:50, web hiệu sách trả lỗi 500 cho mọi trang. Ổ đĩa máy chủ đầy vì file log. Đã chạy lại bình thường.

## Ảnh hưởng ‖ Impact
? Con số: bao nhiêu người, đơn, tiền, dữ liệu. ‖ Numbers: users, orders, money, data.
= impact, thiệt hại, mức độ, severity, phạm vi ảnh hưởng
- 45 phút không đặt hàng được, ước tính mất 6 đến 8 đơn so với cùng giờ tuần trước.
- Không mất dữ liệu: đã so số đơn giữa database và cổng thanh toán.

## Diễn biến ‖ Timeline
? Giờ và sự kiện, lấy từ log và tin nhắn. ‖ Times and events, taken from logs and messages.
= dòng thời gian, timeline, trình tự, lịch sử
| Giờ | Sự kiện |
| --- | --- |
| 9:05 | Ổ đĩa đầy, database ngừng ghi |
| 9:20 | Khách gọi điện báo web hỏng |
| 9:28 | Người trực thấy ổ đĩa 100% bằng `df -h` |
| 9:40 | Xóa log cũ, khởi động lại database |
| 9:50 | Đặt thử một đơn thành công |

## Nguyên nhân ‖ Causes
? Hỏi vì sao nhiều lần, dừng ở thứ sửa được trong hệ thống. ‖ Ask why repeatedly; stop at something the system can fix.
= nguyên nhân gốc, root cause, root causes, vì sao, phân tích nguyên nhân, 5 whys
1. Vì sao web lỗi? Database không ghi được.
2. Vì sao? Ổ đĩa đầy.
3. Vì sao? Log của app chiếm 38 GB.
4. Vì sao? Log chưa được xoay vòng và mức log đang để chi tiết nhất.
5. Vì sao không ai biết trước? Chưa có cảnh báo dung lượng ổ đĩa.

## Điều làm tốt và chưa tốt ‖ What went well and poorly
? Cả hai phía, nói về quy trình chứ không nói về người. ‖ Both sides; talk about process, not people.
= làm tốt, chưa tốt, bài học, lessons learned, lessons, rút kinh nghiệm
- **Tốt:** có bản sao lưu đêm trước, nên dám khởi động lại database.
- **Chưa tốt:** khách biết trước ta 8 phút. Không có hướng dẫn xử lý ổ đĩa đầy.

## Việc phải làm ‖ Action items
? Mỗi việc có người, có hạn, kiểm tra được. ‖ Each has an owner, a date and a check.
= hành động, action, khắc phục, phòng ngừa, giải pháp, việc cần làm, next steps
| Việc | Loại | Người làm | Hạn |
| --- | --- | --- | --- |
| Cảnh báo khi ổ đĩa trên 80% | Phát hiện | Hạ tầng | 14/11 |
| Xoay vòng log, giữ 7 ngày | Phòng ngừa | Backend | 15/11 |
| Viết hướng dẫn xử lý ổ đĩa đầy | Xử lý nhanh hơn | Hạ tầng | 19/11 |
