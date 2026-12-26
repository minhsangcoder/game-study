// Khung chung của ô thử nghiệm: tên, việc nên thử, và phần tương tác tải riêng khi cần.
import { lazy, Suspense, type ComponentType } from 'react';
import { IconFlask } from '../components/Icons';
import type { LabId, Text } from '../content/types';
import { useT } from '../lib/text';
import css from './Labs.module.css';

const LABS: Record<LabId, { title: Text; todo: Text; view: ComponentType }> = {
  nhay: { title: ['Thử nghiệm: cảm giác nhảy', 'Lab: jump feel'], todo: ['Nhảy qua vài hố, rồi tắt từng công tắc và nhảy lại. Bạn sẽ thấy game “khó chịu” đi dù luật không đổi.', 'Jump a few gaps, then switch the helpers off one by one. The game feels worse although the rules are the same.'], view: lazy(() => import('./JumpLab')) },
  'do-kho': { title: ['Thử nghiệm: đường cong độ khó', 'Lab: difficulty curve'], todo: ['Kéo sao cho đường độ khó bám sát kỹ năng người chơi suốt 20 màn.', 'Drag until difficulty follows player skill across all 20 levels.'], view: lazy(() => import('./CurveLab')) },
  gacha: { title: ['Thử nghiệm: gacha và bảo hiểm', 'Lab: gacha and pity'], todo: ['Đặt tỉ lệ 1% rồi so bảo hiểm 100 lượt với không có bảo hiểm. Nhìn nhóm người xui nhất.', 'Set 1% and compare a 100-pull pity with no pity. Watch the unluckiest group.'], view: lazy(() => import('./GachaLab')) },
  'can-bang': { title: ['Thử nghiệm: cân bằng hai vũ khí', 'Lab: balancing two weapons'], todo: ['Chỉnh máu địch từng chút và xem lúc nào vũ khí thắng cuộc đổi chỗ.', 'Change enemy HP bit by bit and see when the winning weapon flips.'], view: lazy(() => import('./BalanceLab')) },
  'kinh-te': { title: ['Thử nghiệm: vòi và cống trong 180 ngày', 'Lab: taps and sinks over 180 days'], todo: ['Giữ nguyên mức kiếm và tiêu, xem vàng dồn tới đâu. Rồi mở hố tiêu mới từ ngày 90 và tìm mức vừa đủ.', 'Leave earning and spending as they are and watch gold pile up. Then open a new sink from day 90 and find the right size.'], view: lazy(() => import('./EconomyLab')) },
  http: { title: ['Thử nghiệm: gửi request', 'Lab: send a request'], todo: ['Đổi phương thức, đường dẫn và quyền, đoán mã trạng thái trước khi bấm Gửi.', 'Change method, path and role, and guess the status code before sending.'], view: lazy(() => import('./HttpLab')) },
  'tan-so': { title: 'Thử nghiệm: tần số và dạng sóng', todo: 'Bấm Nghe rồi kéo tần số. So 220, 440, 880: cùng một nốt La ở ba độ cao. Sau đó đổi dạng sóng, cao độ giữ nguyên mà tiếng đổi hẳn. Mở loa nhỏ trước nhé.', view: lazy(() => import('./FreqLab')) },
  'nhip-do': { title: 'Thử nghiệm: đổi tempo ra thời gian', todo: 'Kéo tempo để xem mỗi loại nốt dài bao nhiêu mili giây, và một bài bao nhiêu ô nhịp thì dài mấy phút.', view: lazy(() => import('./TempoLab')) },
  'vong-quang-5': { title: 'Thử nghiệm: vòng quãng năm', todo: 'Chạm vào một giọng. Vòng ngoài là giọng trưởng, vòng trong là giọng thứ song song.', view: lazy(() => import('./FifthsLab')) },
  'luyen-tai': { title: 'Luyện tai: nghe và đoán', todo: 'Năm phút mỗi ngày. Nghe, hát lại trong đầu, rồi mới chọn.', view: lazy(() => import('./EarLab')) },
};

export default function Lab({ id }: { id: LabId }) {
  const t = useT(), { title, todo, view: View } = LABS[id];
  return (
    <section className={`card ${css.lab}`}>
      <h3><IconFlask />{t(title)}</h3>
      <p>{t(todo)}</p>
      <Suspense fallback={<p className="muted">{t(['Đang tải…', 'Loading…'])}</p>}><View /></Suspense>
    </section>
  );
}
