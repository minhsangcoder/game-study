// Ô thử nghiệm gacha: tỉ lệ rơi, bảo hiểm (pity), và người may, người xui phải quay bao nhiêu lượt.
import { useState } from 'react';
import { useT } from '../lib/text';
import { average, ownedAfter, pullsFor } from './gacha';
import css from './Labs.module.css';
import Slider from './Slider';

const W = 560, H = 220, L = 58, R = 16, T = 16, B = 40;

export default function GachaLab() {
  const t = useT();
  const [rate, setRate] = useState(1), [pity, setPity] = useState(0), [price, setPrice] = useState(5);
  const [at, setAt] = useState<number | null>(null);
  const r = rate / 100;
  const unlucky = pullsFor(0.95, r, pity);
  const max = Math.max(20, pullsFor(0.99, r, 0));
  const x = (n: number) => L + (n / max) * (W - L - R), y = (v: number) => T + (1 - v) * (H - T - B);
  const d = Array.from({ length: 141 }, (_, i) => (i / 140) * max).map((n, i) => `${i ? 'L' : 'M'}${x(n).toFixed(1)} ${y(ownedAfter(n, r, pity)).toFixed(1)}`).join('');
  const move = (e: { currentTarget: SVGSVGElement; clientX: number }) => { const b = e.currentTarget.getBoundingClientRect(); setAt(Math.min(max, Math.max(0, Math.round((((e.clientX - b.left) / b.width) * W - L) / (W - L - R) * max)))); };
  const cost = (n: number) => t([`khoảng ${Math.round(n * price).toLocaleString('vi')} nghìn đồng`, `about ${Math.round(n * price).toLocaleString('en')}k VND`]);
  return (
    <>
      <div className={css.controls}>
        <Slider label={t(['Tỉ lệ mỗi lượt', 'Rate per pull'])} value={rate} min={0.5} max={10} step={0.5} unit="%" onChange={setRate} />
        <Slider label={t(['Bảo hiểm sau (0 là không có)', 'Pity after (0 = none)'])} value={pity} min={0} max={200} step={10} onChange={setPity} />
        <Slider label={t(['Giá một lượt (nghìn đồng)', 'Price per pull (k VND)'])} value={price} min={1} max={50} onChange={setPrice} />
      </div>
      <svg className={css.chart} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t(['Phần trăm người chơi đã có món hiếm theo số lượt quay', 'Share of players who own the rare item by number of pulls'])} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setAt(null)}>
        {[0, 0.5, 1].map(v => <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="var(--line)" /><text x={L - 6} y={y(v) + 4} textAnchor="end">{v * 100}%</text></g>)}
        {[0, 0.5, 1].map(v => <text key={v} x={x(max * v)} y={H - 12} textAnchor={v === 0 ? 'start' : v === 1 ? 'end' : 'middle'}>{Math.round(max * v)} {t(['lượt', 'pulls'])}</text>)}
        <path d={d} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinejoin="round" />
        {at !== null && <><line x1={x(at)} x2={x(at)} y1={T} y2={H - B} stroke="var(--muted)" /><circle cx={x(at)} cy={y(ownedAfter(at, r, pity))} r="5" fill="var(--primary)" stroke="var(--card)" strokeWidth="2" /></>}
      </svg>
      <p className="small">{at !== null ? <b>{t([`Sau ${at} lượt: ${Math.round(ownedAfter(at, r, pity) * 100)}% người chơi đã có`, `After ${at} pulls: ${Math.round(ownedAfter(at, r, pity) * 100)}% of players own it`])}</b> : t(['Đường này cho biết bao nhiêu phần trăm người chơi đã có món hiếm. Chạm vào để xem từng mốc.', 'The line shows what share of players own the rare item. Touch it to inspect.'])}</p>
      <div className={css.out}>
        <div><b>{pullsFor(0.5, r, pity)}</b>{t(['lượt để một nửa người chơi có', 'pulls until half the players own it'])}</div>
        <div><b>{average(r, pity).toLocaleString(t(['vi', 'en']), { maximumFractionDigits: 0 })}</b>{t(['lượt trung bình', 'pulls on average'])}</div>
        <div><b>{unlucky}</b>{t(['lượt để 95% người chơi có', 'pulls until 95% own it'])}, {cost(unlucky)}</div>
      </div>
    </>
  );
}
