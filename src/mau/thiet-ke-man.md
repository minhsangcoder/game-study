---
ten: Thiết kế một màn chơi ‖ Level design document
dung: Dựng màn đúng ý đồ và biết khi nào màn đã đạt. ‖ Build a level to its intent and know when it works.
bai: game-design/u19
thu: 4
tieu-de: Màn 7: Cối xay gió
---
## Ý đồ ‖ Intent
? Người chơi học gì hoặc cảm thấy gì sau màn này? Một câu. ‖ What does the player learn or feel? One sentence.
= mục tiêu, mục đích, goal, purpose, tổng quan, overview, objective
Người chơi học rằng **gió đẩy được cả mình lẫn thùng gỗ**, và thấy mình thông minh khi dùng gió thay vì chống lại nó.

## Vị trí trong game ‖ Place in the game
? Trước và sau màn là gì, người chơi đã biết gì. ‖ What comes before and after, and what players already know.
= tiến trình, bối cảnh, vị trí, progression, context, câu chuyện, story
- Đã biết: nhảy, đẩy thùng, bập bênh (màn 1 đến 6).
- Mới: luồng gió thổi ngang.
- Sau đó: màn 8 cho gió đổi hướng theo nhịp.

## Mục tiêu và điều kiện ‖ Objectives and conditions
? Thắng, thua, mục tiêu phụ, thời lượng dự kiến. ‖ Win, lose, optional goals, expected length.
= điều kiện thắng, win condition, thắng thua, nhiệm vụ, objectives
- Thắng: tới cửa cối xay.
- Thua: rơi xuống vực, quay lại điểm lưu gần nhất.
- Phụ: 3 đồng xu ở lối khó hơn.
- Thời lượng lần đầu: 3 đến 4 phút.

## Sơ đồ ‖ Layout
? Bản vẽ bằng chữ hoặc ảnh chụp giấy, đánh số khu. ‖ A text map or photo of the paper sketch, with numbered areas.
= bản đồ, map, layout, mặt bằng, bố cục, bản vẽ
```
 [1 Đồi cỏ] → [2 Khe gió] → [3 Bãi thùng] → [4 Cầu gãy] → [5 Cửa cối xay]
                  │                              │
               xu số 1                    xu số 2, số 3
```

## Nhịp từng khu ‖ Beat by beat
? Mỗi khu: chuyện gì xảy ra, dạy gì, căng thẳng từ 1 đến 5. ‖ Each area: what happens, what it teaches, tension 1 to 5.
= nhịp độ, pacing, beats, diễn biến, các khu, encounter, khu vực
| Khu | Diễn biến | Vai trò | Căng |
| --- | --- | --- | --- |
| 1 | Lá bay ngang, chưa có nguy hiểm | Báo trước | 1 |
| 2 | Gió đẩy nhân vật qua khe hẹp, ngã không chết | Dạy | 2 |
| 3 | Gió đẩy thùng lên công tắc | Luyện | 3 |
| 4 | Nhảy qua cầu gãy nhờ gió, bên dưới là vực | Kiểm tra | 5 |
| 5 | Đứng nhìn cánh quạt quay, nhạc dịu lại | Nghỉ | 1 |

## Danh sách vật thể ‖ Object list
? Vật gì, bao nhiêu, thông số. ‖ What, how many, parameters.
= tài nguyên, assets, vật thể, đối tượng, kẻ địch, enemies, props
| Vật thể | Số lượng | Thông số |
| --- | --- | --- |
| Luồng gió | 4 | Đẩy 3 ô mỗi giây |
| Thùng gỗ | 3 | Trượt trong gió, chìm dưới nước |
| Điểm lưu | 2 | Trước khu 3 và khu 4 |

## Dẫn đường ‖ Guidance
? Ánh sáng, hình khối, âm thanh nào chỉ lối mà không cần chữ. ‖ Which light, shapes and sound show the way without text.
= dẫn dắt, gợi ý, guidance, wayfinding, signposting, chỉ đường
- Cối xay luôn thấy ở xa bên phải.
- Lá bay cho thấy hướng gió trước khi người chơi bước vào.
- Đồng xu xếp thành hình vòng cung đúng đường nhảy.

## Kiểm tra và chỉ số ‖ Tests and metrics
? Đo gì khi cho người khác chơi, ngưỡng nào thì phải sửa. ‖ What you measure in playtests and the thresholds for a fix.
= playtest, chỉ số, metrics, kiểm thử, đo lường, test
| Đo | Đạt khi | Nếu không đạt |
| --- | --- | --- |
| Số lần rơi ở khu 4 | Trung vị từ 1 đến 4 | Nới cầu nửa ô |
| Thời gian ở khu 3 | Dưới 90 giây | Đặt thùng gần gió hơn |
| Nói được luật mới | 4 trên 5 người | Thêm một chỗ dạy ở khu 2 |
