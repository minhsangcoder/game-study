# Study Gym

Web tự học nhiều môn, chạy trên điện thoại và máy tính. Mỗi bài có bài giảng, ô thử nghiệm tương tác, thẻ ghi nhớ và bài tập ngắn (chọn đáp án, điền chỗ trống, sắp xếp).

## Môn đang có
- **Game Design**: 19 bài, Việt và Anh. Tài liệu thiết kế, MDA, tâm lý người chơi, kể chuyện, cân bằng, dựng màn, làm nghề ở studio, phỏng vấn.
- **Nền tảng lập trình**: 7 bài. Linux, Git, giải thuật, web nâng cao, di động, kiểm thử.
- **Web Backend**: 10 bài. HTTP, REST API, SQL, Redis, bảo mật.
- **Dữ liệu và AI**: 7 bài. Thống kê, Pandas, ETL, biểu đồ, học máy, LLM.
- **Hạ tầng và Cloud**: 5 bài. Docker, CI/CD, cloud, giám sát, Terraform và Kubernetes.

Bốn môn sau chỉ có tiếng Việt. Lộ trình 8 tuần nằm ở trang Môn học (`src/content/lo-trinh.ts`).

## Chạy và build
```bash
npm install
npm run dev      # chạy thử ở máy
npm run check    # soát nội dung: thiếu file, đáp án sai vị trí...
npm run build    # xuất ra dist/
```
Đẩy lên `main` thì GitHub Actions tự build và đưa lên GitHub Pages. Lần đầu cần bật: **Settings → Pages → Source: GitHub Actions**.

## Thêm một bài
1. Tạo `src/content/<mon>/bai/<ma-bai>.ts` (chép một bài có sẵn làm mẫu, ví dụ `web-backend/bai/http.ts`).
2. Thêm một dòng `{ id, title, sub }` vào chương phù hợp trong `src/content/<mon>/index.ts`.
3. Chạy `npm run check`.

## Thêm một môn
Tạo thư mục `src/content/<ma-mon>/` có `index.ts` và `bai/` như trên. Web tự nhận môn mới, không phải sửa chỗ nào khác. Nhờ AI làm thì bảo nó đọc `CLAUDE.md` trước.

## Tiến độ học
Lưu trong trình duyệt của từng máy. Muốn mang sang máy khác: mục **Của tôi → Chép mã tiến độ**, rồi dán ở máy kia. Đã mở bài nào thì mất mạng vẫn xem lại được bài đó.

## Nguồn
Danh sách đầy đủ ở mục **Của tôi → Nguồn tài liệu**. Chương “Làm nghề ở studio” của môn Game Design tóm tắt bài viết của thầy Teddy Phan (group Làm Game Hiện Đại), đưa vào với sự cho phép của thầy. Hai bài phỏng vấn dựa trên danh sách câu hỏi của ITviec. Phần bài giảng do Claude soạn thêm.
