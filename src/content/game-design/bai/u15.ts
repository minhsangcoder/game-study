// Ý tưởng và thử thị trường: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u15.ts.
import lecture from '../bai-giang/u15';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Ý tưởng mới đến từ biến đổi cái đã có, và phải được thị trường xác nhận.', 'New ideas come from transforming what exists, and the market must confirm them.'],
  src: ['teddy'],
  lecture,
  notes: [
    {
      h: ['SCAMPER', 'SCAMPER'],
      tag: ['Ý tưởng', 'Ideas'],
      p: ['Substitute (thay theme, vật thể), Combine (gộp luật), Adapt (chuyển sang mid-core hay hyper-casual), Modify (2D↔3D, đảo trên-dưới), Pivot/Put to other use (lai 2 thể loại), Eliminate (bỏ bớt, như bỏ bàn chơi), Reverse (đảo ngược: Bus Jam là đảo của Parking Jam).', 'Substitute (theme, objects), Combine (merge rules), Adapt (to mid-core or hyper-casual), Modify (2D↔3D, flip up-down), Pivot (blend two genres), Eliminate (remove parts, like the board), Reverse (Bus Jam reverses Parking Jam).'],
    },
    {
      h: ['Bản CPI', 'The CPI test'],
      tag: ['Thị trường', 'Market'],
      p: ['CPI (chi phí mỗi lượt cài) quyết định game có được làm tiếp không: CPI cao thì giá trị vòng đời người chơi phải rất cao mới lãi. Video quảng cáo phải thật và hay: người xem chỉ có 5–10 giây để bị thu hút.', 'CPI (cost per install) decides if a game continues: high CPI needs very high lifetime value to profit. The ad must be real and exciting: viewers give it 5–10 seconds.'],
    },
    {
      h: ['Pitch deck', 'Pitch deck'],
      tag: ['Thuyết trình', 'Pitch'],
      p: ['Vấn đề, giải pháp, cách thu tiền, thị trường và đối thủ, kinh doanh và các mốc, phạm vi và tiến độ, đội ngũ. “Pitch deck không phải GDD, nói dài là ngủ hết.”', 'Problem, solution, monetization, market and rivals, business plan and milestones, scope and timeline, team. “A pitch deck isn\'t a GDD; talk long and everyone sleeps.”'],
    },
    {
      h: ['Clone hay sáng tạo?', 'Clone or create?'],
      tag: ['Tư duy', 'Mindset'],
      p: ['Người chơi muốn an toàn cộng một chút mới. Clone để xem chỉ số của game gốc rồi cải thiện; chưa hiểu thì đừng đoán, đừng sáng tạo bừa.', 'Players want safety plus a bit of novelty. Clone to see the original\'s metrics, then improve; if you don\'t understand it yet, don\'t guess or invent blindly.'],
    },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Bus Jam đảo ngược Parking Jam. Chữ nào của SCAMPER?', 'Bus Jam reverses Parking Jam. Which SCAMPER letter?'],
      o: [['R – Reverse', 'R – Reverse'], ['S – Substitute', 'S – Substitute'], ['C – Combine', 'C – Combine'], ['E – Eliminate', 'E – Eliminate']],
      a: 0,
      e: ['Đảo vai trò và thêm thứ tự ngầm.', 'Roles flipped, hidden order added.'],
    },
    {
      t: 'mc',
      q: ['Đổi theme quán cà phê thành tiệm bánh, giữ luật chơi. Chữ nào?', 'Swap a café theme for a bakery, same rules. Which letter?'],
      o: [['S – Substitute', 'S – Substitute'], ['R – Reverse', 'R – Reverse'], ['P – Pivot', 'P – Pivot'], ['M – Modify', 'M – Modify']],
      a: 0,
      e: ['Thay thế vật thể, theme.', 'Substituting objects or theme.'],
    },
    {
      t: 'fill',
      q: ['Hoàn thành ý về video quảng cáo bản CPI:', 'Complete the CPI ad rule:'],
      doc: { n: 'cpi.md', l: [['Người xem chỉ có', 'Viewers only give it'], ['___ để bị thu hút', '___ to get hooked']] },
      o: [['5–10 giây', '5–10 seconds'], ['5 phút', '5 minutes'], ['1 giờ', '1 hour'], ['1 ngày', '1 day']],
      a: 0,
      e: ['Chọn điểm hút ngay trong vài giây đầu.', 'Pick the hook for the first seconds.'],
    },
    {
      t: 'mc',
      q: ['Pitch deck khác GDD ở điểm nào?', 'How does a pitch deck differ from a GDD?'],
      o: [
        ['Ngắn, tập trung vấn đề, tiền và đội ngũ', 'Short, about problem, money and team'],
        ['Dài hơn GDD', 'Longer than a GDD'],
        ['Ghi mọi thông số level', 'Lists every level number'],
        ['Dành cho lập trình viên', 'Written for programmers'],
      ],
      a: 0,
      e: ['“Nói dài là ngủ hết.”', '“Talk long and everyone sleeps.”'],
    },
    {
      t: 'mc',
      q: ['Khi clone một game thành công, nên làm gì trước?', 'When cloning a hit, what comes first?'],
      o: [
        ['Hiểu vì sao bản gốc chạy tốt rồi mới cải thiện', 'Understand why the original works, then improve'],
        ['Thêm thật nhiều tính năng mới', 'Add lots of new features'],
        ['Đổi hết luật chơi', 'Change every rule'],
        ['Bỏ qua chỉ số', 'Ignore metrics'],
      ],
      a: 0,
      e: ['Chưa hiểu thì đừng đoán.', 'Don\'t guess before you understand.'],
    },
  ],
};
export default unit;
