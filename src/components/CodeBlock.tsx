// Khung mã nhiều dòng: giữ thụt lề, dòng dài thì cuộn ngang, ghi chú (#, //, --) đổi màu, có nút chép.
import { useState } from 'react';
import { useT } from '../lib/text';
import css from './DocBlock.module.css';

const COMMENT = /(^|\s)((?:#|\/\/|--) .*)$/;

export default function CodeBlock({ name, lines }: { name?: string; lines: string[] }) {
  const t = useT();
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  const copy = () => navigator.clipboard.writeText(lines.join('\n')).then(() => setState('ok'), () => setState('fail'));
  const label = state === 'ok' ? t(['Đã chép', 'Copied']) : state === 'fail' ? t(['Không chép được', 'Copy failed']) : t(['Chép', 'Copy']);
  return (
    <figure className={`${css.doc} ${css.code}`}>
      <figcaption><i /><i /><i />{name && <span>{name}</span>}<button onClick={() => void copy()} aria-live="polite">{label}</button></figcaption>
      <pre tabIndex={0}><code>
        {lines.map((line, i) => {
          const m = COMMENT.exec(line), cut = m ? m.index + m[1].length : line.length;
          return <span key={i}>{line.slice(0, cut)}{m && <em>{m[2]}</em>}</span>;
        })}
      </code></pre>
    </figure>
  );
}
