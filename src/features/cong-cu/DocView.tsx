// Hiện một tài liệu đã xếp theo mẫu, trông gần giống trang giấy.
import { Fragment } from 'react';
import { rich } from '../../lib/text';
import { parseMd } from '../../tool/md';
import type { OutDoc } from '../../tool/xuat';
import css from './CongCu.module.css';

const lines = (s: string) => s.split('\n').map((l, i) => <Fragment key={i}>{i > 0 && <br />}{rich(l)}</Fragment>);

export function Md({ src }: { src: string }) {
  return parseMd(src).map((b, i) => {
    switch (b.k) {
      case 'h': return <h4 key={i}>{rich(b.t)}</h4>;
      case 'p': return <p key={i}>{lines(b.t)}</p>;
      case 'code': return <pre key={i} tabIndex={0}>{b.t}</pre>;
      case 'table': return <div key={i} className={css.scroll} tabIndex={0}><table className={b.rows[0].length > 2 ? css.wide : undefined}><thead><tr>{b.rows[0].map((c, j) => <th key={j}>{rich(c)}</th>)}</tr></thead><tbody>{b.rows.slice(1).map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{rich(c)}</td>)}</tr>)}</tbody></table></div>;
      default: { const L = b.k; return <L key={i}>{b.items.map((x, j) => <li key={j}>{rich(x)}</li>)}</L>; }
    }
  });
}

export default function DocView({ doc }: { doc: OutDoc }) {
  const facts = (['author', 'version', 'date'] as const).filter(k => doc.info[k]);
  return (
    <article className={css.paper} lang="vi">
      <p className={css.kind}>{doc.kind}</p>
      <h2>{doc.info.title || doc.kind}</h2>
      {facts.length > 0 && <p className="small muted">{facts.map(k => `${doc.labels[k]}: ${doc.info[k]}`).join(' · ')}</p>}
      {doc.parts.map((p, i) => <section key={i}><h3>{i + 1}. {p.h}</h3><Md src={p.body} /></section>)}
    </article>
  );
}
