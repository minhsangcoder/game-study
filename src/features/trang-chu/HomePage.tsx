// Trang chủ: bản đồ hành trình của môn đang học, hàng môn để đổi hành trình, rồi tới các mục khác.
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CourseIcon, IconFile, IconFire, IconNext, IconRepeat, IconTrophy } from '../../components/Icons';
import { COURSES, findByKey, unitsOf } from '../../content';
import type { Course } from '../../content/types';
import { ACCOUNT_ON } from '../../dong-bo/account';
import { useProgress } from '../../lib/progress';
import { useT } from '../../lib/text';
import { useFire } from '../../lib/useFire';
import css from './Home.module.css';
import JourneyMap from './JourneyMap';

/** Hôm nay đã giữ lửa chưa, còn bao lâu. */
function FireChip() {
  const t = useT(), f = useFire();
  const midnight = new Date(f.now.getFullYear(), f.now.getMonth(), f.now.getDate() + 1).getTime();
  const left = Math.ceil((midnight - f.now.getTime()) / 6e4), h = Math.floor(left / 60);
  const time = h ? t([`${h} giờ`, `${h}h`]) : t([`${left} phút`, `${left}m`]);
  return (
    <Link to="/toi" className={css.chip}><IconFire />{f.today ? t([`Lửa cháy ${f.n} ngày`, `${f.n}-day fire`])
      : f.n ? t([`Còn ${time} để giữ lửa ${f.n} ngày`, `${time} left to keep your ${f.n}-day fire`])
        : t(['Làm một lượt câu hỏi để thắp lửa', 'Finish one quiz to light your fire'])}</Link>
  );
}

export default function HomePage() {
  const p = useProgress(), t = useT();
  const passed = (key: string) => !!p.done[key]?.pass;
  const last = p.last ? findByKey(p.last) : undefined;
  /** Bài nên học tiếp của một môn: bài mở gần nhất nếu chưa xong, rồi các bài sau nó, rồi bài còn sót. */
  const nextOf = (c: Course) => {
    const units = unitsOf(c), from = last?.course === c ? last.index : 0;
    return [...units.slice(from), ...units.slice(0, from)].find(r => !passed(r.key));
  };
  const [picked, setPicked] = useState<string | null>(null);
  const hero = useRef<HTMLElement>(null);
  /** Đổi môn rồi cuộn lên, vì trên điện thoại bản đồ nằm ngoài màn hình lúc bấm. */
  const pick = (id: string) => {
    setPicked(id);
    hero.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const course = COURSES.find(c => c.id === picked) ?? [...(last ? [last.course] : []), ...COURSES].find(nextOf) ?? COURSES[0];
  const units = unitsOf(course), next = nextOf(course), read = next && p.done[next.key]?.notes;
  const wrong = Object.keys(p.wrong).length, done = units.filter(r => passed(r.key)).length;
  const go = [
    { to: '/cong-cu', icon: <IconFile />, name: t(['Công cụ', 'Tools']), note: t(['Xếp tài liệu theo mẫu, xuất Word, PDF', 'Fit documents to templates, export Word, PDF']) },
    { to: '/on-tap', icon: <IconRepeat />, name: t(['Ôn tập', 'Review']), note: wrong ? t([`${wrong} câu hay sai đang chờ`, `${wrong} missed questions waiting`]) : t(['Làm lại câu từ các bài đã học', 'Redo questions from past lessons']) },
    ...(ACCOUNT_ON ? [{ to: '/xep-hang', icon: <IconTrophy />, name: t(['Xếp hạng', 'Ranks']), note: t(['So chuỗi lửa và kinh nghiệm', 'Compare fire and XP']) }] : []),
  ];

  return (
    <>
      <header ref={hero} className={css.hero}>
        <div className={css.inner}>
          <div className={css.top}>
            <div className={css.title}>
              <FireChip />
              <h1>{next ? t([`Chặng ${course.chapters.indexOf(next.chapter) + 1}: ${t(next.chapter.title)}`, `Stage ${course.chapters.indexOf(next.chapter) + 1}: ${t(next.chapter.title)}`]) : t(['Bạn đã đi hết hành trình này!', 'You finished this journey!'])}</h1>
              <p>{t([`Xong ${done} trên ${units.length} bài ${t(course.title)}`, `${done} of ${units.length} ${t(course.title)} lessons done`])}</p>
            </div>
            <Link className={`btn ${css.play}`} to={next ? `/mon/${course.id}/${next.unit.id}${read ? '/bai-tap' : ''}` : '/on-tap'}>{!next ? t(['Ôn tập', 'Review']) : read ? t([`Làm bài tập bài ${next.index + 1}`, `Practise lesson ${next.index + 1}`]) : t([`Học bài ${next.index + 1}`, `Start lesson ${next.index + 1}`])}<IconNext /></Link>
          </div>
          <JourneyMap key={course.id} units={units} current={next} passed={passed} />
          <Link className={css.all} to={`/mon/${course.id}`}>{t([`Xem cả ${units.length} bài`, `See all ${units.length} lessons`])}</Link>
        </div>
      </header>

      <div className="page wide">
        <section className="stack">
          <h2>{t(['Đổi hành trình', 'Switch journey'])}</h2>
          <div className={css.rail} role="group" aria-label={t(['Chọn môn học', 'Pick a subject'])}>
            {COURSES.map(c => {
              const list = unitsOf(c), n = list.filter(r => passed(r.key)).length;
              return (
                <button key={c.id} data-tint={c.tint} aria-pressed={c === course} onClick={() => pick(c.id)}>
                  <i><CourseIcon name={c.icon} /></i><b>{t(c.title)}</b>
                  <span>{t([`${n}/${list.length} bài`, `${n}/${list.length} lessons`])}</span>
                  <span className="bar"><i style={{ width: `${(n / list.length) * 100}%` }} /></span>
                </button>
              );
            })}
          </div>
        </section>
        <section className="stack">
          <h2>{t(['Đi tới', 'Go to'])}</h2>
          <div className={css.go}>{go.map(g => <Link key={g.to} to={g.to} className="card">{g.icon}<span><b>{g.name}</b><span className="small muted">{g.note}</span></span></Link>)}</div>
        </section>
      </div>
    </>
  );
}
