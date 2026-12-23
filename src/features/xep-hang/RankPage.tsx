// Bảng xếp hạng chuỗi lửa và kinh nghiệm. Chỉ người tự chọn tham gia mới có tên, và chỉ hiện tên họ đặt.
import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { IconFire, IconTrophy } from '../../components/Icons';
import { openAccount, sync, useAccount } from '../../dong-bo/account';
import type { RankRow } from '../../dong-bo/firebase';
import { DAY_XP } from '../../lib/so-diem';
import { useT } from '../../lib/text';
import css from './Rank.module.css';

type By = 'fire' | 'xp';
const clean = (s: string) => s.replace(/[\p{C}\p{Zl}\p{Zp}]/gu, '').replace(/\s+/g, ' ').trim();

function NameForm({ onDone }: { onDone?: () => void }) {
  const t = useT(), { rank, held } = useAccount();
  const [name, setName] = useState(rank?.name ?? ''), [busy, setBusy] = useState(false), [bad, setBad] = useState(false);
  const ok = clean(name).length >= 2 && clean(name).length <= 24 && !name.includes('@');
  async function save(next: string | null) {
    setBusy(true); setBad(false);
    const done = await sync(next);
    setBusy(false); setBad(!done);
    if (done) onDone?.();
  }
  const submit = (e: FormEvent) => { e.preventDefault(); if (ok) void save(clean(name)); };
  return (
    <form className="card stack" onSubmit={submit}>
      <h2>{rank ? t(['Tên của bạn trên bảng', 'Your name on the board']) : t(['Tham gia bảng xếp hạng', 'Join the leaderboard'])}</h2>
      <p className="small muted">{t(['Người đã đăng nhập sẽ thấy tên này, chuỗi lửa và kinh nghiệm của bạn. Không ai thấy email.', 'Signed-in learners will see this name, your fire and XP. Nobody sees your email.'])}</p>
      <label className={css.name}>{t(['Tên hiển thị, 2 đến 24 ký tự', 'Display name, 2 to 24 characters'])}<input type="text" value={name} maxLength={24} autoComplete="nickname" onChange={e => setName(e.target.value)} /></label>
      <div className="row">
        <button className="btn-primary" disabled={!ok || busy}>{rank ? t(['Lưu tên', 'Save name']) : t(['Tham gia', 'Join'])}</button>
        {rank && <><button type="button" disabled={busy} onClick={() => void save(null)}>{t(['Rời bảng xếp hạng', 'Leave the board'])}</button><button type="button" onClick={onDone}>{t(['Thôi', 'Cancel'])}</button></>}
      </div>
      {bad && held !== 'denied' && <p role="alert" className="small error">{t(['Chưa lưu được. Kiểm tra mạng rồi thử lại.', 'Could not save. Check your connection and try again.'])}</p>}
    </form>
  );
}

