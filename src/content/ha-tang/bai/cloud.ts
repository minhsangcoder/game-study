// Cloud (AWS, Azure, GCP).
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Vercel đủ cho frontend, nhưng web có xử lý file nặng, game server WebSocket chạy lâu, hay lưu hàng nghìn ảnh sách thì cần hiểu cloud. Ba nhà lớn có dịch vụ tương đương nhau, học một cái là đọc được cả ba.',
  src: ['aws'],
  lecture: [
    { k: 'h', t: 'Mô hình dịch vụ' },
    { k: 'bang', head: ['Mô hình', 'Bạn quản lý', 'Ví dụ'], rows: [
      ['IaaS', 'Hệ điều hành trở lên', 'EC2, Compute Engine, VPS DigitalOcean'],
      ['PaaS', 'Chỉ code', 'Vercel, Render, Railway, Cloud Run'],
      ['Serverless (FaaS)', 'Chỉ hàm', 'Lambda, Cloud Functions, Vercel Functions'],
      ['SaaS', 'Chỉ dùng', 'Supabase, Firebase Auth, Sentry'],
    ] },
    { k: 'h', t: 'Bảng dịch vụ tương đương' },
    { k: 'bang', head: ['Nhu cầu', 'AWS', 'GCP', 'Azure'], rows: [
      ['Máy ảo', 'EC2', 'Compute Engine', 'Virtual Machines'],
      ['Chạy container', 'ECS (Fargate)', 'Cloud Run', 'Container Apps'],
      ['Hàm serverless', 'Lambda', 'Cloud Functions', 'Functions'],
      ['Lưu file', 'S3', 'Cloud Storage', 'Blob Storage'],
      ['SQL có quản lý', 'RDS', 'Cloud SQL', 'Azure SQL / PostgreSQL'],
      ['CDN', 'CloudFront', 'Cloud CDN', 'Front Door'],
      ['Phân quyền', 'IAM', 'IAM', 'Entra ID + RBAC'],
    ] },
    { k: 'h', t: 'Khái niệm nền' },
    { k: 'list', items: [
      '**Region & Availability Zone:** chọn region gần người dùng (Singapore cho Việt Nam). Chạy ở 2 AZ để một trung tâm dữ liệu sập vẫn sống.',
      '**VPC, subnet, security group:** mạng riêng; database đặt ở subnet riêng tư, chỉ app được nói chuyện với nó; security group là tường lửa (chỉ mở cổng 443).',
      '**IAM & nguyên tắc quyền tối thiểu:** mỗi dịch vụ chỉ có đúng quyền nó cần. Bật MFA cho tài khoản root và không dùng root hằng ngày.',
      '**Mô hình trách nhiệm chung:** cloud lo phần cứng, bạn lo cấu hình. Đa số vụ lộ dữ liệu là do bucket S3 để public.',
      '**Tự co giãn (autoscaling)** và **load balancer** chia tải cho nhiều máy.',
    ] },
    { k: 'hoi', q: 'Database của app nên đặt ở đâu trong mạng cloud?', o: ['Subnet riêng tư, chỉ app được kết nối', 'Mở ra internet cho tiện sửa', 'Trong bucket công khai'], a: 0, e: 'Người ngoài không có đường tới database thì đỡ hẳn một loại tấn công.' },
    { k: 'h', t: 'Upload ảnh sách đúng cách: presigned URL' },
    { k: 'ma', l: [
      '// Backend cấp "vé" upload có hạn 5 phút, trình duyệt upload thẳng lên S3/R2, server không phải gánh file',
      'import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";',
      'import { getSignedUrl } from "@aws-sdk/s3-request-presigner";',
      'const s3 = new S3Client({ region: "ap-southeast-1" });',
      'app.post("/api/v1/sach/:id/anh", requireRole("admin"), async (req, res) => {',
      '  const key = `sach/${req.params.id}/${crypto.randomUUID()}.webp`;',
      '  const url = await getSignedUrl(s3, new PutObjectCommand({',
      '    Bucket: "shop-anh", Key: key, ContentType: "image/webp" }), { expiresIn: 300 });',
      '  res.json({ url, key });',
      '});',
    ] },
    { k: 'nho', t: '**Bảo vệ ví tiền:** Ngay ngày đầu: đặt **Budget alert** (ví dụ báo khi vượt 5 USD), bật MFA, không commit access key. Đã có nhiều người bị hoá đơn hàng nghìn đô vì lộ key trên GitHub và bị đào coin. Tắt tài nguyên thử nghiệm sau khi học xong.', kind: 'luu-y' },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Dễ:** Tạo tài khoản AWS Free Tier hoặc GCP, bật MFA, đặt budget alert, tạo user IAM riêng.',
      '**Vừa:** Deploy container của app mẫu lên Cloud Run (GCP) hoặc ECS (AWS) từ image ở bài CI/CD.',
      '**Khó:** Làm tính năng upload ảnh sách bằng presigned URL (S3 hoặc Cloudflare R2), ảnh phục vụ qua CDN.',
    ] },
  ],
  notes: [
    { h: 'IaaS, PaaS, Serverless', tag: 'Mô hình', p: 'Càng lên cao bạn càng ít phải lo máy móc, đổi lại ít quyền tùy chỉnh. Dự án nhỏ nên bắt đầu ở PaaS.' },
    { h: 'Việc của ngày đầu', tag: 'Ví tiền', p: 'Đặt cảnh báo ngân sách, bật MFA, không dùng root hằng ngày, không commit access key.' },
    { h: 'Presigned URL', tag: 'Upload', p: 'Backend cấp một “vé” có hạn, trình duyệt tải thẳng lên kho file. Server không phải gánh file.' },
    { h: 'Trách nhiệm chung', tag: 'Bảo mật', p: 'Nhà cung cấp lo phần cứng, bạn lo cấu hình. Bucket để công khai là lỗi của người cấu hình.' },
  ],
  ex: [
    { t: 'mc', q: 'Bạn chỉ muốn lo code, không muốn quản lý máy chủ. Chọn mô hình nào?', o: ['PaaS', 'IaaS', 'Tự mua máy', 'VPN'], a: 0, e: 'Render, Railway, Cloud Run là các ví dụ.' },
    { t: 'mc', q: 'S3 của AWS tương đương dịch vụ nào của Google Cloud?', o: ['Cloud Storage', 'Cloud SQL', 'Cloud Run', 'IAM'], a: 0, e: 'Cả hai đều là kho lưu file.' },
    { t: 'mc', q: 'Vì sao người dùng Việt Nam hay được phục vụ từ region Singapore?', o: ['Gần nên độ trễ thấp hơn', 'Vì miễn phí', 'Vì cùng ngôn ngữ', 'Vì bắt buộc'], a: 0, e: 'Khoảng cách vật lý quyết định một phần thời gian mỗi vòng hỏi đáp.' },
    { t: 'fill', q: 'Điền số giây để vé upload hết hạn sau 5 phút:', doc: { n: 'upload.js', l: ['getSignedUrl(s3, lenh, { expiresIn: ___ })'] }, o: ['300', '5', '3600', '50000'], a: 0, e: '5 phút × 60 = 300 giây.' },
    { t: 'order', q: 'Sắp xếp luồng upload ảnh bằng presigned URL:', items: ['Trình duyệt xin vé từ backend', 'Backend kiểm tra quyền và ký URL', 'Trình duyệt tải file thẳng lên kho', 'Báo backend lưu đường dẫn ảnh'], e: 'File đi thẳng lên kho, backend chỉ cấp vé và ghi lại đường dẫn.' },
  ],
};
export default unit;
