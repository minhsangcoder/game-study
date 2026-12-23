// Ô thử nghiệm HTTP: chọn request, bấm Gửi, xem máy chủ giả (fakeApi.ts) trả lời gì và vì sao.
import { useState } from 'react';
import DocBlock from '../components/DocBlock';
import { useT } from '../lib/text';
import { send, type Method, type Path, type Reply, type Role } from './fakeApi';
import css from './Labs.module.css';

const METHODS: Method[] = ['GET', 'POST', 'PATCH', 'DELETE'];
const PATHS: Path[] = ['/employees', '/employees/7', '/employees/99'];
const ROLES: [Role, string][] = [['khach', 'Chưa đăng nhập'], ['nhan-vien', 'Nhân viên'], ['quan-ly', 'Quản lý']];

export default function HttpLab() {
  const t = useT();
  const [m, setM] = useState<Method>('GET'), [path, setPath] = useState<Path>('/employees'), [role, setRole] = useState<Role>('khach'), [valid, setValid] = useState(true);
  const [sent, setSent] = useState<{ line: string; reply: Reply } | null>(null);
  const hasBody = m === 'POST' || m === 'PATCH';
  const change = (f: () => void) => { f(); setSent(null); };
  function Choice<T extends string>(label: string, list: [T, string][], v: T, set: (x: T) => void) {
    return <div className="stack" role="group" aria-label={label}><b className="small">{label}</b><div className="seg">{list.map(([k, s]) => <button key={k} aria-pressed={v === k} onClick={() => change(() => set(k))}>{s}</button>)}</div></div>;
  }
  return (
    <div className={css.req}>
      {Choice(t(['Phương thức', 'Method']), METHODS.map(x => [x, x]), m, setM)}
      {Choice(t(['Đường dẫn', 'Path']), PATHS.map(x => [x, x]), path, setPath)}
      {Choice(t(['Người gửi', 'Role']), ROLES, role, setRole)}
      {hasBody && Choice(t(['Dữ liệu gửi kèm', 'Body']), [['ok', '{ "name": "Mai" }'], ['bad', '{ "name": "" }']], valid ? 'ok' : 'bad', x => setValid(x === 'ok'))}
      <div><button className="btn-primary" onClick={() => setSent({ line: `${m} ${path} HTTP/1.1`, reply: send(m, path, role, valid) })}>{t(['Gửi', 'Send'])}</button></div>
      <div role="status">{sent && <div className="stack">
        <DocBlock doc={{ n: 'response', l: [`> ${sent.line}`, `< ${sent.reply.status} ${sent.reply.text}`, sent.reply.body] }} />
        <p>{sent.reply.why}</p>
      </div>}</div>
    </div>
  );
}
