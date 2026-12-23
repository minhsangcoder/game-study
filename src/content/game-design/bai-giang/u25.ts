// Bài giảng: Tài liệu truyện và quy trình.
import type { Block } from '../../types';

const lecture: Block[] = [
  { k: 'h', t: ['Truyện hay mà không ai dựng được', 'A good story nobody can build'] },
  { k: 'p', t: ['Bạn gửi cho đội 40 trang truyện viết như tiểu thuyết. Họa sĩ hỏi: “Cần vẽ mấy phòng?”. Lập trình viên hỏi: “Biến nào lưu lại?”. Người dựng màn hỏi: “Lúc đó người chơi bấm gì?”. Cả ba câu đều có lý, và 40 trang của bạn không trả lời câu nào.', 'You send the team 40 pages of prose. The artist asks “How many rooms?”. The programmer asks “What gets saved?”. The level designer asks “What is the player pressing?”. All fair questions, and your 40 pages answer none.'] },
  { k: 'p', t: ['Darby McDevitt, người từng viết Assassin’s Creed: Bloodlines, tóm gọn: “Viết là thiết kế” (Writing is design). Người viết nên làm việc như một nhà thiết kế ngay từ đầu. Bài này là phần giấy tờ của việc đó.', 'Darby McDevitt, writer on Assassin’s Creed: Bloodlines, puts it simply: “Writing is design.” Treat the writer as a designer from day one. This lesson covers the paperwork side.'] },

  { k: 'h', t: ['Người viết và narrative designer', 'Writer and narrative designer'] },
  { k: 'bang', head: [['', ''], ['Người viết (game writer)', 'Game writer'], ['Narrative designer', 'Narrative designer']], rows: [
    [['Câu hỏi chính', 'Main question'], ['Nhân vật nói gì?', 'What do they say?'], ['Người chơi trải qua câu chuyện bằng cách nào?', 'How does the player live the story?']],
    [['Sản phẩm', 'Output'], ['Thoại, mô tả, nhật ký', 'Dialogue, descriptions, logs'], ['Cấu trúc, hệ thống thoại, nhiệm vụ, kế hoạch', 'Structure, dialogue systems, quests, plans']],
    [['Ví dụ', 'Example'], ['Câu người soát vé nói dối để giúp bạn', 'The inspector’s kind lie'], ['Luật để câu đó chỉ hiện khi vé của bạn sai ngày', 'The rule that plays it only when your ticket has the wrong date']],
  ] },
  { k: 'p', t: ['Brian Mitsoda nhấn mạnh narrative designer **cũng viết**, nhưng còn thiết kế cấu trúc, công cụ và kế hoạch sản xuất; phần viết nhiều khi đến sau cùng. Ở đội nhỏ, một người thường làm cả hai.', 'Brian Mitsoda stresses that narrative designers **do write**, but they also design structure, tools and production plans, and writing often comes last. In a small team one person usually does both.'] },

  { k: 'h', t: ['Bốn tài liệu, từ ngắn đến dài', 'Four documents, short to long'] },
  { k: 'bang', head: [['Tài liệu', 'Document'], ['Dài', 'Length'], ['Ai đọc', 'Read by'], ['Khóa khi nào', 'Lock when']], rows: [
    [['1. Tóm tắt truyện, kể cả kết', '1. Story summary, ending included'], ['1–4 trang', '1–4 pages'], ['Cả đội', 'Everyone'], ['Trước khi sản xuất', 'Before production']],
    [['2. Dàn ý chi tiết theo cảnh', '2. Detailed scene outline'], ['Mỗi cảnh vài dòng', 'A few lines per scene'], ['Người dựng màn, họa sĩ', 'Level designers, artists'], ['Đầu giai đoạn sản xuất', 'Early production']],
    [['3. Bảng nhân vật và giọng nói', '3. Character and voice sheet'], ['Mỗi người nửa trang', 'Half a page each'], ['Người viết, diễn viên', 'Writers, actors'], ['Trước khi viết thoại', 'Before dialogue']],
    [['4. Bảng thoại', '4. Dialogue sheet'], ['Hàng trăm đến hàng nghìn dòng', 'Hundreds to thousands of rows'], ['Lập trình, dịch, thu âm', 'Code, translation, audio'], ['Trước khi thu âm', 'Before recording']],
  ] },
  { k: 'p', t: ['Độ dài 1 đến 4 trang của bản tóm tắt là lời khuyên của McDevitt, kèm theo một câu nữa: xin duyệt sớm ở **từng bước**. Sửa bản tóm tắt mất một buổi. Sửa sau khi đã thu âm thì phải gọi lại diễn viên.', 'The 1–4 page length is McDevitt’s advice, along with getting quick sign-off at **every step**. Fixing a summary takes an afternoon. Fixing it after recording means calling actors back.'] },
  { k: 'p', t: ['Dưới đây là mẫu điền sẵn bằng **Celeste**. Đây là bản đọc lại để học, không phải tài liệu thật của studio. Bạn có thể đưa bản nháp của mình vào công cụ để xếp theo khung này:', 'Below is a sample filled in with **Celeste**. It is a study re-analysis, not the studio’s real document. You can drop your own draft into the tool to arrange it the same way:'] },
  { k: 'mau', id: 'cot-truyen' },

  { k: 'h', t: ['Bảng thoại: mỗi câu một dòng', 'The dialogue sheet: one line per row'] },
  { k: 'bang', head: [['Mã', 'ID'], ['Ai nói', 'Speaker'], ['Câu thoại', 'Line'], ['Khi nào', 'When'], ['Ghi chú', 'Notes']], rows: [
    ['VE_010', ['Người soát vé', 'Inspector'], ['“Vé hợp lệ. Cứ ngồi đó đi.”', '“Ticket’s fine. Stay in your seat.”'], ['Bạn đưa vé sai ngày, lần đầu', 'You show the wrong-date ticket, first time'], ['Nói dối để giúp. Không nhìn vào ngày', 'Lying to help. Avoids looking at the date']],
    ['VE_011', ['Người soát vé', 'Inspector'], ['“Đã bảo hợp lệ rồi mà.”', '“It’s fine, I said.”'], ['Lần hai trở đi', 'Second time on'], ['Hạ giọng, liếc trưởng tàu', 'Lower voice, glances at the conductor']],
    ['VE_020', ['Hành khách', 'Passenger'], ['“Vé này là vé của ngày mai.”', '“This ticket is for tomorrow.”'], ['Người chơi chọn', 'Player choice'], ['Chống', 'Reject']],
  ] },
  { k: 'list', items: [
    ['**Mã không bao giờ đổi**, kể cả khi sửa câu. File âm thanh và bản dịch đều bám vào mã.', '**IDs never change**, even when the line does. Audio and translations depend on them.'],
    ['Đánh số cách 10 để chen được câu mới vào giữa.', 'Number in tens so new lines fit between.'],
    ['Cột ghi chú nói **hoàn cảnh và ý định**, không chỉ “buồn”.', 'Notes give **situation and intent**, not just “sad”.'],
  ] },
  { k: 'hoi', q: ['Bạn sửa một câu thoại đã dịch sang ba tiếng. Cách nào đúng?', 'You edit a line already translated into three languages. What is right?'], o: [['Đổi mã thành VE_010_moi', 'Rename it VE_010_new'], ['Giữ mã, đánh dấu ba bản dịch là cần xem lại', 'Keep the ID and flag the translations for review'], ['Xóa dòng, thêm dòng mới ở cuối bảng', 'Delete it and add a row at the end']], a: 1, e: ['Giữ mã thì code và âm thanh không gãy, còn dấu “cần xem lại” báo cho người dịch.', 'Keeping the ID protects code and audio, and the flag tells translators.'] },

  { k: 'h', t: ['Chơi thử truyện khi chưa có hình', 'Testing the story before there is art'] },
  { k: 'p', t: ['Truyện cũng cần nguyên mẫu. Viết bằng Ink hoặc Twine, cho một người chơi trên màn hình toàn chữ, rồi hỏi bốn câu:', 'Stories need prototypes too. Write it in Ink or Twine, let someone play it as plain text, then ask:'] },
  { k: 'list', num: true, items: [
    ['Kể lại chuyện cho mình nghe. (Họ quên đoạn nào?)', 'Tell me the story back. (What did they forget?)'],
    ['Nhân vật này muốn gì?', 'What does this character want?'],
    ['Bạn bấm cho qua ở đoạn nào?', 'Where did you skip?'],
    ['Lựa chọn nào làm bạn dừng lại nghĩ?', 'Which choice made you stop and think?'],
  ] },

  { k: 'them', b: [
    { k: 'h', t: ['Ước lượng khối lượng viết', 'Estimating the writing load'] },
    { k: 'p', t: ['Đếm trước khi hứa. Các con số dưới đây là **giả định minh họa**, hãy thay bằng số đo của đội bạn:', 'Count before you promise. The numbers below are **illustrative assumptions**; replace them with your own team’s:'] },
    { k: 'ma', n: 'uoc-luong', l: [
      'Cảnh chính:        12 cảnh × 300 từ            =  3.600 từ',
      'Cảnh phụ:           8 cảnh × 150 từ            =  1.200 từ',
      'Bark:              20 tình huống × 6 câu × 8 từ =    960 từ',
      'Đồ vật, nhật ký:   30 món × 25 từ              =    750 từ',
      '                                       Tổng    =  6.510 từ',
      '',
      'Viết và sửa ở tốc độ 500 từ xong hẳn mỗi ngày:  6.510 / 500 ≈ 13 ngày',
    ] },
    { k: 'p', t: ['Để thấy con số có thể đi xa tới đâu: bản Final Cut của **Disco Elysium** có hơn 1,2 triệu từ. Đó là việc của cả một đội trong nhiều năm. Dự án đầu tay nên nằm ở vài nghìn từ.', 'To see how far it can go: the Final Cut of **Disco Elysium** has over 1.2 million words. That took a team years. A first project should stay at a few thousand.'] },
    { k: 'p', t: ['McDevitt cũng lưu ý thoại lặt vặt có thể chiếm chỗ **ngang với thoại chính**. Người mới hay quên phần này, rồi vỡ kế hoạch ở tháng cuối.', 'McDevitt also notes that incidental dialogue can take as much space **as the main script**. Beginners forget it and blow the schedule in the last month.'] },
    { k: 'h', t: ['Kiểm tra bảng thoại bằng máy', 'Letting a script check the sheet'] },
    { k: 'p', t: ['Xuất bảng ra dữ liệu rồi cho máy bắt lỗi mà mắt người dễ sót: mã trùng, câu quá dài cho khung thoại, thiếu ghi chú.', 'Export the sheet and let a script catch what eyes miss: duplicate IDs, lines too long for the box, missing notes.'] },
    { k: 'ma', n: 'kiem-thoai.js', l: [
      'const rows = [',
      "  { id: 'VE_010', who: 'Soát vé', text: 'Vé hợp lệ. Cứ ngồi đó đi.', note: 'Nói dối để giúp' },",
      "  { id: 'VE_010', who: 'Hành khách', text: 'Vé này là vé của ngày mai.', note: '' },",
      '];',
      'const MAX = 90;                     // số ký tự vừa khung thoại, đo trên máy thật',
      'const seen = new Set(), errors = [];',
      'for (const r of rows) {',
      '  if (seen.has(r.id)) errors.push(`${r.id}: trùng mã`);',
      '  if (r.text.length > MAX) errors.push(`${r.id}: dài ${r.text.length} ký tự`);',
      '  if (!r.note) errors.push(`${r.id}: thiếu ghi chú`);',
      '  seen.add(r.id);',
      '}',
      "console.log(errors);   // [ 'VE_010: trùng mã', 'VE_010: thiếu ghi chú' ]",
    ] },
    { k: 'nho', kind: 'luu-y', t: ['Bản dịch thường dài ngắn khác bản gốc. Chừa chỗ trống trong khung thoại, và thử bằng câu dài nhất ở từng ngôn ngữ.', 'Translations rarely match the original length. Leave slack in the box and test the longest line in each language.'] },
    { k: 'h', t: ['Khi màn chơi đổi, thoại đổi theo', 'When levels change, so must the lines'] },
    { k: 'p', t: ['McDevitt nhắc: người dựng màn đổi bản đồ mà không báo thì thoại thành sai. Câu “rẽ trái ở cây cầu” vô nghĩa khi cầu đã bị xóa. Hai cách phòng:', 'McDevitt warns that map changes nobody mentions make dialogue obsolete. “Turn left at the bridge” means nothing once the bridge is gone. Two defences:'] },
    { k: 'list', items: [
      ['Ghi mã cảnh vào bảng thoại. Cảnh nào đổi thì lọc ra đúng các câu cần đọc lại.', 'Store the scene ID in the sheet, so a changed scene filters its lines for review.'],
      ['Tránh nói hướng cụ thể trong thoại quan trọng: “Đi về phía ánh đèn” sống lâu hơn “rẽ trái”.', 'Avoid exact directions in key lines: “Head for the light” outlives “turn left”.'],
    ] },
    { k: 'h', t: ['Bộ hồ sơ xin việc viết truyện game', 'A game writing portfolio'] },
    { k: 'list', items: [
      ['Một truyện tương tác **chơi được**, 10 đến 15 phút, bằng Ink hoặc Twine, mở thẳng trên trình duyệt.', 'One **playable** interactive story, 10–15 minutes, in Ink or Twine, running in a browser.'],
      ['Một trang tài liệu cốt truyện theo mẫu ở trên.', 'A one-page story document using the sample above.'],
      ['Khoảng 30 câu bark cho một nhân vật, kèm điều kiện.', 'Around 30 barks for one character, with conditions.'],
      ['Ảnh chụp một căn phòng kể chuyện, kèm ba dòng giải thích ý đồ.', 'A screenshot of a storytelling room with three lines on intent.'],
      ['Ghi rõ bạn đã sửa gì sau khi cho người khác chơi thử.', 'State what you changed after playtests.'],
    ] },
    { k: 'h', t: ['Đọc tiếp, theo thứ tự nên đọc', 'Further reading, in order'] },
    { k: 'p', t: ['Tất cả đều miễn phí trên mạng, bằng tiếng Anh. Đường dẫn nằm ở cuối các bài trong chương và ở trang Nguồn tài liệu.', 'All free online and in English. Links are at the end of this chapter’s lessons and on the Sources page.'] },
    { k: 'bang', head: [['Tài liệu', 'Reading'], ['Đọc để', 'Read it for']], rows: [
      ['Ashwell, Standard Patterns in Choice-Based Games', ['Gọi tên được hình dạng nhánh mình đang viết', 'Naming the shape you are writing']],
      ['Slitt, How to Write Intentional Choices', ['Sửa ngay các lựa chọn mù', 'Fixing blind choices today']],
      ['Emily Short, Storylets: You Want Them', ['Thoát khỏi cây nhánh', 'Escaping the tree']],
      ['Jenkins, Game Design as Narrative Architecture', ['Nền lý thuyết về không gian và truyện', 'Theory of space and story']],
      ['Hocking, Ludonarrative Dissonance in Bioshock', ['Biết phê bình một game bằng lập luận', 'Critiquing a game with an argument']],
      ['Sylvester, The Simulation Dream', ['Làm game để truyện tự nảy sinh', 'Making emergent stories']],
      ['McDevitt, A Practical Guide to Game Writing', ['Hình dung công việc trong một dự án thật', 'Seeing the job in a real project']],
    ] },
    { k: 'hoi', q: ['Còn 6 tuần, bảng ước lượng cho thấy cần 9 tuần viết. Nên làm gì trước?', 'Six weeks remain and the estimate says nine weeks of writing. What first?'], o: [['Viết nhanh hơn và bỏ khâu chơi thử', 'Write faster and skip testing'], ['Cắt hoặc gộp cảnh phụ dựa trên dàn ý, trước khi viết thêm', 'Cut or merge side scenes from the outline before writing more'], ['Bỏ đoạn kết', 'Drop the ending']], a: 1, e: ['Cắt trên dàn ý chỉ mất vài dòng. Cắt sau khi đã viết, vẽ và thu âm thì mất cả công của nhiều người.', 'Cutting in an outline costs a few lines. Cutting later wastes many people’s work.'] },
  ] },
  { k: 'lam', h: ['Thực hành: bộ tài liệu truyện nhỏ', 'Practice: a mini story pack'], steps: [
    ['Viết bản tóm tắt một trang cho game của bạn, có cả kết thúc. Dùng mẫu ở trên.', 'Write a one-page summary with the ending, using the sample.'],
    ['Lập bảng thoại 20 dòng cho một cảnh, đủ mã, điều kiện và ghi chú.', 'Make a 20-row dialogue sheet for one scene with IDs, conditions and notes.'],
    ['Dựng cảnh đó bằng Ink hoặc Twine, cho hai người chơi và hỏi bốn câu ở trên.', 'Build it in Ink or Twine, test with two people and ask the four questions.'],
    ['Ước lượng tổng số từ của cả game, rồi so với thời gian bạn có.', 'Estimate the full word count and compare it with your time.'],
  ] },
];
export default lecture;
