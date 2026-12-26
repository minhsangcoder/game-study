// Ô thử nghiệm vòng quãng năm: chạm một giọng để xem hóa biểu, hợp âm thuận giọng, và nghe gam của giọng đó.
import { useState } from 'react';
import { IconEar } from '../components/Icons';
import { playSeq } from '../nhac/am-thanh';
import css from './Labs.module.css';

const MAJOR = ['C', 'G', 'D', 'A', 'E', 'B', 'F♯/G♭', 'D♭', 'A♭', 'E♭', 'B♭', 'F'], MINOR = ['Am', 'Em', 'Bm', 'F♯m', 'C♯m', 'G♯m', 'D♯m/E♭m', 'B♭m', 'Fm', 'Cm', 'Gm', 'Dm'];
const SHARPS = ['F♯', 'C♯', 'G♯', 'D♯', 'A♯', 'E♯'], FLATS = ['B♭', 'E♭', 'A♭', 'D♭', 'G♭'];
const at = (i: number, r: number) => { const a = (i * 30 - 90) * Math.PI / 180; return [180 + r * Math.cos(a), 180 + r * Math.sin(a)]; };
const wedge = (i: number, r0: number, r1: number) => { const [a, b] = [at(i - 0.5, r1), at(i + 0.5, r1)], [c, d] = [at(i + 0.5, r0), at(i - 0.5, r0)]; return `M${a}A${r1} ${r1} 0 0 1 ${b}L${c}A${r0} ${r0} 0 0 0 ${d}Z`; };

export default function FifthsLab() {
  const [k, setK] = useState(0), [minor, setMinor] = useState(false);
  const near = (d: number, m: boolean) => (m ? MINOR : MAJOR)[(k + d + 12) % 12];
  const chords = minor ? [near(0, true), near(-1, true), near(1, true), near(0, false), near(-1, false), near(1, false)] : [near(0, false), near(-1, false), near(1, false), near(0, true), near(-1, true), near(1, true)];
  const root = 55 + ((k * 7 + (minor ? 9 : 0) + 5) % 12), scale = (minor ? [0, 2, 3, 5, 7, 8, 10, 12] : [0, 2, 4, 5, 7, 9, 11, 12]).map(x => root + x);
  const signs = k === 0 ? 'không có dấu hóa' : k <= 6 ? `${k} dấu thăng: ${SHARPS.slice(0, k).join(' ')}` : `${12 - k} dấu giáng: ${FLATS.slice(0, 12 - k).join(' ')}`;
  const pick = (i: number, m: boolean) => { setK(i); setMinor(m); };
  const cell = (i: number, m: boolean) => {
    const on = i === k && m === minor, side = [0, 1, 11].includes((i - k + 12) % 12), [x, y] = at(i, m ? 95 : 145), name = (m ? MINOR : MAJOR)[i];
    return (
      <g key={name} role="button" tabIndex={0} aria-pressed={on} aria-label={`Giọng ${name}`} style={{ cursor: 'pointer' }} onClick={() => pick(i, m)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i, m); } }}>
        <path d={wedge(i, m ? 68 : 118, m ? 117 : 172)} fill={on ? 'var(--primary)' : side ? 'var(--roll-chord)' : 'var(--card)'} stroke="var(--line-strong)" />
        <text x={x} y={y + 5} textAnchor="middle" className={css.key} style={on ? { fill: 'var(--on-primary)' } : undefined}>{name.split('/').map((s, j, a) => <tspan key={s} x={x} dy={a.length < 2 ? 0 : j ? 15 : -7}>{s}</tspan>)}</text>
      </g>
    );
  };
  return (
    <>
      <svg className={css.wheel} viewBox="0 0 360 360" role="group" aria-label="Vòng quãng năm">
        {MAJOR.map((_, i) => cell(i, false))}{MINOR.map((_, i) => cell(i, true))}
      </svg>
      <div className={css.out}>
        <div><b>{minor ? near(0, true).replace(/m\b/g, '') + ' thứ' : near(0, false) + ' trưởng'}</b>{signs}</div>
        <div><b>{near(0, !minor)}</b>là giọng song song, dùng chung bảy nốt</div>
      </div>
      <p>Sáu hợp âm trong giọng này chính là sáu ô sáng: <b>{chords.join(', ')}</b>.</p>
      <div className="row"><button type="button" onClick={() => playSeq(scale, 0.35)}><IconEar />Nghe gam</button><button type="button" onClick={() => playSeq([[root, root + (minor ? 3 : 4), root + 7]])}><IconEar />Nghe hợp âm chủ</button></div>
    </>
  );
}
