// Trang bài giảng: tên bài, mục lục, các khối nội dung, thẻ ghi nhớ, nguồn, rồi nút sang bài tập.
import { useEffect, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import DocBlock from '../../components/DocBlock';
import { IconBack, IconNext, IconPencil } from '../../components/Icons';
import Mascot from '../../components/Mascot';
import { findUnit, unitsOf } from '../../content';
import type { Unit } from '../../content/types';
import { markRead, setLast, useProgress } from '../../lib/progress';
import { rich, useT, type Tr } from '../../lib/text';
import { useUnit } from '../../lib/useUnit';
import Blocks from './Blocks';
import css from './BaiHoc.module.css';

/** Ước lượng phút đọc: khoảng 200 từ mỗi phút, mỗi ô thử nghiệm thêm 2 phút. */
function minutes(u: Unit, t: Tr) {
  let words = 0, labs = 0;
  const walk = (v: unknown): void => {
    if (typeof v === 'string') words += v.split(/\s+/).length;
    else if (Array.isArray(v)) { if (v.length === 2 && v.every(x => typeof x === 'string')) walk(t(v as unknown as [string, string])); else v.forEach(walk); }
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(u.lecture); walk(u.notes);
  for (const b of u.lecture) if (b.k === 'lab') labs++;
  return Math.max(1, Math.round(words / 200) + labs * 2);
}

export default function LessonPage() {
  const { mon, bai } = useParams();
  const r = findUnit(mon, bai);
  const { unit, failed } = useUnit(r);
  const t = useT(), go = useNavigate(), bar = useRef<HTMLElement>(null);
  const d = useProgress().done[r?.key ?? ''];
  useEffect(() => { if (r) setLast(r.key); }, [r]);
  // Thanh mảnh trên cùng cho biết đã đọc tới đâu.
  useEffect(() => {
    const f = () => { const max = document.documentElement.scrollHeight - innerHeight; if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; };
    f(); addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, [unit]);

  if (!r) return <div className="page"><h1>{t(['Không có bài này', 'Lesson not found'])}</h1><Link to="/mon">{t(['Xem các môn đang có', 'See all subjects'])}</Link></div>;
  const heads = unit?.lecture.flatMap((b, i) => (b.k === 'h' ? [{ i, t: t(b.t) }] : [])) ?? [];
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const practice = `/mon/${r.course.id}/${r.unit.id}/bai-tap`;
  const following = unitsOf(r.course)[r.index + 1];

  return (
    <article data-tint={r.chapter.tint}>
      <div className={css.read} aria-hidden="true"><i ref={bar} /></div>
      <header className={css.head}>
        <div>
          <Link to={`/mon/${r.course.id}`} className={css.back}><IconBack />{t(r.course.title)}</Link>
          <p className="small">{t(r.chapter.title)} · {t(['Bài', 'Lesson'])} {r.index + 1}{unit && ` · ${t(['khoảng', 'about'])} ${minutes(unit, t)} ${t(['phút', 'min'])}`}</p>
          <h1>{t(r.unit.title)}</h1>
          <p>{t(r.unit.sub)}</p>
        </div>
      </header>
      {failed && <p className="page error">{t(['Chưa tải được bài này. Kiểm tra mạng rồi mở lại.', 'Could not load this lesson. Check your connection and try again.'])}</p>}
      {unit && (
        <div className={`page ${css.body}`}>
          <div className={css.intro}><Mascot size={56} /><p>{rich(t(unit.intro))}</p></div>
          <nav className={css.toc} aria-label={t(['Trong bài này', 'In this lesson'])}>
            {heads.map(h => <button key={h.i} onClick={() => jump(`p${h.i}`)}>{h.t}</button>)}
            <button onClick={() => jump('ghi-nho')}>{t(['Thẻ ghi nhớ', 'Key cards'])}</button>
          </nav>
          <Blocks blocks={unit.lecture} />
          <section className="stack" id="ghi-nho">
            <h2>{t(['Thẻ ghi nhớ', 'Key cards'])}</h2>
            <p className="muted small">{t(['Bấm vào thẻ và thử tự nhắc lại trước khi mở.', 'Try to recall each card before opening it.'])}</p>
            {unit.notes.map((n, i) => (
              <details key={i} className={`card ${css.note}`}>
                <summary><h3>{t(n.h)}</h3><span className="tag">{t(n.tag)}</span></summary>
                <div className="stack"><p>{rich(t(n.p))}</p>{n.ex && <DocBlock doc={n.ex} />}{n.tip && <p className={css.tip}>{rich(t(n.tip))}</p>}</div>
              </details>
            ))}
          </section>
          <p className="small muted">{t(['Nguồn', 'Sources'])}: {unit.src.map((k, i) => { const s = r.course.sources[k]; return <span key={k}>{i > 0 && ' · '}{s?.u ? <a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a> : s?.t}</span>; })}</p>
          <div className={`card tint ${css.end}`}>
            <h2>{d?.pass ? t([`Bạn từng đúng ${d.best}% bài tập này`, `Your best here is ${d.best}%`]) : t(['Đọc xong rồi, thử sức nhé!', 'Done reading? Test yourself!'])}</h2>
            <div className="row">
              <button className="btn-primary" onClick={() => { markRead(r.key); void go(practice); }}><IconPencil />{t([`Làm ${unit.ex.length} câu bài tập`, `Do ${unit.ex.length} questions`])}</button>
              {d?.pass && following && <Link className="btn" to={`/mon/${r.course.id}/${following.unit.id}`}>{t(['Bài sau', 'Next lesson'])}<IconNext /></Link>}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
