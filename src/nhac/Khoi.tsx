// Hiện các khối nhạc của bài giảng: nút nghe, phím đàn, bản nhạc, nhịp, đọc nốt, lưới trống, đoạn phối, bảng nốt.
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { IconEar, IconPause, IconPlay } from '../components/Icons';
import type { Block, DrumRows, Seq } from '../content/types';
import { rich, useT } from '../lib/text';
import { playSeq } from './am-thanh';
import { LANE_NAME, type Song } from './bai';
import Dan from './Dan';
import { clipSong, gridSong, sampleSong } from './doan';
import { HIT, notesOf } from './dung';
import MeterBlock from './khuong/MeterBlock';
import ReadBlock from './khuong/ReadBlock';
import Score from './khuong/Score';
import { stopSong, toggleSong, updateSong, useSong, useStep } from './may-phat';
import css from './Nhac.module.css';
import { boardHeight, boardOf, drawBoard, GUT } from './ve-bang';

export type MusicBlock = Extract<Block, { k: 'nghe' | 'dan' | 'khuong' | 'nhip' | 'doc-not' | 'trong' | 'phoi' | 'cuon' }>;

/** Nút nghe một đoạn phối: đang tải thì mờ đi, đang phát thì thành nút dừng. */
function PlaySong({ song, label, main }: { song: Song; label: string; main?: boolean }) {
  const { id, wait } = useSong(), on = id === song.id;
  return <button type="button" className={on || main ? 'btn-primary' : ''} aria-pressed={on} aria-busy={on && wait} onClick={() => void toggleSong(song)}>{on && !wait ? <IconPause /> : <IconPlay />}{label}</button>;
}
/** Lỗi tải tiếng của những đoạn có mã bắt đầu bằng `uid`. Rời trang thì tắt tiếng. */
function SongError({ uid }: { uid: string }) {
  const { bad, err } = useSong();
  useEffect(() => stopSong, []);
  return bad?.startsWith(uid) ? <p className="error small" role="alert">{err}</p> : null;
}

const word = (ch: string) => (ch === '.' ? 'trống' : +ch ? `rền ${ch} tiếng` : HIT[ch] > 0.9 ? 'mạnh' : HIT[ch] > 0.7 ? 'vừa' : 'nhẹ');
function Grid({ b }: { b: Extract<Block, { k: 'trong' }> }) {
  const id = useId(), [rows, setRows] = useState<DrumRows>(b.rows), step = useStep(id), bars = rows[0][1].length / 16;
  const change = (next: DrumRows) => { setRows(next); updateSong(gridSong(id, b, next)); };
  // Bật lại một ô đã tắt thì trả đúng tiếng gốc của bài (có thể là tiếng nhẹ, tiếng rền), ô vốn trống thì gõ vừa
  const flip = (r: number, t: number) => change(rows.map(([lane, line], i) => { const old = b.rows[r][1][t]; return i === r ? [lane, line.slice(0, t) + (line[t] !== '.' ? '.' : old !== '.' ? old : 'x') + line.slice(t + 1)] : [lane, line]; }));
  return (
    <>
      {Array.from({ length: bars }, (_, bar) => (
        <div key={bar} className={css.scroll}><div className={css.grid}>
          {rows.flatMap(([lane, line], r) => [
            <span key={lane} className={css.lane}>{LANE_NAME[lane]}</span>,
            ...Array.from({ length: 16 }, (_, k) => {
              const t = bar * 16 + k, ch = line[t], v = HIT[ch] ?? 0;
              return <button key={lane + t} type="button" className={css.cell} data-beat={Math.floor(k / 4) % 2} data-now={step === t || undefined} aria-pressed={v > 0} aria-label={`${LANE_NAME[lane]}, bước ${t + 1}, ${word(ch)}`} onClick={() => flip(r, t)}>{v > 0 && <i style={{ opacity: 0.35 + v * 0.65 }}>{+ch || ''}</i>}</button>;
            }),
          ])}
        </div></div>
      ))}
      <div className="row">
        <PlaySong song={gridSong(id, b, rows)} label="Nghe" main />
        {rows !== b.rows && <button type="button" onClick={() => change(b.rows)}>Về mẫu gốc</button>}
        <span className="small muted">{b.bpm} BPM</span>
      </div>
      <SongError uid={id} />
    </>
  );
}

