// Xóa tài khoản: phải gõ đúng email đang đăng nhập (và mật khẩu, nếu không dùng Google) thì nút xóa mới bấm được.
import { useRef, useState, type FormEvent } from 'react';
import { removeAccount, useAccount } from '../../dong-bo/account';
import type { Text } from '../../content/types';
import { useT } from '../../lib/text';
import { ERRORS, QUIET } from './loi';
import css from './Me.module.css';

export default function DeleteAccount() {
  const t = useT(), { email = '', password } = useAccount();
  const box = useRef<HTMLDialogElement>(null);
  const [typed, setTyped] = useState(''), [pass, setPass] = useState('');
  const [busy, setBusy] = useState(false), [msg, setMsg] = useState<Text | null>(null);
  const match = !!email && typed.trim().toLowerCase() === email.toLowerCase();

  function open() { setTyped(''); setPass(''); setMsg(null); box.current?.showModal(); }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!match || busy) return;
    setBusy(true); setMsg(null);
    try { await removeAccount(pass); }             // xong thì tài khoản đăng xuất, hộp này biến mất theo
    catch (err) {
      const code = (err as { code?: string }).code ?? '';
      if (!QUIET.includes(code)) setMsg(ERRORS[code] ?? ['Chưa xóa được, thử lại nhé.', 'Could not delete, please try again.']);
      setBusy(false);
    }
  }
  return (
    <section className="card stack">
      <h2>{t(['Xóa tài khoản', 'Delete account'])}</h2>
      <p className="small muted">{t(['Xóa email, tiến độ trên tài khoản và dòng xếp hạng của bạn. Tiến độ trên máy này vẫn còn.', 'Removes your email, saved progress and leaderboard row. Progress on this device stays.'])}</p>
      <div><button className="btn-danger" onClick={open}>{t(['Xóa tài khoản', 'Delete account'])}</button></div>
      <dialog ref={box} className={css.dialog} aria-labelledby="xoa-tk">
        <form onSubmit={submit} className={css.fields}>
          <h2 id="xoa-tk">{t(['Xóa hẳn tài khoản?', 'Delete this account for good?'])}</h2>
          <p>{t(['Việc này không hoàn tác được. Gõ lại email để xác nhận:', 'This cannot be undone. Type your email to confirm:'])} <b className={css.mail}>{email}</b></p>
          <label>Email<input type="email" autoComplete="off" autoCapitalize="none" value={typed} onChange={e => setTyped(e.target.value)} /></label>
          {password && <label>{t(['Mật khẩu', 'Password'])}<input type="password" autoComplete="current-password" value={pass} onChange={e => setPass(e.target.value)} /></label>}
          <div className="row">
            <button className="btn-danger" disabled={!match || busy || (password && !pass)}>{busy ? t(['Đang xóa…', 'Deleting…']) : t(['Xóa hẳn', 'Delete for good'])}</button>
            <button type="button" disabled={busy} onClick={() => box.current?.close()}>{t(['Thôi, giữ lại', 'Keep it'])}</button>
          </div>
          <p role="alert" className="small error">{msg && t(msg)}</p>
        </form>
      </dialog>
    </section>
  );
}
