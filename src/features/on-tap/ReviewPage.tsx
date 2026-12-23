// Ôn tập: 10 câu từ các bài đã học, ưu tiên câu hay sai. Chọn một môn hoặc tất cả.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Mascot from '../../components/Mascot';
import { ALL_UNITS, COURSES } from '../../content';
import { saveQuiz, useProgress } from '../../lib/progress';
import { reviewQuestions, type Question } from '../../lib/quiz';
import { useT } from '../../lib/text';
import QuizRunner from '../bai-tap/QuizRunner';
import ResultView from '../bai-tap/ResultView';

export default function ReviewPage() {
  const p = useProgress(), t = useT();
  const [course, setCourse] = useState('');
  const [quiz, setQuiz] = useState<Question[] | null>(null);
  const [res, setRes] = useState<{ xp: number; acc: number; missed: number; lit: boolean } | null>(null);
  const [error, setError] = useState(false);

  const studied = ALL_UNITS.filter(r => p.done[r.key]?.notes || p.done[r.key]?.pass);
  const pool = studied.filter(r => !course || r.course.id === course);
  const keys = new Set(pool.map(r => r.key));
  const wrong = Object.keys(p.wrong).filter(id => keys.has(id.slice(0, id.lastIndexOf('#')))).length;
  const courses = COURSES.filter(c => studied.some(r => r.course === c));

  async function start() {
    setError(false);
    try { const list = await reviewQuestions(pool, p.wrong); setRes(null); setQuiz(list); } catch { setError(true); }
  }
  if (res) return (
    <ResultView {...res}>
      <button onClick={() => setRes(null)}>{t(['Xong', 'Done'])}</button>
      <button className="btn-primary" onClick={start}>{t(['Ôn lượt nữa', 'Another round'])}</button>
    </ResultView>
  );
  if (quiz) return <QuizRunner questions={quiz} exit="/" onDone={x => { setRes({ ...saveQuiz(null, x), missed: x.missed.length }); setQuiz(null); window.scrollTo(0, 0); }} />;

  return (
    <div className="page">
      <h1>{t(['Ôn tập', 'Review'])}</h1>
      {!studied.length ? (
        <div className="card row"><Mascot /><div className="stack"><p>{t(['Học xong bài đầu tiên thì câu hỏi ôn sẽ hiện ở đây.', 'Finish your first lesson and review questions will appear here.'])}</p><div><Link className="btn btn-primary" to="/mon">{t(['Chọn bài để học', 'Pick a lesson'])}</Link></div></div></div>
      ) : (
        <>
          {courses.length > 1 && <div className="seg"><button aria-pressed={!course} onClick={() => setCourse('')}>{t(['Tất cả môn', 'All subjects'])}</button>{courses.map(c => <button key={c.id} aria-pressed={course === c.id} onClick={() => setCourse(c.id)}>{t(c.title)}</button>)}</div>}
          <div className="card tint stack" data-tint={wrong ? 'yellow' : 'mint'}>
            <h2>{wrong ? t([`${wrong} câu hay sai cần ôn`, `${wrong} missed questions to review`]) : t(['Không còn câu nào hay sai', 'No missed questions left'])}</h2>
            <p>{t([`Mỗi lượt tối đa 10 câu lấy từ ${pool.length} bài bạn đã học, câu hay sai lên trước. Làm đúng ở 2 lượt thì câu đó được gỡ khỏi danh sách.`, `Up to 10 questions per round from ${pool.length} lessons you studied, missed ones first. Get one right in 2 rounds to clear it.`])}</p>
            <div><button className="btn-primary" onClick={start}>{t(['Bắt đầu ôn', 'Start review'])}</button></div>
          </div>
          {error && <p className="error">{t(['Chưa tải được câu hỏi. Kiểm tra mạng rồi thử lại.', 'Could not load questions. Check your connection.'])}</p>}
        </>
      )}
    </div>
  );
}
