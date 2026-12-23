// Trang chủ: bài học tiếp theo, tuần này học những ngày nào, và các môn.
import { Link } from 'react-router-dom';
import { CourseIcon, IconFire, IconNext, IconRepeat, IconShield, IconTrophy } from '../../components/Icons';
import Mascot from '../../components/Mascot';
import { ALL_UNITS, COURSES, findByKey, unitsOf } from '../../content';
import { ACCOUNT_ON } from '../../dong-bo/account';
import { dayKey } from '../../lib/lua';
import { useProgress } from '../../lib/progress';
import { useT } from '../../lib/text';
import { useFire } from '../../lib/useFire';
import css from './Home.module.css';

/** Một câu dưới dãy ngày: hôm nay đã giữ lửa chưa, còn bao lâu. */
function FireNote({ f }: { f: ReturnType<typeof useFire> }) {
  const t = useT();
  if (f.today) return <p className={css.note}><IconFire />{t(['Đã giữ lửa hôm nay. Mai gặp lại nhé!', 'Fire kept for today. See you tomorrow!'])}</p>;
  if (!f.n) return <p className={css.note}>{f.lost > 1 ? t([`Lửa ${f.lost} ngày đã tắt. Làm một lượt câu hỏi để thắp lại.`, `Your ${f.lost}-day fire went out. Finish one quiz to relight it.`]) : t(['Làm xong một lượt câu hỏi là thắp lửa cho hôm nay.', 'Finish one quiz to light today’s fire.'])}</p>;
  const { now } = f, left = Math.ceil((new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime()) / 6e4), h = Math.floor(left / 60), m = left % 60;
  return <p className={css.note}><IconFire />{t([`Còn ${h ? `${h} giờ ` : ''}${m} phút để giữ lửa hôm nay. Một lượt câu hỏi là đủ.`, `${h ? `${h}h ` : ''}${m}m left to keep today’s fire. One quiz is enough.`])}</p>;
}

const WEEKDAYS = [['CN', 'Su'], ['T2', 'Mo'], ['T3', 'Tu'], ['T4', 'We'], ['T5', 'Th'], ['T6', 'Fr'], ['T7', 'Sa']] as const;

export default function HomePage() {
  const p = useProgress(), t = useT();
  const passed = (key: string) => !!p.done[key]?.pass;
  // Học tiếp: bài mở gần nhất nếu chưa xong, không thì bài kế tiếp chưa xong của môn đó.
  const last = p.last ? findByKey(p.last) : undefined;
  const queue = last ? [last, ...unitsOf(last.course).slice(last.index + 1), ...ALL_UNITS] : ALL_UNITS;
  const next = queue.find(r => !passed(r.key));
  const readNext = next && p.done[next.key]?.notes;
  const f = useFire(), wrong = Object.keys(p.wrong).length;
  const fresh = p.xp === 0;

  return (
    <>
      <header className={css.hero}>
        <div className={css.inner}>
          <div>
            <h1>{fresh ? t(['Hôm nay mình học gì?', 'What shall we learn today?']) : f.n > 0 ? t([`Lửa cháy ${f.n} ngày rồi, học tiếp nhé!`, `${f.n}-day fire, keep it going!`]) : t(['Chào bạn quay lại!', 'Welcome back!'])}</h1>
            <ul className={css.week} aria-label={t(['7 ngày gần đây', 'Last 7 days'])}>
              {[6, 5, 4, 3, 2, 1, 0].map(back => {
                const d = new Date(); d.setDate(d.getDate() - back);
                const on = p.days.includes(dayKey(back)), saved = f.saved.has(dayKey(back));
                return <li key={back} className={on ? css.on : saved ? css.saved : undefined}><i>{on ? <IconFire /> : saved && <IconShield />}</i>{t(WEEKDAYS[d.getDay()])}<span className="sr">{on ? t([': có học', ': studied']) : saved ? t([': lá chắn giữ lửa', ': saved by a shield']) : t([': chưa học', ': no study'])}</span></li>;
              })}
            </ul>
            <FireNote f={f} />
          </div>
          <Mascot size={132} mood={f.today ? 'wow' : 'happy'} />
        </div>
      </header>

      <div className={`page wide ${css.body}`}>
        {next ? (
          <Link to={`/mon/${next.course.id}/${next.unit.id}${readNext ? '/bai-tap' : ''}`} className={`card ${css.next}`} data-tint={next.chapter.tint}>
            <div>
              <span className="tag">{t(next.course.title)}</span>
              <h2>{t(['Bài', 'Lesson'])} {next.index + 1}: {t(next.unit.title)}</h2>
              <p className="muted">{t(next.unit.sub)}</p>
            </div>
            <span className="btn btn-primary">{readNext ? t(['Làm bài tập', 'Practice']) : fresh ? t(['Bắt đầu học', 'Start learning']) : t(['Học tiếp', 'Continue'])}<IconNext /></span>
          </Link>
        ) : <div className="card"><h2>{t(['Bạn đã xong mọi bài đang có', 'You finished every lesson'])}</h2><p>{t(['Vào Ôn tập để nhớ lâu hơn.', 'Use Review to keep it fresh.'])}</p></div>}

        {wrong > 0 && (
          <Link to="/on-tap" className={`card tint ${css.wrong}`} data-tint="yellow"><IconRepeat /><b>{t([`${wrong} câu hay sai đang chờ ôn lại`, `${wrong} missed questions to review`])}</b><IconNext /></Link>
        )}

        {ACCOUNT_ON && <Link to="/xep-hang" className={`card tint ${css.wrong}`} data-tint="lavender"><IconTrophy /><b>{t(['Bảng xếp hạng chuỗi lửa và kinh nghiệm', 'Fire and XP leaderboard'])}</b><IconNext /></Link>}

        <section className="stack">
          <h2>{t(['Môn học', 'Subjects'])}</h2>
          <div className={css.courses}>
            {COURSES.map(c => {
              const units = unitsOf(c), n = units.filter(r => passed(r.key)).length;
              return (
                <Link key={c.id} to={`/mon/${c.id}`} className={`card tint ${css.course}`} data-tint={c.tint}>
                  <i><CourseIcon name={c.icon} /></i>
                  <h3>{t(c.title)}</h3>
                  <p className="small">{t(c.short)}</p>
                  <div className="bar"><i style={{ width: `${(n / units.length) * 100}%` }} /></div>
                  <b className="small">{t([`Xong ${n}/${units.length} bài`, `${n}/${units.length} lessons done`])}</b>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
