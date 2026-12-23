// Docker nâng cao.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: '“Trên máy em vẫn chạy mà!” Docker sinh ra để kết thúc câu nói đó: đóng gói app cùng mọi thứ nó cần. Bài này giúp gói hàng nhỏ và an toàn hơn.',
  src: ['docker'],
  lecture: [
    { k: 'h', t: 'Dockerfile nhiều giai đoạn' },
    { k: 'ma', l: [
      '# Multi-stage build: image cuối chỉ chứa thứ cần để chạy (nhỏ, ít lỗ hổng)',
      'FROM node:24-alpine AS build',
      'WORKDIR /app',
      'COPY package*.json ./',
      'RUN npm ci                       # copy package.json trước để tận dụng cache layer',
      'COPY . .',
      'RUN npm run build',
      '',
      'FROM node:24-alpine',
      'WORKDIR /app',
      'ENV NODE_ENV=production',
      'COPY --from=build /app/dist ./dist',
      'COPY --from=build /app/package*.json ./',
      'RUN npm ci --omit=dev',
      'USER node                        # không chạy bằng root',
      'EXPOSE 3000',
      'HEALTHCHECK CMD wget -qO- http://localhost:3000/health || exit 1',
      'CMD ["node", "dist/server.js"]',
    ] },
    { k: 'hoi', q: 'Vì sao copy `package.json` và chạy `npm ci` trước khi copy code?', o: ['Để sửa code thì không phải cài lại thư viện', 'Vì Docker bắt buộc thứ tự đó', 'Để image có nhiều lớp hơn'], a: 0, e: 'Docker dùng lại lớp cũ nếu đầu vào không đổi. Code đổi hằng ngày, còn package.json thì ít đổi.' },
    { k: 'h', t: 'Ba việc đi kèm' },
    { k: 'list', items: [
      '`.dockerignore` loại `node_modules`, `.git`, `.env`.',
      'Docker Compose cho môi trường dev: app + Postgres + Redis, dữ liệu DB để trong **volume**.',
      'Quét lỗ hổng image: `docker scout cves` hoặc Trivy.',
    ] },
    { k: 'lam', h: 'Thực hành', steps: [
      '**Dễ:** Viết `.dockerignore` cho một dự án của bạn, so kích thước image trước và sau bằng `docker images`.',
      '**Vừa:** Chuyển Dockerfile một giai đoạn sang nhiều giai đoạn như mẫu trên, chạy bằng user thường.',
      '**Khó:** Viết `docker-compose.yml` có app, Postgres và Redis. Xóa container rồi dựng lại, chứng minh dữ liệu vẫn còn.',
    ] },
  ],
  notes: [
    { h: 'Multi-stage', tag: 'Image nhỏ', p: 'Giai đoạn đầu để build, giai đoạn cuối chỉ chép kết quả. Công cụ build không đi theo ra production.' },
    { h: 'Thứ tự các dòng', tag: 'Cache', p: 'Thứ ít đổi đặt trước, thứ hay đổi đặt sau.' },
    { h: 'Dữ liệu để trong volume', tag: 'Dữ liệu', p: 'Container xóa đi tạo lại bất cứ lúc nào. Dữ liệu database phải nằm trong volume.' },
    { h: 'USER node', tag: 'An toàn', p: 'Không chạy app bằng root trong container, để hạn chế thiệt hại khi bị chiếm.' },
  ],
  ex: [
    { t: 'mc', q: 'Xóa container Postgres rồi tạo lại và mất hết dữ liệu. Thiếu gì?', o: ['Volume', 'Port', 'HEALTHCHECK', 'Tag'], a: 0, e: 'Dữ liệu nằm trong container thì mất theo container.' },
    { t: 'fill', q: 'Điền để lấy kết quả từ giai đoạn build:', doc: { n: 'Dockerfile', l: ['COPY ___=build /app/dist ./dist'] }, o: ['--from', '--user', '--port', '--all'], a: 0, e: '--from chỉ tên giai đoạn đã đặt bằng AS build.' },
    { t: 'mc', q: 'File nào giúp .env và node_modules không lọt vào image?', o: ['.dockerignore', '.gitconfig', 'package.json', 'README.md'], a: 0, e: '.gitignore không có tác dụng với docker build, cần file riêng.' },
    { t: 'mc', q: 'HEALTHCHECK dùng để làm gì?', o: ['Cho Docker biết app còn trả lời được không', 'Đo nhiệt độ máy', 'Quét virus', 'Nén image'], a: 0, e: 'Tiến trình còn chạy chưa chắc app còn phục vụ được.' },
    { t: 'order', q: 'Sắp xếp các dòng trong giai đoạn build:', items: ['FROM node', 'COPY package.json', 'RUN npm ci', 'COPY toàn bộ code', 'RUN npm run build'], e: 'Thứ ít đổi đi trước để tận dụng cache.' },
  ],
};
export default unit;
