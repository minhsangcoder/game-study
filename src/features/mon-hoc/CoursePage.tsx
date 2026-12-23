// Trang một môn: đầu trang theo màu môn, rồi các chương và bài.
import { Link, useParams } from 'react-router-dom';
import { CourseIcon, IconBack } from '../../components/Icons';
import { findCourse, unitsOf } from '../../content';
import { useProgress } from '../../lib/progress';
import { useT } from '../../lib/text';
import css from './MonHoc.module.css';
import UnitRow from './UnitRow';

export default function CoursePage() {
  const p = useProgress(), t = useT();
  const c = findCourse(useParams().mon);
  if (!c) return <div className="page"><h1>{t(['Không có môn này', 'Subject not found'])}</h1><Link to="/mon">{t(['Xem các môn đang có', 'See all subjects'])}</Link></div>;
  const units = unitsOf(c), n = units.filter(r => p.done[r.key]?.pass).length;
  const next = units.find(r => !p.done[r.key]?.pass);
  return (
    <>
      <header className={css.head} data-tint={c.tint}>
        <div>
          <Link to="/mon" className={css.back}><IconBack />{t(['Môn học', 'Subjects'])}</Link>
          <div className={css.title}><i><CourseIcon name={c.icon} /></i><h1>{t(c.title)}</h1></div>
          <p>{t(c.short)}</p>
          <div className={css.prog}><div className="bar"><i style={{ width: `${(n / units.length) * 100}%` }} /></div><b className="small">{n}/{units.length} {t(['bài', 'lessons'])}</b></div>
          {c.viOnly && p.lang === 'en' && <p className="small">This subject is available in Vietnamese only.</p>}
        </div>
      </header>
      <div className="page">
        {c.chapters.map(ch => (
          <section key={t(ch.title)} className="stack" data-tint={ch.tint}>
            <h2>{t(ch.title)}</h2>
            <ol className={css.units}>
              {units.filter(r => r.chapter === ch).map(r => <UnitRow key={r.key} r={r} next={r === next} />)}
            </ol>
          </section>
        ))}
      </div>
    </>
  );
}