function Board({ uid }: { uid: string }) {
  const t = useT(), { rank, held, sync: state } = useAccount();
  const [by, setBy] = useState<By>('fire'), [edit, setEdit] = useState(false), [turn, setTurn] = useState(0);
  const [res, setRes] = useState<{ by: By; rows: RankRow[]; above?: number } | null>(null), [failed, setFailed] = useState(false);
  const xp = rank?.xp;
  // Đợi đồng bộ xong mới tải, để thấy đúng số mới nhất của mình.
  const settled = state !== 'busy', name = rank?.name, days = rank?.fire;
  useEffect(() => {
    if (!settled) return;
    let live = true;
    void (async () => {
      try {
        const api = await openAccount(), all = await api.topRanks(by), now = Date.now();
        const rows = by === 'fire' ? all.filter(r => r.fire > 0 && r.until > now) : all.filter(r => r.xp > 0);
        const above = by === 'xp' && xp && !rows.some(r => r.uid === uid) ? await api.countAbove(xp) : undefined;
        if (live) { setRes({ by, rows, above }); setFailed(false); }
      } catch { if (live) setFailed(true); }
    })();
    return () => { live = false; };
  }, [by, uid, xp, name, days, settled, turn]);

  const unit = (r: { fire: number; xp: number }) => (by === 'fire' ? t([`${r.fire} ngày`, `${r.fire} d`]) : `${r.xp.toLocaleString(t(['vi-VN', 'en-US']))} XP`);
  const rows = res?.by === by ? res.rows : null;
  return (
    <>
      {rank === null && <NameForm />}
      {rank && (edit ? <NameForm onDone={() => setEdit(false)} /> : <div className="row between"><p>{t(['Bạn tham gia với tên', 'You appear as'])} <b>{rank.name}</b></p><button onClick={() => setEdit(true)}>{t(['Đổi tên', 'Edit'])}</button></div>)}
      {held === 'denied' && <p role="status" className="small error">{t(['Máy chủ chưa nhận điểm mới của bạn. Kiểm tra ngày giờ trên máy đã đúng chưa. Bài đã học vẫn được lưu.', 'The server did not accept your new score. Check that the date on your device is right. Your lessons are still saved.'])}</p>}
      {held === 'cap' && <p role="status" className="small muted">{t([`Điểm của bạn đang cao hơn mức bảng nhận trong một ngày (${DAY_XP} XP và 1 ngày lửa). Phần XP còn lại tự cộng vào những ngày sau.`, `Your score is above what the board accepts in one day (${DAY_XP} XP and 1 fire day). The remaining XP is added on the following days.`])}</p>}
      <div className="seg">
        <button aria-pressed={by === 'fire'} onClick={() => setBy('fire')}>{t(['Chuỗi lửa', 'Fire'])}</button>
        <button aria-pressed={by === 'xp'} onClick={() => setBy('xp')}>{t(['Kinh nghiệm', 'XP'])}</button>
      </div>
      {failed ? <div className="stack"><p className="error">{t(['Chưa tải được bảng xếp hạng. Kiểm tra mạng nhé.', 'Could not load the leaderboard. Check your connection.'])}</p><div><button onClick={() => { setFailed(false); setTurn(turn + 1); }}>{t(['Thử lại', 'Try again'])}</button></div></div>
        : !rows ? <p className="muted">{t(['Đang tải…', 'Loading…'])}</p>
        : !rows.length ? <div className="card row"><i className={css.big}>{by === 'fire' ? <IconFire /> : <IconTrophy />}</i><p>{t(['Chưa có ai trên bảng này. Làm một lượt câu hỏi để mở hàng nhé!', 'Nobody is here yet. Finish a quiz and be the first!'])}</p></div>
        : (
          <ol className={css.board}>
            {rows.map(r => {
              const place = rows.findIndex(x => x[by] === r[by]) + 1;       // bằng điểm thì cùng hạng
              return <li key={r.uid} className={r.uid === uid ? css.me : undefined} data-tint={place === 1 ? 'yellow' : place === 2 ? 'sky' : place === 3 ? 'peach' : undefined}><b className={css.place}>{place}</b><span className={css.who}>{r.name}{r.uid === uid && <i className="tag">{t(['Bạn', 'You'])}</i>}</span><b className={css.val}>{by === 'fire' && <IconFire />}{unit(r)}</b></li>;
            })}
          </ol>
        )}
      {rank && res?.above !== undefined && rows && <p>{t([`Bạn đang hạng ${res.above + 1} với ${unit(rank)}.`, `You are number ${res.above + 1} with ${unit(rank)}.`])}</p>}
      <p className="small muted">{t(['Chuỗi lửa là số ngày học liên tiếp. Kinh nghiệm: đọc xong bài mới được 5 XP, mỗi câu trong lượt làm được 2 XP, đúng hết được thêm 5 XP. Máy chủ kiểm tra điểm theo ngày để giữ công bằng.', 'Fire is days studied in a row. XP: 5 for a new lesson read, 2 per question in a finished quiz, 5 more for a perfect round. The server checks scores day by day to keep it fair.'])}</p>
    </>
  );
}

export default function RankPage() {
  const t = useT(), a = useAccount();
  return (
    <div className="page">
      <h1>{t(['Bảng xếp hạng', 'Leaderboard'])}</h1>
      {a.status === 'in' && a.uid ? <Board key={a.uid} uid={a.uid} />
        : a.status === 'loading' ? <p className="muted">{t(['Đang tải…', 'Loading…'])}</p>
        : <div className="card stack"><p>{t(['Đăng nhập để xem bảng và so chuỗi lửa, kinh nghiệm với người khác.', 'Sign in to see the board and compare your fire and XP.'])}</p><div><Link className="btn btn-primary" to="/toi">{t(['Đăng nhập', 'Sign in'])}</Link></div></div>}
    </div>
  );
}
