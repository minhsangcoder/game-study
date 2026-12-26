// Ô luyện tai: máy đánh một quãng, hợp âm hoặc gam, người học đoán. Đếm số câu đúng liên tiếp.
import { useState } from 'react';
import { IconEar } from '../components/Icons';
import type { Seq } from '../content/types';
import { playSeq } from '../nhac/am-thanh';
import css from './Labs.module.css';

interface Item { name: string; notes: number[] }
interface Kind { name: string; easy: number[]; items: Item[]; seq: (root: number, notes: number[]) => Seq }
const one = (name: string, ...notes: number[]): Item => ({ name, notes });
const KINDS: Kind[] = [
  { name: 'Quãng', easy: [1, 3, 6, 11], seq: (r, n) => [r, r + n[0]], items: [one('2 thứ', 1), one('2 trưởng', 2), one('3 thứ', 3), one('3 trưởng', 4), one('4 đúng', 5), one('Ba cung', 6), one('5 đúng', 7), one('6 thứ', 8), one('6 trưởng', 9), one('7 thứ', 10), one('7 trưởng', 11), one('8 đúng', 12)] },
  { name: 'Hợp âm', easy: [0, 1], seq: (r, n) => [n.map(x => r + x)], items: [one('Trưởng', 0, 4, 7), one('Thứ', 0, 3, 7), one('Giảm', 0, 3, 6), one('Tăng', 0, 4, 8), one('Bảy át', 0, 4, 7, 10), one('Trưởng bảy', 0, 4, 7, 11), one('Thứ bảy', 0, 3, 7, 10), one('Treo 4', 0, 5, 7)] },
  { name: 'Gam', easy: [0, 1], seq: (r, n) => n.map(x => r + x), items: [one('Trưởng', 0, 2, 4, 5, 7, 9, 11, 12), one('Thứ tự nhiên', 0, 2, 3, 5, 7, 8, 10, 12), one('Thứ hòa thanh', 0, 2, 3, 5, 7, 8, 11, 12), one('Ngũ cung trưởng', 0, 2, 4, 7, 9, 12), one('Ngũ cung thứ', 0, 3, 5, 7, 10, 12)] },
];
const deal = (k: Kind, all: boolean) => { const pool = all ? k.items.map((_, i) => i) : k.easy; return { right: pool[Math.floor(Math.random() * pool.length)], root: 55 + Math.floor(Math.random() * 10) }; };

export default function EarLab() {
  const [k, setK] = useState(0), [all, setAll] = useState(false), [ask, setAsk] = useState<{ right: number; root: number } | null>(null), [picked, setPicked] = useState<number | null>(null), [run, setRun] = useState(0), [best, setBest] = useState(0);
  const kind = KINDS[k], play = (a: { right: number; root: number }) => playSeq(kind.seq(a.root, kind.items[a.right].notes), k === 2 ? 0.32 : 0.6);
  const next = () => { const a = deal(kind, all); setAsk(a); setPicked(null); play(a); };
  const swap = (n: number, every: boolean) => { setK(n); setAll(every); setAsk(null); setPicked(null); };
  function answer(i: number) { if (!ask || picked !== null) return; setPicked(i); const now = i === ask.right ? run + 1 : 0; setRun(now); setBest(Math.max(best, now)); }
  return (
    <>
      <div className="seg">{KINDS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === k} onClick={() => swap(i, all)}>{x.name}</button>)}</div>
      <div className="seg"><button type="button" aria-pressed={!all} onClick={() => swap(k, false)}>Mới tập</button><button type="button" aria-pressed={all} onClick={() => swap(k, true)}>Đủ loại</button></div>
      <div className="row">
        <button type="button" className={!ask || picked !== null ? 'btn-primary' : ''} onClick={next}>{ask ? 'Câu mới' : 'Bắt đầu nghe'}</button>
        {ask && <button type="button" onClick={() => play(ask)}><IconEar />Nghe lại</button>}
      </div>
      <div className={css.toggles}>{(all ? kind.items.map((_, i) => i) : kind.easy).map(i => <button key={kind.items[i].name} type="button" className={css.plain} data-end={picked === null ? undefined : i === ask?.right ? 'ok' : i === picked ? 'bad' : undefined} disabled={!ask || picked !== null} onClick={() => answer(i)}>{kind.items[i].name}</button>)}</div>
      <p className={css.verdict} role="status">{!ask ? 'Bấm Bắt đầu nghe, rồi chọn tên bạn nghĩ là đúng.' : picked === null ? 'Đó là gì?' : picked === ask.right ? 'Đúng rồi.' : `Chưa đúng, đó là ${kind.items[ask.right].name.toLowerCase()}. Bấm Nghe lại để nhớ tiếng của nó.`}</p>
      <p className="small muted">Đúng liên tiếp: {run}. Dài nhất: {best}.</p>
    </>
  );
}
