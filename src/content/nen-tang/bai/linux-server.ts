// Linux và dòng lệnh.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Khi server game lỗi lúc 11 giờ đêm, bạn phải tự vào xem log và bật nó dậy. Hoặc bạn dạy máy tự làm việc đó, rồi đi ngủ.',
  src: ['journey'],
  lecture: [
    { k: 'h', t: 'Quản lý dịch vụ với systemd' },
    { k: 'p', t: 'Để server game chạy mãi kể cả khi bạn tắt SSH hoặc máy khởi động lại, tạo một service:' },
    { k: 'ma', l: [
      '# /etc/systemd/system/game-server.service',
      '[Unit]',
      'Description=My game server',
      'After=network.target',
      '',
      '[Service]',
      'User=game',
      'WorkingDirectory=/home/game/game-server',
      'ExecStart=/usr/bin/node server.js',
      'Restart=always',
      'Environment=NODE_ENV=production PORT=3000',
      '',
      '[Install]',
      'WantedBy=multi-user.target',
    ] },
    { k: 'ma', l: [
      'sudo systemctl daemon-reload',
      'sudo systemctl enable --now game-server   # bật và tự chạy khi khởi động',
      'sudo systemctl status game-server',
      'journalctl -u game-server -f              # xem log của service',
    ] },
    { k: 'hoi', q: 'Bạn chạy `node server.js` qua SSH rồi đóng cửa sổ. Server game thường sẽ thế nào?', o: ['Dừng theo, vì tiến trình gắn với phiên SSH', 'Chạy tiếp mãi mãi', 'Tự chuyển sang máy của bạn'], a: 0, e: 'Vì vậy ta giao cho systemd: nó chạy nền, tự bật lại khi lỗi hoặc khi máy khởi động lại.' },
    { k: 'h', t: 'SSH: vào server an toàn' },
    { k: 'ma', l: [
      'ssh-keygen -t ed25519 -C "may-cua-toi"     # tạo cặp khoá trên máy bạn',
      'ssh-copy-id user@1.2.3.4                    # chép khoá công khai lên server',
      'ssh user@1.2.3.4                            # đăng nhập không cần mật khẩu',
      'scp file.zip user@1.2.3.4:~/                # chép file lên server',
    ] },
    { k: 'p', t: 'Sau khi vào bằng khoá được, tắt đăng nhập bằng mật khẩu trong `/etc/ssh/sshd_config`: `PasswordAuthentication no`, `PermitRootLogin no`.' },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Dễ:** Tạo cặp khóa SSH trên máy bạn, chép khóa công khai lên server và đăng nhập không cần mật khẩu.',
      '**Vừa:** Viết script sao lưu ở bài trước rồi hẹn giờ chạy mỗi đêm bằng `crontab -e`. Hôm sau kiểm tra file đã có chưa.',
      '**Khó:** Thuê VPS rẻ (hoặc dùng máy ảo Multipass). Tạo user `game`, đăng nhập bằng SSH key, tắt mật khẩu, chạy một server Node nhỏ bằng systemd, và chứng minh nó tự sống lại sau `sudo reboot`.',
    ] },
  ],
  notes: [
    { h: 'systemd lo việc gì?', tag: 'Dịch vụ', p: 'Chạy app ở nền, bật lại khi app chết (`Restart=always`), tự chạy khi máy khởi động (`systemctl enable`).' },
    { h: 'Xem log của dịch vụ', tag: 'Log', p: '`journalctl -u ten-dich-vu -f` theo dõi trực tiếp, `systemctl status` cho biết đang chạy hay đã chết.' },
    { h: 'Khóa SSH', tag: 'Đăng nhập', p: 'Khóa riêng ở trên máy bạn, khóa công khai nằm trên server. Vào được bằng khóa rồi mới tắt đăng nhập bằng mật khẩu.', tip: 'Giữ một phiên SSH đang mở khi sửa cấu hình, để lỡ sai vẫn vào sửa lại được.' },
    { h: 'Sao lưu tự động', tag: 'Cron', p: 'Script xuất dữ liệu, nén, đặt tên theo ngày, xóa bản cũ. Cron gọi nó mỗi đêm. Nhớ thử khôi phục, vì bản sao lưu chưa từng thử thì chưa chắc dùng được.' },
  ],
  ex: [
    { t: 'mc', q: 'Dòng nào trong file service giúp app tự sống lại khi bị lỗi?', o: ['Restart=always', 'User=game', 'After=network.target', 'Description=...'], a: 0, e: 'systemd thấy tiến trình chết thì chạy lại.' },
    { t: 'fill', q: 'Điền lệnh để dịch vụ chạy ngay và tự chạy khi khởi động máy:', doc: { n: 'terminal', l: ['sudo systemctl ___ --now game-server'] }, o: ['enable', 'status', 'stop', 'cat'], a: 0, e: 'enable đăng ký chạy lúc khởi động, thêm --now thì chạy luôn.' },
    { t: 'mc', q: 'Vì sao không nên chạy app bằng user root?', o: ['App bị chiếm thì kẻ xấu có toàn quyền trên máy', 'Root chạy chậm hơn', 'Root không mở được cổng', 'Root không có thư mục'], a: 0, e: 'Tạo user riêng cho mỗi dịch vụ để giới hạn thiệt hại.' },
    { t: 'order', q: 'Sắp xếp các bước khóa đăng nhập SSH an toàn:', items: ['Tạo cặp khóa trên máy bạn', 'Chép khóa công khai lên server', 'Thử đăng nhập bằng khóa', 'Tắt đăng nhập bằng mật khẩu'], e: 'Tắt mật khẩu trước khi thử khóa thì bạn có thể tự nhốt mình ở ngoài.' },
    { t: 'mc', q: 'Lịch cron "0 2 * * *" chạy lúc nào?', o: ['2 giờ sáng mỗi ngày', 'Mỗi 2 phút', 'Ngày 2 hằng tháng', '2 lần mỗi giờ'], a: 0, e: 'Thứ tự các cột là phút, giờ, ngày, tháng, thứ. Ở đây phút 0, giờ 2.' },
  ],
};
export default unit;
