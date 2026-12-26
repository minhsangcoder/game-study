// Bàn phím đàn piano bấm được. Từ phím `from` tới phím `to` (số MIDI), nên bắt đầu và kết thúc bằng phím trắng.
import { useEffect, type CSSProperties } from 'react';
import { isBlack, noteName, playNote, solName } from './am-thanh';
import css from './Nhac.module.css';
import { warmPiano } from './piano';

export type Mark = 'chon' | 'dung' | 'sai';
interface Props { from: number; to: number; hl?: number[]; marks?: Record<number, Mark>; onPress?: (m: number) => void; silent?: boolean; names?: boolean }

export default function Dan({ from, to, hl = [], marks = {}, onPress, silent, names = true }: Props) {
  useEffect(() => { if (!silent) warmPiano(); }, [silent]);
  const keys = Array.from({ length: to - from + 1 }, (_, i) => from + i), whites = keys.filter(m => !isBlack(m)), w = 100 / whites.length;
  const key = (m: number, cls: string, style?: CSSProperties) => (
    <button key={m} type="button" className={cls} style={style} data-hl={hl.includes(m) || undefined} data-mark={marks[m]} aria-label={`Phím ${solName(m)} ${noteName(m)}`} onClick={() => { if (!silent) playNote(m, 0, 1.2); onPress?.(m); }}>
      {names && !isBlack(m) && <>{solName(m)}<span>{noteName(m)}</span></>}
    </button>
  );
  return (
    <div className={css.scroll} tabIndex={-1}>
      <div className={css.piano} style={{ minWidth: whites.length * 34 }}>
        {whites.map(m => key(m, css.white))}
        {keys.filter(m => isBlack(m) && m > from).map(m => key(m, css.black, { left: `${(whites.indexOf(m - 1) + 1) * w - w * 0.31}%`, width: `${w * 0.62}%` }))}
      </div>
    </div>
  );
}
