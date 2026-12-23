// Lặp, playtest & cảm giác game: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u8.ts.
import lecture from '../bai-giang/u8';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Không ai thiết kế đúng ngay lần đầu. Đây là cách các designer giỏi làm việc.', 'Nobody gets it right first time. This is how good designers work.'],
  src: ['schell', 'fullerton', 'juice', 'swink', 'celeste'],
  tu: [
    { t: ['Chơi thử (playtest)', 'Playtest'], n: ['Cho người chơi thử game mới để tìm lỗi và chỗ thiết kế dở trước khi phát hành.', 'Letting people play a new game to find bugs and design flaws before release.'], dung: ['Viết trước một câu hỏi cần trả lời. Trong lúc họ chơi thì im lặng và ghi điều họ làm.', 'Write one question first. While they play, stay quiet and note what they do.'], vd: ['Minecraft được bán từ khi còn rất sơ khai và để người chơi thử công khai suốt quá trình làm.', 'Minecraft was sold in pre-alpha and tested openly by its players.'], loi: ['Hỏi “game có vui không?”. Người ta thường lịch sự nói có.', 'Asking “is it fun?”. People politely say yes.'], src: ['wPlay'] },
    { t: ['Nhảy muộn (coyote time)', 'Coyote time'], n: ['Vừa bước hụt khỏi mép vẫn nhảy được trong một khoảng rất ngắn. Tên lấy từ con sói Wile E. Coyote trong phim hoạt hình.', 'A brief window to jump after leaving a ledge, named after Wile E. Coyote.'], dung: ['Bật lên khi người thử nói “bấm nhảy rồi mà nó không nhảy”.', 'Add it when testers say “I pressed jump and it didn’t”.'], vd: ['Celeste có coyote time. Maddy Thorson, người làm game, xếp nó vào nhóm những chỗ game “tha thứ” cho người chơi.', 'Celeste has it. Designer Maddy Thorson lists it among the ways the game “forgives” players.'], loi: ['Để khoảng này quá dài, nhân vật trông như nhảy trên không khí.', 'Making it so long the hero seems to jump on air.'], src: ['celeste', 'tGloss'] },
    { t: ['Nhớ phím nhảy (jump buffering)', 'Jump buffering'], n: ['Bấm nhảy hơi sớm trước khi chạm đất, game nhớ lại và cho nhảy đúng lúc chạm đất.', 'Press jump slightly before landing and the game jumps the moment you land.'], dung: ['Làm cùng coyote time: một cái lo bấm muộn, một cái lo bấm sớm.', 'Pair it with coyote time: one covers late presses, the other early ones.'], vd: ['Trong Celeste, giữ nút nhảy một chút trước khi chạm đất thì Madeline nhảy ngay ở khung hình chạm đất.', 'In Celeste, hold jump just before landing and Madeline jumps on the exact landing frame.'], loi: ['Nhớ quá lâu, nhân vật tự nhảy khi người chơi đã đổi ý.', 'Remembering too long, so the hero jumps after players changed their mind.'], src: ['celeste'] },
    { t: ['Khựng khi trúng đòn (hitstop)', 'Hitstop'], n: ['Khi đòn đánh trúng, cả hai nhân vật đứng khựng một thoáng để cú đánh trông mạnh hơn.', 'When a hit lands both characters freeze for an instant so it feels stronger.'], dung: ['Đòn càng mạnh thì khựng càng lâu, nhưng đặt mức tối đa.', 'Longer for stronger hits, but set a cap.'], vd: ['Theo Sakurai, Super Smash Bros. dùng rất nhiều và chỉnh riêng từng đòn. Dynasty Warriors dùng ít, vì đánh cả đám mà cứ khựng thì chậm.', 'Per Sakurai, Super Smash Bros. uses it heavily, tuned per attack. Dynasty Warriors uses little, since constant freezes would slow crowd fights.'], loi: ['Cho mọi đòn khựng như nhau.', 'Freezing the same for every hit.'], src: ['sakurai'] },
  ],
  lecture,
  nho: [
    ['Chất lượng đến từ số vòng thử và sửa.', 'Quality comes from the number of test-and-fix rounds.'],
    ['Nhìn việc họ làm nhiều hơn nghe lời họ nói.', 'Watch what they do more than what they say.'],
    ['Vài người mỗi vòng, sửa rồi thử tiếp.', 'A few people per round, fix, repeat.'],
    ['Người chơi chỉ đúng chỗ đau, còn cách chữa là việc của bạn.', 'Players point at the pain, the cure is your job.'],
    ['Chỉnh cú nhảy theo độ cao và thời gian.', 'Tune jumps by height and time.'],
    ['Khung hình đầu tiên sau khi bấm phải có phản hồi.', 'The first frame after a press must respond.'],
  ],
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
    { h: ['Thấy, vì sao, làm gì', 'Saw, why, do'], tag: 'Playtest', p: ['Ghi quan sát trước, giải thích sau, việc cần sửa cuối cùng. Ba phần đứng riêng.', 'Observations first, explanations next, fixes last. Keep them apart.'] },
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
    { t: 'mc', q: ['“4 trên 6 người chạm vào đom đóm thay vì gương” là gì?', '“4 of 6 people tapped the firefly instead of the mirror” is…'], o: [['Quan sát', 'An observation'], ['Phân tích', 'Analysis'], ['Việc cần sửa', 'A fix'], ['Ý kiến', 'An opinion']], a: 0, e: ['Nó chỉ nói điều đã thấy, chưa nói vì sao.', 'It states what was seen, not why.'] },
    { t: 'mc', q: ['Câu hỏi nào tốt sau buổi chơi thử?', 'Which is a good question after a playtest?'], o: [['“Game hay đúng không?”', '“It is fun, right?”'], ['“Kể lại xem lúc bị kẹt bạn đã thử những gì?”', '“Tell me what you tried when you got stuck?”'], ['“Bạn thấy nhạc hay chứ?”', '“You liked the music, yes?”'], ['“Bạn sẽ chấm 10 điểm chứ?”', '“Would you give it a 10?”']], a: 1, e: ['Câu mở về việc đã làm cho bạn dữ liệu, câu gài cho bạn lời khen.', 'Open questions about actions give data; loaded ones give compliments.'] },
    { t: 'mc', q: ['Người chơi bị kẹt và hỏi “bấm đâu?”. Bạn nên nói gì?', 'A tester is stuck and asks “where do I tap?”. You say…'], o: [['Chỉ ngay chỗ bấm', 'Point at it'], ['“Dễ mà”', '“It is easy”'], ['“Bạn nghĩ là ở đâu?” rồi ghi lại', '“Where do you think?” and take notes'], ['Giải thích cả hệ thống', 'Explain the system']], a: 2, e: ['Lúc người chơi bối rối là lúc bạn học được nhiều nhất.', 'Confusion is when you learn the most.'] },
    { t: 'mc', q: ['Vì sao với 6 người nên viết “3/6” thay vì “50%”?', 'With 6 testers, why write “3/6” rather than “50%”?'], o: [['Phần trăm khó tính', 'Percentages are hard'], ['3/6 ngắn hơn', '3/6 is shorter'], ['Không khác gì', 'No difference'], ['Phần trăm khiến mẫu nhỏ trông chắc chắn hơn thực tế', 'A percentage makes a tiny sample look more certain than it is']], a: 3, e: ['Người đọc cần thấy ngay là chỉ có 6 người.', 'Readers should see at once that it was 6 people.'] },
    { t: 'mc', q: ['Vì sao nên cho phép tắt rung màn hình?', 'Why allow screen shake to be turned off?'], o: [['Nó làm một số người chóng mặt hoặc khó chịu', 'It makes some people dizzy or unwell'], ['Để tiết kiệm pin', 'To save battery'], ['Vì không ai thích', 'Nobody likes it'], ['Vì tốn dung lượng', 'It takes storage']], a: 0, e: ['Hiệu ứng tốt cho người này có thể khiến người khác không chơi được.', 'An effect that helps one player can shut another out.'] },
    { t: 'mc', q: ['Bạn sửa 5 thứ cùng lúc rồi chơi thử lại thấy tốt hơn. Vấn đề là gì?', 'You change 5 things and the next test goes better. What is the problem?'], o: [['Không có vấn đề', 'None'], ['Không biết thay đổi nào có tác dụng', 'You cannot tell which change worked'], ['Nên sửa 10 thứ', 'You should change 10'], ['Người chơi nói dối', 'Testers lie']], a: 1, e: ['Có thể 4 thay đổi vô ích và một cái đang gây hại mà bạn không biết.', 'Four may be useless and one harmful, and you would not know.'] },
  ],
};
export default unit;
