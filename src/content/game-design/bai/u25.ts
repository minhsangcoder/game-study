// Tài liệu truyện và quy trình: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u25.ts.
import lecture from '../bai-giang/u25';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Truyện hay vẫn hỏng nếu đội không dựng được. Bài này dạy viết tóm tắt, dàn ý, bảng thoại, chơi thử truyện bằng chữ và ước lượng khối lượng.', 'A good story fails if the team cannot build it. Learn summaries, outlines, dialogue sheets, text-only playtests and estimates.'],
  src: ['mcdevitt', 'mitsoda', 'ink'],
  lecture,
  nho: [
    ['Tóm tắt 1 đến 4 trang, có cả kết thúc, duyệt sớm.', 'Summary of 1–4 pages with the ending, approved early.'],
    ['Mã câu thoại không bao giờ đổi.', 'Line IDs never change.'],
    ['Ghi chú hoàn cảnh và ý định, không chỉ cảm xúc.', 'Note situation and intent, not just emotion.'],
    ['Thử truyện bằng chữ trước khi có hình.', 'Test the story as text before there is art.'],
    ['Đừng quên thoại lặt vặt khi ước lượng.', 'Count incidental dialogue in estimates.'],
    ['Cắt trên dàn ý rẻ hơn cắt sau khi thu âm.', 'Cutting an outline is cheaper than cutting recordings.'],
  ],
  notes: [
    { h: ['Viết là thiết kế', 'Writing is design'], tag: ['McDevitt', 'McDevitt'], p: ['Người viết tham gia từ đầu, và được báo mỗi khi màn chơi thay đổi.', 'Writers join from the start and hear about every level change.'] },
    { h: ['Bốn tài liệu', 'Four documents'], tag: ['Quy trình', 'Process'], p: ['Tóm tắt, dàn ý theo cảnh, bảng nhân vật, bảng thoại. Đi từ ngắn đến dài.', 'Summary, scene outline, character sheet, dialogue sheet. Short to long.'] },
    { h: ['Bảng thoại', 'Dialogue sheet'], tag: ['Công cụ', 'Tool'], p: ['Mã, ai nói, câu, khi nào, ghi chú. Mỗi câu một dòng.', 'ID, speaker, line, when, notes. One line per row.'], tip: ['Đánh số cách 10 để chen câu mới.', 'Number in tens to leave gaps.'] },
    { h: ['Bốn câu hỏi chơi thử', 'Four playtest questions'], tag: ['Chơi thử', 'Playtest'], p: ['Kể lại chuyện, nhân vật muốn gì, bấm qua ở đâu, lựa chọn nào khiến bạn nghĩ.', 'Retell it, what do they want, where did you skip, which choice made you think.'] },
  ],
  ex: [
    { t: 'mc', q: ['Theo Mitsoda, narrative designer khác người viết ở đâu?', 'How does a narrative designer differ from a writer, per Mitsoda?'], o: [['Không viết gì cả', 'They never write'], ['Chỉ vẽ phân cảnh', 'They only storyboard'], ['Còn thiết kế cấu trúc, công cụ và kế hoạch quanh phần truyện', 'They also design structure, tools and plans around the story'], ['Chỉ viết tiếng Anh', 'They only write English']], a: 2, e: ['Họ có viết, nhưng viết chỉ là một phần công việc.', 'They do write, but it is only part of the job.'] },
    { t: 'mc', q: ['Bản tóm tắt truyện nên dài bao nhiêu, theo McDevitt?', 'How long should the story summary be, per McDevitt?'], o: [['1 đến 4 trang', '1 to 4 pages'], ['Một dòng', 'One line'], ['40 trang', '40 pages'], ['Bằng cả kịch bản', 'As long as the script']], a: 0, e: ['Đủ ngắn để cả đội đọc và duyệt nhanh.', 'Short enough for the whole team to read and approve.'] },
    { t: 'order', q: ['Sắp xếp các tài liệu theo thứ tự nên làm:', 'Order the documents:'], items: [['Tóm tắt truyện có cả kết', 'Summary with the ending'], ['Dàn ý chi tiết theo cảnh', 'Detailed scene outline'], ['Bảng nhân vật và giọng nói', 'Character and voice sheet'], ['Bảng thoại', 'Dialogue sheet'], ['Thu âm', 'Recording']], e: ['Càng về sau sửa càng đắt, nên khóa phần khung trước.', 'Changes cost more later, so lock the frame first.'] },
    { t: 'mc', q: ['Vì sao mã câu thoại không được đổi?', 'Why must line IDs never change?'], o: [['Cho đẹp bảng', 'For a tidy sheet'], ['Vì phải viết hoa', 'They must be uppercase'], ['Vì người chơi thấy mã', 'Players see them'], ['Code, âm thanh và bản dịch đều bám vào mã', 'Code, audio and translations depend on them']], a: 3, e: ['Đổi mã là mọi thứ đang trỏ tới câu đó gãy cùng lúc.', 'Changing it breaks everything that points to the line.'] },
    { t: 'mc', q: ['Ghi chú nào giúp diễn viên nhất?', 'Which note helps an actor most?'], o: [['“Buồn”', '“Sad”'], ['“Đang nói dối để Vy khỏi đau, mắt tránh cửa hầm”', '“Lying to spare Vy, avoiding the cellar door”'], ['“Đọc to”', '“Loud”'], ['“Câu số 10”', '“Line 10”']], a: 1, e: ['Có hoàn cảnh và ý định thì diễn viên tự tìm ra giọng.', 'Situation and intent let the actor find the tone.'] },
    { t: 'fill', q: ['Điền điều kiện bắt lỗi câu quá dài:', 'Fill in the check for overlong lines:'], doc: { n: 'kiem-thoai.js', l: ['const MAX = 90;', 'if (___) errors.push(`${r.id}: quá dài`);'] }, o: ['r.text > MAX', 'r.id.length > MAX', 'r.text.length > MAX', 'r.text.length < MAX'], a: 2, e: ['So số ký tự của câu với giới hạn khung thoại.', 'Compare the line’s character count with the box limit.'] },
    { t: 'mc', q: ['20 tình huống, mỗi tình huống 6 câu bark, mỗi câu 8 từ. Tổng bao nhiêu từ?', '20 situations × 6 barks × 8 words. Total?'], o: ['960', '160', '480', ['1.200', '1,200']], a: 0, e: ['20 × 6 × 8 = 960. Câu ngắn nhưng cộng lại không ít.', '20 × 6 × 8 = 960. Short lines add up.'] },
    { t: 'mc', q: ['Câu nào bền nhất khi bản đồ còn có thể đổi?', 'Which line best survives map changes?'], o: [['“Rẽ trái ở cây cầu đỏ”', '“Turn left at the red bridge”'], ['“Đi thẳng 200 mét”', '“Go straight for 200 metres”'], ['“Cánh cửa thứ ba”', '“The third door”'], ['“Đi về phía ánh đèn”', '“Head for the light”']], a: 3, e: ['Ba câu kia sai ngay khi một vật bị dời.', 'The others break as soon as one thing moves.'] },
    { t: 'mc', q: ['Người chơi thử khen “hay”, nhưng không kể lại được chuyện. Kết luận gì?', 'A tester says “nice” but cannot retell the story. What does that tell you?'], o: [['Truyện đã xong', 'It is finished'], ['Có đoạn mấu chốt chưa tới được họ', 'A key point did not reach them'], ['Người đó không thích game', 'They dislike games'], ['Cần thêm nhạc', 'It needs music']], a: 1, e: ['Lời khen lịch sự không đo được gì. Đoạn họ quên chỉ cho bạn chỗ phải sửa.', 'Polite praise measures nothing. What they forgot shows what to fix.'] },
    { t: 'mc', q: ['Vì sao nên thử truyện ở dạng toàn chữ trước?', 'Why test the story as plain text first?'], o: [['Sửa rất rẻ khi chưa có hình và âm thanh', 'Changes are cheap before art and audio'], ['Người chơi thích đọc hơn', 'Players prefer reading'], ['Vì Ink không có hình', 'Ink has no images'], ['Để khỏi cần viết dàn ý', 'So you can skip the outline']], a: 0, e: ['Cũng như dựng màn bằng khối xám trước khi vẽ.', 'Just like greyboxing a level before the art.'] },
    { t: 'mc', q: ['Thứ gì hay bị quên nhất khi ước lượng số từ?', 'What do beginners most often forget in word counts?'], o: [['Đoạn kết', 'The ending'], ['Tên game', 'The game title'], ['Thoại lặt vặt: bark, nhãn đồ vật, nhật ký', 'Incidental text: barks, item labels, logs'], ['Lời của nhân vật chính', 'The hero’s lines']], a: 2, e: ['McDevitt lưu ý phần này có thể chiếm chỗ ngang với thoại chính.', 'McDevitt notes it can take as much space as the main dialogue.'] },
  ],
};
export default unit;
