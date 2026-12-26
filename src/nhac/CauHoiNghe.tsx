// Phần nghe nhìn của một câu hỏi nhạc: nút nghe, khuông nhạc, và bàn phím khi câu hỏi bắt bấm phím đàn.
import type { Exercise } from '../content/types';
import { playSeq } from './am-thanh';
import { IconEar } from '../components/Icons';
import Dan, { type Mark } from './Dan';
import Score from './khuong/Score';

export default function CauHoiNghe({ ex, picked, result, onPick }: { ex: Extract<Exercise, { t: 'mc' | 'dan' }>; picked?: number; result: 'ok' | 'bad' | null; onPick: (m: number) => void }) {
  const marks: Record<number, Mark> = {};
  if (ex.t === 'dan') {
    if (picked !== undefined) marks[picked] = result === 'bad' ? 'sai' : result === 'ok' ? 'dung' : 'chon';
    if (result === 'bad') for (let m = ex.from; m <= ex.to; m++) if (ex.a.includes(m % 12)) marks[m] = 'dung';
  }
  return (
    <div className="stack">
      {ex.play && <div><button type="button" onClick={() => playSeq(ex.play!, ex.gap)}><IconEar />Nghe</button></div>}
      {ex.score && <Score key={ex.score.v} score={ex.score} mute={!result} />}
      {ex.t === 'dan' && <Dan from={ex.from} to={ex.to} marks={marks} names={!!result} onPress={onPick} />}
    </div>
  );
}
