// NoSQL và caching.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Trang danh mục sách được xem 10.000 lần/ngày nhưng chỉ đổi vài lần/tuần. Cache làm nó nhanh gấp chục lần và giảm tải database. Game online cần lưu phiên, bảng xếp hạng, trạng thái phòng chơi cực nhanh, đó là việc của Redis.',
  src: ['redis'],
  lecture: [
    { k: 'h', t: 'Bốn họ NoSQL' },
    { k: 'bang', head: ['Loại', 'Ví dụ', 'Mạnh ở', 'Dùng khi nào'], rows: [
      ['Key-Value', 'Redis, Valkey', 'Cực nhanh (trong RAM), cấu trúc phong phú', 'Cache, session, rate limit, bảng xếp hạng game'],
      ['Document', 'MongoDB, Firestore', 'Lưu JSON linh hoạt, không cần schema cứng', 'Thông tin sản phẩm khác nhau theo loại, nhật ký người chơi'],
      ['Wide-column', 'Cassandra, ScyllaDB', 'Ghi khổng lồ, phân tán', 'Log sự kiện quy mô lớn (chưa cần)'],
      ['Graph', 'Neo4j', 'Quan hệ nhiều tầng', 'Gợi ý bạn bè, mạng lưới giới thiệu'],
    ] },
    { k: 'nho', t: '**Quy tắc chọn:** Dữ liệu có quan hệ chặt, cần transaction (lương, đơn hàng) → **SQL**. Postgres còn có cột `JSONB` nên đa số trường hợp "cần linh hoạt" vẫn dùng được Postgres. Chỉ thêm NoSQL khi có lý do cụ thể.' },
    { k: 'h', t: 'Redis: các kiểu dữ liệu' },
    { k: 'ma', l: [
      'SET sach:42 \'{"ten":"Dế Mèn"}\' EX 300     # chuỗi, hết hạn sau 300 giây',
      'INCR luot-xem:sach:42                     # bộ đếm nguyên tử',
      'HSET nguoi-choi:7 hp 120 cap 15         # hash: object nhỏ',
      'LPUSH hang-doi:pdf job-981              # list: hàng đợi',
      'SADD online nguoi-choi:7                # set: ai đang online',
      'ZADD bxh 3200 "Sang" 2800 "Khang"       # sorted set: bảng xếp hạng',
      'ZREVRANGE bxh 0 9 WITHSCORES            # top 10',
      'PUBLISH kenh:the-gioi "Boss xuất hiện!" # pub/sub giữa nhiều server game',
    ] },
    { k: 'h', t: 'Các chiến lược cache' },
    { k: 'list', items: [
      '**Cache-aside (phổ biến nhất):** đọc cache, trượt thì đọc DB rồi ghi vào cache.',
      '**Write-through:** ghi DB đồng thời cập nhật cache.',
      '**Write-behind:** ghi cache trước, đẩy xuống DB sau (nhanh nhưng có thể mất dữ liệu).',
    ] },
    { k: 'ma', l: [
      'async function laySach(id) {',
      '  const key = `sach:${id}`;',
      '  const daCo = await redis.get(key);',
      '  if (daCo) return JSON.parse(daCo);                     // cache hit',
      '  const sach = await db.sach.findUnique({ where: { id } });  // cache miss',
      '  if (sach) await redis.set(key, JSON.stringify(sach), { EX: 600 + Math.floor(Math.random()*60) });',
      '  return sach;',
      '}',
      'async function suaSach(id, data) {',
      '  const sach = await db.sach.update({ where: { id }, data });',
      '  await redis.del(`sach:${id}`);                           // xoá cache khi dữ liệu đổi',
      '  return sach;',
      '}',
    ] },
    { k: 'h', t: 'Ba "căn bệnh" của cache' },
    { k: 'bang', head: ['Vấn đề', 'Triệu chứng', 'Cách chữa'], rows: [
      ['Cache stampede', 'Key hot hết hạn, 1.000 request cùng đập vào DB', 'Khoá (chỉ 1 request đi lấy), làm mới trước khi hết hạn'],
      ['Hết hạn đồng loạt', 'Mọi key đặt cùng TTL, hết hạn cùng lúc', 'Cộng thêm thời gian ngẫu nhiên (jitter) như ví dụ trên'],
      ['Cache penetration', 'Hỏi id không tồn tại liên tục, cache không giúp', 'Cache cả kết quả "không có" trong thời gian ngắn'],
    ] },
    { k: 'p', t: 'Câu nói nổi tiếng: "Chỉ có hai việc khó trong khoa học máy tính: xoá cache và đặt tên". Luôn tự hỏi: **dữ liệu cũ bao lâu thì chấp nhận được?** Giá sách: 10 phút ổn. Số dư lương: không được cũ.' },
    { k: 'hoi', q: 'Bảng số dư lương có nên cache 10 phút không?', o: ['Không, vì số cũ có thể gây quyết định sai về tiền', 'Có, cache càng nhiều càng tốt', 'Có, nếu dùng Redis'], a: 0, e: 'Hãy hỏi: dữ liệu cũ bao lâu thì chấp nhận được? Danh mục sách thì 10 phút ổn, tiền lương thì không.' },
    { k: 'h', t: 'Các tầng cache khác' },
    { k: 'list', items: [
      '**Trình duyệt:** header Cache-Control, ETag.',
      '**CDN:** Vercel, Cloudflare cache ảnh sách, file JS ở gần người dùng.',
      '**Trong app:** Map trong bộ nhớ (nhanh nhất nhưng mỗi server một bản, mất khi khởi động lại).',
      '**Redis:** dùng chung cho nhiều server.',
      '**Database:** materialized view cho báo cáo nặng.',
    ] },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Dễ:** Chạy Redis bằng Docker (`docker run -p 6379:6379 redis`), thử hết các lệnh trong phần Redis ở trên bằng `redis-cli`.',
      '**Vừa:** Thêm cache-aside cho API danh mục sách, đo thời gian phản hồi trước và sau bằng `autocannon`.',
      '**Khó:** Làm bảng xếp hạng cho một game nhập vai bằng sorted set, và rate limit 10 lần/phút/IP cho API bằng `INCR` + `EXPIRE`.',
    ] },
    { k: 'dap', h: 'Gợi ý rate limit', b: [
      { k: 'ma', l: [
        'async function choPhep(ip) {',
        '  const key = `rl:${ip}:${Math.floor(Date.now()/60000)}`;   // cửa sổ theo phút',
        '  const n = await redis.incr(key);',
        '  if (n === 1) await redis.expire(key, 60);',
        '  return n <= 10;',
        '}',
      ] },
    ] },
  ],
  notes: [
    { h: 'Mặc định chọn SQL', tag: 'Chọn database', p: 'Dữ liệu có quan hệ và cần transaction thì dùng SQL. Postgres có `JSONB` cho phần linh hoạt. Thêm NoSQL khi có lý do cụ thể.' },
    { h: 'Cache-aside', tag: 'Chiến lược', p: 'Đọc cache trước, không có thì đọc database rồi ghi vào cache. Khi sửa dữ liệu thì xóa key cũ.' },
    { h: 'Jitter', tag: 'Hết hạn', p: 'Cộng thêm thời gian ngẫu nhiên vào TTL, để các key không hết hạn cùng lúc.' },
    { h: 'Sorted set', tag: 'Redis', p: '`ZADD` ghi điểm và Redis tự giữ thứ tự, nên lấy top 10 rất nhanh. Hợp với bảng xếp hạng.' },
  ],
  ex: [
    { t: 'mc', q: 'Bảng xếp hạng game cập nhật liên tục. Kiểu dữ liệu Redis nào hợp?', o: ['Sorted set', 'List', 'String', 'Pub/sub'], a: 0, e: 'Sorted set giữ phần tử luôn xếp theo điểm.' },
    { t: 'mc', q: 'Sửa giá sách trong database nhưng web vẫn hiện giá cũ. Thường do quên gì?', o: ['Xóa cache khi dữ liệu đổi', 'Bật HTTPS', 'Thêm index', 'Đổi tên bảng'], a: 0, e: 'Trong cache-aside, sửa xong phải xóa key tương ứng.' },
    { t: 'mc', q: '1.000 request cùng đập vào database ngay khi một key hot hết hạn. Tên của lỗi này?', o: ['Cache stampede', 'N+1', 'CORS', 'Deadlock'], a: 0, e: 'Chữa bằng cách cho một request đi lấy, hoặc làm mới trước khi hết hạn.' },
    { t: 'fill', q: 'Điền để key tự hết hạn sau 300 giây:', doc: { n: 'redis-cli', l: ['SET sach:42 "..." ___ 300'] }, o: ['EX', 'GET', 'DEL', 'TOP'], a: 0, e: 'EX tính bằng giây.' },
    { t: 'order', q: 'Sắp xếp luồng cache-aside khi cache chưa có dữ liệu:', items: ['Hỏi cache', 'Cache không có', 'Đọc database', 'Ghi vào cache kèm thời hạn', 'Trả kết quả'], e: 'Lần đọc sau sẽ lấy thẳng từ cache.' },
  ],
};
export default unit;
