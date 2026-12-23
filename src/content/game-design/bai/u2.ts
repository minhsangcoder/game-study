// Ý tưởng & Đề xuất: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u2.ts.
import lecture from '../bai-giang/u2';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Trước khi có GDD, ý tưởng phải qua 2 cửa: Concept và Proposal.', 'Before a GDD, an idea passes two gates: Concept and Proposal.'],
  src: ['ryan1'],
  lecture,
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
  ],
};
export default unit;
