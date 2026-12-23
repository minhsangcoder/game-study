// Thanh dưới đáy trên điện thoại. Mục có `more` gom vào nút Thêm.
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useT } from '../lib/text';
import { isActive, SECTIONS } from '../sections';
import { IconMore } from './Icons';
import css from './Nav.module.css';

const MAIN = SECTIONS.filter(s => !s.more), MORE = SECTIONS.filter(s => s.more);

export default function MobileNav() {
  const { pathname } = useLocation();
  const t = useT();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open]);
  const inMore = MORE.some(s => isActive(s, pathname));
  return (
    <>
      {open && <div className={css.shade} onClick={() => setOpen(false)} />}
      <nav className={css.tabs} aria-label={t(['Menu chính', 'Main menu'])}>
        {MAIN.map(s => <Link key={s.path} to={s.path} onClick={() => setOpen(false)} aria-current={isActive(s, pathname) ? 'page' : undefined}>{s.icon}<span>{t(s.label)}</span></Link>)}
        <button aria-expanded={open} aria-controls="menu-them" className={inMore ? css.here : undefined} onClick={() => setOpen(!open)}><IconMore /><span>{t(['Thêm', 'More'])}</span></button>
        {open && <div id="menu-them" className={css.more}>{MORE.map(s => <Link key={s.path} to={s.path} onClick={() => setOpen(false)} aria-current={isActive(s, pathname) ? 'page' : undefined}>{s.icon}{t(s.label)}</Link>)}</div>}
      </nav>
    </>
  );
}
