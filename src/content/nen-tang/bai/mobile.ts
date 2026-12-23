// Ứng dụng di động: nâng cao.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'App trên điện thoại sống trong điều kiện khó hơn web: mạng chập chờn, pin có hạn, và người dùng xóa app chỉ bằng một cú giữ tay.',
  src: ['pwa', 'expo'],
  lecture: [
    { k: 'h', t: 'Năm việc phải nghĩ trước khi làm app' },
    { k: 'list', items: [
      '**Chọn công nghệ:** PWA (rẻ nhất, cài từ web, hợp app nội bộ), React Native/Expo (dùng lại kỹ năng React), Flutter, native (Kotlin/Swift) khi cần hiệu năng cao. Game: Godot/Unity xuất ra Android/iOS, hoặc Phaser bọc bằng Capacitor.',
      '**Offline-first:** lưu cục bộ (SQLite, MMKV), đồng bộ khi có mạng, xử lý xung đột (ai sửa sau thắng, hoặc hỏi người dùng).',
      '**Push notification:** Firebase Cloud Messaging, Expo Notifications. Xin quyền đúng lúc (sau khi người dùng thấy giá trị), không xin ngay khi mở app.',
      '**Bảo mật:** token lưu ở Keychain/Keystore (Expo SecureStore), không lưu trong AsyncStorage thường. Không nhúng secret vào app vì ai cũng giải nén được.',
      '**Phát hành:** EAS Build, ký app, TestFlight/Internal testing, cập nhật OTA cho phần JS.',
    ] },
    { k: 'hoi', q: 'Khi nào nên xin quyền gửi thông báo?', o: ['Ngay sau khi người dùng làm việc cần nó, ví dụ vừa đặt lịch', 'Ngay lần đầu mở app', 'Mỗi lần mở app'], a: 0, e: 'Người dùng đã thấy lợi ích thì dễ đồng ý. Bị từ chối một lần rồi thì rất khó xin lại.' },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Vừa:** Biến app nội bộ công ty thành PWA: manifest, service worker cache trang chấm công để mở được khi mất mạng.',
    ] },
  ],
  notes: [
    { h: 'Bắt đầu từ PWA', tag: 'Chọn công nghệ', p: 'Web nội bộ hoặc app đơn giản thì PWA rẻ nhất. Cần tính năng sâu của máy mới tới React Native, Flutter hoặc native.' },
    { h: 'Offline-first', tag: 'Mất mạng', p: 'Ghi vào máy trước, đồng bộ sau. Phải quyết định trước: hai nơi cùng sửa thì ai thắng?' },
    { h: 'Token để ở đâu?', tag: 'Bảo mật', p: 'Trong Keychain hoặc Keystore, không để trong bộ nhớ thường.' },
    { h: 'App không giữ được bí mật', tag: 'Bảo mật', p: 'Ai cũng giải nén được file cài đặt. Khóa API quan trọng phải nằm ở máy chủ.' },
  ],
  ex: [
    { t: 'mc', q: 'Web chấm công nội bộ cần cài lên điện thoại, ngân sách nhỏ. Chọn gì trước?', o: ['PWA', 'Hai app native riêng', 'Unity', 'Phần mềm máy tính'], a: 0, e: 'PWA dùng lại web sẵn có và cài được từ trình duyệt.' },
    { t: 'mc', q: 'Nhân viên chấm công trong thang máy mất sóng. App tốt sẽ làm gì?', o: ['Lưu vào máy và gửi khi có mạng', 'Báo lỗi rồi quên luôn', 'Tự đăng xuất', 'Đóng app'], a: 0, e: 'Đó là offline-first. Nhớ hiện rõ “đang chờ gửi” để người dùng yên tâm.' },
    { t: 'mc', q: 'Nhúng khóa bí mật của dịch vụ thanh toán vào app có sao không?', o: ['Có, ai giải nén app cũng lấy được', 'Không, vì app đã đóng gói', 'Không, nếu đặt tên biến khó đoán', 'Chỉ sao trên iOS'], a: 0, e: 'Để khóa ở backend, app gọi backend.' },
    { t: 'order', q: 'Sắp xếp các bước đưa app tới người dùng:', items: ['Build bản phát hành', 'Ký app', 'Cho nhóm nhỏ thử nội bộ', 'Sửa lỗi', 'Gửi lên cửa hàng ứng dụng'], e: 'Thử nội bộ bắt được phần lớn lỗi trước khi người lạ gặp.' },
  ],
};
export default unit;
