# Study Gym

Web tự học nhiều môn, chạy trên điện thoại và máy tính. Mỗi bài có bài giảng, ô thử nghiệm tương tác, thẻ ghi nhớ và bài tập ngắn (chọn đáp án, điền chỗ trống, sắp xếp).

## Môn đang có
- **Game Design**: 25 bài, Việt và Anh. Tài liệu thiết kế, MDA, tâm lý người chơi, kể chuyện và viết truyện cho game, cân bằng, dựng màn, làm nghề ở studio, vận hành game lâu năm (GaaS), phỏng vấn.
- **Nền tảng lập trình**: 7 bài. Linux, Git, giải thuật, web nâng cao, di động, kiểm thử.
- **Web Backend**: 10 bài. HTTP, REST API, SQL, Redis, bảo mật.
- **Dữ liệu và AI**: 7 bài. Thống kê, Pandas, ETL, biểu đồ, học máy, LLM.
- **Hạ tầng và Cloud**: 5 bài. Docker, CI/CD, cloud, giám sát, Terraform và Kubernetes.

Bốn môn sau chỉ có tiếng Việt. Lộ trình 8 tuần nằm ở trang Môn học (`src/content/lo-trinh.ts`).

## Công cụ format tài liệu
Mục **Công cụ** có 11 mẫu: GDD, đặc tả tính năng, đề xuất, thiết kế màn, báo cáo chơi thử, báo lỗi, ca kiểm thử, API, README, báo cáo dữ liệu, báo cáo sự cố. Tải lên Word, PDF, Excel, CSV, TXT, Markdown, JSON hoặc HTML, công cụ xếp nội dung vào từng mục, chỉ ra mục còn thiếu, rồi xuất Word, PDF, Markdown hoặc chép sang Google Docs. File chỉ được đọc trên máy của bạn.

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

## Thêm một mẫu tài liệu
Chép một file trong `src/mau/`, sửa phần đầu và các mục, rồi chạy `npm run check`. Muốn hiện trong bài thì thêm khối `{ k: 'mau', id: '<tên file>' }`.

## Thêm một môn
Tạo thư mục `src/content/<ma-mon>/` có `index.ts` và `bai/` như trên. Web tự nhận môn mới, không phải sửa chỗ nào khác. Nhờ AI làm thì bảo nó đọc `CLAUDE.md` trước.

## Tiến độ học
Luôn lưu trong trình duyệt của từng máy, nên không đăng nhập vẫn học được. Đăng nhập thì tiến độ được gộp giữa các máy. Đã mở bài nào thì mất mạng vẫn xem lại được bài đó.

**Giữ lửa**: làm xong một lượt câu hỏi là giữ được lửa hôm đó, theo giờ trên máy. Cứ 7 ngày lửa được một lá chắn (tối đa 2), lỡ một ngày thì tự dùng một lá.

## Bật đăng nhập và bảng xếp hạng
Dùng Firebase gói Spark (miễn phí, không cần thẻ). Khi `src/dong-bo/config.ts` còn để `null` thì web ẩn các phần này.
1. Vào https://console.firebase.google.com, tạo dự án mới (không cần Google Analytics).
2. Trang tổng quan: bấm biểu tượng Web `</>`, đặt tên, **Register app**. Chép đoạn `firebaseConfig`.
3. **Security → Authentication → Sign-in method**: bật **Google** và **Email/Password**.
4. **Authentication → Settings → Authorized domains**: thêm tên miền của web, ví dụ `<tên>.github.io`.
5. **Databases & Storage → Firestore → Create database**: chọn vị trí gần (Singapore là `asia-southeast1`), chế độ **Production**.
6. Trong Firestore, mở tab **Rules**, thay toàn bộ bằng nội dung [`firestore.rules`](firestore.rules), rồi **Publish**.
7. Điền `apiKey`, `authDomain`, `projectId`, `appId` vào `src/dong-bo/config.ts`. Bốn giá trị này công khai được; dữ liệu được bảo vệ bằng quy tắc ở bước 6.

Điểm trên bảng phải qua sổ điểm `scores` do `firestore.rules` kiểm soát ngay trên máy chủ Firebase: ngày đầu tối đa 2.000 XP và 7 ngày lửa, sau đó mỗi ngày thêm tối đa 600 XP và 1 ngày lửa, tính theo giờ của máy chủ. Máy chủ không biết ai thật sự đọc bài, nên người gian lận vẫn có thể ăn gian trong mức trần đó. Kiểm tra quy tắc: chạy Firebase giả lập ở dưới rồi `node scripts/thu-gian-lan.mjs`. Muốn gỡ một dòng: xóa tài liệu trong bộ `ranks` ở Firebase Console.

Thử ở máy với Firebase giả lập (cần Java): `npx firebase-tools emulators:start --project demo-study-gym`, rồi `VITE_FB_GIA_LAP=1 npm run dev`.

## Nguồn
Danh sách đầy đủ ở mục **Hồ sơ → Nguồn tài liệu**. Chương “Làm nghề ở studio” của môn Game Design tóm tắt bài viết của thầy Teddy Phan (group Làm Game Hiện Đại), đưa vào với sự cho phép của thầy. Hai bài phỏng vấn dựa trên danh sách câu hỏi của ITviec. Phần bài giảng do Claude soạn thêm.
