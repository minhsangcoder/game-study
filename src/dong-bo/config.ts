// Cấu hình Firebase của web. Đây là thông tin công khai, không phải mật khẩu: ai mở web cũng thấy,
// dữ liệu được bảo vệ bằng quy tắc ở firestore.rules. Để null thì web ẩn hết phần đăng nhập và xếp hạng.
// Cách lấy: xem mục "Bật đăng nhập" trong README.md.
export interface FirebaseConfig { apiKey: string; authDomain: string; projectId: string; appId: string }

const CONFIG: FirebaseConfig | null = {
  apiKey: 'AIzaSyBXxEvDIku063A0zf5asJgjGgqEjY-xDYw',
  authDomain: 'study-5add8.firebaseapp.com',
  projectId: 'study-5add8',
  appId: '1:369878085787:web:1eb1c7a342bdbc7bc0163e',
};

/** Chạy thử với Firebase giả lập ở máy: VITE_FB_GIA_LAP=1 npm run dev */
export const EMULATOR = !!import.meta.env.VITE_FB_GIA_LAP;
export const firebaseConfig: FirebaseConfig | null = EMULATOR
  ? { apiKey: 'demo', authDomain: 'demo-study-gym.firebaseapp.com', projectId: 'demo-study-gym', appId: 'demo' }
  : CONFIG;
