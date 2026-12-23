// Ý tưởng và thử thị trường: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u15.ts.
import lecture from '../bai-giang/u15';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Ý tưởng mới đến từ biến đổi cái đã có, và phải được thị trường xác nhận.', 'New ideas come from transforming what exists, and the market must confirm them.'],
  src: ['teddy'],
  tu: [
    { t: ['SCAMPER', 'SCAMPER'], n: ['Bảy câu hỏi để vặn một ý cũ thành ý mới: thay, gộp, chỉnh, phóng to thu nhỏ, dùng việc khác, bỏ bớt, đảo ngược.', 'Seven prompts to twist an old idea: substitute, combine, adjust, modify, put to other uses, eliminate, reverse.'], dung: ['Lấy một game quen, bắt mình viết đủ bảy dòng rồi mới chọn.', 'Take a familiar game and write all seven lines before choosing.'], vd: ['Bob Eberle đặt ra cách này để nuôi óc sáng tạo cho trẻ em, trong cuốn sách năm 1971.', 'Bob Eberle created it to foster children’s creativity, in a 1971 book.'], loi: ['Dừng ở ý đầu tiên nghe hay.', 'Stopping at the first nice idea.'], src: ['wScam'] },
    { t: ['Game nhái (clone)', 'Clone'], n: ['Game rất giống một game nổi tiếng có trước. Cách chơi thường không được bảo hộ, còn hình, nhân vật, âm nhạc thì có.', 'A game very similar to an earlier hit. Mechanics are generally not protected; art, characters and music are.'], dung: ['Học cơ chế, tự làm mọi thứ người chơi nhìn và nghe thấy.', 'Learn the mechanics; make everything seen and heard yourself.'], vd: ['Threes! mất 14 tháng để làm. 2048 được cho là làm trong một cuối tuần, và nhanh chóng nổi tiếng hơn.', 'Threes! took 14 months. 2048 was reportedly built over a weekend and quickly overshadowed it.'], loi: ['Nghĩ chỉ cần đổi tên là an toàn. Năm 2012, tòa án Mỹ xử game Mino vi phạm vì chép quá sát Tetris.', 'Thinking a new name is enough. In 2012 a US court ruled that Mino copied Tetris too closely.'], src: ['wClone'] },
    { t: ['Ra mắt thử (soft launch)', 'Soft launch'], n: ['Phát hành cho một nhóm nhỏ trước để lấy ý kiến và sửa, rồi mới ra rộng.', 'Releasing to a limited audience first to gather feedback before going wide.'], dung: ['Viết trước con số nào đạt thì ra rộng, con số nào thì dừng.', 'Write down which numbers mean go and which mean stop.'], vd: ['Game di động miễn phí hay thử ở Canada, Úc, New Zealand trước khi ra ở Mỹ.', 'Free mobile games often test in Canada, Australia and New Zealand before the US.'], loi: ['Ra mắt thử mà không đo gì.', 'Soft launching without measuring.'], src: ['wSoft'] },
    { t: ['Giá một lượt cài (CPI)', 'Cost per install (CPI)'], n: ['Số tiền phải bỏ ra để có một lượt cài game.', 'What you pay for one install.'], dung: ['Lấy tiền quảng cáo chia số lượt cài. Tính riêng cho từng video quảng cáo.', 'Ad spend divided by installs, worked out per ad.'], vd: ['Ví dụ minh họa: 1.000.000đ quảng cáo được 400 lượt cài, CPI là 2.500đ.', 'Illustration: 1,000,000đ of ads for 400 installs is a CPI of 2,500đ.'], loi: ['Nghĩ CPI giữ nguyên khi tăng tiền. Tăng dần và theo dõi.', 'Assuming CPI stays the same as you spend more. Scale up slowly and watch.'], src: ['devto'] },
  ],
  lecture,
  nho: [
    ['Ý tưởng đến từ phương pháp và số lượng.', 'Ideas come from method and quantity.'],
    ['Viết riêng trước, nói chung sau.', 'Write alone first, discuss after.'],
    ['Quen thuộc cộng một chút lạ.', 'Familiar plus a little strange.'],
    ['So quảng cáo bằng giá của người còn ở lại, không chỉ giá mỗi lượt cài.', 'Compare ads by cost per retained player, not only per install.'],
    ['Quảng cáo phải giống game thật.', 'The ad must match the real game.'],
    ['Mẫu nhỏ thì chênh lệch nhỏ không nói lên gì.', 'Small samples make small gaps meaningless.'],
  ],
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
    { h: ['CTR và CPI', 'CTR and CPI'], tag: ['Đọc số', 'Reading data'], p: ['CTR = bấm ÷ xem. CPI = chi phí ÷ lượt cài. CPI thấp mà giữ chân thấp thì vẫn chưa ổn.', 'CTR = clicks ÷ views. CPI = cost ÷ installs. A low CPI with low retention is still a problem.'] },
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
    { t: 'mc', q: ['“Bạn là quả táo né con rắn” dùng chữ nào của SCAMPER?', '“You are the apple dodging the snake” uses which letter?'], o: [['R, đảo ngược', 'R, Reverse'], ['S, thay thế', 'S, Substitute'], ['E, bỏ bớt', 'E, Eliminate'], ['C, kết hợp', 'C, Combine']], a: 0, e: ['Đổi vai người đuổi và người bị đuổi.', 'Hunter and hunted swap roles.'] },
    { t: 'mc', q: ['50.000 lượt xem, 1.000 lượt bấm. CTR là?', '50,000 views, 1,000 clicks. CTR is…'], o: ['5%', '2%', ['0,5%', '0.5%'], '20%'], a: 1, e: ['1.000 ÷ 50.000 = 0,02.', '1,000 ÷ 50,000 = 0.02.'] },
    { t: 'mc', q: ['Chi 600.000 đ, được 150 lượt cài. CPI là?', '600,000 đ spent, 150 installs. CPI is…'], o: [['6.000 đ', '6,000 đ'], '400 đ', ['4.000 đ', '4,000 đ'], ['9.000 đ', '9,000 đ']], a: 2, e: ['600.000 ÷ 150 = 4.000.', '600,000 ÷ 150 = 4,000.'] },
    { t: 'mc', q: ['Video có cảnh không hề có trong game, CPI rất thấp. Rủi ro là gì?', 'A video shows scenes not in the game and CPI is very low. The risk?'], o: [['Không có rủi ro', 'None'], ['CPI sẽ âm', 'CPI turns negative'], ['Game chạy chậm', 'The game slows'], ['Người cài thất vọng, xóa ngay, và nền tảng có thể phạt quảng cáo sai sự thật', 'Disappointed players uninstall, and platforms may penalise misleading ads']], a: 3, e: ['Quảng cáo là lời hứa đầu tiên của game.', 'An ad is the game’s first promise.'] },
    { t: 'mc', q: ['Động não ra 7 ý thì 5 ý dở. Đánh giá?', '5 of 7 brainstorm ideas are bad. Your view?'], o: [['Bình thường, số lượng trước rồi mới lọc', 'Normal: quantity first, then filter'], ['Phương pháp hỏng', 'The method failed'], ['Bạn không có khiếu', 'You lack talent'], ['Nên dừng lại', 'Stop']], a: 0, e: ['Vừa nghĩ vừa chê thì không ra được ý thứ sáu.', 'Judge while generating and you never reach idea six.'] },
    { t: 'order', q: ['Từ ý tưởng tới quyết định làm:', 'From idea to go decision:'], items: [['Ra nhiều ý bằng SCAMPER', 'Generate with SCAMPER'], ['Chọn 2 ý, thử bằng giấy', 'Paper-test 2'], ['Làm bản chơi được 3 màn', 'Build 3 playable levels'], ['Quay video, chạy thử quảng cáo nhỏ', 'Record a video, run a small ad test'], ['Xem CPI và giữ chân rồi quyết', 'Decide on CPI and retention']], e: ['Mỗi bước đắt hơn bước trước, nên lọc sớm thì đỡ tốn.', 'Each step costs more than the last, so filter early.'] },
  ],
};
export default unit;
