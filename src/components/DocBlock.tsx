// Khung giống một file tài liệu: tên file và từng dòng. Dòng có ___ hiện ô trống, `fill` là chữ đã điền.
import type { Doc } from '../content/types';
import { useT } from '../lib/text';
import css from './DocBlock.module.css';

export default function DocBlock({ doc, fill }: { doc: Doc; fill?: string }) {
  const t = useT();
  return (
    <figure className={css.doc}>
      <figcaption><i /><i /><i /><span>{doc.n}</span></figcaption>
      <ol start={doc.from}>
        {doc.l.map((line, i) => {
          const s = t(line).replace(/^\d+\.\s/, '');   // số thứ tự đã có ở đầu dòng
          const [a, b] = s.split('___');
          return <li key={i} className={i === doc.mark ? css.mark : undefined}>{a}{b !== undefined && <><span className={fill ? css.filled : css.blank}>{fill ?? '\u00a0'}</span>{b}</>}</li>;
        })}
      </ol>
    </figure>
  );
}
