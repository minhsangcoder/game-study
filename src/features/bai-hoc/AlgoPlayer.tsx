// Chạy một thuật toán từng bước: hình ở trên, dòng code tương ứng sáng ở dưới.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { IconBack, IconNext } from '../../components/Icons';
import type { Algo, Step } from '../../content/types';
import { rich, useT } from '../../lib/text';
import css from './AlgoPlayer.module.css';
import AlgoView from './AlgoView';

const SPEEDS = [[2600, 'Chậm', 'Slow'], [1500, 'Vừa', 'Normal'], [650, 'Nhanh', 'Fast']] as const;

export default function AlgoPlayer({ algo }: { algo: Algo }) {
  const t = useT();
  const [set, setSet] = useState(0), [at, setAt] = useState(0), [on, setOn] = useState(false), [speed, setSpeed] = useState(1);
  const code = useRef<HTMLOListElement>(null), stage = useRef<HTMLDivElement>(null);
  const steps = useMemo(() => (algo.run as unknown as (...a: unknown[]) => { steps: Step[] })(...structuredClone(algo.data[set].args)).steps, [algo, set]);
  const end = steps.length - 1, s = steps[at], vars = Object.entries(s.vars), chips = s.views.filter(v => v.k === 'hang');
  // Chừa sẵn chỗ cho nhiều con trỏ nhất, để khung không nhảy lên xuống giữa các bước.
  const rows = useMemo(() => Math.max(0, ...steps.flatMap(x => x.views.map(v => (v.k === 'mang' && v.ptr ? Math.max(0, ...Object.values(v.ptr).map(i => Object.values(v.ptr!).filter(j => j === i).length)) : 0)))), [steps]);

  useEffect(() => {
    if (!on) return;
    const id = setTimeout(() => { setAt(at + 1); if (at + 1 >= end) setOn(false); }, SPEEDS[speed][0]);
    return () => clearTimeout(id);
  }, [on, at, end, speed]);
  // Chỉ cuộn trong khung code, không kéo cả trang.
  useEffect(() => {
    const box = code.current, li = box?.children[s.line] as HTMLElement | undefined;
    if (!box || !li) return;
    const top = li.offsetTop - 44, bottom = li.offsetTop + li.offsetHeight + 44;
    if (top < box.scrollTop) box.scrollTop = top; else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight;
  }, [s.line]);

  // Khung hình chỉ cao lên chứ không thấp xuống, để phần dưới không nhảy khi thêm bớt đối tượng.
  useLayoutEffect(() => {
    const el = stage.current;
    if (el && steps.some(x => x.views.some(v => v.k === 'vat'))) el.style.minHeight = `${el.offsetHeight}px`;
  }, [at, steps]);

  const jump = (i: number) => { setOn(false); setAt(Math.max(0, Math.min(end, i))); };
  const play = () => { if (at >= end) setAt(0); setOn(!on); };
  return (
    <section className={css.box} aria-label={t(['Thuật toán chạy từng bước', 'Step-by-step run'])}>
      {algo.data.length > 1 && <div className={css.sets} role="group" aria-label={t(['Dữ liệu', 'Input'])}>
        {algo.data.map((d, i) => <button key={i} aria-pressed={i === set} onClick={() => { setOn(false); setAt(0); setSet(i); }}>{d.t}</button>)}
      </div>}
      <div className={css.stage} ref={stage}>
        {s.views.filter(v => v.k !== 'hang').map((v, i) => <AlgoView key={i} v={v} rows={rows} />)}
        {chips.length > 0 && <div className={css.lists}>{chips.map((v, i) => <AlgoView key={i} v={v} rows={rows} />)}</div>}
        {vars.length > 0 && <div className={css.vars}>{vars.map(([k, v]) => <span key={k}>{k} = <b>{v}</b></span>)}</div>}
      </div>
      <p className={css.say} aria-live={on ? 'off' : 'polite'}>{rich(s.note)}</p>
      <div className={css.ctrl}>
        <button className="btn-icon" onClick={() => jump(at - 1)} disabled={at === 0} aria-label={t(['Lùi một bước', 'Previous step'])}><IconBack /></button>
        <button className={`btn-primary ${css.play}`} onClick={play}>{on ? t(['Dừng', 'Pause']) : at >= end ? t(['Chạy lại', 'Replay']) : t(['Chạy', 'Play'])}</button>
        <button className="btn-icon" onClick={() => jump(at + 1)} disabled={at >= end} aria-label={t(['Tới một bước', 'Next step'])}><IconNext /></button>
        <input type="range" min={0} max={end} value={at} onChange={e => jump(Number(e.target.value))} aria-label={t(['Kéo tới bước', 'Go to step'])} />
        <span className={css.count}>{at + 1}/{end + 1}</span>
        <button className={css.speed} onClick={() => setSpeed((speed + 1) % 3)} aria-label={t([`Tốc độ: ${SPEEDS[speed][1]}`, `Speed: ${SPEEDS[speed][2]}`])}>{t([SPEEDS[speed][1], SPEEDS[speed][2]])}</button>
      </div>
      <ol className={css.code} ref={code} tabIndex={0} aria-label={algo.file}>
        {algo.code.map((l, i) => <li key={i} className={i === s.line ? css.lit : undefined} aria-current={i === s.line ? 'step' : undefined}><code style={{ paddingLeft: `${l.search(/\S|$/) + 2}ch` }}>{l.trim() || ' '}</code></li>)}
      </ol>
    </section>
  );
}
