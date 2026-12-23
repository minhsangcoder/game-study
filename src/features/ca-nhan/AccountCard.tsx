// Đăng nhập để lưu tiến độ lên mạng, và trạng thái đồng bộ khi đã đăng nhập.
import { useEffect, useState, type FormEvent } from 'react';
import { logout, openAccount, useAccount } from '../../dong-bo/account';
import type { Text } from '../../content/types';
import { useT } from '../../lib/text';
import { ERRORS, QUIET } from './loi';
import css from './Me.module.css';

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
  const [busy, setBusy] = useState(false), [bad, setBad] = useState(false);
  async function leave() {
    setBusy(true); setBad(false);
    try { await logout(); } catch { setBad(true); setBusy(false); }
  }
  return (
    <>
      <p className={css.mail}>{t(['Đang đăng nhập:', 'Signed in as'])} <b>{a.email}</b></p>
      <p role="status" className={a.sync === 'error' ? 'small error' : 'small muted'}>
        {a.sync === 'busy' ? t(['Đang lưu tiến độ…', 'Saving progress…']) : a.sync === 'error' ? t(['Chưa lưu lên tài khoản được. Tiến độ vẫn còn trên máy này, web sẽ tự thử lại.', 'Not saved to your account yet. It is still on this device and will be retried.'])
          : a.at ? t([`Tiến độ tự lưu. Lần gần nhất: ${new Date(a.at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`, `Progress saves by itself. Last saved: ${new Date(a.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`]) : ''}
      </p>
      <div className="row"><button disabled={busy} onClick={() => void leave()}>{t(['Đăng xuất', 'Sign out'])}</button></div>
      {bad && <p role="alert" className="small error">{t(['Chưa đăng xuất được, thử lại nhé.', 'Could not sign out, please try again.'])}</p>}
    </>
  );
}

export default function AccountCard() {
  const t = useT(), { status } = useAccount();
  return <section className="card stack" id="tai-khoan"><h2>{t(['Tài khoản', 'Account'])}</h2>{status === 'in' ? <SignedIn /> : <LoginForm />}</section>;
}
