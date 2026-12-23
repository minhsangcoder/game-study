// Công cụ format: đọc file hoặc chữ dán vào, xếp vào các mục của mẫu, cho sửa tại chỗ rồi xuất.
import { useEffect, useRef, useState, type DragEvent } from 'react';
import { Link } from 'react-router-dom';
import { IconAlert, IconCheck, IconFile } from '../../components/Icons';
import type { Text } from '../../content/types';
import { useT } from '../../lib/text';
import { ACCEPT, FileError, readFile, type ReadError } from '../../tool/doc';
import { TEMPLATES, type Template } from '../../tool/mau';
import { sortText, type Info, type Sorted } from '../../tool/xep';
import css from './CongCu.module.css';
import DocView from './DocView';
import Exports from './Exports';
import { NO_INFO, useMakeDoc } from './useOutDoc';

const ERR: Record<ReadError, Text> = {
  big: ['File quá lớn (tối đa 20 MB). Tách nhỏ hoặc dán chữ vào ô bên dưới.', 'The file is too big (20 MB at most). Split it, or paste the text below.'],
  type: ['Chưa đọc được loại file này. Dùng Word .docx, PDF, Excel .xlsx, CSV, TXT, MD, JSON hoặc HTML. File .doc cũ thì mở bằng Word rồi lưu thành .docx.', 'This file type is not supported. Use .docx, PDF, .xlsx, CSV, TXT, MD, JSON or HTML. Save old .doc files as .docx first.'],
  empty: ['File không có chữ. PDF quét từ ảnh thì cần chép chữ ra trước.', 'There is no text in this file. A scanned PDF needs its text extracted first.'],
  broken: ['Không mở được file, có thể file hỏng hoặc có mật khẩu.', 'The file could not be opened. It may be damaged or password protected.'],
};
/** Bản nháp lộn xộn để thử: đảo thứ tự mục, tiêu đề viết hoa, thiếu mục cuối. */
const messy = (tpl: Template) => `${tpl.title}\n\n${tpl.parts.slice(0, -1).map(p => `${(typeof p.h === 'string' ? p.h : p.h[0]).toUpperCase()}\n${p.sample}`).reverse().join('\n\n')}\n\nGHI CHÚ RIÊNG\nNhớ hỏi lại cả nhóm vào thứ hai.`;
const filled = (s: Sorted) => s.parts.filter(p => p.trim()).length;

const draftKey = (id: string) => `study-gym-nhap-${id}`;
function loadDraft(tpl: Template): Sorted | null {
  try { const d = JSON.parse(localStorage.getItem(draftKey(tpl.id)) ?? 'null') as Sorted | null; return d && Array.isArray(d.parts) && d.parts.length === tpl.parts.length && Array.isArray(d.rest) ? { ...d, info: { ...NO_INFO, ...d.info } } : null; } catch { return null; }
}

