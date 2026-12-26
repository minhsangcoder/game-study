// Ô thử nghiệm tần số: kéo số Hz, đổi dạng sóng, xem nốt gần nhất và các bồi âm.
import { useCallback, useEffect, useRef, useState } from 'react';
import { IconPause, IconPlay } from '../components/Icons';
import { audioCtx, hz, noteName, solName, takeOver } from '../nhac/am-thanh';
import css from './Labs.module.css';

const WAVES: [OscillatorType, string][] = [['sine', 'Sin'], ['triangle', 'Tam giác'], ['square', 'Vuông'], ['sawtooth', 'Răng cưa']];
/** Độ to của bồi âm thứ k so với âm gốc. */
const level = (w: OscillatorType, k: number) => (k === 1 ? 1 : w === 'sine' ? 0 : w === 'sawtooth' ? 1 / k : k % 2 === 0 ? 0 : w === 'square' ? 1 / k : 1 / (k * k));
const LOUD: Partial<Record<OscillatorType, number>> = { sine: 0.3, triangle: 0.3, square: 0.1, sawtooth: 0.12 };

export default function FreqLab() {
  const [f, setF] = useState(220), [wave, setWave] = useState<OscillatorType>('sine'), [on, setOn] = useState(false), node = useRef<{ o: OscillatorNode; g: GainNode } | null>(null);
  const stop = useCallback(() => { const n = node.current; if (n) { const t = audioCtx().currentTime; n.g.gain.setTargetAtTime(0, t, 0.02); n.o.stop(t + 0.2); node.current = null; } setOn(false); }, []);
  useEffect(() => stop, [stop]);
  const tune = (v: number) => { setF(v); node.current?.o.frequency.setTargetAtTime(v, audioCtx().currentTime, 0.02); };
  const shape = (w: OscillatorType) => { setWave(w); const n = node.current; if (n) { n.o.type = w; n.g.gain.setTargetAtTime(LOUD[w]!, audioCtx().currentTime, 0.02); } };
  function toggle() {
    if (on) { stop(); return; }
    takeOver(stop); const c = audioCtx(), o = c.createOscillator(), g = c.createGain();
    o.type = wave; o.frequency.value = f; g.gain.value = 0; g.gain.setTargetAtTime(LOUD[wave]!, c.currentTime, 0.02); o.connect(g).connect(c.destination); o.start(); node.current = { o, g }; setOn(true);
  }
  const m = Math.round(69 + 12 * Math.log2(f / 440)), cent = Math.round(1200 * Math.log2(f / hz(m)));
  return (
    <>
      <div className="seg">{WAVES.map(([w, name]) => <button key={w} type="button" aria-pressed={w === wave} onClick={() => shape(w)}>{name}</button>)}</div>
      <label className="slider"><span>Tần số<b>{f} Hz</b></span><input type="range" min={0} max={1000} value={Math.round(Math.log(f / 55) / Math.log(32) * 1000)} aria-valuetext={`${f} Hz`} onChange={e => tune(Math.round(55 * 32 ** (Number(e.target.value) / 1000)))} /></label>
      <div className="row">
        <button type="button" className="btn-primary" aria-pressed={on} onClick={toggle}>{on ? <><IconPause />Dừng</> : <><IconPlay />Nghe</>}</button>
        {[110, 220, 440, 880].map(v => <button key={v} type="button" onClick={() => tune(v)}>{v}</button>)}
      </div>
      <svg className={css.chart} viewBox="0 0 560 170" role="img" aria-label="Độ to của tám bồi âm đầu tiên">
        {Array.from({ length: 8 }, (_, i) => { const k = i + 1, h = level(wave, k) * 110, x = 24 + i * 66; return <g key={k}><rect x={x} y={126 - h} width={48} height={Math.max(h, 2)} rx="4" fill={k === 1 ? 'var(--primary)' : 'var(--fire)'} /><text x={x + 24} y={148} textAnchor="middle">{k === 1 ? 'gốc' : `×${k}`}</text></g>; })}
      </svg>
      <div className={css.out}>
        <div><b>{solName(m)} {noteName(m)}</b>{cent === 0 ? 'đúng nốt' : `nốt gần nhất, lệch ${cent > 0 ? '+' : ''}${cent} cent`}</div>
        <div><b>{f * 2} Hz</b>cùng tên nốt, cao hơn một quãng tám</div>
      </div>
    </>
  );
}
