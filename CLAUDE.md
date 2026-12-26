# Study Gym (repo game-study): ghi chú cho AI

Web tự học nhiều môn. React 19 + Vite + TypeScript, HashRouter. Đẩy lên `main` là deploy GitHub Pages.

## Bản đồ
- `src/content/`: **toàn bộ nội dung**. `types.ts` là kiểu dữ liệu (đọc file này trước khi viết bài), `index.ts` tự gom môn bằng `import.meta.glob`.
  - `<mon>/index.ts`: tên môn, chương, danh sách bài, nguồn. `<mon>/bai/<ma-bai>.ts`: nội dung một bài, chỉ tải khi mở.
  - Môn `game-design` để bài giảng riêng ở `bai-giang/<ma-bai>.ts`; môn mới viết gộp trong một file như `web-backend/bai/http.ts`.
  - Bài thuật toán (môn `thuat-toan`, ví dụ `bai/tim-nhi-phan.ts`) dựng bằng `thuat-toan/dung-bai.ts`: cuối dòng code ghi `@nhãn`, hàm `run` ghi từng bước theo nhãn đó để hình và dòng code sáng khớp nhau. `npm run check` chạy code thật rồi so kết quả với `run`. `features/bai-hoc/AlgoPlayer.tsx` là khung chạy.
  - Bài hướng đối tượng (môn `oop`, ví dụ `bai/da-hinh.ts`) dựng bằng `oop/dung-bai.ts` (`baiOop`), dùng chung khung chạy với bài thuật toán nhưng hình là các ô đối tượng (`vat`) và dòng in ra (`in`). `npm run check` chạy code thật, so chữ in ra và kiểm tra thứ tự dòng sáng đúng với thứ tự code chạy. Bản Java trong bài phải tự biên dịch và chạy thử bằng `javac` trước khi đẩy.
  - Bài nhạc (môn `nhac-ly` và `lam-beat`): nốt ghi bằng số MIDI (60 là Đô giữa). Khối riêng: `nghe` (nút nghe), `dan` (phím đàn), `khuong` (bản nhạc, cách viết ở `src/nhac/khuong/parse.ts`), `nhip`, `doc-not`, `trong` (lưới trống bấm được), `phoi` (đoạn phối), `cuon` (bảng nốt), `bang` có `play`. Câu hỏi thêm loại `dan` (bấm phím) và `play`, `score` cho `mc`. `npm run check` dựng thử mọi bản nhạc. Hợp âm mượn lấy từ giọng **cùng tên** (parallel), không phải song song (relative).
  - `lo-trinh.ts`: lộ trình 8 tuần ở trang Môn học, ghi theo khóa `<mon>/<bai>`.
- `src/sections.tsx`: mục trên menu và đường dẫn. Điện thoại chỉ đủ 5 nút: mục có `more: true` nằm trong nút Thêm. `src/App.tsx`: khung web.
- `src/features/`: `trang-chu` (`JourneyMap.tsx` là bản đồ bài học, tự chạy theo môn), `mon-hoc` (danh sách, trang môn), `bai-hoc` (bài giảng, `Blocks.tsx` hiện từng loại khối), `bai-tap` (`QuizRunner` dùng chung), `on-tap`, `ca-nhan` (Hồ sơ, đường dẫn `/toi`), `xep-hang`, `cai-dat`.
- `src/labs/`: ô thử nghiệm tương tác. Thêm ô mới: thêm mã vào `LabId` (`content/types.ts`), viết component, khai báo trong `Lab.tsx`.
- `src/nhac/`: phát nhạc và vẽ nốt cho các môn nhạc. `Khoi.tsx` hiện các khối nhạc (tải lười), `may-phat.ts` là máy phát chung (mỗi lúc một bài), `doan.ts` đổi khối thành bản phối, `kieu.ts` các kiểu chơi, `nhac-cu.ts` các nhạc cụ, `khuong/` vẽ khuông. Tiếng thu sẵn ở `public/nhac/`, giấy phép ghi trong `GIAY-PHEP.txt`, thêm tiếng mới thì ghi vào đó.
- `src/mau/*.md`: mẫu tài liệu cho công cụ format, thêm file là có mẫu mới. Đầu file: `ten`, `dung` (`việt ‖ anh`), `bai` (`<mon>/<bai>`), `thu`, `tieu-de`. Mỗi mục: `## Tên ‖ Name`, `? gợi ý ‖ hint`, `= từ khóa, cách gọi khác` để nhận ra tiêu đề trong file người dùng, rồi bài mẫu.
- `src/tool/`: `doc.ts` đọc file thành Markdown, `xep.ts` xếp vào mục (không được làm mất chữ của người dùng), `xuat.ts` tạo Word/HTML/MD, `md.ts` bộ đọc Markdown. Giao diện ở `src/features/cong-cu/`. File xử lý trong trình duyệt, không gửi đi đâu.
- `src/lib/`: `progress.ts` (tiến độ, XP, câu hay sai), `lua.ts` (giữ lửa: tính từ `days`, lá chắn, mốc; không lưu riêng số ngày lửa; không import `progress.ts` ở đây kẻo vòng lặp làm mất tiến độ lúc nạp), `quiz.ts` (xáo câu), `text.tsx` (hai ngôn ngữ, `**đậm**`), `theme.ts`.
- `src/dong-bo/`: tài khoản, đồng bộ, xếp hạng (Firebase). `config.ts` (để `null` là ẩn hết), `firebase.ts` là file duy nhất gọi SDK và chỉ được tải lười, `account.ts` quyết định khi nào đồng bộ. Gộp hai máy ở `mergeSync` trong `progress.ts`. Đổi trường ghi lên mạng thì sửa cả `firestore.rules`, và chủ dự án phải dán lại quy tắc vào Firebase Console. Bảng xếp hạng chỉ chứa tên hiển thị và điểm, không bao giờ có email. Điểm đi qua sổ `scores/{uid}`, trần mỗi ngày tính ở `src/lib/so-diem.ts` và phải khớp `firestore.rules`; sửa xong chạy `scripts/thu-gian-lan.mjs` với Firebase giả lập.
- `DESIGN.md`: quy tắc giao diện. Màu khai báo ở đầu `src/index.css`.

