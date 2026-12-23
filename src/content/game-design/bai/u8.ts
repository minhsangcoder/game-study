// Lặp, playtest & cảm giác game: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u8.ts.
import lecture from '../bai-giang/u8';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Không ai thiết kế đúng ngay lần đầu. Đây là cách các designer giỏi làm việc.', 'Nobody gets it right first time. This is how good designers work.'],
  src: ['schell', 'fullerton', 'juice', 'swink', 'celeste'],
  lecture,
  notes: [
    {
      h: ['Bộ tứ của Schell', 'Schell\'s tetrad'],
      tag: ['Schell', 'Schell'],
      p: ['Mọi game gồm 4 yếu tố: Cơ chế, Câu chuyện, Thẩm mỹ, Công nghệ. Chúng phải hỗ trợ nhau. Schell dùng hơn 100 “lăng kính” (Lens) – mỗi cái là một bộ câu hỏi, như Lens of Essential Experience: “Người chơi cần cảm thấy gì?”.', 'Every game has 4 elements: Mechanics, Story, Aesthetics, Technology. They must support each other. Schell offers 100+ “lenses”, each a set of questions, e.g. the Lens of Essential Experience: “What should the player feel?”'],
    },
    {
      h: ['Thiết kế lấy người chơi làm trung tâm', 'Playcentric, iterative design'],
      tag: ['Fullerton', 'Fullerton'],
      p: ['Đưa người chơi vào từ sớm và lặp: ý tưởng → làm bản thử → playtest → đánh giá → sửa → lặp lại. Prototype giấy rẻ và nhanh nhất.', 'Involve players early and iterate: idea → prototype → playtest → evaluate → revise → repeat. Paper prototypes are cheapest and fastest.'],
      tip: ['Khi playtest: im lặng quan sát, không giải thích, ghi lại chỗ họ bị kẹt, hỏi câu mở.', 'When playtesting: watch quietly, don\'t explain, note where they get stuck, ask open questions.'],
    },
    {
      h: ['Juice', 'Juice'],
      tag: ['GDC 2012', 'GDC 2012'],
      p: ['“Juice it or lose it”: cùng một game, thêm phản hồi phong phú (rung màn hình, hạt, âm thanh, chuyển động co giãn) cho mỗi thao tác nhỏ khiến game “đã tay” hơn hẳn mà không đổi luật.', '“Juice it or lose it”: the same game, with rich feedback (screen shake, particles, sound, squash and stretch) on every small input, feels far better without changing rules.'],
    },
    {
      h: ['Game feel', 'Game feel'],
      tag: ['Swink', 'Swink'],
      p: ['Steve Swink: cảm giác điều khiển gồm điều khiển thời gian thực, không gian mô phỏng và trau chuốt (polish). Độ trễ nhỏ cũng làm game “nặng tay”.', 'Steve Swink: feel comes from real-time control, simulated space and polish. Even small input lag makes a game feel sluggish.'],
    },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Bộ tứ của Schell gồm những gì?', 'What is Schell\'s tetrad?'],
      o: [
        ['Cơ chế, Câu chuyện, Thẩm mỹ, Công nghệ', 'Mechanics, Story, Aesthetics, Technology'],
        ['Code, Art, Nhạc, Marketing', 'Code, Art, Music, Marketing'],
        ['Thắng, Thua, Hòa, Bỏ', 'Win, Lose, Draw, Quit'],
        ['Lên, Xuống, Trái, Phải', 'Up, Down, Left, Right'],
      ],
      a: 0,
      e: ['4 yếu tố phải hỗ trợ lẫn nhau.', 'The 4 must support each other.'],
    },
    {
      t: 'mc',
      q: ['Khi playtest, bạn nên làm gì?', 'During a playtest you should...'],
      o: [
        ['Quan sát, không giải thích, ghi chỗ bị kẹt', 'Watch, don\'t explain, note where they stick'],
        ['Hướng dẫn từng bước', 'Guide them step by step'],
        ['Chơi hộ', 'Play for them'],
        ['Cãi lại góp ý', 'Argue with feedback'],
      ],
      a: 0,
      e: ['Người chơi thật sẽ không có bạn ngồi cạnh giải thích.', 'Real players won\'t have you beside them.'],
    },
    {
      t: 'mc',
      q: ['“Juice” nghĩa là gì trong thiết kế game?', 'What does “juice” mean in game design?'],
      o: [
        ['Phản hồi phong phú cho mỗi thao tác', 'Rich feedback on every input'],
        ['Thêm luật mới', 'Adding rules'],
        ['Bán vật phẩm', 'Selling items'],
        ['Tăng độ khó', 'Raising difficulty'],
      ],
      a: 0,
      e: ['Rung, hạt, âm thanh, co giãn.', 'Shake, particles, sound, squash.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp vòng lặp thiết kế:', 'Order the design loop:'],
      items: [
        ['Ý tưởng', 'Idea'],
        ['Làm prototype', 'Prototype'],
        ['Playtest', 'Playtest'],
        ['Đánh giá', 'Evaluate'],
        ['Sửa và lặp lại', 'Revise and repeat'],
      ],
      e: ['Vòng lặp không bao giờ chỉ chạy một lần.', 'The loop never runs only once.'],
    },
    {
      t: 'fill',
      q: ['Điền câu hỏi của Lens of Essential Experience:', 'Fill in the Lens of Essential Experience question:'],
      doc: { n: 'lens.md', l: [['Lens #1', 'Lens #1'], ['Người chơi cần ___ gì?', 'What should the player ___?']] },
      o: [['cảm thấy', 'feel'], ['trả', 'pay'], ['tải', 'download'], ['đọc', 'read']],
      a: 0,
      e: ['Bắt đầu từ trải nghiệm muốn tạo ra.', 'Start from the experience you want.'],
    },
  ],
};
export default unit;
