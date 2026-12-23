// Một dòng bài học: vòng tiến độ (đọc xong nửa vòng, làm bài xong đủ vòng), tên và tình trạng.
import { Link } from 'react-router-dom';
import { IconCheck } from '../../components/Icons';
import Ring from '../../components/Ring';
import type { UnitRef } from '../../content';
import { useProgress } from '../../lib/progress';
import { useT } from '../../lib/text';
import css from './MonHoc.module.css';

export default function UnitRow({ r, showCourse, next }: { r: UnitRef; showCourse?: boolean; next?: boolean }) {
  const t = useT();
  const d = useProgress().done[r.key] ?? {};
  const status = d.pass ? t([`Đúng ${d.best}%`, `${d.best}% correct`]) : d.notes ? t(['Đã đọc', 'Read']) : '';
  return (
    <li data-tint={r.chapter.tint}>
      <Link to={`/mon/${r.course.id}/${r.unit.id}`} className={`${css.unit} ${next ? css.isNext : ''}`}>
        <Ring value={d.pass ? 1 : d.notes ? 0.5 : 0}>{d.pass ? <IconCheck /> : r.index + 1}</Ring>
        <span className={css.name}>
          {showCourse && <small>{t(r.course.title)}</small>}
          <b>{t(r.unit.title)}</b><span className="small muted">{t(r.unit.sub)}</span>
        </span>
        {status ? <span className="tag">{status}</span> : next && <span className={css.go}>{t(['Học bài này', 'Up next'])}</span>}
      </Link>
    </li>
  );
}
