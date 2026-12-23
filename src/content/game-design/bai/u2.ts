// Ý tưởng & Đề xuất: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u2.ts.
import lecture from '../bai-giang/u2';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Trước khi có GDD, ý tưởng phải qua 2 cửa: Concept và Proposal.', 'Before a GDD, an idea passes two gates: Concept and Proposal.'],
  src: ['ryan1'],
  tu: [
    { t: ['Bản ý tưởng (concept document)', 'Concept document'], n: ['Bản viết dài hơn lời giới thiệu: thể loại, lối chơi, tính năng, bối cảnh, người chơi mục tiêu, lịch làm và rủi ro.', 'A longer pitch: genre, gameplay, features, setting, audience, schedule and risks.'], dung: ['Mở bằng điều người chơi làm. Thế giới và nhân vật viết sau.', 'Open with what players do. World and characters come later.'], vd: ['Bài của Tim Ryan (1999) tách hẳn hai loại giấy tờ: concept và proposal, mỗi loại có danh sách mục riêng.', 'Tim Ryan’s 1999 article separates concept from proposal, each with its own list of sections.'], loi: ['Kể lịch sử thế giới mà quên lối chơi.', 'Telling the world’s history and forgetting the gameplay.'], src: ['wDev', 'ryan1'] },
    { t: ['Lời giới thiệu ngắn (elevator pitch)', 'Elevator pitch'], n: ['Phần giới thiệu ngắn, khoảng 30 giây tới 2 phút, đủ để người nghe muốn hỏi tiếp.', 'A short description, about 30 seconds to two minutes, that makes the listener want more.'], dung: ['Nói ai, làm gì, vì sao đáng chơi. Rồi dừng lại để họ hỏi.', 'Say who, what they do, and why play. Then stop and let them ask.'], vd: ['Một chuyện kể về gốc của từ này: biên tập viên Michael Caruso ở Vanity Fair phải trình ý tưởng trong lúc đi thang máy với tổng biên tập.', 'One origin story: Vanity Fair editor Michael Caruso pitched ideas to his editor-in-chief during elevator rides.'], loi: ['Cố chốt luôn trong hai phút. Mục đích là mở ra buổi nói chuyện sau.', 'Trying to close the deal in two minutes. The goal is the next conversation.'], src: ['wPitch'] },
    { t: ['Ý tưởng gọn (high concept)', 'High concept'], n: ['Tác phẩm tóm được bằng một câu ngắn mà ai nghe cũng hiểu.', 'A work whose premise fits one short, clear sentence.'], dung: ['Thử viết dạng “sẽ ra sao nếu…”. Phải giải thích thêm mới hiểu thì chưa gọn.', 'Try “what if…”. If it needs explaining, it is not high concept yet.'], vd: ['Phim Jurassic Park: “sẽ ra sao nếu ta nhân bản được khủng long?”.', 'The film Jurassic Park: “what if we could clone dinosaurs?”'], loi: ['Nghĩ high concept là ý tưởng cao siêu. Nó nghĩa là dễ tóm tắt.', 'Reading it as “lofty”. It means easy to sum up.'], src: ['wHigh'] },
    { t: ['Điểm bán riêng (USP)', 'Unique selling proposition (USP)'], n: ['Lợi ích riêng khiến sản phẩm nổi lên giữa các đối thủ. Rosser Reeves, người làm quảng cáo, đặt ra từ này.', 'The unique benefit that makes a product stand out. Ad man Rosser Reeves coined the term.'], dung: ['Thay tên game bằng tên đối thủ. Câu vẫn đúng thì chưa phải điểm riêng.', 'Swap in a rival’s name. If the line still holds, it is not unique.'], vd: ['M&M’s: “Tan trong miệng, không tan trên tay”, dựa vào lớp vỏ đường có bằng sáng chế.', 'M&M’s: “Melts in your mouth, not in your hand”, backed by a patented sugar shell.'], loi: ['Ghi “đồ họa đẹp, cốt truyện hay”.', 'Writing “great graphics, great story”.'], src: ['wUsp'] },
  ],
  lecture,
  nho: [
    ['Ý tưởng tả thế giới, Concept tả người chơi làm gì.', 'An idea describes a world, a concept describes what players do.'],
    ['Bắt đầu từ động từ, không từ cốt truyện.', 'Start from verbs, not from story.'],
    ['Hook phải thấy được trong một hình hoặc một đoạn ngắn.', 'A hook must show in one picture or a short clip.'],
    ['Nghiên cứu cả game thất bại.', 'Study the failures too.'],
    ['Doanh thu trình bày ba kịch bản kèm giả định.', 'Show revenue as three scenarios with assumptions.'],
    ['Thử rủi ro lớn nhất trước tiên.', 'Test the biggest risk first.'],
  ],
  notes: [
    {
      h: ['Tài liệu để làm gì?', 'Why document at all?'],
      tag: ['Mục đích', 'Purpose'],
      p: ['Truyền đạt tầm nhìn đủ chi tiết để làm ra được. Tài liệu không thay thế họp bàn; nó ghi lại điều cả team đã đồng thuận. Với producer, đó là “kinh thánh” cần bảo vệ.', 'Communicate the vision in enough detail to build it. Documents don\'t replace discussion; they record what the team agreed. For the producer it is the “bible” to enforce.'],
    },
    {
      h: ['Concept 1–2 trang', 'The 1–2 page Concept'],
      tag: ['Concept', 'Concept'],
      p: ['Gồm: Giới thiệu (1 câu hấp dẫn), Bối cảnh (tùy chọn), Mô tả (viết ngôi “bạn”, không nói click chuột), Tính năng chính (như chữ sau hộp game), Thể loại, Nền tảng, Concept art (tùy chọn).', 'Contains: Introduction (one exciting sentence), Background (optional), Description (second person, no mouse clicks), Key features (like back-of-box text), Genre, Platform, Concept art (optional).'],
      ex: {
        n: 'concept.md',
        l: [
          ['Một câu giới thiệu gồm:', 'One-sentence intro holds:'],
          ['tên · thể loại · hướng đi', 'title · genre · direction'],
          ['bối cảnh · điểm khác biệt · nền tảng', 'setting · edge · platform'],
        ],
      },
    },
    {
      h: ['Lỗi hay gặp ở Concept', 'Common Concept mistakes'],
      tag: ['Lỗi', 'Mistakes'],
      p: ['Xin quá nhiều nguồn lực, thiếu nội dung (“X gặp Y” là chưa đủ), không vui, viết cẩu thả, bỏ cuộc sớm. Mẹo: liệt kê các động từ của người chơi (bắn, xây, ghép...) và hỏi mỗi động từ có vui không.', 'Asking for too much, lacking content (“X meets Y” isn\'t enough), not fun, sloppy writing, giving up early. Tip: list the player verbs (shoot, build, match...) and ask if each one is fun.'],
      tip: ['“Đồ họa đẹp” không phải tính năng chính, trừ khi nó thật sự nổi bật.', '“Great graphics” isn\'t a key feature unless it truly stands out.'],
    },
    {
      h: ['Proposal để xin nguồn lực', 'The Proposal wins resources'],
      tag: ['Proposal', 'Proposal'],
      p: ['Gồm: Concept đã sửa, Phân tích thị trường, Phân tích kỹ thuật (tính năng thử nghiệm, rủi ro, phương án thay thế, nhân lực, lịch), Pháp lý, Chi phí & doanh thu (3 kịch bản: bi quan, kỳ vọng, lạc quan), Mỹ thuật.', 'Contains: revised Concept, Market analysis, Technical analysis (experimental features, risks, alternatives, resources, schedule), Legal, Cost & revenue (pessimistic, expected, optimistic), Art.'],
      tip: ['Tránh “con số ma thuật”: mọi số phải có nguồn hoặc cách tính.', 'Avoid “magic numbers”: every figure needs a source or a calculation.'],
    },
    { h: ['Một câu có 4 mảnh', 'Four parts of a one-liner'], tag: ['Mẹo viết', 'Writing'], p: ['Ai, làm gì, để làm gì, có gì lạ. Bỏ các từ khen như “độc đáo”, “hấp dẫn”.', 'Who, does what, why, and the twist. Cut praise words such as “unique” or “exciting”.'] },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Phần Mô tả trong Concept nên viết ở ngôi nào?', 'Which person should the Concept description use?'],
      o: [
        ['Ngôi thứ hai: “bạn”', 'Second person: “you”'],
        ['Ngôi thứ ba: “người dùng click...”', 'Third person: “the user clicks...”'],
        ['Dạng code', 'As code'],
        ['Dạng bảng số', 'As a number table'],
      ],
      a: 0,
      e: ['Kể trải nghiệm của người chơi, không nói thao tác chuột.', 'Narrate the player\'s experience, no mouse clicks.'],
    },
    {
      t: 'fill',
      q: ['Câu giới thiệu Concept cần nêu điểm gì làm game khác biệt?', 'What does the intro name that sets the game apart?'],
      doc: { n: 'concept.md', l: [['tên · thể loại · hướng đi', 'title · genre · direction'], ['bối cảnh · ___ · nền tảng', 'setting · ___ · platform']] },
      o: [['điểm khác biệt (edge)', 'edge'], ['giá tiền', 'price'], ['tên công ty', 'company name'], ['số trang', 'page count']],
      a: 0,
      e: ['“Edge” là thứ khiến game nổi bật so với đối thủ.', 'The edge is what makes it stand out.'],
    },
    {
      t: 'mc',
      q: ['“Candy Crush gặp Dark Souls” là Concept...', '“Candy Crush meets Dark Souls” as a Concept is...'],
      o: [
        ['Đủ rồi, ai cũng hiểu', 'Enough, everyone gets it'],
        ['Thiếu nội dung, cần mô tả thêm', 'Lacking content, needs more'],
        ['Lỗi pháp lý', 'A legal error'],
        ['Một Proposal hoàn chỉnh', 'A complete Proposal'],
      ],
      a: 1,
      e: ['Câu ghép tên game là chưa đủ để đánh giá.', 'Mash-up names alone can\'t be evaluated.'],
    },
    {
      t: 'mc',
      q: ['Doanh thu trong Proposal nên trình bày thế nào?', 'How should revenue be projected?'],
      o: [
        ['Một con số đẹp', 'One nice number'],
        ['3 kịch bản: bi quan, kỳ vọng, lạc quan', '3 cases: pessimistic, expected, optimistic'],
        ['Không cần', 'Not needed'],
        ['Theo cảm giác', 'By gut feeling'],
      ],
      a: 1,
      e: ['Ba kịch bản giúp người duyệt thấy rủi ro.', 'Three cases show reviewers the risk.'],
    },
    {
      t: 'mc',
      q: ['Việc nào nằm trong Phân tích kỹ thuật?', 'Which belongs in the Technical analysis?'],
      o: [
        ['Rủi ro và phương án thay thế', 'Risks and alternatives'],
        ['Màu logo', 'Logo colour'],
        ['Lời thoại nhân vật', 'Character dialogue'],
        ['Giá bán lẻ', 'Retail price'],
      ],
      a: 0,
      e: ['Liệt kê rủi ro giúp người duyệt tin tưởng hơn.', 'Listing risks builds reviewer confidence.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp thứ tự tài liệu từ ý tưởng đến duyệt:', 'Order the documents from idea to approval:'],
      items: [
        ['Concept 1–2 trang', '1–2 page Concept'],
        ['Góp ý từ marketing, tài chính', 'Feedback from marketing, finance'],
        ['Proposal đầy đủ', 'Full Proposal'],
        ['Thuyết trình cho người duyệt', 'Present to decision makers'],
      ],
      e: ['Concept → góp ý → Proposal → thuyết trình.', 'Concept → feedback → Proposal → presentation.'],
    },
    { t: 'mc', q: ['Câu giới thiệu nào giúp người nghe hình dung ra lối chơi?', 'Which one-liner lets you picture the gameplay?'], o: [['Bạn là bưu tá trên đảo gió, thả diều để đưa thư qua vực', 'You are a postman on a windy island, flying kites to send mail across cliffs'], ['Một cuộc phiêu lưu đầy cảm xúc', 'An emotional adventure'], ['Game nhập vai thế hệ mới', 'A next-generation RPG'], ['Trải nghiệm chưa từng có', 'An experience like no other']], a: 0, e: ['Có vai, có động từ, có mục tiêu và một chi tiết lạ.', 'It has a role, a verb, a goal and an odd detail.'] },
    { t: 'mc', q: ['Bạn thử bản giấy với 6 người, 5 người thích. Viết thế nào cho trung thực?', 'Your paper test had 6 people and 5 liked it. How do you report it honestly?'], o: [['“83% thị trường yêu thích”', '“83% of the market loves it”'], ['“5 trên 6 người chơi thử muốn chơi tiếp, mẫu còn nhỏ”', '“5 of 6 testers wanted another round; small sample”'], ['“Hầu hết mọi người đều mê”', '“Almost everyone loves it”'], ['Không nhắc tới', 'Leave it out']], a: 1, e: ['Mẫu nhỏ vẫn có giá trị nếu nói rõ là nhỏ.', 'A small sample is still useful when you say it is small.'] },
    { t: 'mc', q: ['Phần “đề nghị” tốt cần có gì?', 'What makes a good ask?'], o: [['Lời cảm ơn dài', 'A long thank-you'], ['Danh sách mọi tính năng', 'Every feature'], ['Xin bao nhiêu, trong bao lâu, và khi nào thì dừng', 'How much, for how long, and when to stop'], ['Doanh thu 5 năm tới', 'Five years of revenue']], a: 2, e: ['Điều kiện dừng làm người duyệt yên tâm hơn, vì họ biết mình mất tối đa bao nhiêu.', 'A stop condition reassures reviewers: they know the most they can lose.'] },
    { t: 'mc', q: ['Bản đề xuất nói game “không có đối thủ nào”. Người duyệt sẽ nghĩ gì?', 'A proposal claims “no competitors”. What will the reviewer think?'], o: [['Ý tưởng chắc chắn thắng', 'The idea is a sure win'], ['Không cần xem tiếp phần rủi ro', 'The risk section can be skipped'], ['Nên tăng ngân sách', 'The budget should go up'], ['Người viết chưa tìm hiểu đủ', 'The author has not looked hard enough']], a: 3, e: ['Người chơi luôn có lựa chọn khác cho cùng khoảng thời gian đó.', 'Players always have something else to do with that time.'] },
    { t: 'order', q: ['Sắp xếp một bản đề xuất ngắn:', 'Order a short proposal:'], items: [['Một câu giới thiệu', 'One-liner'], ['Lối chơi trong một phút', 'A minute of gameplay'], ['Khác gì so với game gần giống', 'What differs from close games'], ['Phạm vi và rủi ro', 'Scope and risks'], ['Lời đề nghị cụ thể', 'The specific ask']], e: ['Hiểu game trước, rồi mới xét giá và quyết định.', 'First understand the game, then its cost, then decide.'] },
    { t: 'mc', q: ['Động từ nào hợp làm lõi một game hơn cả?', 'Which verb is the best core for a game?'], o: [['Trải nghiệm', 'Experience'], ['Kéo, thả, giữ thăng bằng', 'Drag, drop, balance'], ['Cảm nhận', 'Feel'], ['Khám phá bản thân', 'Discover yourself']], a: 1, e: ['Động từ tốt là việc ngón tay làm được và thử được bằng giấy.', 'A good verb is something fingers can do and paper can test.'] },
  ],
};
export default unit;