## Viết bài
- Mỗi bài giảng: mở bằng một vấn đề hoặc hình ảnh quen thuộc, có ví dụ cụ thể với con số, ít nhất một câu hỏi nhanh (`hoi`), kết bằng bài thực hành (`lam`). Khoảng 5 phút đọc.
- Mỗi kiến thức phải có ví dụ. Bài về tài liệu thì có khối `mau` (tài liệu mẫu kèm công cụ) và cách tự định dạng bằng công cụ thật.
- Hai mức học: phần chính của `lecture` là “Cần thiết”; phần đào sâu đặt trong khối `{ k: 'them', b: [...] }` chỉ hiện ở “Tất cả kiến thức”, và khi đó bài phải có `nho` (những điều cần nhớ nhất, hiện cuối bài). Mọi bài hiện đã có đủ hai mức, bài mới cũng viết như vậy.
- Thuật ngữ `tu` (≥3 từ, hiện trước bài): nghĩa, cách dùng, ví dụ từ game hoặc sản phẩm thật, lỗi hay gặp, và `src` là mã nguồn của nghĩa và ví dụ. Mỗi ví dụ đều phải tra nguồn trước khi viết; không tìm được nguồn thì bỏ. `npm run check` in ra các bài chưa có `tu`.
- Câu hỏi thường gặp `hoiDap` (cuối bài): câu người học thật sự đã hỏi. Bảng chọn, cách xếp, con số do bài tự nghĩ ra thì ghi rõ “Gợi ý do bài tự tổng hợp, không có nguồn”.
- Dạy lý thuyết chung, ví dụ lấy từ nhiều game thật khác nhau, không dồn cả bài vào một game tưởng tượng.
- Ít nhất 10 câu bài tập. `a` là vị trí đáp án đúng, lúc hiện web tự xáo. `order` viết theo đúng thứ tự.
- Môn Game Design viết đủ `['việt', 'anh']`. Môn chỉ có tiếng Việt thì đặt `viOnly: true` và viết chuỗi thường.
- Không bịa số liệu, nghiên cứu. Số minh họa thì nói rõ là minh họa; ý lấy từ nguồn thì thêm nguồn vào `sources`. Không gán lời bài giảng cho thầy Teddy Phan ngoài phần tóm tắt bài của thầy.

- Mã nguồn nhiều dòng dùng khối `ma` (cuộn ngang, có nút chép); đáp án mở ra xem dùng `dap`. Tài liệu ngắn, công thức dùng `doc`.
- Repo công khai: không ghi tên dự án riêng, chuyện riêng của người học vào bài, mã hay commit; dùng ví dụ trung tính (hiệu sách, app mẫu), tên miền ví dụ dùng `.example` hoặc `example.com`.

## Không được làm
- **Không đổi mã bài, mã môn, khóa `gdlearn-v1`**: tiến độ của người học gắn với chúng. Chuyển bài sang môn khác thì phải khai báo ở `src/lib/chuyen-mon.ts`. `legacyKeys` chỉ dành cho Game Design.
- Thêm trường vào `Progress` thì thêm cả ở `parseProgress`, `mergeProgress` và `sameProgress`, không thì mất khi đồng bộ.
- Thêm câu bài tập thì thêm vào **cuối** mảng `ex`: danh sách câu hay sai nhớ theo số thứ tự câu.
- Không viết mã màu ngoài `index.css` (trừ canvas và hình vẽ), phải có cả bản sáng và tối.

Trước khi đẩy: `npm run check`, `npm run lint`, `npm run build` phải qua. Thử ở bề ngang 360px.
