// Kể chuyện qua lối chơi: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u18.ts.
import lecture from '../bai-giang/u18';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Bạn quên lời thoại rất nhanh, nhưng nhớ mãi lần tự tay chọn sai. Bài này dạy cách để lối chơi kể chuyện thay cho chữ.', 'You forget dialogue quickly but remember the time you chose wrong. This lesson lets gameplay tell the story instead of text.'],
  src: ['schell', 'sdt', 'itviec'],
  lecture,
  notes: [
    { h: ['Bắt đầu từ cảm xúc còn lại', 'Start from what stays'], tag: ['Thông điệp', 'Message'], p: ['Viết một dòng: người chơi mang theo điều gì sau khi tắt máy? Cảnh nào không phục vụ dòng đó thì cắt.', 'Write one line: what stays after the screen goes dark? Cut scenes that do not serve it.'] },
    { h: ['Nhánh tụ lại, biến ghi nhớ', 'Rejoin branches, store variables'], tag: ['Cấu trúc', 'Structure'], p: ['Đừng tách hẳn mọi nhánh. Cho chúng gặp lại ở cảnh chính và nhớ lựa chọn bằng biến.', 'Do not split every branch for good. Rejoin at key scenes and remember choices in variables.'] },
    { h: ['Kể qua môi trường', 'Environmental storytelling'], tag: ['Kỹ thuật', 'Technique'], p: ['Để đồ vật nói thay lời thoại. Điều người chơi tự suy ra thì họ tin hơn.', 'Let objects speak. Players believe what they work out themselves.'] },
    { h: ['Ludonarrative', 'Ludonarrative'], tag: ['Thuật ngữ', 'Term'], p: ['Quan hệ giữa lời kể và lối chơi. Hai thứ ngược nhau thì người chơi thấy lệch.', 'How story and play relate. When they clash, players feel the mismatch.'], tip: ['Hỏi: nếu tắt hết thoại, cơ chế còn kể đúng chuyện đó không?', 'Ask: with all dialogue off, do the mechanics still tell the same story?'] },
  ],
  ex: [
    { t: 'mc', q: ['Truyện nói nhân vật yêu hòa bình, còn nhiệm vụ nào cũng bắt đánh giết. Lỗi này gọi là gì?', 'The hero loves peace but every quest is killing. What is this called?'], o: [['Ludonarrative dissonance', 'Ludonarrative dissonance'], ['Coyote time', 'Coyote time'], ['Lạm phát', 'Inflation'], ['Near miss', 'Near miss']], a: 0, e: ['Lời kể và lối chơi kéo về hai hướng khác nhau.', 'Story and play pull in different directions.'] },
    { t: 'mc', q: ['Đâu là kể chuyện qua môi trường?', 'Which one is environmental storytelling?'], o: [['Hai cái ly trên bàn, một cái phủ bụi', 'Two cups on a desk, one covered in dust'], ['Người dẫn chuyện đọc tiểu sử', 'A narrator reading a biography'], ['Màn hình chờ có mẹo chơi', 'A loading screen tip'], ['Danh sách tên đội làm game', 'The credits']], a: 0, e: ['Đồ vật gợi ra chuyện mà không cần lời.', 'Objects hint at a story without words.'] },
    { t: 'mc', q: ['5 lựa chọn liên tiếp, mỗi lựa chọn 2 hướng, tách hẳn nhau. Phải viết bao nhiêu kết cục?', '5 choices in a row, 2 options each, fully separate. How many endings?'], o: [['32', '32'], ['10', '10'], ['7', '7'], ['25', '25']], a: 0, e: ['2 nhân với chính nó 5 lần là 32. Vì vậy hãy cho các nhánh tụ lại.', '2 multiplied by itself 5 times is 32. That is why branches should rejoin.'] },
    { t: 'fill', q: ['Hoàn thành mẫu lựa chọn có hậu quả:', 'Complete the choice-with-consequence pattern:'], doc: { n: 'canh-3.ink', l: [['Chia hết bánh → lòng tin +1, lương thực -1', 'Share the bread → trust +1, food -1'], ['Cất bánh đi → lương thực +1, ___', 'Hide the bread → food +1, ___']] }, o: [['lòng tin -1', 'trust -1'], ['không đổi gì cả', 'nothing changes'], ['thắng game', 'win the game'], ['đổi nhạc nền', 'change music']], a: 0, e: ['Mỗi lựa chọn được một thứ và mất một thứ thì mới đáng nghĩ.', 'A choice is worth thinking about when it gains one thing and costs another.'] },
    { t: 'order', q: ['Sắp xếp cách đưa câu chuyện vào lối chơi:', 'Order the steps for building story into play:'], items: [['Viết thông điệp thành một dòng', 'Write the message in one line'], ['Chọn cấu trúc: tuyến tính, nhánh hay mở', 'Pick a structure: linear, branching or open'], ['Tìm cơ chế thể hiện thông điệp', 'Find mechanics that express it'], ['Thêm chi tiết môi trường và thoại', 'Add environment details and dialogue'], ['Cho người chơi thử và hỏi họ nhớ gì', 'Playtest and ask what they remember']], e: ['Thoại đi sau cơ chế, để lời không phải gánh hết câu chuyện.', 'Dialogue comes after mechanics so words need not carry everything.'] },
  ],
};
export default unit;
