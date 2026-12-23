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
  ],
  ex: [
    { t: 'mc', q: 'Hàm mất mát (loss) dùng để làm gì?', o: ['Đo mô hình đoán sai bao nhiêu', 'Làm ảnh nét hơn', 'Nén dữ liệu', 'Tăng số lớp'], a: 0, e: 'Toàn bộ việc học là làm con số này nhỏ dần.' },
    { t: 'fill', q: 'Điền bước cập nhật trọng số:', doc: { n: 'train.py', l: ['loss = loss_fn(model(x), y)', 'opt.zero_grad(); loss.backward()', 'opt.___()'] }, o: ['step', 'print', 'stop', 'load'], a: 0, e: 'backward tính mỗi trọng số góp lỗi bao nhiêu, step mới thật sự chỉnh chúng.' },
    { t: 'mc', q: 'ReLU nhận vào -3 thì ra gì?', o: ['0', '-3', '3', '1'], a: 0, e: 'ReLU giữ số dương và biến số âm thành 0.' },
    { t: 'order', q: 'Sắp xếp một bước huấn luyện:', items: ['Đưa dữ liệu vào và đoán', 'Tính lỗi so với đáp án', 'Lan truyền ngược', 'Cập nhật trọng số'], e: 'Lặp lại nhiều lần thì lỗi nhỏ dần.' },
  ],
};
export default unit;
