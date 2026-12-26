// Hiện từng loại khối của bài giảng (kiểu Block ở content/types.ts). Thêm loại khối mới thì thêm một nhánh ở đây.
import { lazy, Suspense, useState } from 'react';
import CodeBlock from '../../components/CodeBlock';
import DocBlock from '../../components/DocBlock';
import { IconAlert, IconBulb, IconCheck, IconClose, IconPencil } from '../../components/Icons';
import type { Block } from '../../content/types';
import Lab from '../../labs/Lab';
import { shuffle } from '../../lib/quiz';
import { rich, useT } from '../../lib/text';
import css from './BaiHoc.module.css';

const AlgoPlayer = lazy(() => import('./AlgoPlayer'));
const MusicBlock = lazy(() => import('../../nhac/Khoi'));
const RowPlay = lazy(() => import('../../nhac/Khoi').then(m => ({ default: m.RowPlay })));
const SampleBlock = lazy(() => import('../cong-cu/SampleBlock'));

const bare = (s: string) => s.replace(/\*\*|`/g, '');

function QuickCheck({ b }: { b: Extract<Block, { k: 'hoi' }> }) {
  const t = useT();
  const [sel, setSel] = useState<number | null>(null);
  const [order] = useState(() => shuffle(b.o.map((_, i) => i)));   // xáo để không đoán được theo vị trí
  return (
    <section className={`card ${css.check}`}>
      <span className="tag" data-tint="yellow">{t(['Nghĩ thử', 'Quick check'])}</span>
      <p><b>{rich(t(b.q))}</b></p>
      <div className="stack">
        {order.map(i => <button key={i} disabled={sel !== null} onClick={() => setSel(i)} className={sel === null ? undefined : i === b.a ? css.right : i === sel ? css.wrong : undefined}><span>{rich(t(b.o[i]))}</span>{sel !== null && (i === b.a ? <IconCheck /> : i === sel && <IconClose />)}</button>)}
      </div>
      <p role="status" hidden={sel === null}>{sel !== null && <><b>{sel === b.a ? t(['Đúng. ', 'Right. ']) : t(['Chưa đúng. ', 'Not quite. '])}</b>{rich(t(b.e))}</>}</p>
    </section>
  );
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  const t = useT();
  return (
    <div className={css.blocks}>
      {blocks.map((b, i) => {
        switch (b.k) {
          case 'h': return <h2 key={i} id={`p${i}`}>{t(b.t)}</h2>;
          case 'p': return <p key={i}>{rich(t(b.t))}</p>;
          case 'list': { const L = b.num ? 'ol' : 'ul'; return <L key={i}>{b.items.map((x, j) => <li key={j}>{rich(t(x))}</li>)}</L>; }
          case 'vd': return <section key={i} className={`card tint ${css.example}`}><h3>{t(b.h)}</h3>{b.t.map((x, j) => <p key={j}>{rich(t(x))}</p>)}</section>;
          case 'so': return (
            <div key={i} className={css.compare}>
              <div className={css.no}><b><IconClose />{t(b.badH ?? ['Không nên', 'Avoid'])}</b><p>{rich(t(b.bad))}</p></div>
              <div className={css.yes}><b><IconCheck />{t(b.goodH ?? ['Nên', 'Better'])}</b><p>{rich(t(b.good))}</p></div>
            </div>
          );
          case 'bang': return <div key={i} className={`${css.table} ${b.head.length > 3 ? css.wide : ''}`} tabIndex={0}><table><thead><tr>{b.play && <th aria-label="Nghe" />}{b.head.map((x, j) => <th key={j}>{t(x)}</th>)}</tr></thead><tbody>{b.rows.map((r, j) => <tr key={j}>{b.play && <td><Suspense fallback={null}><RowPlay seq={b.play[j]} name={bare(t(r[0]))} /></Suspense></td>}{r.map((x, k) => <td key={k}>{rich(t(x))}</td>)}</tr>)}</tbody></table></div>;
          case 'doc': return <DocBlock key={i} doc={b.doc} />;
          case 'ma': return <CodeBlock key={i} name={b.n} lines={b.l} />;
          case 'dap': return <details key={i} className={`card ${css.note}`}><summary><h3>{t(b.h)}</h3><span className="tag">{t(['Bấm để mở', 'Tap to open'])}</span></summary><Blocks blocks={b.b} /></details>;
          case 'nho': return <aside key={i} className={`card tint ${css.aside}`} data-tint={b.kind === 'luu-y' ? 'peach' : 'yellow'}>{b.kind === 'luu-y' ? <IconAlert /> : <IconBulb />}<p>{rich(t(b.t))}</p></aside>;
          case 'hoi': return <QuickCheck key={i} b={b} />;
          case 'chay': return <Suspense key={i} fallback={<p className="muted">{t(['Đang tải…', 'Loading…'])}</p>}><AlgoPlayer algo={b.algo} /></Suspense>;
          case 'dong': return <dl key={i} className={css.lines}>{b.rows.map(([code, y], j) => <div key={j}><dt><code>{code.trim()}</code></dt><dd>{rich(t(y))}</dd></div>)}</dl>;
          case 'them': return <Blocks key={i} blocks={b.b} />;
          case 'nghe': case 'dan': case 'khuong': case 'nhip': case 'doc-not': case 'trong': case 'phoi': case 'cuon':
            return <Suspense key={i} fallback={<p className="muted">{t(['Đang tải…', 'Loading…'])}</p>}><MusicBlock b={b} /></Suspense>;
          case 'lab': return <Lab key={i} id={b.id} />;
          case 'mau': return <Suspense key={i} fallback={<p className="muted">{t(['Đang tải…', 'Loading…'])}</p>}><SampleBlock id={b.id} /></Suspense>;
          case 'lam': return <section key={i} className={`card ${css.task}`}><h3><IconPencil />{t(b.h)}</h3><ol>{b.steps.map((x, j) => <li key={j}>{rich(t(x))}</li>)}</ol></section>;
        }
      })}
    </div>
  );
}
