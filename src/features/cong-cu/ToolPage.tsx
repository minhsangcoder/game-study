// Trang Công cụ: chọn mẫu tài liệu, xem bài mẫu, đưa nội dung của mình vào và xuất ra Word, PDF, Markdown.
import { Link, useNavigate, useParams } from 'react-router-dom';
import { IconBack, IconBook, IconFile, IconNext } from '../../components/Icons';
import { useT } from '../../lib/text';
import { findTemplate, TEMPLATES } from '../../tool/mau';
import css from './CongCu.module.css';
import DocView from './DocView';
import Exports from './Exports';
import Formatter from './Formatter';
import { NO_INFO, sampleBodies, useMakeDoc } from './useOutDoc';

export default function ToolPage() {
  const t = useT(), go = useNavigate(), make = useMakeDoc(), { mau } = useParams(), tpl = findTemplate(mau);
  if (!tpl) return (
    <div className="page">
      <header className="stack"><h1>{t(['Đưa tài liệu vào đúng mẫu', 'Put your document into a template'])}</h1><p>{t(['Chọn mẫu, tải file lên. Công cụ đọc nội dung, xếp vào từng mục, chỉ ra mục còn thiếu rồi xuất ra Word, PDF hoặc Markdown.', 'Pick a template and add your file. The tool sorts it into sections, shows what is missing, and exports to Word, PDF or Markdown.'])}</p></header>
      <ul className={css.list}>{TEMPLATES.map(x => <li key={x.id}><Link className="card" to={`/cong-cu/${x.id}`}><IconFile /><span><b>{t(x.name)}</b><span className="small muted">{t(x.use)}</span></span><IconNext /></Link></li>)}</ul>
    </div>
  );
  return (
    <div className="page">
      <header className="stack">
        <Link to="/cong-cu" className={css.back}><IconBack />{t(['Tất cả mẫu', 'All templates'])}</Link>
        <h1>{t(tpl.name)}</h1><p>{t(tpl.use)}</p>
        <div className="row"><Link className="btn" to={`/mon/${tpl.lesson}`}><IconBook />{t(['Học bài về tài liệu này', 'Open the lesson on this'])}</Link></div>
      </header>
      <details className={`card ${css.sample}`}><summary>{t(['Xem bài mẫu', 'See the sample'])}: {tpl.title}</summary><DocView doc={make(tpl, { ...NO_INFO, title: tpl.title }, sampleBodies(tpl))} /></details>
      <details className={`card ${css.sample}`}><summary>{t(['Tải khung trống có gợi ý', 'Get the blank template with hints'])}</summary><Exports compact doc={make(tpl, NO_INFO, [])} /></details>
      <Formatter key={tpl.id} tpl={tpl} onSwitch={id => void go(`/cong-cu/${id}`)} />
    </div>
  );
}
