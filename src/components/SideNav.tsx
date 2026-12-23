// Menu bên trái trên máy tính: các mục chính và lối tắt vào từng môn.
import { Link, useLocation } from 'react-router-dom';
import { COURSES } from '../content';
import { useT } from '../lib/text';
import { APP_NAME, isActive, SECTIONS } from '../sections';
import { CourseIcon } from './Icons';
import Mascot from './Mascot';
import css from './Nav.module.css';

export default function SideNav() {
  const { pathname } = useLocation();
  const t = useT();
  return (
    <aside className={css.side}>
      <Link to="/" className={css.brand}><Mascot size={34} />{APP_NAME}</Link>
      <nav className={css.nav} aria-label={t(['Menu chính', 'Main menu'])}>
        {SECTIONS.map(s => <Link key={s.path} to={s.path} aria-current={isActive(s, pathname) ? 'page' : undefined}>{s.icon}{t(s.label)}</Link>)}
        <p>{t(['Môn đang có', 'Subjects'])}</p>
        {COURSES.map(c => <Link key={c.id} to={`/mon/${c.id}`} data-tint={c.tint} className={css.course}><i><CourseIcon name={c.icon} /></i>{t(c.title)}</Link>)}
      </nav>
    </aside>
  );
}
