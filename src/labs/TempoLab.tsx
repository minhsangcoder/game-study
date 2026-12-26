// Ô thử nghiệm tempo: đổi BPM ra mili giây cho từng loại nốt, và ra số ô nhịp của một bài.
import { useState } from 'react';
import css from './Labs.module.css';
import Slider from './Slider';

const ROWS: [string, number][] = [['Nốt đen (1 phách)', 1], ['Móc đơn (1/8)', 0.5], ['Móc đơn chấm dôi', 0.75], ['Móc đơn liên ba', 1 / 3], ['Móc kép (1/16)', 0.25]];

export default function TempoLab() {
  const [bpm, setBpm] = useState(120), [bars, setBars] = useState(32), beat = 60000 / bpm, sec = bars * 4 * 60 / bpm;
  const ms = (v: number) => (Math.round(v * 10) / 10).toLocaleString('vi');
  return (
    <>
      <div className={css.controls}>
        <Slider label="Tempo" value={bpm} min={50} max={180} unit=" BPM" onChange={setBpm} />
        <Slider label="Độ dài bài, nhịp 4/4" value={bars} min={4} max={128} step={4} unit=" ô nhịp" onChange={setBars} />
      </div>
      <table><thead><tr><th>Độ dài</th><th>Mili giây</th></tr></thead><tbody>{ROWS.map(([name, k]) => <tr key={name}><td>{name}</td><td>{ms(beat * k)}</td></tr>)}</tbody></table>
      <div className={css.out}>
        <div><b>{Math.floor(sec / 60)} phút {String(Math.round(sec % 60)).padStart(2, '0')} giây</b>là độ dài của {bars} ô nhịp</div>
        <div><b>{ms(beat * 4 / 1000)} giây</b>mỗi ô nhịp</div>
      </div>
    </>
  );
}
