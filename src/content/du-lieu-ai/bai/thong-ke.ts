// Thống kê và xác suất.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Với game designer đây là kỹ năng số 1: tỉ lệ rơi đồ, gacha, chí mạng, độ khó. Với web: A/B test xem giao diện mới có thật sự tốt hơn không.',
  src: ['khan'],
  lecture: [
    { k: 'h', t: 'Thống kê mô tả' },
    { k: 'list', items: [
      '**Trung bình** dễ bị kéo lệch bởi giá trị cực đoan. Lương 9 người 10 triệu và giám đốc 200 triệu → trung bình 29 triệu, không phản ánh ai cả. Khi đó dùng **trung vị**.',
      '**Độ lệch chuẩn:** dữ liệu phân tán bao xa quanh trung bình.',
      '**Phân vị:** p95 thời gian phản hồi API = 95% request nhanh hơn mức này. Đo hiệu năng luôn dùng p95/p99, không dùng trung bình.',
    ] },
    { k: 'h', t: 'Xác suất cho game' },
    { k: 'ma', l: [
      '// Tỉ lệ rơi 5%. Xác suất có ít nhất 1 món sau n lần đánh = 1 - (0.95)^n',
      'const xs = n => 1 - Math.pow(0.95, n);',
      'xs(20);  // ≈ 0.64 → đánh 20 lần vẫn 36% người chơi chưa có đồ!',
      'xs(60);  // ≈ 0.95',
      '',
      '// Kỳ vọng số lần đánh = 1/p = 20 lần. Nhưng phân bố hình học có "đuôi dài":',
      '// 1% người chơi xui phải đánh hơn 90 lần → họ bỏ game. Giải pháp: "pity" (bảo hiểm)',
      'function roiDo(state, p = 0.05, baoHiem = 40) {',
      '  state.dem = (state.dem ?? 0) + 1;',
      '  if (Math.random() < p || state.dem >= baoHiem) { state.dem = 0; return true; }',
      '  return false;',
      '}',
      '',
      '// Bảng rơi có trọng số',
      'const bang = [["Thường", 70], ["Hiếm", 25], ["Huyền thoại", 5]];',
      'function quay() {',
      '  let r = Math.random() * bang.reduce((s, [, w]) => s + w, 0);',
      '  for (const [ten, w] of bang) { if ((r -= w) < 0) return ten; }',
      '}',
    ] },
    { k: 'list', items: [
      '**Ngụy biện con bạc:** thua 10 ván không làm ván sau dễ thắng hơn (với ngẫu nhiên độc lập). Người chơi lại cảm thấy như vậy, nên nhiều game dùng "ngẫu nhiên giả" để công bằng hơn.',
      '**Định lý Bayes:** cập nhật niềm tin khi có bằng chứng mới, nền tảng của lọc spam và nhiều mô hình ML.',
      '**Phân phối chuẩn:** sát thương dao động quanh giá trị trung bình; quy tắc 68-95-99.7.',
    ] },
    { k: 'hoi', q: 'Tỉ lệ rơi 5%. Một người đánh 20 lần vẫn chưa có đồ. Chuyện này hiếm không?', o: ['Không, khoảng 36% người chơi gặp cảnh đó', 'Có, gần như không thể', 'Chỉ xảy ra khi game lỗi'], a: 0, e: '0,95 mũ 20 là khoảng 0,36. Kỳ vọng 20 lần không có nghĩa là 20 lần thì chắc chắn ra.' },
    { k: 'h', t: 'A/B test và ý nghĩa thống kê' },
    { k: 'p', t: 'Nút "Đặt chỗ sự kiện" màu xanh: 5,0% bấm, màu cam: 5,6%. Cam tốt hơn thật hay do may? Cần đủ cỡ mẫu và kiểm định (p-value < 0,05 nghĩa là nếu hai bản như nhau thì chỉ dưới 5% khả năng thấy chênh lệch lớn thế này). Quy tắc thực hành: quyết định số người cần trước, chạy đủ rồi mới xem kết quả, đừng dừng giữa chừng khi thấy "đẹp".' },
    { k: 'nho', t: '**Tương quan không phải nhân quả:** Tháng có nhiều quảng cáo cũng là tháng Tết. Doanh số tăng vì Tết hay vì quảng cáo? Muốn biết nhân quả cần thí nghiệm có đối chứng (A/B test).', kind: 'luu-y' },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Dễ:** Mô phỏng 100.000 người chơi với tỉ lệ rơi 2%, vẽ histogram số lần đánh cần thiết. Tính p50, p90, p99.',
      '**Vừa:** Thiết kế hệ thống pity cho một game nhập vai sao cho p99 ≤ 3 lần kỳ vọng. Chứng minh bằng mô phỏng.',
      '**Khó:** Với A/B test ở trên (10.000 lượt mỗi bản), tính p-value bằng `scipy.stats` (kiểm định tỉ lệ hai mẫu). Kết luận được không?',
    ] },
  ],
  notes: [
    { h: 'Trung bình bị kéo lệch', tag: 'Mô tả', p: 'Có vài giá trị quá lớn thì dùng trung vị. Đo tốc độ thì dùng p95, p99.' },
    { h: 'Ít nhất một lần', tag: 'Xác suất', p: '1 − (1 − p)^n. Với p = 5%, n = 60 thì khoảng 95%.' },
    { h: 'Dừng sớm là tự lừa mình', tag: 'A/B test', p: 'Chọn cỡ mẫu trước, chạy đủ rồi mới xem. Thấy đẹp rồi dừng thì rất dễ gặp may rủi.' },
    { h: 'Tương quan khác nhân quả', tag: 'Đọc số', p: 'Hai thứ cùng tăng có thể do thứ ba, như dịp Tết. Muốn biết nguyên nhân thì làm thí nghiệm có đối chứng.' },
  ],
  ex: [
    { t: 'mc', q: '9 người lương 10 triệu, giám đốc 200 triệu. Con số nào mô tả lương “điển hình”?', o: ['Trung vị: 10 triệu', 'Trung bình: 29 triệu', 'Lớn nhất: 200 triệu', 'Tổng: 290 triệu'], a: 0, e: 'Không ai trong công ty nhận 29 triệu cả.' },
    { t: 'mc', q: 'Thua 10 ván liên tiếp với tỉ lệ thắng 50% độc lập. Ván thứ 11 dễ thắng hơn không?', o: ['Không, vẫn 50%', 'Có, gần 100%', 'Có, khoảng 90%', 'Không, còn 0%'], a: 0, e: 'Đồng xu không có trí nhớ. Nghĩ khác đi là ngụy biện con bạc.' },
    { t: 'fill', q: 'Điền xác suất có ít nhất một món sau n lần, tỉ lệ rơi 5%:', doc: { n: 'roi-do.js', l: ['const xs = n => 1 - Math.pow(___, n);'] }, o: ['0.95', '0.05', '1.05', 'n'], a: 0, e: '0.95 là xác suất trượt một lần. Mũ n là trượt cả n lần, lấy 1 trừ đi là có ít nhất một lần trúng.' },
    { t: 'mc', q: 'Nút cam 5,6% và nút xanh 5,0%, mỗi bản 10.000 lượt. Kiểm định hai phía cho p khoảng 0,06. Kết luận theo mức 0,05?', o: ['Chưa đủ bằng chứng là cam tốt hơn', 'Chắc chắn cam tốt hơn', 'Chắc chắn xanh tốt hơn', 'Hai nút giống hệt nhau'], a: 0, e: 'Chưa đủ bằng chứng không có nghĩa là bằng nhau. Muốn chắc hơn thì chạy lần mới với cỡ mẫu lớn hơn, chọn trước.' },
    { t: 'order', q: 'Sắp xếp một A/B test đúng cách:', items: ['Chọn chỉ số cần đo', 'Tính số người cần có', 'Chia ngẫu nhiên hai nhóm', 'Chạy đủ số người', 'Tính kết quả và quyết định'], e: 'Chọn cỡ mẫu trước khi chạy giúp bạn không dừng đúng lúc số đang đẹp.' },
  ],
};
export default unit;
