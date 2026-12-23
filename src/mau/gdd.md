---
ten: Tài liệu thiết kế game (GDD) ‖ Game Design Document (GDD)
dung: Cho cả nhóm biết game là gì, chơi thế nào, gồm những gì. ‖ Tells the whole team what the game is, how it plays and what it contains.
bai: game-design/u1
thu: 1
tieu-de: Vườn Đom Đóm
---
## Tổng quan ‖ Overview
? Thể loại, nền tảng, người chơi, thời lượng một lượt, và một câu tả game. ‖ Genre, platform, audience, session length and a one-line pitch.
= giới thiệu, tóm tắt, thông tin chung, high concept, concept, summary, introduction, game overview, ý tưởng
Người chơi xoay những tấm gương trong vườn đêm để dẫn ánh sáng đánh thức đom đóm.

| Mục | Nội dung |
| --- | --- |
| Thể loại | Giải đố, chơi đơn |
| Nền tảng | Android và iOS, màn hình dọc |
| Người chơi | Người lớn bận rộn, thích thư giãn 5 phút trước khi ngủ |
| Một lượt chơi | 1 đến 3 phút |
| Thu phí | Tải miễn phí, gỡ quảng cáo 49.000 đ |

## Trải nghiệm mong muốn ‖ Player experience
? Người chơi nên cảm thấy gì? Nêu 2 đến 4 trụ cột và điều game KHÔNG làm. ‖ What should players feel? List 2 to 4 pillars and what the game will NOT do.
= trụ cột, cảm xúc, tầm nhìn, vision, pillars, design pillars, design goals, mục tiêu thiết kế, aesthetics
Cảm xúc chính: **yên tĩnh, rồi òa lên một chút khi cả khu vườn sáng**.

1. **Không vội.** Không đồng hồ, không thua. Đi sai thì xoay lại.
2. **Nhìn là hiểu.** Tia sáng đổi ngay khi xoay gương, không cần đọc chữ.
3. **Mỗi khu một ý mới.** Không quá 12 màn với cùng một luật.

Không làm: bảng xếp hạng, năng lượng, thông báo giục người chơi quay lại.

## Vòng lặp lõi ‖ Core loop
? Việc người chơi lặp lại mỗi phút, mỗi ngày, mỗi tuần. ‖ What the player repeats every minute, day and week.
= core gameplay, gameplay loop, vòng lặp, game loop, lối chơi chính, core gameplay loop, lối chơi, gameplay
| Nhịp | Người chơi làm | Nhận được |
| --- | --- | --- |
| Mỗi phút | Quan sát, xoay gương, đánh thức đom đóm | Màn sáng lên, 1 đến 3 bông hoa |
| Mỗi lần chơi | Qua 2 đến 4 màn | Hoa để mở góc vườn mới |
| Mỗi tuần | Xong một khu | Một loài đom đóm mới, một luật mới |

## Cơ chế và luật ‖ Mechanics and rules
? Từng luật, có con số và trường hợp biên. ‖ Every rule, with numbers and edge cases.
= cơ chế, luật chơi, mechanics, rules, game mechanics, tính năng, features, hệ thống
**Tia sáng**

- Xuất phát từ đèn, đi thẳng, tối đa 30 ô để tránh vòng lặp vô tận.
- Gặp gương thì đổi hướng 90 độ. Gặp đá thì dừng.
- Đi qua đom đóm thì đánh thức nó và đi tiếp.

**Gương**

- Chạm một lần xoay 90 độ, mất 0,15 giây.
- Chạm liên tiếp thì ghi nhớ tối đa 2 lần chạm, không bỏ sót.

**Thắng**

- Mọi đom đóm cùng thức trong 0,5 giây thì qua màn.
- 3 hoa nếu số lần xoay không quá mức chuẩn, 2 hoa nếu quá tối đa 3 lần, còn lại 1 hoa.

**Trường hợp biên:** thoát giữa màn thì giữ nguyên hướng từng gương; màn đang chuyển thì không nhận chạm.

