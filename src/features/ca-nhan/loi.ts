// Lỗi Firebase nói bằng lời dễ hiểu. QUIET: người dùng tự đóng cửa sổ, không cần báo.
import type { Text } from '../../content/types';

const WRONG: Text = ['Email hoặc mật khẩu chưa đúng. Nếu trước đây bạn đăng nhập bằng Google thì bấm nút Google.', 'Wrong email or password. If you used Google before, use the Google button.'];
export const ERRORS: Record<string, Text> = {
  'auth/invalid-credential': WRONG, 'auth/wrong-password': WRONG, 'auth/user-not-found': WRONG,
  'auth/email-already-in-use': ['Email này đã có tài khoản. Bấm "Đã có tài khoản" để đăng nhập.', 'This email already has an account. Choose "I have an account".'],
  'auth/weak-password': ['Mật khẩu cần ít nhất 6 ký tự.', 'Use at least 6 characters for the password.'],
  'auth/invalid-email': ['Email chưa đúng dạng.', 'That email address is not valid.'],
  'auth/popup-blocked': ['Trình duyệt chặn cửa sổ đăng nhập. Cho phép cửa sổ bật lên rồi bấm lại, hoặc dùng email.', 'The browser blocked the sign-in window. Allow pop-ups and try again, or use email.'],
  'auth/network-request-failed': ['Không có mạng. Thử lại sau nhé.', 'No connection. Try again later.'],
  'auth/too-many-requests': ['Thử sai nhiều lần quá. Đợi vài phút rồi thử lại.', 'Too many attempts. Wait a few minutes.'],
  'auth/user-mismatch': ['Bạn vừa chọn một tài khoản Google khác. Hãy chọn đúng tài khoản đang đăng nhập.', 'That is a different Google account. Pick the one you are signed in with.'],
  'auth/unauthorized-domain': ['Địa chỉ web này chưa được thêm vào Authorized domains trong Firebase.', 'This site is not in Firebase’s authorized domains yet.'],
  'auth/operation-not-allowed': ['Cách đăng nhập này chưa được bật trong Firebase.', 'This sign-in method is not enabled in Firebase yet.'],
};
export const QUIET = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request', 'auth/user-cancelled'];
