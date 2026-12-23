// Lịch giữ lửa theo tháng, kỷ lục, lá chắn và mốc kế tiếp.
import { useState } from 'react';
import { IconBack, IconFire, IconNext, IconShield } from '../../components/Icons';
import { dayKey, fmtDay, MILESTONES, SHIELD_EVERY, SHIELD_MAX } from '../../lib/lua';
import { useProgress } from '../../lib/progress';
import { useT } from '../../lib/text';
import { useFire } from '../../lib/useFire';
import css from './Me.module.css';

const HEAD = [['T2', 'Mo'], ['T3', 'Tu'], ['T4', 'We'], ['T5', 'Th'], ['T6', 'Fr'], ['T7', 'Sa'], ['CN', 'Su']] as const;

export default function FireCard() {
  const p = useProgress(), t = useT(), f = useFire();
  const [back, setBack] = useState(0);                       // xem lùi mấy tháng
  const { now } = f, first = new Date(now.getFullYear(), now.getMonth() - back, 1);
  const y = first.getFullYear(), m = first.getMonth(), today = dayKey(), studied = new Set(p.days);
  const cells = Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => fmtDay(new Date(y, m, i + 1)));
  const count = cells.filter(d => studied.has(d)).length;
  const next = MILESTONES.find(x => x > f.n), prev = MILESTONES.filter(x => x <= f.n).pop() ?? 0;
  return (
    <section className="card stack" data-tint="peach">
      <h2>{t(['Giữ lửa', 'Your fire'])}</h2>
      <div className={css.fire}>
        <i className={f.today ? css.lit : undefined}><IconFire /></i>
        <div>
          <b>{t([`${f.n} ngày`, `${f.n} ${f.n === 1 ? 'day' : 'days'}`])}</b>
          <span className="small">{f.today ? t(['Hôm nay đã giữ lửa', 'Kept for today']) : t(['Hôm nay chưa học', 'Not studied yet today'])}. {t([`Kỷ lục ${f.best} ngày.`, `Best: ${f.best}.`])}</span>
        </div>
      </div>
      {next && <div><div className="bar"><i style={{ width: `${((f.n - prev) / (next - prev)) * 100}%` }} /></div><p className="small muted">{t([`Còn ${next - f.n} ngày tới mốc ${next} ngày`, `${next - f.n} more to the ${next}-day mark`])}</p></div>}
      <div className={css.month}>
        <button className="btn-icon" onClick={() => setBack(back + 1)} disabled={!p.days.length || p.days[0] >= cells[0]} aria-label={t(['Tháng trước', 'Previous month'])}><IconBack /></button>
        <h3>{t([`Tháng ${m + 1}/${y}`, `${m + 1}/${y}`])}<span className="small muted">{t([`${count} ngày học`, `${count} studied`])}</span></h3>
        <button className="btn-icon" onClick={() => setBack(back - 1)} disabled={!back} aria-label={t(['Tháng sau', 'Next month'])}><IconNext /></button>
      </div>
      <ol className={css.cal}>
        {HEAD.map(h => <li key={h[1]} className={css.head} aria-hidden="true">{t(h)}</li>)}
        {cells.map((d, i) => {
          const on = studied.has(d), saved = f.saved.has(d);
          return <li key={d} style={i ? undefined : { gridColumnStart: ((first.getDay() + 6) % 7) + 1 }} className={on ? css.on : saved ? css.saved : undefined} aria-current={d === today ? 'date' : undefined}>{saved ? <IconShield /> : i + 1}<span className="sr">{on ? t([': có học', ': studied']) : saved ? t([': lá chắn giữ lửa', ': saved by a shield']) : ''}</span></li>;
        })}
      </ol>
      <p className={css.shield}><IconShield /><span className="small"><b>{t([`${f.shields}/${SHIELD_MAX} lá chắn.`, `${f.shields}/${SHIELD_MAX} shields.`])}</b> {t([`Cứ ${SHIELD_EVERY} ngày lửa được một lá. Lỡ một ngày thì tự dùng một lá để lửa không tắt. Ngày tính theo giờ trên máy bạn, làm xong một lượt câu hỏi là giữ được lửa.`, `Earn one every ${SHIELD_EVERY} days. A missed day uses one automatically. Days follow your device clock, and one finished quiz keeps the fire.`])}</span></p>
    </section>
  );
}
