// Trang bài giảng: tên bài, mục lục, các khối nội dung, thẻ ghi nhớ, nguồn, rồi nút sang bài tập.
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import DocBlock from '../../components/DocBlock';
import { IconBack, IconNext, IconPencil } from '../../components/Icons';
import Mascot from '../../components/Mascot';
import { findUnit, unitsOf } from '../../content';
import type { Block, Course, Unit } from '../../content/types';
import { markRead, setLast, useProgress } from '../../lib/progress';
import { rich, useT, type Tr } from '../../lib/text';
import { useUnit } from '../../lib/useUnit';
import Blocks from './Blocks';
import css from './BaiHoc.module.css';

/** Ước lượng phút đọc: khoảng 200 từ mỗi phút, mỗi ô thử nghiệm thêm 2 phút. */
function minutes(u: Unit, lecture: Block[], t: Tr) {
  let words = 0, labs = 0;
  const walk = (v: unknown): void => {
    if (typeof v === 'string') words += v.split(/\s+/).length;
    else if (Array.isArray(v)) { if (v.length === 2 && v.every(x => typeof x === 'string')) walk(t(v as unknown as [string, string])); else v.forEach(walk); }
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(lecture); walk(u.notes); walk(u.tu?.map(x => x.n) ?? []); walk(u.hoiDap?.map(x => x.q) ?? []);
  for (const b of lecture) if (b.k === 'lab' || b.k === 'chay') labs++;
  return Math.max(1, Math.round(words / 200) + labs * 2);
}

const LEVEL = 'gdlearn-muc';   // mức học chọn lần trước, chỉ nhớ trên máy này
/** Bài giảng theo mức học: bỏ hoặc trải phẳng các khối “them”. */
const atLevel = (u: Unit, full: boolean) => u.lecture.flatMap(b => (b.k !== 'them' ? [b] : full ? b.b : []));

/** Danh sách nguồn, có đường dẫn thì bấm được. */
function Sources({ course, keys }: { course: Course; keys: string[] }) {
  return keys.map((k, i) => { const s = course.sources[k]; return <span key={k}>{i > 0 && ' · '}{s?.u ? <a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a> : s?.t}</span>; });
}

export default function LessonPage() {
  const { mon, bai } = useParams();
  const r = findUnit(mon, bai);
  const { unit, failed } = useUnit(r);
  const t = useT(), go = useNavigate(), bar = useRef<HTMLElement>(null);
  const d = useProgress().done[r?.key ?? ''];
  const [full, setFull] = useState(() => { try { return localStorage.getItem(LEVEL) === 'tat-ca'; } catch { return false; } });
  const choose = (v: boolean) => { setFull(v); try { localStorage.setItem(LEVEL, v ? 'tat-ca' : 'can-thiet'); } catch { /* không lưu được thì chỉ nhớ trong lượt này */ } };
  useEffect(() => { if (r) setLast(r.key); }, [r]);
  // Thanh mảnh trên cùng cho biết đã đọc tới đâu.
  useEffect(() => {
    const f = () => { const max = document.documentElement.scrollHeight - innerHeight; if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; };
    f(); addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, [unit]);

  if (!r) return <div className="page"><h1>{t(['Không có bài này', 'Lesson not found'])}</h1><Link to="/mon">{t(['Xem các môn đang có', 'See all subjects'])}</Link></div>;
  const lecture = unit ? atLevel(unit, full) : [], hasMore = !!unit?.lecture.some(b => b.k === 'them');
  const heads = lecture.flatMap((b, i) => (b.k === 'h' ? [{ i, t: t(b.t) }] : []));
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const practice = `/mon/${r.course.id}/${r.unit.id}/bai-tap`;
  const following = unitsOf(r.course)[r.index + 1];

  return (
    <article data-tint={r.chapter.tint}>
      <div className={css.read} aria-hidden="true"><i ref={bar} /></div>
      <header className={css.head}>
        <div>
          <Link to={`/mon/${r.course.id}`} className={css.back}><IconBack />{t(r.course.title)}</Link>
          <p className="small">{t(r.chapter.title)} · {t(['Bài', 'Lesson'])} {r.index + 1}{unit && ` · ${t(['khoảng', 'about'])} ${minutes(unit, lecture, t)} ${t(['phút', 'min'])}`}</p>
          <h1>{t(r.unit.title)}</h1>
          <p>{t(r.unit.sub)}</p>
        </div>
      </header>
      {failed && <p className="page error">{t(['Chưa tải được bài này. Kiểm tra mạng rồi mở lại.', 'Could not load this lesson. Check your connection and try again.'])}</p>}
      {unit && (
        <div className={`page ${css.body}`}>
          <div className={css.intro}><Mascot size={56} /><p>{rich(t(unit.intro))}</p></div>
          {hasMore && (
            <div className={css.level} role="group" aria-label={t(['Chọn mức học', 'Choose depth'])}>
              {([[false, t(['Cần thiết', 'Essentials']), t(['Đủ để hiểu và làm bài tập', 'Enough to understand and practise'])], [true, t(['Tất cả kiến thức', 'Everything']), t(['Đào sâu, kèm tóm tắt cần nhớ', 'In depth, with a must-remember summary'])]] as const).map(([v, name, note]) => (
                <button key={name} aria-pressed={full === v} onClick={() => choose(v)}><b>{name}</b><span>{note}</span><span>{t([`${minutes(unit, atLevel(unit, v), t)} phút`, `${minutes(unit, atLevel(unit, v), t)} min`])}</span></button>
              ))}
            </div>
          )}
          <nav className={css.toc} aria-label={t(['Trong bài này', 'In this lesson'])}>
            {unit.tu && <button onClick={() => jump('thuat-ngu')}>{t(['Thuật ngữ', 'Terms'])}</button>}
            {heads.map(h => <button key={h.i} onClick={() => jump(`p${h.i}`)}>{h.t}</button>)}
            {unit.hoiDap && <button onClick={() => jump('hoi-dap')}>{t(['Câu hỏi thường gặp', 'FAQ'])}</button>}
            {full && unit.nho && <button onClick={() => jump('can-nho')}>{t(['Cần nhớ nhất', 'Must remember'])}</button>}
            <button onClick={() => jump('ghi-nho')}>{t(['Thẻ ghi nhớ', 'Key cards'])}</button>
          </nav>
          {unit.tu && (
            <section className="stack" id="thuat-ngu">
              <h2>{t(['Thuật ngữ trong bài', 'Terms in this lesson'])}</h2>
              <p className="muted small">{t(['Đọc lướt nghĩa trước. Bấm vào từ nào để xem thêm. Nghĩa, và ví dụ có tên thật hoặc năm tháng, lấy từ nguồn kèm theo. Đoạn code và tình huống nhỏ là minh họa. Cách dùng và lỗi hay gặp là lời khuyên của bài.', 'Skim the meanings first, then open a term for more. Meanings, and examples with real names or dates, come from the listed sources. Code snippets and small scenarios are illustrations. How to use and common mistakes are this lesson’s advice.'])}</p>
              <div className={css.terms}>
                {unit.tu.map((x, i) => (
                  <details key={i}>
                    <summary><b>{rich(t(x.t))}</b><span>{rich(t(x.n))}</span></summary>
                    <dl>
                      {([[['Cách dùng', 'How to use'], x.dung], [['Ví dụ', 'Example'], x.vd], [['Lỗi hay gặp', 'Common mistake'], x.loi]] as const).map(([h, v]) => <div key={h[1]}><dt>{t(h)}</dt><dd>{rich(t(v))}</dd></div>)}
                      <div className="small"><dt>{t(['Nguồn', 'Sources'])}</dt><dd>{x.src.length ? <Sources course={r.course} keys={x.src} /> : t(['Bài tự tổng hợp, chưa có nguồn.', 'This lesson’s own summary, no source yet.'])}</dd></div>
                    </dl>
                  </details>
                ))}
              </div>
            </section>
          )}
          <Blocks blocks={lecture} />
          {unit.hoiDap && (
            <section className="stack" id="hoi-dap">
              <h2>{t(['Câu hỏi thường gặp', 'Frequently asked questions'])}</h2>
              <div className={css.terms}>
                {unit.hoiDap.map((x, i) => <details key={i}><summary><b>{rich(t(x.q))}</b></summary><div className={css.answer}><Blocks blocks={x.b} /></div></details>)}
              </div>
            </section>
          )}
          {full && unit.nho && <section className={`card tint ${css.must}`} id="can-nho"><h2>{t(['Cần nhớ nhất', 'Must remember'])}</h2><ol>{unit.nho.map((x, i) => <li key={i}>{rich(t(x))}</li>)}</ol></section>}
          <section className="stack" id="ghi-nho">
            <h2>{t(['Thẻ ghi nhớ', 'Key cards'])}</h2>
            <p className="muted small">{t(['Bấm vào thẻ và thử tự nhắc lại trước khi mở.', 'Try to recall each card before opening it.'])}</p>
            {unit.notes.map((n, i) => (
              <details key={i} className={`card ${css.note}`}>
                <summary><h3>{rich(t(n.h))}</h3><span className="tag">{t(n.tag)}</span></summary>
                <div className="stack"><p>{rich(t(n.p))}</p>{n.ex && <DocBlock doc={n.ex} />}{n.tip && <p className={css.tip}>{rich(t(n.tip))}</p>}</div>
              </details>
            ))}
          </section>
          <p className="small muted">{t(['Nguồn', 'Sources'])}: <Sources course={r.course} keys={unit.src} /></p>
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
