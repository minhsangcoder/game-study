// Thanh dưới đáy trên điện thoại.
import { Link, useLocation } from 'react-router-dom';
import { useT } from '../lib/text';
import { isActive, SECTIONS } from '../sections';
import css from './Nav.module.css';

export default function MobileNav() {
  const { pathname } = useLocation();
  const t = useT();
  return (
    <nav className={css.tabs} aria-label={t(['Menu chính', 'Main menu'])}>
      {SECTIONS.map(s => <Link key={s.path} to={s.path} aria-current={isActive(s, pathname) ? 'page' : undefined}>{s.icon}<span>{t(s.label)}</span></Link>)}
    </nav>
  );
}
