// Ô thử nghiệm cân bằng: DPS trên giấy so với thời gian hạ gục thật (TTK) khi máu địch thay đổi.
import { useState } from 'react';
import { useT } from '../lib/text';
import css from './Labs.module.css';
import Slider from './Slider';

const hits = (hp: number, dmg: number) => Math.ceil(hp / dmg);
/** Đòn đầu ra ngay ở giây 0, các đòn sau cách nhau 1/tốc độ. */
const ttk = (hp: number, dmg: number, speed: number) => (hits(hp, dmg) - 1) / speed;

export default function BalanceLab() {
  const t = useT();
  const [hp, setHp] = useState(100), [d1, setD1] = useState(12), [s1, setS1] = useState(4), [d2, setD2] = useState(50), [s2, setS2] = useState(1);
  const a = ttk(hp, d1, s1), b = ttk(hp, d2, s2);
  const f = (n: number, digits = 2) => n.toLocaleString(t(['vi', 'en']), { maximumFractionDigits: digits });
  const dagger = t(['Dao găm', 'Dagger']), hammer = t(['Búa tạ', 'Hammer']);
  const same = Math.abs(a - b) < 0.005;
  const row = (name: string, dmg: number, sp: number, time: number, win: boolean) => (
    <div className={win ? css.win : undefined}>{name}: DPS {f(dmg * sp, 0)}<b>{f(time)} {t(['giây', 's'])}</b>{t([`${hits(hp, dmg)} đòn để hạ, thừa ${hits(hp, dmg) * dmg - hp} sát thương`, `${hits(hp, dmg)} hits to kill, ${hits(hp, dmg) * dmg - hp} damage wasted`])}</div>
  );
  return (
    <>
      <Slider label={t(['Máu của địch', 'Enemy HP'])} value={hp} min={10} max={300} onChange={setHp} />
      <div className={css.out}>{row(dagger, d1, s1, a, !same && a < b)}{row(hammer, d2, s2, b, !same && b < a)}</div>
      <p className={css.verdict} role="status">{same ? t(['Hai vũ khí hạ địch nhanh như nhau.', 'Both weapons kill equally fast.']) : t([`${a < b ? dagger : hammer} hạ địch nhanh hơn ${f(Math.abs(a - b))} giây.`, `${a < b ? dagger : hammer} kills ${f(Math.abs(a - b))}s faster.`])}</p>
      <div className={css.controls}>
        <Slider label={t(['Dao: sát thương', 'Dagger damage'])} value={d1} min={2} max={60} onChange={setD1} />
        <Slider label={t(['Dao: đòn mỗi giây', 'Dagger hits per second'])} value={s1} min={0.5} max={8} step={0.5} onChange={setS1} />
        <Slider label={t(['Búa: sát thương', 'Hammer damage'])} value={d2} min={10} max={150} onChange={setD2} />
        <Slider label={t(['Búa: đòn mỗi giây', 'Hammer hits per second'])} value={s2} min={0.5} max={4} step={0.5} onChange={setS2} />
      </div>
    </>
  );
}
