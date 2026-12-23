// Các nút xuất tài liệu. Phần tạo file tải riêng khi bấm.
import { useState } from 'react';
import { useT } from '../../lib/text';
import type { OutDoc } from '../../tool/xuat';
import css from './CongCu.module.css';
import { fileName } from './useOutDoc';

export default function Exports({ doc, compact }: { doc: OutDoc; compact?: boolean }) {
  const t = useT(), name = fileName(doc.info.title || doc.kind);
  const [msg, setMsg] = useState('');
  const run = (f: (x: typeof import('../../tool/xuat')) => Promise<void> | void, ok: string) => () => {
    import('../../tool/xuat').then(f).then(() => setMsg(ok), () => setMsg(t(['Chưa làm được. Thử lại, hoặc chọn kiểu khác.', 'That did not work. Try again or pick another format.'])));
  };
  const saved = (ext: string) => t([`Đã tạo ${name}.${ext}, xem trong mục Tải về.`, `Created ${name}.${ext}. Check your downloads.`]);
  const copy = run(async x => {
    const html = x.toHtml(doc), md = x.toMd(doc);
    if (typeof ClipboardItem !== 'undefined' && navigator.clipboard.write) await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([md], { type: 'text/plain' }) })]);
    else await navigator.clipboard.writeText(md);
  }, t(['Đã chép. Mở Google Docs hoặc Word rồi dán.', 'Copied. Paste into Google Docs or Word.']));
  return (
    <div className={css.exports}>
      <div className="row">
        <button className={compact ? undefined : 'btn-primary'} onClick={run(async x => x.save(await x.toDocx(doc), `${name}.docx`), saved('docx'))}>{t(['Tải Word (.docx)', 'Download Word (.docx)'])}</button>
        <button onClick={copy}>{t(['Chép sang Google Docs', 'Copy for Google Docs'])}</button>
        {!compact && <>
          <button onClick={run(x => x.print(doc), t(['Trong hộp thoại in, chọn Lưu dưới dạng PDF.', 'In the print dialog choose Save as PDF.']))}>{t(['In hoặc lưu PDF', 'Print or save PDF'])}</button>
          <button onClick={run(x => x.save(new Blob([x.toMd(doc)], { type: 'text/markdown' }), `${name}.md`), saved('md'))}>{t(['Tải Markdown (.md)', 'Download Markdown (.md)'])}</button>
        </>}
      </div>
      <p className="small muted" role="status">{msg}</p>
    </div>
  );
}
