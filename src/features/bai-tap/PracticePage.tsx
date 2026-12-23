// Bài tập của một bài học.
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { IconNext } from '../../components/Icons';
import { findUnit, unitsOf } from '../../content';
import { saveQuiz } from '../../lib/progress';
import { unitQuestions } from '../../lib/quiz';
import { useT } from '../../lib/text';
import { useUnit } from '../../lib/useUnit';
import QuizRunner from './QuizRunner';
import ResultView from './ResultView';

export default function PracticePage() {
  const { mon, bai } = useParams();
  const r = findUnit(mon, bai);
  const { unit, failed } = useUnit(r);
  const t = useT();
  const [round, setRound] = useState(0);
  const [res, setRes] = useState<{ xp: number; acc: number; missed: number; lit: boolean } | null>(null);
  // round đổi thì xáo lại đáp án cho lượt làm mới
  const questions = useMemo(() => (r && unit ? { round, list: unitQuestions(r.key, unit.ex) } : null), [r, unit, round]);

  if (!r) return <div className="page"><h1>{t(['Không có bài này', 'Lesson not found'])}</h1><Link to="/mon">{t(['Xem các môn đang có', 'See all subjects'])}</Link></div>;
  if (failed) return <p className="page error">{t(['Chưa tải được bài này. Kiểm tra mạng rồi mở lại.', 'Could not load this lesson. Check your connection and try again.'])}</p>;
  if (!questions) return <p className="page muted">{t(['Đang tải…', 'Loading…'])}</p>;
  const lesson = `/mon/${r.course.id}/${r.unit.id}`, following = unitsOf(r.course)[r.index + 1];
  if (res) return (
    <ResultView {...res}>
      <button onClick={() => { setRes(null); setRound(round + 1); }}>{t(['Làm lại', 'Try again'])}</button>
      <Link className="btn" to={`/mon/${r.course.id}`}>{t(['Về môn học', 'Back to subject'])}</Link>
      {following && <Link className="btn btn-primary" to={`/mon/${r.course.id}/${following.unit.id}`}>{t(['Bài sau', 'Next lesson'])}<IconNext /></Link>}
    </ResultView>
  );
  return <QuizRunner key={round} questions={questions.list} exit={lesson} onDone={x => { setRes({ ...saveQuiz(r.key, x), missed: x.missed.length }); window.scrollTo(0, 0); }} />;
}
