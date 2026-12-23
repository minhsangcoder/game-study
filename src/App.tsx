// Khung web: menu trái (máy tính) hoặc thanh dưới đáy (điện thoại) + vùng nội dung. Danh sách mục ở sections.tsx.
import { Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import MobileNav from './components/MobileNav';
import SideNav from './components/SideNav';
import { useProgress } from './lib/progress';
import { useT } from './lib/text';
import { SECTIONS } from './sections';

const ROUTES = SECTIONS.flatMap(s => [[s.path, s.page] as const, ...(s.sub ?? [])]);

export default function App() {
  const { pathname } = useLocation();
  const { lang } = useProgress();
  const t = useT();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const Home = SECTIONS[0].page;
  return (
    <div className="app">
      <SideNav />
      <main className="main">
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<p className="page muted">{t(['Đang tải…', 'Loading…'])}</p>}>
            <Routes>
              {ROUTES.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <MobileNav />
    </div>
  );
}
