---
ten: Báo lỗi ‖ Bug report
dung: Người sửa lặp lại được lỗi ngay lần đầu, không cần hỏi thêm. ‖ Lets the fixer reproduce the bug first time.
bai: nen-tang/kiem-thu
thu: 6
tieu-de: Bấm Đặt hàng hai lần thì tạo hai đơn
---
## Tóm tắt ‖ Summary
? Ở đâu, làm gì, hỏng gì. Một câu. ‖ Where, doing what, what breaks. One sentence.
= mô tả, description, vấn đề, tổng quan, summary, nội dung lỗi
Ở trang thanh toán, bấm nút Đặt hàng hai lần thật nhanh thì hệ thống tạo hai đơn giống nhau.

## Môi trường ‖ Environment
? Phiên bản, thiết bị, trình duyệt, tài khoản thử, mạng. ‖ Version, device, browser, test account, network.
= environment, thiết bị, phiên bản, cấu hình, device, hệ điều hành
| Mục | Giá trị |
| --- | --- |
| Phiên bản web | 1.8.2, máy chủ thử nghiệm |
| Thiết bị | Điện thoại Android 15, Chrome |
| Mạng | Giả lập Slow 4G trong DevTools |
| Tài khoản | khach-thu@shop.example |

## Các bước lặp lại ‖ Steps to reproduce
? Bắt đầu từ trạng thái rõ ràng, mỗi bước một hành động. ‖ Start from a known state, one action per step.
= các bước, bước tái hiện, tái hiện, steps, reproduce, cách tái hiện, repro
1. Đăng nhập bằng tài khoản thử, giỏ hàng trống.
2. Thêm 1 cuốn “Sách mẫu A” vào giỏ, mở trang thanh toán.
3. Bấm **Đặt hàng** hai lần trong vòng nửa giây.
4. Mở trang Đơn của tôi.

## Kết quả mong đợi ‖ Expected result
? Đáng lẽ phải thế nào, theo tài liệu nào. ‖ What should happen, according to which document.
= mong đợi, expected, kỳ vọng, đúng ra
Chỉ có 1 đơn. Nút mờ đi sau lần bấm đầu (đặc tả thanh toán, quy tắc R5).

## Kết quả thực tế ‖ Actual result
? Điều đã xảy ra, kèm nguyên văn thông báo lỗi. ‖ What happened, with the exact error text.
= thực tế, actual, xảy ra, hiện tại
Có 2 đơn, mã 1042 và 1043, cách nhau 0,3 giây. Kho bị trừ 2 cuốn.

## Mức độ và tần suất ‖ Severity and frequency
? Ảnh hưởng tới ai, bao nhiêu lần trên bao nhiêu lần thử. ‖ Who is affected, and how many tries out of how many.
= mức độ, severity, priority, ưu tiên, tần suất, frequency, ảnh hưởng, impact
- Mức nặng: **cao**, vì khách có thể bị thu tiền hai lần.
- Tần suất: 8 trên 10 lần khi mạng chậm, 0 trên 10 lần khi mạng nhanh.

## Bằng chứng ‖ Evidence
? Ảnh, video, log, mã request. Che dữ liệu cá nhân. ‖ Screenshots, video, logs, request ids. Hide personal data.
= log, logs, ảnh, video, đính kèm, attachments, screenshot, hình ảnh
```
10:15:02.114 POST /orders 201 id=1042
10:15:02.421 POST /orders 201 id=1043
```

## Gợi ý ‖ Notes
? Nguyên nhân bạn nghi ngờ, cách né tạm. Ghi rõ là phỏng đoán. ‖ Suspected cause and workaround, marked as a guess.
= nguyên nhân, ghi chú, workaround, giải pháp, notes, đề xuất, phân tích
Phỏng đoán: nút chỉ bị khóa sau khi máy chủ trả lời. Khóa nút giúp giao diện, nhưng máy chủ vẫn cần khóa chống trùng cho mỗi lần đặt.
