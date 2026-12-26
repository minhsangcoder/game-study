// Chạy một bộ câu hỏi toàn màn hình: câu sai quay lại ở cuối, xong thì gọi onDone.
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import DocBlock from '../../components/DocBlock';
import { IconClose } from '../../components/Icons';
import Mascot from '../../components/Mascot';
import type { QuizResult } from '../../lib/progress';
import { toQuestion, type Question } from '../../lib/quiz';
import { rich, useT } from '../../lib/text';
import css from './BaiTap.module.css';

const SoundPart = lazy(() => import('../../nhac/CauHoiNghe'));   // chỉ câu hỏi nhạc mới tải phần âm thanh

const KIND = { mc: ['Chọn đáp án đúng', 'Choose the right answer'], dan: ['Bấm phím đàn', 'Tap a piano key'], fill: ['Điền vào chỗ trống', 'Fill in the blank'], order: ['Chạm theo đúng thứ tự', 'Tap in the right order'] } as const;

const NOTES = ['Đô', 'Đô thăng', 'Rê', 'Rê thăng', 'Mi', 'Fa', 'Fa thăng', 'Sol', 'Sol thăng', 'La', 'La thăng', 'Si'];

export default function QuizRunner({ questions, exit, onDone }: { questions: Question[]; exit: string; onDone: (r: QuizResult) => void }) {
  const t = useT();
  const [queue, setQueue] = useState(questions);
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);      // một đáp án, hoặc thứ tự đã chạm
  const [result, setResult] = useState<'ok' | 'bad' | null>(null);
  const [missed, setMissed] = useState<string[]>([]);      // câu từng sai trong lượt này
  const [solved, setSolved] = useState(0);
  const go = useRef<HTMLButtonElement>(null);

  const q = queue[pos], ex = q.ex, order = ex.t === 'order';
  const options = ex.t === 'order' ? ex.items : ex.t === 'dan' ? [] : ex.o;
  const code = ex.t === 'fill' && /\.js$/.test(ex.doc.n);   // điền code thì lựa chọn hiện bằng chữ code
  const ready = order ? picked.length === options.length : picked.length === 1;

  function pick(i: number) {
    if (result) return;
    if (!order) setPicked([i]);
    else setPicked(picked.includes(i) ? picked.filter(x => x !== i) : [...picked, i]);
  }
  function check() {
    const ok = ex.t === 'order' ? picked.every((v, i) => v === i) : ex.t === 'dan' ? ex.a.includes(picked[0] % 12) : picked[0] === ex.a;
    setResult(ok ? 'ok' : 'bad');
    if (ok) setSolved(solved + 1);
    else {
      if (!missed.includes(q.id)) setMissed([...missed, q.id]);
      setQueue([...queue, toQuestion(q.id, ex)]);
    }
  }
  function next() {
    if (pos + 1 < queue.length) { setPos(pos + 1); setPicked([]); setResult(null); window.scrollTo(0, 0); }
    else onDone({ total: questions.length, missed, right: questions.map(x => x.id).filter(id => !missed.includes(id)) });
  }
  const act = () => { if (result) next(); else if (ready) check(); };

  // Phím 1-9 chọn đáp án, Enter để kiểm tra hoặc sang câu.
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const i = Number(e.key) - 1;
      if (i >= 0 && i < q.order.length) { e.preventDefault(); pick(q.order[i]); }
      else if (e.key === 'Enter' && !(e.target as Element).closest('a')) { e.preventDefault(); act(); }
    };
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  });
  useEffect(() => { if (result) go.current?.focus({ preventScroll: true }); }, [result]);

  const answer = ex.t === 'order' ? ex.items.map(t).join(' → ') : ex.t === 'dan' ? ex.a.map(x => NOTES[x]).join(' / ') : t(ex.o[ex.a]);
  return (
    <div className={css.quiz} data-fullscreen>
      <div className={css.top}>
        <Link to={exit} className="btn btn-icon" aria-label={t(['Thoát', 'Exit'])}><IconClose /></Link>
        <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={solved} aria-label={t(['Tiến độ', 'Progress'])}><i style={{ width: `${(solved / questions.length) * 100}%` }} /></div>
        <b className="small">{solved}/{questions.length}</b>
      </div>
      <div key={pos} className={css.question}>
        <span className="tag" data-tint="sky">{t(KIND[ex.t])}</span>
        <div className={css.ask}><Mascot size={60} mood={result === 'bad' ? 'sad' : result === 'ok' ? 'wow' : 'happy'} /><h1>{rich(t(ex.q))}</h1></div>
        {ex.t === 'mc' && ex.doc && <DocBlock doc={ex.doc} />}
        {ex.t === 'fill' && <DocBlock doc={ex.doc} fill={picked.length ? t(ex.o[picked[0]]) : undefined} />}
        {(ex.t === 'dan' || (ex.t === 'mc' && (ex.play || ex.score))) && <Suspense fallback={<p className="muted">{t(['Đang tải…', 'Loading…'])}</p>}><SoundPart ex={ex} picked={picked[0]} result={result} onPick={m => pick(m)} /></Suspense>}
        <div className={css.options}>
          {q.order.map((i, n) => {
            const at = picked.indexOf(i);
            const good = result && ex.t !== 'order' && ex.t !== 'dan' && i === ex.a;
            const cls = good ? css.right : at >= 0 ? (result === 'bad' ? css.wrong : css.sel) : '';
            return <button key={i} className={cls} aria-pressed={at >= 0} disabled={!!result} onClick={() => pick(i)}><kbd>{order ? (at >= 0 ? at + 1 : '') : n + 1}</kbd><span>{code ? <code>{t(options[i])}</code> : rich(t(options[i]))}</span></button>;
          })}
        </div>
      </div>
      <div className={`${css.foot} ${result ? css[result] : ''}`}>
        <div>
          <div role="status">{result && <><b>{result === 'ok' ? t(['Chính xác!', 'Correct!']) : t(['Chưa đúng', 'Not quite'])}</b><p>{result === 'bad' && <><strong>{t(['Đáp án', 'Answer'])}: {answer}.</strong> </>}{rich(t(ex.e))}</p></>}</div>
          <button ref={go} className="btn-primary" disabled={!result && !ready} onClick={act}>{result ? t(['Tiếp tục', 'Continue']) : t(['Kiểm tra', 'Check'])}</button>
        </div>
      </div>
    </div>
  );
}
