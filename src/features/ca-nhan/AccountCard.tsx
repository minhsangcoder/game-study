// Đăng nhập để lưu tiến độ lên mạng, và trạng thái đồng bộ khi đã đăng nhập.
import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { logout, openAccount, removeAccount, sync, useAccount } from '../../dong-bo/account';
import type { Text } from '../../content/types';
import { useT } from '../../lib/text';
import css from './Me.module.css';

const WRONG: Text = ['Email hoặc mật khẩu chưa đúng. Nếu trước đây bạn đăng nhập bằng Google thì bấm nút Google.', 'Wrong email or password. If you used Google before, use the Google button.'];
const ERRORS: Record<string, Text> = {
  'auth/invalid-credential': WRONG, 'auth/wrong-password': WRONG, 'auth/user-not-found': WRONG,
  'auth/email-already-in-use': ['Email này đã có tài khoản. Bấm "Đã có tài khoản" để đăng nhập.', 'This email already has an account. Choose "I have an account".'],
  'auth/weak-password': ['Mật khẩu cần ít nhất 6 ký tự.', 'Use at least 6 characters for the password.'],
  'auth/invalid-email': ['Email chưa đúng dạng.', 'That email address is not valid.'],
  'auth/popup-blocked': ['Trình duyệt chặn cửa sổ đăng nhập. Cho phép cửa sổ bật lên rồi bấm lại, hoặc dùng email.', 'The browser blocked the sign-in window. Allow pop-ups and try again, or use email.'],
  'auth/network-request-failed': ['Không có mạng. Thử lại sau nhé.', 'No connection. Try again later.'],
  'auth/too-many-requests': ['Thử sai nhiều lần quá. Đợi vài phút rồi thử lại.', 'Too many attempts. Wait a few minutes.'],
  'auth/requires-recent-login': ['Để chắc là bạn, hãy đăng xuất, đăng nhập lại rồi xóa trong vòng 4 phút.', 'To confirm it is you, sign out, sign in again, then delete within 4 minutes.'],
  'auth/unauthorized-domain': ['Địa chỉ web này chưa được thêm vào Authorized domains trong Firebase.', 'This site is not in Firebase’s authorized domains yet.'],
  'auth/operation-not-allowed': ['Cách đăng nhập này chưa được bật trong Firebase.', 'This sign-in method is not enabled in Firebase yet.'],
};
const QUIET = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request', 'auth/user-cancelled'];

function LoginForm() {
  const t = useT(), { status } = useAccount();
  const [mode, setMode] = useState<'in' | 'new'>('in');
  const [email, setEmail] = useState(''), [pass, setPass] = useState('');
  const [busy, setBusy] = useState(false), [msg, setMsg] = useState<Text | null>(null);
  // Tải sẵn Firebase: iPhone chỉ cho mở cửa sổ Google ngay lúc bấm, không chờ tải được.
  useEffect(() => { void openAccount().catch(() => {}); }, []);

  async function run(work: (api: Awaited<ReturnType<typeof openAccount>>) => Promise<unknown>, done?: Text) {
    setBusy(true); setMsg(null);
    try { await work(await openAccount()); if (done) setMsg(done); }
    catch (e) {
      const code = (e as { code?: string }).code ?? '';
      if (!QUIET.includes(code)) setMsg(ERRORS[code] ?? [`Chưa đăng nhập được (${code || 'lỗi mạng'}). Thử lại nhé.`, `Could not sign in (${code || 'network error'}). Please try again.`]);
    }
    setBusy(false);
  }
  const submit = (e: FormEvent) => { e.preventDefault(); void run(a => (mode === 'in' ? a.loginEmail(email.trim(), pass) : a.signUp(email.trim(), pass))); };

  if (status === 'loading') return <p className="muted">{t(['Đang tải phần đăng nhập…', 'Loading sign-in…'])}</p>;
  if (status === 'failed') return <div className="stack"><p className="error">{t(['Chưa tải được phần đăng nhập. Kiểm tra mạng nhé. Tiến độ vẫn lưu trên máy này.', 'Could not load sign-in. Check your connection. Progress is still kept on this device.'])}</p><div><button onClick={() => void openAccount().catch(() => {})}>{t(['Thử lại', 'Try again'])}</button></div></div>;
  return (
    <>
      <p className="muted">{t(['Đăng nhập để tiến độ, chuỗi lửa đi theo bạn sang máy khác. Phần đã học trên máy này được giữ nguyên.', 'Sign in to carry your progress and fire to other devices. What you did here is kept.'])}</p>
      <div><button className="btn-primary" disabled={busy} onClick={() => void run(a => a.loginGoogle())}>{t(['Đăng nhập bằng Google', 'Sign in with Google'])}</button></div>
      <form className={css.login} onSubmit={submit}>
        <p className="small muted">{t(['Hoặc dùng email', 'Or use email'])}</p>
        <div className="seg">
          <button type="button" aria-pressed={mode === 'in'} onClick={() => setMode('in')}>{t(['Đã có tài khoản', 'I have an account'])}</button>
          <button type="button" aria-pressed={mode === 'new'} onClick={() => setMode('new')}>{t(['Tạo tài khoản', 'New account'])}</button>
        </div>
        <label>Email<input type="email" name="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label>{t(['Mật khẩu', 'Password'])}<input type="password" name="password" autoComplete={mode === 'in' ? 'current-password' : 'new-password'} minLength={6} required value={pass} onChange={e => setPass(e.target.value)} /></label>
        <div className="row">
          <button disabled={busy}>{mode === 'in' ? t(['Đăng nhập', 'Sign in']) : t(['Tạo tài khoản', 'Create account'])}</button>
          {mode === 'in' && <button type="button" disabled={busy || !email.includes('@')} onClick={() => void run(a => a.resetPassword(email.trim()), ['Nếu email này có tài khoản, thư đặt lại mật khẩu đã được gửi. Xem cả mục thư rác.', 'If this email has an account, a reset message is on its way. Check spam too.'])}>{t(['Quên mật khẩu', 'Forgot password'])}</button>}
        </div>
      </form>
      <p role="status" className="small">{msg && t(msg)}</p>
    </>
  );
}

