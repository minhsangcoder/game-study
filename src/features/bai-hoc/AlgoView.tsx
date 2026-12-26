// Vẽ một hình của bước đang chạy: mảng, lưới ô, đồ thị (cả cây và danh sách liên kết), hàng phần tử, hoặc các hộp lớp và đối tượng.
import { Fragment } from 'react';
import type { ArrayView, ChipView, GraphView, GridView, LogView, ObjectView, View } from '../../content/types';
import css from './AlgoPlayer.module.css';

function Cells({ v, rows }: { v: ArrayView; rows: number }) {
  const n = Math.max(1, v.a.length), top = Math.max(1, ...v.a.map(x => Math.abs(Number(x)) || 0));
  const ids = v.ids ?? v.a.map((_, i) => i), used: Record<number, number> = {};
  const w = { width: `${100 / n}%` };
  const x = (i: number) => ({ ...w, transform: `translateX(${i * 100}%)` });
  return (
    <div className={css.arr}>
      {v.t && <b className={css.label}>{v.t}</b>}
      <div style={{ maxWidth: Math.max(n, 3) * 58 }} className={css.track}>
        <div className={v.cot ? css.bars : css.cells}>
          {/* Vẽ theo thứ tự id chứ không theo vị trí, nên khi đổi chỗ phần tử trượt sang chỗ mới. */}
          {ids.map((id, i) => ({ id, i })).sort((a, b) => a.id - b.id).map(({ id, i }) => (
            <span key={id} style={x(i)} data-tone={v.tone?.[i]}><i style={v.cot ? { height: `${30 + (Number(v.a[i]) / top) * 70}%` } : undefined}>{v.a[i]}</i></span>
          ))}
        </div>
        <div className={css.idx}>{v.a.map((_, i) => <span key={i} style={w}>{i}</span>)}</div>
        {v.ptr && <div className={css.ptrs} style={{ height: rows * 22 }}>
          {Object.entries(v.ptr).map(([k, i]) => { const slot = used[i] = (used[i] ?? -1) + 1; return <span key={k} style={{ ...x(i), top: slot * 22 }}><i>{k}</i></span>; })}
        </div>}
      </div>
    </div>
  );
}

function Grid({ v }: { v: GridView }) {
  return <div className={css.grid} style={{ gridTemplateColumns: `repeat(${v.a[0].length}, 1fr)`, maxWidth: v.a[0].length * 52 }}>{v.a.flatMap((r, h) => r.map((x, c) => <span key={`${h}-${c}`} data-tone={v.tone[h][c]}>{x}</span>))}</div>;
}

function Graph({ v }: { v: GraphView }) {
  const at = new Map(v.nodes.map(n => [n.id, n])), r = v.r ?? 20;
  return (
    <svg viewBox={`0 0 360 ${v.h}`} className={css.graph} aria-hidden="true">
      {v.edges.map(e => {
        const a = at.get(e.a), b = at.get(e.b);
        if (!a || !b) return null;
        const len = Math.hypot(b.x - a.x, b.y - a.y) || 1, ux = (b.x - a.x) / len, uy = (b.y - a.y) / len, gap = r + (e.mui ? 4 : 0);
        const x = b.x - ux * gap, y = b.y - uy * gap, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        return (
          <g key={`${e.a}-${e.b}`} data-tone={e.tone}>
            <path d={`M${a.x + ux * r} ${a.y + uy * r}L${x} ${y}`} />
            {e.mui && <path d={`M${x - ux * 9 - uy * 6} ${y - uy * 9 + ux * 6}L${x} ${y}L${x - ux * 9 + uy * 6} ${y - uy * 9 - ux * 6}`} />}
            {e.t !== undefined && <><circle cx={mx} cy={my} r="11" className={css.weight} /><text x={mx} y={my + 5}>{e.t}</text></>}
          </g>
        );
      })}
      {v.nodes.map(n => (
        <g key={n.id} data-tone={n.tone} className={css.node}>
          <circle cx={n.x} cy={n.y} r={r} /><text x={n.x} y={n.y + 5} style={r < 18 ? { fontSize: 12 } : undefined}>{n.t}</text>
          {n.sub && <text x={n.x} y={n.y + r + 17} className={css.sub}>{n.sub}</text>}
        </g>
      ))}
    </svg>
  );
}

function Chips({ v }: { v: ChipView }) {
  return <div className={css.chips}><b className={css.label}>{v.t}</b><div>{v.a.length ? v.a.map((x, i) => <span key={i} data-tone={v.tone?.[i]}>{x}</span>) : <em>trống</em>}</div></div>;
}

function Objects({ v }: { v: ObjectView }) {
  return (
    <div className={v.doc ? css.tower : css.objs}>
      {v.o.map((o, i) => (
        <Fragment key={o.t}>
          {v.doc && i > 0 && <span className={css.up}><b aria-hidden="true">↑</b> {v.doc}</span>}
          <div className={css.obj} data-tone={o.tone}>
            {o.tro && <div className={css.tro}>{o.tro.map(x => <i key={x}>{x}</i>)}</div>}
            <div className={css.box2}>
              <p><b>{o.t}</b>{o.sub && <small>{o.sub}</small>}</p>
              {o.rows.length > 0 && <dl>{o.rows.map(([k, x]) => <div key={k} data-new={o.moi?.includes(k) || undefined}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>}
            </div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function Log({ v }: { v: LogView }) {
  return <div className={css.log}><b className={css.label}>In ra</b><ul style={{ minHeight: `${v.n * 1.6}em` }}>{v.a.map((x, i) => <li key={i}>{x}</li>)}</ul></div>;
}

export default function AlgoView({ v, rows }: { v: View; rows: number }) {
  switch (v.k) {
    case 'mang': return <Cells v={v} rows={rows} />;
    case 'luoi': return <Grid v={v} />;
    case 'do-thi': return <Graph v={v} />;
    case 'hang': return <Chips v={v} />;
    case 'vat': return <Objects v={v} />;
    case 'in': return <Log v={v} />;
  }
}
