// Ô thử nghiệm đường cong độ khó: so độ khó từng màn với kỹ năng người chơi, báo màn nào chán hoặc nản.
import { useState } from 'react';
import { useT } from '../lib/text';
import css from './Labs.module.css';
import Slider from './Slider';

const N = 20, W = 560, H = 250, L = 48, R = 16, T = 16, B = 40;
const x = (i: number) => L + (i / (N - 1)) * (W - L - R);
const y = (v: number) => T + (1 - Math.min(100, Math.max(0, v)) / 100) * (H - T - B);
const path = (a: number[]) => a.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
const BAND = 12; // lệch trong khoảng này thì còn hợp sức

export default function CurveLab() {
  const t = useT();
  const [start, setStart] = useState(8), [slope, setSlope] = useState(6), [wave, setWave] = useState(0);
  const [at, setAt] = useState<number | null>(null);
  // Người chơi học nhanh lúc đầu rồi chậm lại.
  const skill = Array.from({ length: N }, (_, i) => 15 + 65 * (1 - Math.exp(-i / 9)));
  const diff = skill.map((_, i) => Math.min(100, Math.max(0, start + slope * i + (wave ? ((i % 5) - 2) * wave : 0))));
  const gap = diff.map((d, i) => d - skill[i]);
  const bored = gap.filter(g => g < -BAND).length, stressed = gap.filter(g => g > BAND).length, flow = N - bored - stressed;
  const verdict = stressed >= bored && stressed > 3 ? t(['Nhiều màn quá sức: người chơi dễ bỏ ở đoạn sau.', 'Many levels are too hard: players quit later on.'])
    : bored > 3 ? t(['Nhiều màn quá dễ: người chơi dễ chán.', 'Many levels are too easy: players get bored.'])
      : t(['Độ khó bám khá sát kỹ năng.', 'Difficulty follows skill quite well.']);
  const move = (e: { currentTarget: SVGSVGElement; clientX: number }) => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.min(N - 1, Math.max(0, Math.round((((e.clientX - r.left) / r.width) * W - L) / (W - L - R) * (N - 1))))); };
  const band = `${path(skill.map(v => v + BAND))}${skill.map((v, i) => [v, i] as const).reverse().map(([v, i]) => `L${x(i).toFixed(1)} ${y(v - BAND).toFixed(1)}`).join('')}Z`;
  return (
    <>
      <svg className={css.chart} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t([`${flow} màn vừa sức, ${bored} màn quá dễ, ${stressed} màn quá khó`, `${flow} levels in flow, ${bored} too easy, ${stressed} too hard`])} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setAt(null)}>
        {[0, 50, 100].map(v => <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="var(--line)" /><text x={L - 6} y={y(v) + 4} textAnchor="end">{v}</text></g>)}
        {[1, 5, 10, 15, 20].map(n => <text key={n} x={x(n - 1)} y={H - 12} textAnchor="middle">{n === 1 ? t(['Màn 1', 'Lvl 1']) : n}</text>)}
        <path d={band} fill="var(--ok)" opacity="0.14" />
        <path d={path(skill)} fill="none" stroke="var(--ok)" strokeWidth="2" strokeDasharray="6 5" />
        <path d={path(diff)} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinejoin="round" />
        {diff.map((d, i) => Math.abs(gap[i]) > BAND && <circle key={i} cx={x(i)} cy={y(d)} r="4.5" fill="var(--bad)" stroke="var(--card)" strokeWidth="2" />)}
        {at !== null && <line x1={x(at)} x2={x(at)} y1={T} y2={H - B} stroke="var(--muted)" />}
      </svg>
      <p className="small">{at !== null
        ? <b>{t([`Màn ${at + 1}: độ khó ${Math.round(diff[at])}, kỹ năng ${Math.round(skill[at])}`, `Level ${at + 1}: difficulty ${Math.round(diff[at])}, skill ${Math.round(skill[at])}`])}</b>
        : t(['Nét liền: độ khó. Nét đứt: kỹ năng người chơi. Dải xanh: vùng vừa sức. Chấm đỏ: màn lệch khỏi vùng.', 'Solid: difficulty. Dashed: player skill. Green band: flow zone. Red dots: levels outside it.'])}</p>
      <div className={css.controls}>
        <Slider label={t(['Độ khó màn đầu', 'Starting difficulty'])} value={start} min={0} max={60} onChange={setStart} />
        <Slider label={t(['Tăng thêm mỗi màn', 'Increase per level'])} value={slope} min={0} max={8} step={0.5} onChange={setSlope} />
        <Slider label={t(['Nhịp răng cưa (5 màn một nhịp)', 'Sawtooth rhythm (every 5 levels)'])} value={wave} min={0} max={8} onChange={setWave} />
      </div>
      <div className={css.out}><div><b>{flow}</b>{t(['màn vừa sức', 'levels in flow'])}</div><div><b>{bored}</b>{t(['màn quá dễ', 'too easy'])}</div><div><b>{stressed}</b>{t(['màn quá khó', 'too hard'])}</div></div>
      <p className={css.verdict} role="status">{verdict}</p>
    </>
  );
}
