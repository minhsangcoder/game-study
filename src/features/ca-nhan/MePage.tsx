// Hồ sơ: số liệu học, tài khoản, lịch giữ lửa, nguồn tài liệu, xóa dữ liệu.
import { useState } from 'react';
import { ALL_UNITS, COURSES } from '../../content';
import { ACCOUNT_ON, eraseProgress, useAccount } from '../../dong-bo/account';
import { useProgress } from '../../lib/progress';
import { useT } from '../../lib/text';
import { useFire } from '../../lib/useFire';
import AccountCard from './AccountCard';
import DeleteAccount from './DeleteAccount';
import FireCard from './FireCard';
import css from './Me.module.css';

export default function MePage() {
  const p = useProgress(), t = useT();
  const signedIn = useAccount().status === 'in';
  const [sure, setSure] = useState(false);
  const passed = ALL_UNITS.filter(r => p.done[r.key]?.pass).length;
  const stats = [['peach', useFire().n, t(['ngày giữ lửa', 'day fire'])], ['yellow', p.xp, 'XP'], ['mint', `${passed}/${ALL_UNITS.length}`, t(['bài đã xong', 'lessons done'])], ['sky', p.days.length, t(['ngày đã học', 'days studied'])]] as const;
  return (
    <div className="page">
      <h1>{t(['Hồ sơ', 'Profile'])}</h1>
      <div className={css.stats}>{stats.map(([tint, v, label]) => <div key={tint} data-tint={tint}><b>{v}</b><span>{label}</span></div>)}</div>
      {ACCOUNT_ON && <AccountCard />}
      <FireCard />
      <section className="card stack">
        <h2>{t(['Nguồn tài liệu', 'Sources'])}</h2>
        {COURSES.map(c => (
          <details key={c.id} className={css.src}><summary>{t(c.title)}</summary><ul>{Object.values(c.sources).map(s => <li key={s.t}>{s.u ? <a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a> : s.t}</li>)}</ul></details>
        ))}
        <p className="small muted">{t(['Số liệu trong ví dụ là để minh họa.', 'Numbers in examples are illustrative.'])}</p>
      </section>
      <section className="card stack">
        <h2>{t(['Xóa tiến độ học', 'Reset progress'])}</h2>
        <p className="small muted">{signedIn ? t(['Xóa XP, chuỗi lửa và bài đã học, cả trên máy này lẫn trên tài khoản.', 'Clears XP, fire and finished lessons, on this device and in your account.']) : t(['Xóa XP, chuỗi lửa và bài đã học trên máy này.', 'Clears XP, fire and finished lessons on this device.'])}</p>
        <div className="row">
          {sure ? <><button className="btn-danger" onClick={() => { eraseProgress(); setSure(false); }}>{t(['Xóa hết, không lấy lại được', 'Erase everything for good'])}</button><button onClick={() => setSure(false)}>{t(['Thôi, giữ lại', 'Keep it'])}</button></>
            : <button onClick={() => setSure(true)}>{t(['Xóa tiến độ', 'Reset'])}</button>}
        </div>
      </section>
      {signedIn && <DeleteAccount />}
    </div>
  );
}
