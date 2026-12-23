// Bản đồ hành trình: các bài quanh bài đang học nối thành đường đi. Máy tính đi ngang 6 bài, điện thoại đi xuống 4 bài.
import { Link } from 'react-router-dom';
import { IconCheck } from '../../components/Icons';
import Mascot from '../../components/Mascot';
import type { UnitRef } from '../../content';
import { useT } from '../../lib/text';
import css from './Home.module.css';

interface Props { units: UnitRef[]; current?: UnitRef; passed: (key: string) => boolean }
type Point = [x: number, y: number];         // x theo phần trăm bề ngang, y theo px

/** Đoạn bài sẽ hiện: có một bài đã qua phía trước để thấy mình vừa đi từ đâu tới. */
function windowOf(units: UnitRef[], size: number, current?: UnitRef) {
  const at = current ? current.index : units.length - 1;
  const from = Math.max(0, Math.min(at - 1, units.length - size));
  return { list: units.slice(from, from + size), before: from > 0, after: from + size < units.length };
}

function Path({ points, height }: { points: Point[]; height: number }) {
  const d = points.map(([x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [a, b] = points[i - 1];
    return `C${(a + x) / 2} ${b} ${(a + x) / 2} ${y} ${x} ${y}`;
  }).join('');
  return <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden="true"><path d={d} /><path d={d} className={css.dots} /></svg>;
}

function Track({ units, current, passed, down }: Props & { down: boolean }) {
  const t = useT();
  const { list, before, after } = windowOf(units, down ? 4 : 6, current);
  const place = (i: number): Point => (down ? [i % 2 ? 74 : 26, 126 + i * 128] : [((i + 0.5) / list.length) * 100, i % 2 ? 140 : 214]);
  const height = down ? 126 + (list.length - 1) * 128 + 104 : 322;
  const spots = list.map((_, i) => place(i)), n = list.length;
  // Còn bài ở phía trước hoặc phía sau thì đường chạy ra khỏi khung.
  const start: Point = down ? [-10, 90] : [-10, 140];
  const end: Point = down ? [n % 2 ? -10 : 110, spots[n - 1][1] + 36] : [110, n % 2 ? 140 : 214];
  const points = [...(before ? [start] : []), ...spots, ...(after ? [end] : [])];
  return (
    <div className={down ? css.down : css.across} style={{ height }}>
      <Path points={points} height={height} />
      <ol>
        {list.map((r, i) => {
          const here = r === current, done = passed(r.key);
          return (
            <li key={r.key} style={{ left: `${spots[i][0]}%`, top: spots[i][1] }}>
              <Link to={`/mon/${r.course.id}/${r.unit.id}`} className={here ? css.here : done ? css.done : undefined} aria-current={here ? 'step' : undefined}>
                {here && <span className={css.guide}><Mascot size={84} /></span>}
                <i>{done ? <IconCheck /> : r.index + 1}</i>
                <span>{t(r.unit.title)}</span>
                <span className="sr">{done ? t([', đã xong', ', done']) : here ? t([', bài tiếp theo', ', up next']) : t([', chưa học', ', not started'])}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Dựng cả hai chiều, CSS chọn một chiều theo bề ngang thật của khung. */
export default function JourneyMap(p: Props) {
  return <><Track {...p} down={false} /><Track {...p} down /></>;
}
