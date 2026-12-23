// Canvas & MVP: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u4.ts.
import lecture from '../bai-giang/u4';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Cách Đại học Tartu dạy sinh viên viết GDD ngắn gọn cho dự án đầu tay.', 'How the University of Tartu teaches a short GDD for a first project.'],
  src: ['ut'],
  tu: [
    { t: ['Bản nhỏ nhất dùng được (MVP)', 'Minimum viable product (MVP)'], n: ['Theo Eric Ries, là bản giúp nhóm học được nhiều nhất về người dùng mà tốn ít công nhất.', 'Per Eric Ries, the version that lets a team learn the most about users with the least effort.'], dung: ['Viết câu hỏi trước, rồi chỉ làm những gì cần để trả lời câu đó.', 'Write the question first, then build only what answers it.'], vd: ['Robot làm cỏ Rippa của Đại học Sydney: nhóm đã biết máy phân biệt được cỏ với cây trồng, nên bản MVP dùng để hỏi chuyện khác, là nó có đáng tiền ở trang trại thật không.', 'The University of Sydney’s Rippa robot: the team already knew it could tell weeds from crops, so the MVP asked something else, whether it pays off on a working farm.'], loi: ['Nghĩ MVP là game đủ thứ nhưng làm ẩu.', 'Thinking an MVP is the full game done badly.'], src: ['wMvp'] },
    { t: ['Bản thử (prototype)', 'Prototype'], n: ['Bản làm nhanh để thử một ý tưởng. Nhiều bản chỉ làm bằng giấy.', 'A quick build to test an idea. Many are made of paper.'], dung: ['Mỗi bản trả lời một câu hỏi. Xong thì được phép vứt đi.', 'One prototype, one question. You may throw it away after.'], vd: ['Baba Is You bắt đầu từ một bản làm ở Nordic Game Jam 2017, rồi mới thành game bán được.', 'Baba Is You began as an entry at the 2017 Nordic Game Jam before becoming a commercial success.'], loi: ['Vẽ đẹp bản thử rồi tiếc không dám bỏ.', 'Polishing it, then being unable to let go.'], src: ['wDev', 'wJam'] },
    { t: ['MoSCoW', 'MoSCoW'], n: ['Cách xếp ưu tiên thành bốn nhóm: phải có, nên có, có thì tốt, lần này không làm. Dai Clegg đưa ra năm 1994.', 'Prioritising into four groups: must, should, could, won’t have this time. Devised by Dai Clegg in 1994.'], dung: ['Xếp nhóm “lần này không làm” trước, vì đó là nhóm khó nói ra nhất.', 'Fill “won’t have” first; it is the hardest to say.'], vd: ['Ví dụ minh họa cho game ghép ô: đổi ô và nổ ô là phải có, cửa hàng là lần này không làm.', 'Illustration for a match-3: swapping and clearing are musts, the shop is a won’t.'], loi: ['Xếp tất cả vào phải có.', 'Putting everything under must.'], src: ['wMos'] },
    { t: ['Tiền sản xuất (pre-production)', 'Pre-production'], n: ['Giai đoạn lập kế hoạch: nghĩ ý tưởng, viết tài liệu đầu tiên, làm bản thử.', 'The planning phase: ideas, first documents, prototypes.'], dung: ['Chỉ bước sang sản xuất khi phần cốt lõi đã có người ngoài chơi và muốn chơi lại.', 'Move to production only once outsiders play the core and want another go.'], vd: ['Spore được lên kế hoạch từ 1999 và ra mắt năm 2008.', 'Spore’s planning began in 1999; it shipped in 2008.'], loi: ['Nhảy thẳng vào vẽ và làm nội dung.', 'Jumping straight to art and content.'], src: ['wDev'] },
  ],
  lecture,
  nho: [
    ['Một trang canvas làm mâu thuẫn hiện ra sớm.', 'A one-page canvas exposes contradictions early.'],
    ['MVP là thí nghiệm có câu hỏi, không phải game bị cắt bớt.', 'An MVP is an experiment with a question, not a cut-down game.'],
    ['Bản thử nào cũng chỉ trả lời một câu.', 'One prototype, one question.'],
    ['Viết điều kiện dừng trước khi thử.', 'Write the stop condition before testing.'],
    ['Cắt trên giấy rẻ hơn cắt ở tháng cuối.', 'Cutting on paper is cheaper than cutting in the last month.'],
    ['Ước lượng ba con số, rồi cộng thêm phần sửa lỗi.', 'Estimate with three numbers, then add bug time.'],
  ],
  notes: [
    {
      h: ['Tóm tắt bằng 6 câu hỏi', 'Summary in 6 questions'],
      tag: ['Tóm tắt', 'Summary'],
      p: ['Mục tiêu của người chơi? Bắt đầu thế nào, làm gì? Game phản hồi hành động ra sao? Game thay đổi theo thời gian, tiến độ thế nào? Người chơi phải làm gì để theo kịp? Thắng, thua thế nào?', 'What is the player\'s aim? How do they start and what do they do? How does the game respond? How does it change over time or progress? What must the player do to keep up? How do they fail and succeed?'],
    },
    {
      h: ['Game Design Canvas', 'Game Design Canvas'],
      tag: ['Công cụ', 'Tool'],
      p: ['Một trang chia ô để nhìn toàn cảnh. Các ô cần mô tả kỹ: nghiên cứu thị trường (kèm ảnh game tương tự), meta-game, cốt truyện/bối cảnh/chủ đề, phong cách hình ảnh, mockup màn đầu.', 'A one-page grid for the big picture. Cells to detail: market research (with screenshots of similar games), meta-game, story/setting/theme, visual style, first-level mockup.'],
    },
    {
      h: ['MVP', 'MVP'],
      tag: ['Phạm vi', 'Scope'],
      p: ['Minimum Viable Product: bản nhỏ nhất chơi được để kiểm chứng ý tưởng. GDD kết thúc bằng danh sách việc cần làm cho MVP.', 'Minimum Viable Product: the smallest playable build that tests the idea. The GDD ends with a task list for the MVP.'],
      tip: ['Prototype giấy: nêu ý định, phạm vi, mục đích, quy mô rồi mới làm.', 'Paper prototype: state intention, scope, purpose and scale first.'],
    },
    {
      h: ['Pitch 3 phút', 'The 3-minute pitch'],
      tag: ['Thuyết trình', 'Pitch'],
      p: ['2–4 slide, 3 phút nói về: đội, ý tưởng game, MVP dự kiến cho mốc đầu; 1 phút hỏi đáp.', '2–4 slides, 3 minutes on: the team, the game idea, the planned MVP for the first milestone; 1 minute Q&A.'],
    },
    { h: ['Cắt bằng con số', 'Cut with numbers'], tag: ['Phạm vi', 'Scope'], p: ['Ước lượng giờ từng việc, so với giờ có thật, chừa khoảng một phần ba cho sửa lỗi và việc quên tính.', 'Estimate each task, compare with real hours, and keep about a third for bugs and forgotten work.'], tip: ['Một phần ba là kinh nghiệm làm việc, hãy chỉnh theo lịch sử của chính bạn.', 'A third is a rule of thumb; adjust it to your own history.'] },
  ],
  ex: [
    {
      t: 'mc',
      q: ['MVP là gì?', 'What is an MVP?'],
      o: [
        ['Bản nhỏ nhất chơi được để kiểm chứng ý tưởng', 'Smallest playable build that tests the idea'],
        ['Người chơi giỏi nhất', 'Most valuable player'],
        ['Bản đầy đủ mọi tính năng', 'Build with every feature'],
        ['Trailer quảng cáo', 'A trailer'],
      ],
      a: 0,
      e: ['Minimum Viable Product.', 'Minimum Viable Product.'],
    },
    {
      t: 'fill',
      q: ['Hoàn thành câu hỏi tóm tắt còn thiếu:', 'Complete the missing summary question:'],
      doc: {
        n: 'summary.md',
        l: [['1. Mục tiêu của người chơi?', '1. The player\'s aim?'], ['...', '...'], ['6. Người chơi ___ thế nào?', '6. How does the player ___?']],
      },
      o: [['thắng và thua', 'fail and succeed'], ['mua skin', 'buy skins'], ['đổi tên', 'rename'], ['đăng nhập', 'log in']],
      a: 0,
      e: ['Điều kiện thắng/thua luôn phải rõ.', 'Win and lose conditions must be clear.'],
    },
    {
      t: 'mc',
      q: ['Ô “nghiên cứu thị trường” nên kèm gì?', 'What goes with the “market research” cell?'],
      o: [
        ['Ảnh chụp game tương tự', 'Screenshots of similar games'],
        ['Mã nguồn', 'Source code'],
        ['Hóa đơn', 'Invoices'],
        ['Nhạc nền', 'Background music'],
      ],
      a: 0,
      e: ['So sánh với game cùng loại để thấy chỗ đứng.', 'Compare with similar games to find your place.'],
    },
    {
      t: 'mc',
      q: ['Pitch 3 phút nói về những gì?', 'What does the 3-minute pitch cover?'],
      o: [
        ['Đội, ý tưởng, MVP mốc đầu', 'Team, idea, first-milestone MVP'],
        ['Toàn bộ code', 'All the code'],
        ['Lịch sử ngành game', 'Game industry history'],
        ['Giá cổ phiếu', 'Stock price'],
      ],
      a: 0,
      e: ['Ngắn, đúng 3 ý.', 'Short, three points.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp các mục của GDD kiểu Tartu:', 'Order the Tartu-style GDD:'],
      items: [
        ['Tên game và thành viên', 'Game name and members'],
        ['Tóm tắt 6 câu hỏi', '6-question summary'],
        ['Game Design Canvas', 'Game Design Canvas'],
        ['Mô tả chi tiết các ô', 'Detailed cell descriptions'],
        ['Danh sách việc cho MVP', 'MVP task list'],
      ],
      e: ['Từ tổng quan đến việc cụ thể.', 'From overview to concrete tasks.'],
    },
    { t: 'mc', q: ['Bạn có 40 giờ. Các việc cộng lại 38 giờ. Vì sao vẫn nên cắt bớt?', 'You have 40 hours and tasks add up to 38. Why still cut?'], o: [['Chưa có giờ cho lỗi và việc quên tính', 'There is no time for bugs and forgotten work'], ['Để nghỉ sớm', 'To finish early'], ['Vì 38 là số chẵn', 'Because 38 is even'], ['Không nên cắt', 'You should not']], a: 0, e: ['Ước lượng ban đầu thường thiếu, vì ta chỉ đếm việc mình nhớ ra.', 'First estimates run short because we only count what we remember.'] },
    { t: 'mc', q: ['Đâu là câu hỏi tốt cho một MVP?', 'Which is a good MVP question?'], o: [['Game có thành công không?', 'Will the game succeed?'], ['Người chơi có tự muốn thử thêm một lần lai nữa không?', 'Do players want to try one more crossing unprompted?'], ['Đồ họa có đẹp không?', 'Is the art pretty?'], ['Nên đặt tên game là gì?', 'What should we call it?']], a: 1, e: ['Câu hỏi tốt trả lời được bằng quan sát trong một buổi.', 'A good question can be answered by watching one session.'] },
    { t: 'mc', q: ['Theo MoSCoW, “sổ sưu tập có tranh vẽ riêng từng loài” ở bản đầu thuộc nhóm nào?', 'In MoSCoW, “a book with unique art per species” in version one is…'], o: [['Must, bắt buộc', 'Must'], ['Không thuộc nhóm nào', 'None'], ['Could, có thì tốt', 'Could, nice to have'], ['Lỗi thiết kế', 'A design bug']], a: 2, e: ['Lõi vẫn chạy với sổ chỉ có chữ, nên tranh là phần thêm.', 'The core works with a text-only book, so art is an extra.'] },
    { t: 'order', q: ['Sắp xếp cách đi từ canvas tới bản thử:', 'Order the path from canvas to prototype:'], items: [['Trả lời 6 câu hỏi', 'Answer the 6 questions'], ['Tìm câu hỏi rủi ro nhất', 'Find the riskiest question'], ['Chọn ít việc nhất để trả lời nó', 'Pick the least work that answers it'], ['Ước lượng giờ rồi cắt', 'Estimate hours and cut'], ['Làm và cho người khác chơi', 'Build it and let others play']], e: ['Rủi ro đi trước, tính năng đi sau.', 'Risk first, features later.'] },
    { t: 'mc', q: ['Người chơi thử MVP nói “đồ họa xấu quá”. Nên làm gì?', 'An MVP tester says “the art is ugly”. What do you do?'], o: [['Cảm ơn, ghi lại, và nhìn xem họ có hiểu và muốn chơi tiếp không', 'Thank them, note it, and watch if they understand and keep playing'], ['Thuê họa sĩ ngay', 'Hire an artist now'], ['Bỏ ý tưởng', 'Drop the idea'], ['Giải thích rằng họ sai', 'Explain they are wrong']], a: 0, e: ['MVP này hỏi về luật lai, không hỏi về hình.', 'This MVP asks about crossing rules, not looks.'] },
    { t: 'mc', q: ['Pitch 3 phút, bạn nên để dành bao lâu cho hình ảnh hoặc bản chơi được?', 'In a 3-minute pitch, what earns the most time?'], o: [['Giới thiệu bản thân 2 phút', 'Two minutes on yourself'], ['Cho xem lối chơi càng sớm càng tốt, chiếm phần lớn thời gian', 'Show the gameplay early and for most of it'], ['Đọc hết slide', 'Read every slide'], ['Bảng doanh thu', 'The revenue table']], a: 1, e: ['Người nghe tin điều họ thấy chuyển động hơn điều được kể.', 'People trust what they see moving over what they are told.'] },
  ],
};
export default unit;
