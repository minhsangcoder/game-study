// Danh sách môn và ô tìm bài trong mọi môn (gõ không dấu cũng được).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CourseIcon, IconNext } from '../../components/Icons';
import { ALL_UNITS, COURSES, findByKey, unitsOf } from '../../content';
import { PATHWAY } from '../../content/lo-trinh';
import type { Text } from '../../content/types';
import { useProgress } from '../../lib/progress';
import { plain, useT } from '../../lib/text';
import css from './MonHoc.module.css';
import UnitRow from './UnitRow';

const both = (x: Text) => (typeof x === 'string' ? x : x.join(' '));

export default function SubjectsPage() {
  const p = useProgress(), t = useT();
  const [q, setQ] = useState('');
  const words = plain(q).split(/\s+/).filter(Boolean);
  const found = words.length ? ALL_UNITS.filter(r => { const s = plain([r.unit.title, r.unit.sub, r.chapter.title, r.course.title].map(both).join(' ')); return words.every(w => s.includes(w)); }) : [];
  return (
    <div className="page">
      <h1>{t(['Môn học', 'Subjects'])}</h1>
      <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={t(['Tìm bài, ví dụ: can bang', 'Find a lesson, e.g. balance'])} aria-label={t(['Tìm bài', 'Find a lesson'])} />
      {words.length > 0 ? (
        <ol className={css.units}>
          {found.map(r => <UnitRow key={r.key} r={r} showCourse />)}
          {!found.length && <li className="muted">{t(['Không có bài nào khớp. Thử từ ngắn hơn.', 'No lesson matches. Try a shorter word.'])}</li>}
        </ol>
      ) : (
        <div className="stack">
          {COURSES.map(c => {
            const units = unitsOf(c), n = units.filter(r => p.done[r.key]?.pass).length;
            return (
              <Link key={c.id} to={`/mon/${c.id}`} className={`card ${css.subject}`} data-tint={c.tint}>
                <i><CourseIcon name={c.icon} /></i>
                <div><h2>{t(c.title)}</h2><p className="small muted">{t(c.short)}</p><p className="small"><b>{t([`Xong ${n}/${units.length} bài`, `${n}/${units.length} lessons done`])}</b></p></div>
                <IconNext />
              </Link>
            );
          })}
          <section className="stack">
            <h2>{t(['Lộ trình 8 tuần', '8-week pathway'])}</h2>
            <p className="muted small">{t(['Gợi ý thứ tự học qua các môn, 3 buổi mỗi tuần. Học Game Design song song, mỗi tuần một, hai bài.', 'A suggested order across subjects, 3 sessions a week. Take Game Design alongside, one or two lessons a week.'])}</p>
            {PATHWAY.map((s, i) => {
              const refs = s.keys.flatMap(k => findByKey(k) ?? []), n = refs.filter(r => p.done[r.key]?.pass).length;
              return (
                <details key={i} className={`card ${css.step}`}>
                  <summary><h3>{t(s.t)}</h3><span className="tag">{n}/{refs.length}</span></summary>
                  <ol className={css.units}>{refs.map(r => <UnitRow key={r.key} r={r} showCourse />)}</ol>
                </details>
              );
            })}
          </section>
        </div>
      )}
    </div>
  );
}
