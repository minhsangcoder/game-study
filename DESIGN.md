# Thiết kế Study Gym

Gốc: "Notion-design-analysis" (VoltAgent/awesome-design-md, giấy phép MIT), chỉnh cho web học tiếng Việt. Giá trị thật nằm ở đầu `src/index.css`.

## Cảm giác chung
Sổ tay: nền giấy trắng, chữ xám than ấm, thẻ pastel. Chỉ Trang chủ có mảng navy: bản đồ hành trình (`trang-chu/JourneyMap.tsx`), nhân vật mặt trăng đỏ đứng trên bài đang học. Hàng đổi môn và các mục khác nằm dưới bản đồ.

## Màu
- Nút chính tím `--primary`, mỗi màn hình chỉ một nút. Link xanh dương.
- Mỗi môn và chương có một màu `data-tint`: peach, rose, mint, lavender, sky, yellow. `--tint` làm nền, `--tint-ink` cho chữ trên nền đó, `--solid` cho vòng tiến độ và viền.
- Xanh lá và đỏ chỉ dùng cho đúng và sai, luôn kèm biểu tượng hoặc chữ.
- Bản tối có bảng màu riêng, không đảo màu tự động.

## Chữ
Be Vietnam Pro (thay font riêng của bản gốc, đủ dấu tiếng Việt), tự lưu trong web. 700 cho tiêu đề, 600 cho nút, 400 cho thân bài. Bài giảng 17px, dòng 1.7. Không viết hoa toàn bộ.

## Hình khối
Nút và ô nhập bo 8px (không phải viên thuốc), thẻ 12px, viên thuốc chỉ cho nhóm chọn một. Viền 1px, bóng rất nhẹ; bóng sâu nhất dành cho hộp thoại. Vùng bấm tối thiểu 44px.

## Bố cục
Máy tính: menu trái 232px. Dưới 896px: thanh dưới đáy 4 mục và nút Thêm. Lúc làm bài tập ẩn hết menu (`data-fullscreen`). Bài giảng rộng tối đa 700px.

## Khác bản gốc
Thêm chế độ tối, đổi màu nhấn đậm hơn một chút để đủ tương phản, tiêu đề nhỏ lại cho điện thoại.