## Màn chơi và tiến trình ‖ Levels and progression
? Bao nhiêu màn, luật mới xuất hiện khi nào, mở khóa ra sao. ‖ How many levels, when new rules appear, how things unlock.
= màn chơi, tiến trình, levels, progression, level design, thiết kế màn, độ khó
| Khu | Màn | Luật mới | Cần để mở |
| --- | --- | --- | --- |
| Bờ ao | 1 đến 12 | Gương xoay | Có sẵn |
| Rừng trúc | 13 đến 24 | Lăng kính tách tia làm hai | 20 hoa |
| Đồi sương | 25 đến 36 | Sương chặn tia, tan khi được chiếu | 45 hoa |

Tổng tối đa 108 hoa, nên người chơi được bỏ qua màn khó mà vẫn mở được khu mới.

## Giao diện và điều khiển ‖ UI and controls
? Các màn hình, đường đi giữa chúng, thao tác tay. ‖ Screens, how they connect, and inputs.
= giao diện, điều khiển, ui, ux, controls, interface, màn hình, user interface
- **Trang chính:** khu vườn nhìn từ trên, nút Chơi tiếp dẫn thẳng tới màn dở.
- **Trong màn:** nút Lùi một bước, Chơi lại, Tạm dừng. Mọi nút nằm nửa dưới để bấm bằng một tay.
- **Kết quả:** số hoa, nút Màn sau. Tự mờ đi sau khi chạm.

Mọi vùng chạm tối thiểu 48 dp. Không dùng riêng màu để phân biệt loại đom đóm, luôn kèm hình.

## Hình ảnh và âm thanh ‖ Art and audio
? Phong cách, vài tham chiếu, danh sách tài nguyên chính. ‖ Style, references and the main asset list.
= đồ họa, mỹ thuật, âm thanh, art, audio, sound, music, hình ảnh, nhạc, art style, visual
- Hình: tranh màu nước, nền xanh đêm, chỉ ánh sáng có màu ấm.
- Nhạc: đàn dây chậm, mỗi đom đóm thức dậy thêm một nốt vào hợp âm.
- Tài nguyên bản đầu: 1 bộ gạch nền, 3 loại đom đóm, 2 loại gương, 8 âm thanh, 1 bản nhạc.

## Kiếm tiền ‖ Monetization
? Nguồn thu và giới hạn để không làm hỏng trải nghiệm. ‖ Revenue sources and the limits that protect the experience.
= doanh thu, monetization, business model, thu phí, mô hình kinh doanh
- Quảng cáo xem thêm gợi ý: người chơi tự bấm, tối đa 3 lần một ngày.
- Gói gỡ quảng cáo 49.000 đ, kèm gợi ý không giới hạn.
- Không quảng cáo chen giữa màn, vì trái với trụ cột “Không vội”.

## Phạm vi và lịch ‖ Scope and schedule
? Bản đầu gồm gì, ai làm, mốc nào. ‖ What the first version contains, who does it and by when.
= phạm vi, lịch, kế hoạch, scope, schedule, milestones, timeline, mvp, lộ trình, roadmap
| Mốc | Hạn | Xong khi |
| --- | --- | --- |
| Bản thử bằng khối vuông | Tuần 2 | 5 người chơi hết 5 màn không cần giải thích |
| Bản lát cắt | Tuần 6 | Khu Bờ ao đủ hình và tiếng |
| Bản phát hành thử | Tuần 12 | 36 màn, không lỗi chặn |

## Rủi ro và câu hỏi còn mở ‖ Risks and open questions
? Điều chưa chắc, cách kiểm tra, ai quyết. ‖ What is uncertain, how to test it and who decides.
= rủi ro, câu hỏi mở, risks, open questions, vấn đề
| Điều chưa chắc | Cách kiểm tra | Người quyết |
| --- | --- | --- |
| Không có thua thì có chán không? | Cho 8 người chơi 12 màn, hỏi ngày hôm sau | Designer |
| Lăng kính có khó hiểu không? | Quan sát màn 13, đếm số lần xoay | Designer |
