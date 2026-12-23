// Ô thử nghiệm kinh tế game: vàng tồn của một người chơi qua 180 ngày, có và không có hố tiêu mới.
import { useState } from 'react';
import { useT } from '../lib/text';
import css from './Labs.module.css';
import Slider from './Slider';

const DAYS = 180, OPEN = 90, W = 560, H = 230, L = 70, R = 16, T = 16, B = 40;

/** Vàng tồn cuối mỗi ngày. Không đủ vàng thì chỉ tiêu được phần đang có. */
function stockOf(gain: number, spend: number, sink: number): number[] {
  const out = [0];
  for (let d = 1; d <= DAYS; d++) out.push(Math.max(0, out[d - 1] + gain - spend - (d > OPEN ? sink : 0)));
  return out;
}

export default function EconomyLab() {
  const t = useT();
  const [gain, setGain] = useState(700), [spend, setSpend] = useState(600), [sink, setSink] = useState(0);
  const [at, setAt] = useState<number | null>(null);
  const stock = stockOf(gain, spend, sink), max = Math.max(1000, ...stock);
  const x = (d: number) => L + (d / DAYS) * (W - L - R), y = (v: number) => T + (1 - v / max) * (H - T - B);
  const f = (n: number) => Math.round(n).toLocaleString(t(['vi', 'en']));
  const last = stock[DAYS], idle = Math.floor(last / spend);                // sống được bao nhiêu ngày mà không cần kiếm thêm
  const verdict = idle > 21 ? t(['Dư nhiều: phần thưởng vàng gần như hết ý nghĩa.', 'Large surplus: gold rewards mean almost nothing.'])
    : last === 0 ? t(['Hết sạch: người chơi luôn thấy thiếu, dễ nản.', 'Nothing left: players always feel short and may give up.'])
      : t(['Còn để dành một ít: vàng vẫn có giá trị.', 'A modest reserve: gold still matters.']);
  const move = (e: { currentTarget: SVGSVGElement; clientX: number }) => { const b = e.currentTarget.getBoundingClientRect(); setAt(Math.min(DAYS, Math.max(0, Math.round((((e.clientX - b.left) / b.width) * W - L) / (W - L - R) * DAYS)))); };
  return (
    <>
      <div className={css.controls}>
        <Slider label={t(['Vàng kiếm mỗi ngày', 'Gold earned per day'])} value={gain} min={100} max={1500} step={50} onChange={setGain} />
        <Slider label={t(['Vàng tiêu mỗi ngày', 'Gold spent per day'])} value={spend} min={100} max={1500} step={50} onChange={setSpend} />
        <Slider label={t(['Hố tiêu mới từ ngày 90, mỗi ngày', 'New sink from day 90, per day'])} value={sink} min={0} max={800} step={50} onChange={setSink} />
      </div>
      <svg className={css.chart} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t([`Vàng tồn qua ${DAYS} ngày, cuối kỳ còn ${f(last)}`, `Gold in stock over ${DAYS} days, ending at ${f(last)}`])} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setAt(null)}>
        {[0, 0.5, 1].map(v => <g key={v}><line x1={L} x2={W - R} y1={y(max * v)} y2={y(max * v)} stroke="var(--line)" /><text x={L - 6} y={y(max * v) + 4} textAnchor="end">{f(max * v)}</text></g>)}
        {[0, OPEN, DAYS].map(d => <text key={d} x={x(d)} y={H - 12} textAnchor={d === 0 ? 'start' : d === DAYS ? 'end' : 'middle'}>{t([`ngày ${d}`, `day ${d}`])}</text>)}
        {sink > 0 && <line x1={x(OPEN)} x2={x(OPEN)} y1={T} y2={H - B} stroke="var(--muted)" strokeDasharray="5 5" />}
        <path d={stock.map((v, d) => `${d ? 'L' : 'M'}${x(d).toFixed(1)} ${y(v).toFixed(1)}`).join('')} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinejoin="round" />
        {at !== null && <><line x1={x(at)} x2={x(at)} y1={T} y2={H - B} stroke="var(--muted)" /><circle cx={x(at)} cy={y(stock[at])} r="5" fill="var(--primary)" stroke="var(--card)" strokeWidth="2" /></>}
      </svg>
      <p className="small">{at !== null ? <b>{t([`Ngày ${at}: còn ${f(stock[at])} vàng`, `Day ${at}: ${f(stock[at])} gold in stock`])}</b> : t(['Đường này là số vàng một người chơi đang giữ. Chạm vào để xem từng ngày.', 'The line is the gold one player holds. Touch it to inspect a day.'])}</p>
      <div className={css.out}>
        <div><b>{f(last)}</b>{t([`vàng tồn sau ${DAYS} ngày`, `gold after ${DAYS} days`])}</div>
        <div><b>{f(idle)}</b>{t(['ngày tiêu bình thường mà không cần kiếm thêm', 'days of normal spending without earning'])}</div>
      </div>
      <p className={css.verdict} role="status">{verdict}</p>
    </>
  );
}
