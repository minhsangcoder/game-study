---
ten: Kế hoạch và ca kiểm thử ‖ Test plan and test cases
dung: Biết cần thử gì, thử thế nào và khi nào đủ để phát hành. ‖ What to test, how, and when it is enough to ship.
bai: nen-tang/kiem-thu
thu: 7
tieu-de: Kiểm thử mã giảm giá
---
## Phạm vi kiểm thử ‖ Test scope
? Thử phần nào, bỏ phần nào và vì sao. ‖ What is tested, what is not, and why.
= phạm vi, scope, mục tiêu, mục đích, giới thiệu, overview, tổng quan
Thử việc nhập và tính mã giảm giá ở trang thanh toán của hiệu sách. Không thử cổng thanh toán, vì đã có bộ kiểm thử riêng.

**Luật:** mã `SACH10` giảm 10% cho đơn từ 200.000 đ, giảm tối đa 50.000 đ, mỗi khách dùng một lần, hết hạn 23:59 ngày 31/12.

## Môi trường và dữ liệu ‖ Environment and data
? Máy chủ, thiết bị, tài khoản, dữ liệu chuẩn bị sẵn. ‖ Server, devices, accounts and prepared data.
= môi trường, dữ liệu thử, test data, environment, chuẩn bị, tiền điều kiện, precondition
- Máy chủ thử nghiệm, đồng hồ chỉnh được.
- Khách A chưa dùng mã, khách B đã dùng mã.
- Sách giá 100.000 đ và 199.000 đ.

## Ca kiểm thử ‖ Test cases
? Mỗi dòng một ca: đầu vào, việc làm, kết quả mong đợi. ‖ One case per row: input, action, expected result.
= test case, test cases, danh sách ca, kịch bản, các trường hợp, checklist
| Mã | Điều kiện | Việc làm | Mong đợi |
| --- | --- | --- | --- |
| T1 | Đơn 200.000 đ, khách A | Nhập SACH10 | Giảm 20.000 đ |
| T2 | Đơn 199.000 đ, khách A | Nhập SACH10 | Báo cần thêm 1.000 đ |
| T3 | Đơn 500.000 đ, khách A | Nhập SACH10 | Giảm 50.000 đ |
| T4 | Đơn 600.000 đ, khách A | Nhập SACH10 | Vẫn giảm 50.000 đ |
| T5 | Đơn 200.000 đ, khách B | Nhập SACH10 | Báo mã đã dùng |
| T6 | 00:00 ngày 01/01 | Nhập SACH10 | Báo mã hết hạn |
| T7 | Đơn 200.000 đ, khách A | Nhập “ sach10 ” | Nhận mã, bỏ khoảng trắng và chữ hoa thường |
| T8 | Đã áp mã, đơn 200.000 đ | Bỏ bớt sách còn 100.000 đ | Mã tự gỡ và có lời báo |

## Kiểm thử tự động ‖ Automation
? Ca nào viết thành code, ở tầng nào. ‖ Which cases become code, and at which layer.
= tự động, automation, automated, unit test, e2e
- T1 đến T7: kiểm thử đơn vị cho hàm tính giảm giá, chạy ở mọi lần đẩy code.
- T8: một ca trên trình duyệt, vì liên quan tới việc cập nhật giao diện.

## Điều kiện phát hành ‖ Exit criteria
? Khi nào được phép phát hành, lỗi nào chặn. ‖ When it may ship and which bugs block it.
= tiêu chí, exit criteria, hoàn thành, điều kiện dừng, nghiệm thu, acceptance
Mọi ca đạt. Không còn lỗi mức cao. Lỗi mức thấp được ghi lại kèm ngày sửa.

## Kết quả ‖ Results
? Ngày chạy, đạt bao nhiêu, lỗi nào, ai kết luận. ‖ Run date, pass count, bugs and who signs off.
= result, báo cáo, tổng kết, kết luận, summary
Lần chạy 1: 7 trên 8 ca đạt. T4 hỏng, giảm 60.000 đ vì quên mức tối đa. Sửa xong thì chạy lại T3 và T4.