export default function Formatter({ tpl, onSwitch }: { tpl: Template; onSwitch?: (id: string) => void }) {
  const t = useT(), make = useMakeDoc(), result = useRef<HTMLHeadingElement>(null);
  const [raw, setRaw] = useState('');
  const [doc, setDoc] = useState<Sorted | null>(() => loadDraft(tpl));
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [drag, setDrag] = useState(false);
  const [view, setView] = useState(false);
  const [skip, setSkip] = useState(false);
  const [better, setBetter] = useState<Template | null>(null);
  useEffect(() => {
    const id = setTimeout(() => { try { if (doc) localStorage.setItem(draftKey(tpl.id), JSON.stringify(doc)); else localStorage.removeItem(draftKey(tpl.id)); } catch { /* bộ nhớ đầy thì chỉ mất bản nháp */ } }, 400);
    return () => clearTimeout(id);
  }, [doc, tpl.id]);

  const apply = (text: string) => {
    if (!text.trim()) { setErr(t(['Chưa có chữ nào. Chọn file hoặc dán nội dung vào ô.', 'Nothing to read yet. Choose a file or paste some text.'])); return; }
    const s = sortText(tpl, text), share = (x: Template, y: Sorted) => filled(y) / x.parts.length;
    const top = TEMPLATES.map(x => ({ x, n: share(x, sortText(x, text)) })).sort((a, b) => b.n - a.n)[0];
    setErr(''); setDoc(s); setView(false); setBetter(top.x.id !== tpl.id && top.n > share(tpl, s) + 0.25 ? top.x : null);
    setTimeout(() => { result.current?.focus({ preventScroll: true }); result.current?.scrollIntoView({ behavior: 'smooth' }); }, 60);
  };
  const open = async (f?: File) => {
    if (!f) return;
    setBusy(true); setErr('');
    try { const s = await readFile(f); setRaw(s); apply(s); } catch (e) { setErr(t(ERR[e instanceof FileError ? e.code : 'broken'])); }
    setBusy(false);
  };
  const drop = (e: DragEvent) => { e.preventDefault(); setDrag(false); void open(e.dataTransfer.files[0]); };
  const setInfo = (k: keyof Info, v: string) => setDoc(d => d && { ...d, info: { ...d.info, [k]: v } });
  const setPart = (i: number, v: string) => setDoc(d => d && { ...d, parts: d.parts.map((p, j) => (j === i ? v : p)) });
  const place = (r: number, i: number) => setDoc(d => d && { ...d, parts: d.parts.map((p, j) => (j === i ? [p, d.rest[r].h && `### ${d.rest[r].h}`, d.rest[r].body].filter(Boolean).join('\n\n') : p)), rest: d.rest.filter((_, j) => j !== r) });
  const n = doc ? filled(doc) : 0, FIELDS: [keyof Info, Text][] = [['title', ['Tên tài liệu', 'Title']], ['author', ['Người viết', 'Author']], ['version', ['Phiên bản', 'Version']], ['date', ['Ngày', 'Date']]];

  return (
    <div className={css.tool}>
      <section className="stack">
        <h3>{t(['1. Đưa nội dung vào', '1. Add your content'])}</h3>
        <label className={css.drop} data-drag={drag || undefined} onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={drop}>
          <input type="file" accept={ACCEPT} disabled={busy} onChange={e => { void open(e.target.files?.[0]); e.target.value = ''; }} />
          <IconFile />
          <b>{busy ? t(['Đang đọc file…', 'Reading the file…']) : t(['Chọn file', 'Choose a file'])}</b>
          <span className="small">Word, PDF, Excel, CSV, TXT, MD, JSON, HTML</span>
        </label>
        <p className="small muted">{t(['File được đọc ngay trên máy bạn, không gửi đi đâu. Ảnh trong file không được giữ lại.', 'Files are read on your device and never uploaded. Images in the file are not kept.'])}</p>
        <label className="stack small">{t(['Hoặc dán chữ vào đây', 'Or paste text here'])}
          <textarea value={raw} onChange={e => setRaw(e.target.value)} placeholder={t(['1. Mục tiêu\n…\n\nPhạm vi:\n…', '1. Goal\n…\n\nScope:\n…'])} />
        </label>
        <div className="row">
          <button className="btn-primary" disabled={busy} onClick={() => apply(raw)}>{t(['Xếp vào mẫu', 'Sort into the template'])}</button>
          <button onClick={() => { const s = messy(tpl); setRaw(s); apply(s); }}>{t(['Thử với bản nháp lộn xộn', 'Try a messy draft'])}</button>
          <button onClick={() => { setDoc({ info: NO_INFO, parts: tpl.parts.map(() => ''), rest: [] }); setBetter(null); setErr(''); }}>{t(['Viết từ khung trống', 'Start blank'])}</button>
        </div>
        {err && <p className="error small" role="alert">{err}</p>}
      </section>

      {doc && <>
        <section className="stack">
          <h3 ref={result} tabIndex={-1} className={css.anchor}>{t(['2. Kiểm tra từng mục', '2. Check each section'])}</h3>
          <p role="status">{t([`Đã có nội dung cho ${n}/${tpl.parts.length} mục.`, `${n} of ${tpl.parts.length} sections have content.`])}{doc.rest.length > 0 && t([` Còn ${doc.rest.length} đoạn chưa rõ thuộc mục nào.`, ` Not placed yet: ${doc.rest.length}.`])}</p>
          {better && <p className={css.warn}>{t(['Nội dung này trông giống mẫu', 'This looks more like'])} <b>{t(better.name)}</b>. {onSwitch ? <button onClick={() => { localStorage.setItem(draftKey(better.id), JSON.stringify(sortText(better, raw))); onSwitch(better.id); }}>{t(['Đổi sang mẫu đó', 'Switch template'])}</button> : <Link to={`/cong-cu/${better.id}`}>{t(['Mở mẫu đó', 'Open it'])}</Link>}</p>}
          {doc.rest.map((r, i) => (
            <div key={`${r.h}${r.body.length}${i}`} className={css.loose}>
              <p><IconAlert /><b>{t(['Chưa rõ thuộc mục nào', 'Not placed yet'])}</b></p>
              <blockquote>{r.h && <b>{r.h}<br /></b>}{r.body.length > 280 ? `${r.body.slice(0, 280)}…` : r.body}</blockquote>
              <div className="row">
                <label className="small">{t(['Cho vào mục', 'Move to'])}{' '}
                  <select value="" onChange={e => place(i, Number(e.target.value))}><option value="" disabled>{t(['Chọn mục', 'Choose'])}</option>{tpl.parts.map((p, j) => <option key={j} value={j}>{t(p.h)}</option>)}</select>
                </label>
                {r.guess >= 0 && <button onClick={() => place(i, r.guess)}>{t(['Có lẽ là', 'Probably'])} “{t(tpl.parts[r.guess].h)}”</button>}
                <button onClick={() => setDoc({ ...doc, rest: doc.rest.filter((_, j) => j !== i) })}>{t(['Bỏ đoạn này', 'Discard'])}</button>
              </div>
            </div>
          ))}
          <div className={css.info}>{FIELDS.map(([k, label]) => <label key={k} className="small">{t(label)}<input value={doc.info[k]} onChange={e => setInfo(k, e.target.value)} /></label>)}</div>
          {tpl.parts.map((p, i) => {
            const has = !!doc.parts[i].trim();
            return (
              <details key={i} className={css.part} open={!has || undefined}>
                <summary><span data-has={has || undefined}>{has ? <IconCheck /> : i + 1}</span><b>{t(p.h)}</b><small>{has ? t(['Có nội dung', 'Filled']) : t(['Còn trống', 'Empty'])}</small></summary>
                <p className="small muted">{t(p.hint)}</p>
                <textarea aria-label={t(p.h)} value={doc.parts[i]} onChange={e => setPart(i, e.target.value)} rows={Math.min(14, doc.parts[i].split('\n').length + 1)} />
                {!has && <details className={css.peek}><summary className="small">{t(['Xem bài mẫu viết gì ở mục này', 'See what the sample says here'])}</summary><pre>{p.sample}</pre></details>}
              </details>
            );
          })}
        </section>
        <section className="stack">
          <h3>{t(['3. Xem và xuất', '3. Preview and export'])}</h3>
          <label className={`small ${css.check}`}><input type="checkbox" checked={skip} onChange={e => setSkip(e.target.checked)} />{t(['Bỏ các mục còn trống khỏi bản xuất', 'Leave empty sections out'])}</label>
          {doc.rest.length > 0 && <p className="small error">{t(['Đoạn chưa xếp vào mục nào sẽ không có trong bản xuất.', 'Passages that are not placed will not be exported.'])}</p>}
          <Exports doc={make(tpl, doc.info, doc.parts, skip)} />
          <div className="row"><button aria-expanded={view} onClick={() => setView(!view)}>{view ? t(['Ẩn bản xem trước', 'Hide preview']) : t(['Xem trước', 'Preview'])}</button><button className="btn-danger" onClick={() => { setDoc(null); setRaw(''); setBetter(null); }}>{t(['Xóa, làm lại từ đầu', 'Clear and start over'])}</button></div>
          {view && <DocView doc={make(tpl, doc.info, doc.parts, skip)} />}
        </section>
      </>}
    </div>
  );
}
