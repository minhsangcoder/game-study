// Màn kết quả sau một lượt bài tập hoặc ôn tập.
import type { ReactNode } from 'react';
import Mascot from '../../components/Mascot';
import { useT } from '../../lib/text';
import css from './BaiTap.module.css';

export default function ResultView({ xp, acc, missed, children }: { xp: number; acc: number; missed: number; children: ReactNode }) {
  const t = useT();
  return (
    <div className={`page ${css.result}`} data-fullscreen>
      <Mascot size={150} mood={acc >= 60 ? 'wow' : 'happy'} />
      <h1>{acc === 100 ? t(['Trọn vẹn, không sai câu nào!', 'Perfect, no mistakes!']) : t(['Xong bài tập!', 'Practice complete!'])}</h1>
      <div className={css.stats}>
        <div data-tint="mint"><b>{acc}%</b><span>{t(['đúng ngay lần đầu', 'right first time'])}</span></div>
        <div data-tint="yellow"><b>+{xp}</b><span>XP</span></div>
      </div>
      {missed > 0 && <p className="muted">{t([`${missed} câu sai đã được đưa vào mục Ôn tập.`, `${missed} missed questions were added to Review.`])}</p>}
      <div className="row">{children}</div>
    </div>
  );
}
