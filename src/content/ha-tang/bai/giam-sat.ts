// Giám sát hệ thống và Logging.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: '"Web hôm qua bị sao ấy" là câu bạn sẽ nghe từ người dùng. Không có log và số liệu thì bạn chỉ đoán. Có observability thì bạn mở dashboard là thấy 21:03 bị lỗi 500 ở API chấm công do database hết kết nối.',
  src: ['otel', 'sre'],
  lecture: [
    { k: 'h', t: 'Ba trụ cột của observability' },
    { k: 'vd', h: 'Logs', t: ['Chuyện gì đã xảy ra, chi tiết từng sự kiện.'] },
    { k: 'vd', h: 'Metrics', t: ['Con số theo thời gian: request/giây, tỉ lệ lỗi, p95 độ trễ, CPU, RAM.'] },
    { k: 'vd', h: 'Traces', t: ['Theo dấu một request đi qua frontend → API → DB → Redis, chậm ở đâu.'] },
    { k: 'h', t: 'Log có cấu trúc' },
    { k: 'ma', l: [
      '// Sai: console.log("loi roi " + err)  → không tìm, không lọc được',
      'import pino from "pino";',
      'const log = pino({ level: process.env.LOG_LEVEL ?? "info", redact: ["req.headers.authorization", "*.matKhau"] });',
      '',
      'app.use((req, res, next) => {',
      '  req.id = crypto.randomUUID();                       // request id để nối các dòng log',
      '  const t = performance.now();',
      '  res.on("finish", () => log.info({ reqId: req.id, method: req.method, url: req.url,',
      '    status: res.statusCode, ms: Math.round(performance.now() - t) }, "request"));',
      '  next();',
      '});',
      '// → {"level":30,"reqId":"…","method":"POST","url":"/api/v1/nhan-vien","status":201,"ms":42}',
    ] },
    { k: 'list', items: [
      '**Mức log:** `debug` (chỉ khi dev), `info` (sự kiện bình thường), `warn` (bất thường nhưng chạy tiếp), `error` (cần người xử lý).',
      '**Không log** mật khẩu, token, số giấy tờ tùy thân, lương (dùng `redact`).',
    ] },
    { k: 'h', t: 'Bốn tín hiệu vàng (Golden Signals)' },
    { k: 'list', num: true, items: [
      '**Latency** (độ trễ p95/p99)',
      '**Traffic** (lượng request)',
      '**Errors** (tỉ lệ lỗi 5xx)',
      '**Saturation** (CPU, RAM, ổ đĩa, kết nối DB sắp đầy chưa)',
    ] },
    { k: 'h', t: 'Cảnh báo đúng cách' },
    { k: 'list', items: [
      'Cảnh báo theo **triệu chứng người dùng thấy** (tỉ lệ lỗi > 2% trong 5 phút), không phải mọi thứ (CPU 80% một giây).',
      'Quá nhiều cảnh báo thì mọi người tắt đi, rồi bỏ lỡ cảnh báo thật.',
      '**SLO:** cam kết như "99,5% request thành công trong 30 ngày", phần 0,5% còn lại là "ngân sách lỗi".',
    ] },
    { k: 'hoi', q: 'Điện thoại bạn kêu 40 lần mỗi ngày vì CPU chạm 80% trong một giây. Nên làm gì?', o: ['Đổi sang cảnh báo theo thứ người dùng gặp, như tỉ lệ lỗi trên 2% trong 5 phút', 'Tắt hết cảnh báo', 'Mua máy mạnh hơn ngay'], a: 0, e: 'Kêu quá nhiều thì mọi người bỏ qua, rồi bỏ lỡ lần quan trọng.' },
    { k: 'h', t: 'Công cụ' },
    { k: 'list', items: [
      '**Dễ bắt đầu, miễn phí mức nhỏ:** Sentry (bắt lỗi frontend + backend kèm stack trace), Better Stack / UptimeRobot (ping web mỗi phút, báo qua Telegram), Grafana Cloud.',
      '**Tự host:** Prometheus (metrics) + Grafana (dashboard) + Loki (log). Chuẩn chung để gửi dữ liệu: **OpenTelemetry**.',
    ] },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Dễ:** Gắn UptimeRobot cho một web bạn đang làm, báo về điện thoại khi sập.',
      '**Vừa:** Thêm pino + request id + Sentry vào backend. Cố tình ném lỗi và tìm ra nó trong Sentry.',
      '**Khó:** Chạy Prometheus + Grafana bằng Docker Compose, thêm endpoint `/metrics` (prom-client) cho game server, vẽ dashboard số người online và độ trễ tick.',
    ] },
  ],
  notes: [
    { h: 'Logs, metrics, traces', tag: 'Ba trụ cột', p: 'Log: chuyện gì xảy ra. Metrics: con số theo thời gian. Trace: một request đi qua đâu và chậm ở đâu.' },
    { h: 'Bốn tín hiệu vàng', tag: 'Cần đo', p: 'Độ trễ, lượng truy cập, tỉ lệ lỗi, mức đầy của tài nguyên.' },
    { h: 'Request id', tag: 'Log', p: 'Mỗi request một mã, in kèm mọi dòng log. Tìm một mã là thấy cả câu chuyện.' },
    { h: 'Thứ không được ghi', tag: 'Riêng tư', p: 'Mật khẩu, token, số giấy tờ tùy thân, lương. Cấu hình `redact` để tự che.' },
  ],
  ex: [
    { t: 'mc', q: '“Web đang chậm ở đâu: API, database hay Redis?” Xem gì?', o: ['Trace', 'Logo', 'File .env', 'Lịch sử Git'], a: 0, e: 'Trace đo thời gian từng chặng của một request.' },
    { t: 'mc', q: 'SLO 99,5% request thành công trong 30 ngày. 0,5% còn lại gọi là gì?', o: ['Ngân sách lỗi', 'Tiền phạt', 'Lượng truy cập', 'Bộ nhớ đệm'], a: 0, e: 'Còn ngân sách thì mạnh dạn ra tính năng mới, hết thì tập trung sửa cho ổn định.' },
    { t: 'mc', q: 'Vì sao đo p95 thay vì trung bình?', o: ['Trung bình che mất nhóm người dùng bị chậm', 'p95 dễ viết hơn', 'Trung bình bị cấm', 'p95 luôn nhỏ hơn'], a: 0, e: '95 người chờ 0,1 giây và 5 người chờ 10 giây: trung bình chỉ khoảng 0,6 giây, nghe vẫn ổn.' },
    { t: 'fill', q: 'Điền mức log cho việc cần người xử lý ngay:', doc: { n: 'app.js', l: ['log.___({ err, reqId }, "Không ghi được bảng lương")'] }, o: ['error', 'debug', 'info', 'trace'], a: 0, e: 'info là chuyện bình thường, warn là lạ nhưng vẫn chạy, error là cần xử lý.' },
    { t: 'order', q: 'Sắp xếp cách tìm nguyên nhân khi khách báo lỗi lúc 21:03:', items: ['Mở dashboard xem tỉ lệ lỗi quanh 21:03', 'Xác định API nào lỗi', 'Lọc log của API đó', 'Lấy một request id và đọc cả chuỗi', 'Sửa và thêm cảnh báo'], e: 'Đi từ bức tranh chung tới từng request.' },
  ],
};
export default unit;
