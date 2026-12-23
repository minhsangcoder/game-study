---
ten: Đặc tả API ‖ API specification
dung: Người khác gọi được API của bạn mà không cần đọc code. ‖ Lets others call your API without reading your code.
bai: web-backend/api-thuc-te
thu: 8
tieu-de: API đơn hàng hiệu sách
---
## Tổng quan ‖ Overview
? API làm gì, cho ai, địa chỉ gốc, kiểu dữ liệu. ‖ What it does, for whom, base URL and formats.
= giới thiệu, introduction, mục đích, base url, thông tin chung, summary
API cho app hiệu sách tạo và xem đơn hàng.

| Mục | Giá trị |
| --- | --- |
| Địa chỉ gốc | `https://api.shop.example/v1` |
| Kiểu dữ liệu | JSON, UTF-8 |
| Tiền | Số nguyên, đơn vị đồng |
| Giờ | ISO 8601 theo UTC, ví dụ `2026-12-23T03:00:00Z` |

## Xác thực và quyền ‖ Authentication and permissions
? Gửi token ở đâu, ai gọi được gì. ‖ Where the token goes and who may call what.
= xác thực, auth, authentication, authorization, bảo mật, security, phân quyền, quyền
Gửi `Authorization: Bearer <token>` ở mọi request.

| Vai trò | Được làm |
| --- | --- |
| Khách | Tạo đơn, xem đơn của mình |
| Nhân viên | Xem mọi đơn, đổi trạng thái |

## Các điểm gọi ‖ Endpoints
? Bảng tổng hợp phương thức, đường dẫn, công dụng. ‖ A table of methods, paths and purposes.
= endpoint, endpoints, đường dẫn, danh sách api, routes, resources, tài nguyên
| Phương thức | Đường dẫn | Công dụng |
| --- | --- | --- |
| POST | `/orders` | Tạo đơn |
| GET | `/orders?limit=20&cursor=…` | Danh sách đơn, mới nhất trước |
| GET | `/orders/{id}` | Một đơn |
| POST | `/orders/{id}/cancel` | Hủy đơn chưa giao |

## Chi tiết request ‖ Request details
? Từng trường: kiểu, bắt buộc không, giới hạn. ‖ Each field: type, required or not, limits.
= request, tham số, parameters, body, payload, đầu vào, input
**POST /orders** cần thêm đầu `Idempotency-Key` để gửi lại không tạo hai đơn.

| Trường | Kiểu | Bắt buộc | Giới hạn |
| --- | --- | --- | --- |
| `items` | mảng | Có | 1 đến 50 dòng |
| `items[].bookId` | số nguyên | Có | Sách đang bán |
| `items[].quantity` | số nguyên | Có | 1 đến 10 |
| `note` | chữ | Không | Tối đa 200 ký tự |

## Ví dụ ‖ Examples
? Một cặp request và response chép chạy được. ‖ One request and response pair that can be copied and run.
= example, response, phản hồi, mẫu, sample, đầu ra, output
```
curl -X POST https://api.shop.example/v1/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Idempotency-Key: 6f1c2a" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"bookId":12,"quantity":2}]}'

HTTP/1.1 201 Created
Location: /v1/orders/1042
{"id":1042,"status":"new","total":240000,"createdAt":"2026-12-23T03:00:00Z"}
```

## Lỗi ‖ Errors
? Mã HTTP, mã lỗi cho máy, người gọi nên làm gì. ‖ HTTP status, machine code and what the caller should do.
= error, errors, mã lỗi, error codes, xử lý lỗi, status code, mã trạng thái
| HTTP | `code` | Khi nào | Nên làm |
| --- | --- | --- | --- |
| 401 | `UNAUTHENTICATED` | Token thiếu hoặc hết hạn | Đăng nhập lại |
| 404 | `NOT_FOUND` | Không có đơn, hoặc đơn của người khác | Dừng |
| 409 | `OUT_OF_STOCK` | Sách vừa hết | Hỏi khách bỏ dòng đó |
| 422 | `VALIDATION` | Trường sai, xem `fields` | Sửa rồi gửi lại |
| 429 | `RATE_LIMITED` | Gọi quá nhanh | Chờ theo `Retry-After` |

## Giới hạn và phiên bản ‖ Limits and versioning
? Tốc độ gọi, kích thước, cách báo khi thay đổi. ‖ Rate, size and how changes are announced.
= rate limit, giới hạn, phiên bản, version, versioning, changelog, thay đổi, lịch sử thay đổi
- 60 request mỗi phút cho mỗi token.
- Thêm trường mới không đổi phiên bản, nên app cần bỏ qua trường lạ.
- Bỏ hoặc đổi tên trường chỉ xảy ra ở `/v2`, báo trước 6 tháng.
