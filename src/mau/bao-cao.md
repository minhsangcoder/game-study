---
ten: Báo cáo phân tích dữ liệu ‖ Data analysis report
dung: Người bận rộn đọc 1 phút là biết nên làm gì. ‖ A busy reader knows what to do after one minute.
bai: du-lieu-ai/truc-quan
thu: 10
tieu-de: Vì sao đơn cuối tuần giảm trong tháng 11
---
## Kết luận chính ‖ Key takeaways
? Trả lời ngay: chuyện gì, vì sao, nên làm gì. ‖ Answer first: what, why and what to do.
= tóm tắt, summary, executive summary, kết luận, kết luận chính, tổng quan, highlights
Đơn cuối tuần giảm từ **120 xuống 90 đơn mỗi tuần**, tức 25%. Phần giảm tập trung ở khách xem bằng điện thoại, bắt đầu từ ngày đổi trang thanh toán. **Nên đưa trang thanh toán cũ trở lại cho điện thoại trong lúc sửa.**

Số trong báo cáo mẫu này là số minh họa.

## Câu hỏi và bối cảnh ‖ Question and context
? Ai hỏi, để quyết định điều gì. ‖ Who asked and what decision depends on it.
= bối cảnh, câu hỏi, background, context, mục tiêu, mục đích, introduction, giới thiệu, vấn đề
Chủ hiệu cần quyết định có chạy khuyến mãi cuối tuần hay không. Nếu lý do là web hỏng thì khuyến mãi chỉ tốn tiền.

## Dữ liệu và cách làm ‖ Data and method
? Nguồn, khoảng thời gian, cách lọc, cách tính. ‖ Source, period, filters and definitions.
= dữ liệu, phương pháp, data, method, methodology, cách làm, nguồn dữ liệu
- Nguồn: bảng `orders` và nhật ký truy cập, 01/10 đến 30/11.
- Đã bỏ đơn thử và đơn hủy trong 5 phút.
- Tỉ lệ mua = số đơn chia số lượt mở trang thanh toán.

## Phát hiện ‖ Findings
? Mỗi phát hiện: một câu kết luận, rồi bằng chứng. ‖ Each finding: one conclusion, then its evidence.
= kết quả, results, phân tích, analysis, insights, findings
**1. Chỉ điện thoại bị giảm.**

| Thiết bị | Tỉ lệ mua tháng 10 | Tỉ lệ mua tháng 11 |
| --- | --- | --- |
| Máy tính | 40% | 41% |
| Điện thoại | 38% | 24% |

**2. Giảm đúng ngày đổi trang.** Trước 04/11 tỉ lệ trên điện thoại đi ngang, sau đó tụt trong một ngày.

**3. Số lượt vào web không đổi**, nên quảng cáo không phải nguyên nhân chính.

## Đề xuất ‖ Recommendations
? Việc cụ thể, người làm, cách biết là có tác dụng. ‖ Concrete actions, owners and how to tell they worked.
= khuyến nghị, giải pháp, recommendations, hành động, action, next steps, bước tiếp theo
| Việc | Người làm | Biết là đúng khi |
| --- | --- | --- |
| Quay lại trang cũ cho điện thoại | Lập trình | Tỉ lệ mua về lại trên 35% trong 1 tuần |
| Thử trang mới trên 5 loại máy | Kiểm thử | Không còn nút bị che |
| Hoãn khuyến mãi | Chủ hiệu | Xem lại sau khi sửa |

## Giới hạn ‖ Limitations
? Điều dữ liệu chưa cho biết, chỗ có thể sai. ‖ What the data cannot tell and where it may be wrong.
= hạn chế, limitations, rủi ro, lưu ý, giả định, assumptions
Hai việc cùng xảy ra một lúc chưa chứng minh việc này gây ra việc kia. Muốn chắc hơn thì chia ngẫu nhiên: một nửa khách thấy trang cũ, một nửa thấy trang mới. Chưa tách được khách xem bằng máy tính bảng.