function SignedIn() {
  const t = useT(), a = useAccount();
  const [sure, setSure] = useState(false), [busy, setBusy] = useState(false), [msg, setMsg] = useState<Text | null>(null);
  async function act(work: () => Promise<unknown>) {
    setBusy(true); setMsg(null);
    try { await work(); } catch (e) { setMsg(ERRORS[(e as { code?: string }).code ?? ''] ?? ['Chưa làm được, thử lại nhé.', 'That did not work, please try again.']); }
    setBusy(false); setSure(false);
  }
  return (
    <>
      <p className={css.mail}>{t(['Đang đăng nhập:', 'Signed in as'])} <b>{a.label}</b></p>
      <p role="status" className={a.sync === 'error' ? 'small error' : 'small muted'}>
        {a.sync === 'busy' ? t(['Đang lưu tiến độ…', 'Saving progress…']) : a.sync === 'error' ? t(['Chưa lưu lên tài khoản được. Tiến độ vẫn còn trên máy này, web sẽ tự thử lại.', 'Not saved to your account yet. It is still on this device and will be retried.'])
          : a.at ? t([`Đã lưu lúc ${new Date(a.at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`, `Saved at ${new Date(a.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`]) : ''}
      </p>
      <div className="row">
        <Link className="btn btn-primary" to="/xep-hang">{t(['Bảng xếp hạng', 'Leaderboard'])}</Link>
        <button disabled={a.sync === 'busy'} onClick={() => void sync()}>{t(['Lưu ngay', 'Save now'])}</button>
        <button disabled={busy} onClick={() => void act(logout)}>{t(['Đăng xuất', 'Sign out'])}</button>
      </div>
      <details className={css.src}><summary>{t(['Xóa tài khoản', 'Delete account'])}</summary>
        <div className="stack">
          <p className="small">{t(['Xóa email, tiến độ trên mạng và dòng xếp hạng của bạn. Tiến độ trên máy này vẫn còn.', 'Removes your email, online progress and leaderboard row. Progress on this device stays.'])}</p>
          <div className="row">{sure ? <><button className="btn-danger" disabled={busy} onClick={() => void act(removeAccount)}>{t(['Xóa hẳn tài khoản', 'Delete for good'])}</button><button onClick={() => setSure(false)}>{t(['Thôi, giữ lại', 'Keep it'])}</button></> : <button onClick={() => setSure(true)}>{t(['Xóa tài khoản', 'Delete account'])}</button>}</div>
        </div>
      </details>
      <p role="alert" className="small error">{msg && t(msg)}</p>
    </>
  );
}

export default function AccountCard() {
  const t = useT(), { status } = useAccount();
  return <section className="card stack" id="tai-khoan"><h2>{t(['Tài khoản', 'Account'])}</h2>{status === 'in' ? <SignedIn /> : <LoginForm />}</section>;
}
