---
ten: README của dự án ‖ Project README
dung: Người mới chạy được dự án trong 10 phút. ‖ Gets a newcomer running in ten minutes.
bai: nen-tang/git
thu: 9
tieu-de: Sổ Chi Tiêu
---
## Dự án là gì ‖ What it is
? Hai câu: làm được gì, cho ai. ‖ Two sentences: what it does and for whom.
= giới thiệu, introduction, about, mô tả, description, tổng quan, overview
Web ghi chi tiêu cho người muốn biết cuối tháng tiền đi đâu. Nhập một khoản mất dưới 5 giây, xem lại theo tuần và theo nhóm.

## Tính năng ‖ Features
? Chỉ ghi thứ đang chạy. ‖ Only what works today.
= features, chức năng, tính năng chính
- Ghi khoản chi, chọn nhóm bằng một chạm.
- Biểu đồ theo tuần.
- Xuất CSV.

## Cần cài trước ‖ Requirements
? Phiên bản tối thiểu của từng thứ. ‖ Minimum version of each tool.
= yêu cầu, prerequisites, requirements, điều kiện, công nghệ, tech stack
| Công cụ | Phiên bản | Kiểm tra |
| --- | --- | --- |
| Node.js | 24 trở lên | `node -v` |
| Docker | Có Compose | `docker compose version` |

## Cài và chạy ‖ Install and run
? Lệnh chép là chạy, kèm dấu hiệu thành công. ‖ Copy-paste commands and the sign of success.
= cài đặt, installation, install, chạy, getting started, quick start, usage, setup, hướng dẫn, cách chạy, sử dụng
```
git clone https://github.com/example/so-chi-tieu.git
cd so-chi-tieu
cp .env.example .env
docker compose up -d db
npm ci
npm run dev
```

Mở `http://localhost:5173`, thấy trang trống có nút **Thêm khoản đầu tiên** là xong.

## Cấu hình ‖ Configuration
? Biến môi trường, ý nghĩa, giá trị mẫu. Không ghi bí mật thật. ‖ Environment variables, meaning and sample values. Never real secrets.
= config, biến môi trường, environment, env, thiết lập
| Biến | Ý nghĩa | Ví dụ |
| --- | --- | --- |
| `DATABASE_URL` | Địa chỉ database | `postgres://app:app@localhost:5432/chitieu` |
| `PORT` | Cổng máy chủ | `3000` |

## Kiểm thử ‖ Testing
? Lệnh chạy và mất bao lâu. ‖ The command and how long it takes.
= test, tests, testing, kiểm tra
`npm test` chạy kiểm thử đơn vị. `npm run e2e` mở trình duyệt, cần app đang chạy.

## Cấu trúc thư mục ‖ Folder structure
? 5 đến 8 dòng chỉ chỗ quan trọng. ‖ Five to eight lines pointing at what matters.
= cấu trúc, structure, thư mục, architecture, kiến trúc
```
src/pages/    mỗi file một trang
src/api/      gọi máy chủ
server/       API và truy vấn SQL
db/           các bước đổi cấu trúc database
```

## Đóng góp và giấy phép ‖ Contributing and license
? Cách gửi thay đổi, ai duyệt, giấy phép. ‖ How to propose changes, who reviews, the license.
= đóng góp, contributing, license, giấy phép, liên hệ, contact
Tạo nhánh từ `main`, mở pull request, chờ kiểm thử xanh và một người duyệt. Giấy phép MIT.