function Roll({ b, label }: { b: Extract<Block, { k: 'cuon' }>; label: string }) {
  const uid = useId(), cv = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null), step = Math.max(useStep(uid + 'rieng'), useStep(uid + 'ca'));
  const { song, notes, board } = useMemo(() => {
    const s = sampleSong(b.song, b.bars), t = s.tracks.find(x => x.kind === b.kind)!, ns = notesOf(s, s.parts[0], t);
    return { song: s, notes: ns, board: boardOf(b.kind === 'drum', ns, b.bars && b.bars < 3 ? 30 : 22) };
  }, [b]);
  const part = song.parts[0];
  useEffect(() => {
    const el = cv.current!, draw = () => drawBoard(el, song, board, notes, step), ob = new ResizeObserver(draw), look = new MutationObserver(draw);
    draw(); ob.observe(el); look.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { ob.disconnect(); look.disconnect(); };
  }, [song, board, notes, step]);
  useEffect(() => { // đang nghe thì cuộn theo vạch phát
    const el = box.current; if (!el || step < 0) return;
    const x = GUT + step * board.cell; if (x < el.scrollLeft + GUT || x > el.scrollLeft + el.clientWidth - board.cell) el.scrollTo({ left: x - GUT });
  }, [step, board.cell]);
  return (
    <>
      <div ref={box} className={`${css.scroll} ${css.board}`}><canvas ref={cv} role="img" aria-label={label} style={{ width: GUT + part.bars * song.spb * board.cell, height: boardHeight(board) }} /></div>
      <div className="row">
        <PlaySong song={{ ...song, id: uid + 'rieng', tracks: song.tracks.map(t => ({ ...t, solo: t.kind === b.kind })) }} label={song.tracks.length > 1 ? 'Nghe riêng' : 'Nghe'} main />
        {song.tracks.length > 1 && <PlaySong song={{ ...song, id: uid + 'ca' }} label="Nghe cả beat" />}
        <span className="small muted">{song.bpm} BPM</span>
      </div>
      <SongError uid={uid} />
    </>
  );
}

function Clips({ b }: { b: Extract<Block, { k: 'phoi' }> }) {
  const uid = useId();
  return <><div className="row">{b.items.map((c, i) => <PlaySong key={i} song={clipSong(uid + i, c)} label={c.t} />)}</div><SongError uid={uid} /></>;
}

/** Nút nghe ở đầu mỗi dòng bảng. */
export function RowPlay({ seq, name }: { seq: Seq; name: string }) {
  return <button type="button" className={css.rowPlay} aria-label={`Nghe ${name}`} onClick={() => playSeq(seq)}><IconPlay /></button>;
}

export default function Khoi({ b }: { b: MusicBlock }) {
  const t = useT();
  const body = () => {
    switch (b.k) {
      case 'nghe': return <div className="row">{b.items.map((x, i) => <button key={i} type="button" onClick={() => playSeq(x.seq, x.gap)}><IconEar />{t(x.t)}</button>)}</div>;
      case 'dan': return <Dan from={b.from} to={b.to} hl={b.hl} />;
      case 'khuong': return b.items.map((x, i) => <Score key={i} score={x.s} label={x.t ? t(x.t) : undefined} />);
      case 'nhip': return <MeterBlock meters={b.meters} />;
      case 'doc-not': return <ReadBlock clefs={b.clefs} />;
      case 'trong': return <Grid b={b} />;
      case 'phoi': return <Clips b={b} />;
      case 'cuon': return <Roll b={b} label={b.note ? t(b.note) : 'Bảng nốt mẫu'} />;
    }
  };
  return <div className={css.box}>{body()}{b.note && <p className="small muted">{rich(t(b.note))}</p>}</div>;
}
