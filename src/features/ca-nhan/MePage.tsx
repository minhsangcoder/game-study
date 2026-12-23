// Của tôi: số liệu học, ngôn ngữ, giao diện, chuyển tiến độ sang máy khác, nguồn tài liệu.
import { useState } from 'react';
import { ALL_UNITS, COURSES } from '../../content';
import { ACCOUNT_ON, eraseProgress, useAccount } from '../../dong-bo/account';
import { exportCode, importCode, setLang, useProgress } from '../../lib/progress';
import { useT } from '../../lib/text';
import { useTheme } from '../../lib/theme';
import { useFire } from '../../lib/useFire';
import AccountCard from './AccountCard';
import FireCard from './FireCard';
import css from './Me.module.css';

function Transfer() {
  const t = useT();
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');
  async function copy() {
    const code = exportCode();
    try { await navigator.clipboard.writeText(code); setMsg(t(['Đã chép mã. Mở web trên máy kia, vào mục này và dán vào ô dưới.', 'Copied. Open the site on the other device and paste it below.'])); }
    catch { setText(code); setMsg(t(['Máy không cho chép tự động. Mã ở ô dưới, bạn chọn rồi chép tay.', 'Could not copy automatically. The code is below, copy it by hand.'])); }
  }
  function load() {
    if (importCode(text)) { setText(''); setMsg(t(['Đã gộp tiến độ vào máy này.', 'Progress merged into this device.'])); }
    else setMsg(t(['Mã chưa đúng. Kiểm tra xem đã chép đủ cả đoạn chưa.', 'That code is not valid. Check that you copied all of it.']));
  }
  return (
    <section className="card stack">
      <h2>{t(['Chuyển sang máy khác', 'Move to another device'])}</h2>
      <p className="small muted">{t(['Không cần tài khoản: chép mã rồi dán ở máy kia để gộp, không mất bài đã học ở máy nào.', 'No account needed: copy the code and paste it on the other device to merge.'])}</p>
      <div><button onClick={copy}>{t(['Chép mã tiến độ', 'Copy progress code'])}</button></div>
      <textarea id="ma-tien-do" value={text} onChange={e => setText(e.target.value)} aria-label={t(['Mã tiến độ', 'Progress code'])} placeholder={t(['Dán mã từ máy kia vào đây', 'Paste the code from the other device'])} />
      <div className="row"><button disabled={!text.trim()} onClick={load}>{t(['Gộp vào máy này', 'Merge here'])}</button></div>
      <p role="status" className="small">{msg}</p>
    </section>
  );
}

export default function MePage() {
  const p = useProgress(), t = useT();
  const [theme, setTheme] = useTheme();
  const signedIn = useAccount().status === 'in';
  const [sure, setSure] = useState(false);
  const passed = ALL_UNITS.filter(r => p.done[r.key]?.pass).length;
  const stats = [['peach', useFire().n, t(['ngày giữ lửa', 'day fire'])], ['yellow', p.xp, 'XP'], ['mint', `${passed}/${ALL_UNITS.length}`, t(['bài đã xong', 'lessons done'])], ['sky', p.days.length, t(['ngày đã học', 'days studied'])]] as const;
  return (
    <div className="page">
      <h1>{t(['Của tôi', 'Me'])}</h1>
      <div className={css.stats}>{stats.map(([tint, v, label]) => <div key={tint} data-tint={tint}><b>{v}</b><span>{label}</span></div>)}</div>
      {ACCOUNT_ON && <AccountCard />}
      <FireCard />
      <section className="card stack">
        <h2>{t(['Ngôn ngữ', 'Language'])}</h2>
        <div className="seg"><button aria-pressed={p.lang === 'vi'} onClick={() => setLang('vi')}>Tiếng Việt</button><button aria-pressed={p.lang === 'en'} onClick={() => setLang('en')}>English</button></div>
        <h2>{t(['Giao diện', 'Appearance'])}</h2>
        <div className="seg">{([['system', ['Theo máy', 'System']], ['light', ['Sáng', 'Light']], ['dark', ['Tối', 'Dark']]] as const).map(([v, label]) => <button key={v} aria-pressed={theme === v} onClick={() => setTheme(v)}>{t(label)}</button>)}</div>
      </section>
      <Transfer />
      <section className="card stack">
        <h2>{t(['Nguồn tài liệu', 'Sources'])}</h2>
        {COURSES.map(c => (
          <details key={c.id} className={css.src}><summary>{t(c.title)}</summary><ul>{Object.values(c.sources).map(s => <li key={s.t}>{s.u ? <a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a> : s.t}</li>)}</ul></details>
        ))}
        <p className="small muted">{t(['Phần bài giảng do Claude soạn thêm dựa trên các nguồn này và kiến thức chung của ngành. Số liệu trong ví dụ là để minh họa.', 'Lectures were written by Claude from these sources and general industry knowledge. Numbers in examples are illustrative.'])}</p>
      </section>
      <div className="row">
        {sure ? <><button className="btn-danger" onClick={() => { eraseProgress(); setSure(false); }}>{signedIn ? t(['Xóa hết, cả trên tài khoản', 'Erase all, account too']) : t(['Xóa hết, không lấy lại được', 'Erase everything for good'])}</button><button onClick={() => setSure(false)}>{t(['Thôi, giữ lại', 'Keep it'])}</button></>
          : <button onClick={() => setSure(true)}>{t(['Xóa tiến độ học', 'Reset progress'])}</button>}
      </div>
    </div>
  );
}
