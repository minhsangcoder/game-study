// Màn kết quả sau một lượt bài tập hoặc ôn tập.
import type { ReactNode } from 'react';
import { IconFire } from '../../components/Icons';
import Mascot from '../../components/Mascot';
import { fire, MILESTONES, SHIELD_EVERY } from '../../lib/lua';
import { useProgress } from '../../lib/progress';
import { useT } from '../../lib/text';
import css from './BaiTap.module.css';

/** Hiện khi lượt này vừa thắp lửa cho hôm nay. */
function FireLit() {
  const t = useT(), f = fire(useProgress().days), next = MILESTONES.find(m => m > f.n);
  return (
    <div className={`card tint ${css.fire}`} data-tint="peach">
      <i><IconFire /></i>
      <div>
        <h2>{f.n === 1 ? t(['Đã thắp lửa!', 'Fire lit!']) : t([`Lửa cháy ${f.n} ngày!`, `${f.n}-day fire!`])}</h2>
        <p>{MILESTONES.includes(f.n) ? t([`Bạn vừa chạm mốc ${f.n} ngày.`, `You just reached the ${f.n}-day mark.`]) : next ? t([`Còn ${next - f.n} ngày nữa tới mốc ${next} ngày.`, `${next - f.n} more to the ${next}-day mark.`]) : t(['Bền bỉ thật sự!', 'Truly steady!'])}{f.n % SHIELD_EVERY === 0 && t([' Lá chắn đã đầy thêm, lỡ một ngày cũng không tắt lửa.', ' A shield is ready to cover a missed day.'])}</p>
      </div>
    </div>
  );
}

export default function ResultView({ xp, acc, missed, lit, children }: { xp: number; acc: number; missed: number; lit: boolean; children: ReactNode }) {
  const t = useT();
  return (
    <div className={`page ${css.result}`} data-fullscreen>
      <Mascot size={150} mood={acc >= 60 ? 'wow' : 'happy'} />
      <h1>{acc === 100 ? t(['Trọn vẹn, không sai câu nào!', 'Perfect, no mistakes!']) : t(['Xong bài tập!', 'Practice complete!'])}</h1>
      <div className={css.stats}>
        <div data-tint="mint"><b>{acc}%</b><span>{t(['đúng ngay lần đầu', 'right first time'])}</span></div>
        <div data-tint="yellow"><b>+{xp}</b><span>XP</span></div>
      </div>
      {lit && <FireLit />}
      {missed > 0 && <p className="muted">{t([`${missed} câu sai đã được đưa vào mục Ôn tập.`, `${missed} missed questions were added to Review.`])}</p>}
      <div className="row">{children}</div>
    </div>
  );
}
