// Khối "tài liệu mẫu" trong bài giảng: xem bài mẫu đầy đủ, tải về, và mở công cụ format ngay tại chỗ.
import { lazy, Suspense, useState } from 'react';
import { IconFile } from '../../components/Icons';
import { useT } from '../../lib/text';
import { findTemplate } from '../../tool/mau';
import css from './CongCu.module.css';
import DocView from './DocView';
import Exports from './Exports';
import { NO_INFO, sampleBodies, useMakeDoc } from './useOutDoc';

const Formatter = lazy(() => import('./Formatter'));

export default function SampleBlock({ id }: { id: string }) {
  const t = useT(), make = useMakeDoc(), tpl = findTemplate(id);
  const [tool, setTool] = useState(false);
  if (!tpl) return null;
  const doc = make(tpl, { ...NO_INFO, title: tpl.title }, sampleBodies(tpl));
  return (
    <section className={`card ${css.sample}`}>
      <div>
        <span className="tag" data-tint="lavender">{t(['Tài liệu mẫu', 'Sample document'])}</span>
        <h3>{t(tpl.name)}: {tpl.title}</h3>
        <p className="small muted">{t(tpl.use)} {t(['', 'The sample text is in Vietnamese.'])}</p>
      </div>
      <details><summary>{t([`Đọc bài mẫu đủ ${tpl.parts.length} mục`, `Read the full ${tpl.parts.length}-section sample`])}</summary><DocView doc={doc} /></details>
      <Exports doc={doc} compact />
      {tool
        ? <Suspense fallback={<p className="muted">{t(['Đang tải…', 'Loading…'])}</p>}><Formatter tpl={tpl} /></Suspense>
        : <button className="btn-primary" onClick={() => setTool(true)}><IconFile />{t(['Đưa file của bạn vào mẫu này', 'Put your own file into this template'])}</button>}
    </section>
  );
}
