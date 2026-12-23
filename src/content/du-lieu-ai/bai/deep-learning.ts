// Deep Learning và LLM.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Nhận ra mặt người trong ảnh thì dễ với bạn, nhưng thử viết quy tắc cho máy xem: mắt cách nhau bao nhiêu, bóng đổ hướng nào? Mạng nơ-ron tự tìm quy tắc đó từ ví dụ.',
  src: ['b3b1', 'fastai'],
  lecture: [
    { k: 'h', t: 'Mạng nơ-ron trong 5 phút' },
    { k: 'list', items: [
      'Một **nơ-ron** = tổng có trọng số các đầu vào, rồi qua hàm kích hoạt (ReLU: số âm thành 0).',
      'Xếp nhiều lớp nơ-ron → **mạng sâu** (deep). Lớp đầu học nét đơn giản, lớp sau ghép thành khái niệm phức tạp.',
      '**Huấn luyện:** đoán → so với đáp án bằng hàm mất mát (loss) → **lan truyền ngược** tính mỗi trọng số góp lỗi bao nhiêu → **gradient descent** chỉnh trọng số một chút → lặp hàng triệu lần.',
      'Kiến trúc: **CNN** cho ảnh, **RNN/LSTM** cho chuỗi (cũ), **Transformer** cho gần như mọi thứ hiện nay.',
    ] },
    { k: 'ma', l: [
      '# PyTorch: mạng nhỏ phân loại chữ số viết tay (MNIST)',
      'import torch, torch.nn as nn',
      'model = nn.Sequential(nn.Flatten(), nn.Linear(28*28, 128), nn.ReLU(), nn.Linear(128, 10))',
      'opt = torch.optim.Adam(model.parameters(), lr=1e-3)',
      'loss_fn = nn.CrossEntropyLoss()',
      'for x, y in train_loader:            # mỗi batch ảnh',
      '    loss = loss_fn(model(x), y)      # 1. đoán và tính lỗi',
      '    opt.zero_grad(); loss.backward() # 2. lan truyền ngược',
      '    opt.step()                       # 3. cập nhật trọng số',
    ] },
    { k: 'hoi', q: 'Khi huấn luyện, thứ gì của mạng thay đổi sau mỗi bước?', o: ['Các trọng số', 'Các ảnh đầu vào', 'Đáp án đúng'], a: 0, e: 'Gradient descent chỉnh trọng số một chút theo hướng làm giảm lỗi. Dữ liệu và đáp án giữ nguyên.' },
    { k: 'h', t: 'Tự tính một bước học bằng tay' },
    { k: 'p', t: 'Một nơ-ron: đoán = w × x. Có x = 2, đáp án đúng 10, w ban đầu 3, tốc độ học 0,1.' },
    { k: 'list', num: true, items: ['**Đoán:** 3 × 2 = 6.', '**Sai số:** (6 − 10)² = 16.', '**Độ dốc theo w:** 2 × (6 − 10) × 2 = −16.', '**Cập nhật:** w = 3 − 0,1 × (−16) = 4,6.', '**Đoán lại:** 4,6 × 2 = 9,2. Sai số còn 0,64.'] },
    { k: 'p', t: 'Huấn luyện mạng lớn cũng là năm dòng này, lặp lại rất nhiều lần, cho hàng triệu trọng số cùng lúc. Đổi tốc độ học thành 0,3 thì w = 7,8, đoán 15,6: **vượt quá đáp án** và càng lúc càng xa.' },
    { k: 'ma', n: 'mot-no-ron.py', l: [
      'w, x, dung, toc_do = 3.0, 2.0, 10.0, 0.1',
      'for buoc in range(5):',
      '    doan = w * x',
      '    doc = 2 * (doan - dung) * x',
      '    w -= toc_do * doc',
      '    print(buoc, round(doan, 3), round(w, 3))     # w tiến dần tới 5',
    ] },
    { k: 'h', t: 'Đọc đường loss để biết đang bị gì' },
    { k: 'bang', head: ['Hình dạng', 'Nghĩa', 'Nên thử'], rows: [
      ['Train giảm, validation giảm', 'Đang học tốt', 'Chạy tiếp'],
      ['Train giảm, validation tăng lại', 'Học vẹt', 'Dừng sớm, thêm dữ liệu, dropout'],
      ['Cả hai đứng yên ở mức cao', 'Chưa học được', 'Kiểm tra dữ liệu, tăng tốc độ học, mạng lớn hơn'],
      ['Nhảy loạn hoặc thành NaN', 'Tốc độ học quá lớn', 'Giảm 10 lần'],
    ] },
    { k: 'nho', t: 'Trước khi chạy cả bộ dữ liệu, cho mạng học thuộc đúng 10 mẫu. Học thuộc không nổi thì code đang có lỗi.' },
    { k: 'h', t: 'Dùng lại mạng đã học sẵn' },
    { k: 'p', t: 'Muốn phân loại 5 loại hoa với 300 ảnh, đừng dạy từ đầu. Lấy một mạng đã học từ hàng triệu ảnh, giữ phần nhận ra nét và hình khối, chỉ dạy lại lớp cuối cho 5 loại hoa. Cách này gọi là **transfer learning**, và thường chạy được trên một GPU nhỏ hoặc Google Colab.' },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Dễ:** Xem chuỗi video "Neural networks" của 3Blue1Brown, rồi giải thích lại backpropagation bằng lời của bạn trong 10 dòng.',
      '**Vừa:** Huấn luyện mạng MNIST ở trên (Google Colab miễn phí GPU) đạt ≥ 97% độ chính xác.',
    ] },
  ],
  notes: [
    { h: 'Một nơ-ron', tag: 'Cấu tạo', p: 'Cộng các đầu vào có trọng số, rồi cho qua hàm kích hoạt. ReLU biến số âm thành 0.' },
    { h: 'Vòng huấn luyện', tag: 'Quy trình', p: 'Đoán, đo lỗi, lan truyền ngược, chỉnh trọng số, lặp lại.' },
    { h: 'Kiến trúc nào cho việc gì?', tag: 'Kiến trúc', p: 'CNN quen thuộc với ảnh. Transformer là nền của LLM và đã lan sang cả ảnh, âm thanh.' },
    { h: 'Khi nào chưa cần?', tag: 'Chọn công cụ', p: 'Dữ liệu bảng, ít dòng: mô hình cây thường đủ tốt, nhanh và dễ giải thích hơn.' },
    { h: 'Học thuộc 10 mẫu trước', tag: 'Gỡ lỗi', p: 'Mạng không học thuộc nổi 10 mẫu thì lỗi ở code hoặc dữ liệu, chưa phải ở kiến trúc.' },
  ],
  ex: [
    { t: 'mc', q: 'Hàm mất mát (loss) dùng để làm gì?', o: ['Đo mô hình đoán sai bao nhiêu', 'Làm ảnh nét hơn', 'Nén dữ liệu', 'Tăng số lớp'], a: 0, e: 'Toàn bộ việc học là làm con số này nhỏ dần.' },
    { t: 'fill', q: 'Điền bước cập nhật trọng số:', doc: { n: 'train.py', l: ['loss = loss_fn(model(x), y)', 'opt.zero_grad(); loss.backward()', 'opt.___()'] }, o: ['step', 'print', 'stop', 'load'], a: 0, e: 'backward tính mỗi trọng số góp lỗi bao nhiêu, step mới thật sự chỉnh chúng.' },
    { t: 'mc', q: 'ReLU nhận vào -3 thì ra gì?', o: ['0', '-3', '3', '1'], a: 0, e: 'ReLU giữ số dương và biến số âm thành 0.' },
    { t: 'order', q: 'Sắp xếp một bước huấn luyện:', items: ['Đưa dữ liệu vào và đoán', 'Tính lỗi so với đáp án', 'Lan truyền ngược', 'Cập nhật trọng số'], e: 'Lặp lại nhiều lần thì lỗi nhỏ dần.' },
    { t: 'mc', q: 'w = 3, độ dốc −16, tốc độ học 0,1. w mới là?', o: ['4,6', '1,4', '3,1', '−13'], a: 0, e: '3 − 0,1 × (−16) = 4,6.' },
    { t: 'mc', q: 'Loss của train giảm đều nhưng validation tăng từ epoch 8. Nên?', o: ['Chạy thêm 100 epoch', 'Dừng ở quanh epoch 8 và lấy bản tốt nhất', 'Xóa tập validation', 'Tăng tốc độ học'], a: 1, e: 'Từ đó về sau mạng chỉ học thuộc tập train.' },
    { t: 'mc', q: 'Loss đột nhiên thành NaN. Thử gì trước?', o: ['Tăng số lớp', 'Đổi màu biểu đồ', 'Giảm tốc độ học', 'Mua thêm RAM'], a: 2, e: 'Bước quá dài làm trọng số nổ. Cũng nên kiểm tra dữ liệu có ô trống không.' },
    { t: 'mc', q: 'Có 300 ảnh hoa, 5 loại. Cách hợp lý?', o: ['Dạy mạng 100 lớp từ đầu', 'Không thể làm', 'Chờ có 1 triệu ảnh', 'Dùng mạng đã học sẵn, dạy lại phần cuối'], a: 3, e: 'Transfer learning cần ít dữ liệu hơn nhiều.' },
    { t: 'mc', q: 'Vì sao giữa các lớp cần hàm như ReLU?', o: ['Không có nó, nhiều lớp gộp lại vẫn chỉ là một phép tuyến tính', 'Để chạy chậm lại', 'Để đẹp', 'Để giảm dữ liệu'], a: 0, e: 'Nhân ma trận nhiều lần vẫn viết được thành một ma trận.' },
    { t: 'fill', q: 'Điền dòng cập nhật trọng số:', doc: { n: 'mot-no-ron.py', l: ['doc = 2 * (doan - dung) * x', 'w ___ toc_do * doc'] }, o: ['-=', '+=', '==', '*='], a: 0, e: 'Đi ngược độ dốc thì sai số giảm.' },
  ],
};
export default unit;
