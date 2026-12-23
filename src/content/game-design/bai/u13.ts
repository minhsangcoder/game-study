// Hiệu ứng tâm lý trong game: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u13.ts.
import lecture from '../bai-giang/u13';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['5 hiệu ứng thầy hay dùng cho game Puzzle. Dùng vừa phải, ép quá thì người chơi bỏ game.', 'Five effects used in puzzle games. Use gently; push too hard and players quit.'],
  src: ['teddy', 'nunes'],
  tu: [
    { t: ['Suýt thắng (near miss)', 'Near-miss effect'], n: ['Thua sát nút khiến người ta muốn cố thêm lần nữa.', 'Almost winning motivates people to keep trying.'], dung: ['Chỉ có ích khi người chơi học được điều gì từ lần thua đó.', 'Useful only if players learn something from the loss.'], vd: ['Máy đánh bạc: ra hai quả anh đào và một quả chanh. Các nghiên cứu về hiệu ứng này không thống nhất, có bài không tìm thấy gì.', 'Slot machines: two cherries and a lemon. Studies disagree, and some find no effect.'], loi: ['Dựng cảnh suýt thắng giả.', 'Faking near misses.'], src: ['wNear'] },
    { t: ['Sợ mất (loss aversion)', 'Loss aversion'], n: ['Mất một thứ khiến ta khó chịu hơn niềm vui khi được thứ tương đương, trong nhiều thí nghiệm là khoảng gấp đôi. Kahneman và Tversky nêu năm 1979.', 'Losing hurts more than an equal gain pleases, about twice as much in many experiments. Named by Kahneman and Tversky in 1979.'], dung: ['Cùng một luật, thử viết thành “được thêm” thay vì “bị trừ”.', 'Take the same rule and phrase it as a gain, not a penalty.'], vd: ['Ví dụ minh họa: “chơi đủ 5 ngày được thêm quà” dễ chịu hơn “nghỉ một ngày mất quà”, dù phần thưởng như nhau.', 'Illustration: “play 5 days for a bonus” feels better than “miss a day, lose it”, for the same reward.'], loi: ['Dùng nỗi sợ mất làm lý do chính để người chơi quay lại.', 'Using fear of loss as the main reason to return.'], src: ['wLoss'] },
    { t: ['Tiến độ cho sẵn (endowed progress)', 'Endowed progress effect'], n: ['Được tặng sẵn vài bước đầu thì người ta dễ làm tới cùng hơn.', 'People given a head start are more likely to finish.'], dung: ['Tặng bước đầu thật, đừng làm đích xa ra để bù lại một cách giấu giếm.', 'Give a real head start rather than secretly moving the goal.'], vd: ['Tiệm rửa xe: thẻ 10 ô có sẵn 2 dấu được đi hết 34%, thẻ 8 ô trống chỉ 19%, dù cả hai đều cần rửa 8 lần.', 'Car wash: 34% finished a 10-stamp card with 2 given, versus 19% for an empty 8-stamp card, though both needed 8 washes.'], loi: ['Thanh tiến độ đầy nhanh lúc đầu rồi đứng im ở 90%.', 'A bar that fills fast and then stalls at 90%.'], src: ['nunes', 'endow'] },
    { t: ['Mẫu đánh lừa (dark pattern)', 'Dark pattern'], n: ['Giao diện làm khéo để lừa người dùng làm điều họ không định làm. Harry Brignull đặt tên năm 2010.', 'An interface crafted to trick users into things they did not intend. Named by Harry Brignull in 2010.'], dung: ['Thử hỏi: nếu người chơi hiểu rõ chuyện gì đang xảy ra, họ có bấm không?', 'Ask: if players fully understood, would they still tap?'], vd: ['Năm 2023, cơ quan bảo vệ người tiêu dùng Mỹ (FTC) phạt Epic Games 245 triệu đô vì dùng kiểu này khiến người chơi Fortnite mua nhầm.', 'In 2023 the US FTC fined Epic Games $245 million for using them to trick Fortnite players into purchases.'], loi: ['Nghĩ chỉ nút giấu đi mới tính. Câu chữ làm người ta xấu hổ khi từ chối cũng là một kiểu.', 'Thinking only hidden buttons count. Shaming people for declining counts too.'], src: ['wDark'] },
  ],
  lecture,
  nho: [
    ['Hiệu ứng tâm lý là công cụ, ý định và cách dùng mới quyết định tốt xấu.', 'Psychology effects are tools. Intent and use make them good or bad.'],
    ['Phép thử: người chơi biết rõ mà vẫn thấy ổn.', 'The test: players know exactly and are still fine with it.'],
    ['Chuỗi ngày cần lá chắn và cách quay lại.', 'Streaks need a shield and a way back.'],
    ['Thưởng ngẫu nhiên gắn tiền thật thì phải công khai tỉ lệ và có giới hạn.', 'Random rewards for money need published odds and limits.'],
    ['Hạn chót phải là thật.', 'Deadlines must be real.'],
    ['Hủy phải dễ như lúc đăng ký.', 'Leaving must be as easy as joining.'],
  ],
  notes: [
    {
      h: ['Near Miss', 'Near Miss'],
      tag: ['Gần thắng', 'Almost won'],
      p: ['Người chơi chỉ thiếu 2 lượt hoặc 3 giây. Lúc này một lời mời nhỏ (+5 lượt, +10 giây qua Ads) là hợp lý nhất. Mỗi người “gần thắng” khác nhau, nên cần tracking và phân nhóm.', 'The player is just 2 moves or 3 seconds short. A small offer (+5 moves, +10s via an ad) fits best here. Near misses differ per player, so track and segment.'],
    },
    {
      h: ['Bottleneck', 'Bottleneck'],
      tag: ['Hook', 'Hook'],
      p: ['Một vật chặn cả đống vật khác. Giải được nút thắt thì chuỗi nổ liên hoàn rất “sướng”. Đây chính là Hook của level.', 'One object blocks a pile of others. Breaking it unleashes a satisfying cascade. That is the level\'s hook.'],
    },
    {
      h: ['Loss Aversion', 'Loss Aversion'],
      tag: ['Sợ mất', 'Fear of loss'],
      p: ['Người ta sợ mất hơn thích được: chuỗi thắng, sắp mất hạng khi đua top sắp hết giờ. Thường kết hợp với Near Miss.', 'People fear losing more than they like gaining: win streaks, a rank about to slip as a race ends. Often paired with Near Miss.'],
    },
    {
      h: ['Zeigarnik và Endowed Progress', 'Zeigarnik and Endowed Progress'],
      tag: ['Tiến độ', 'Progress'],
      p: ['Zeigarnik: việc dang dở làm ta nhớ mãi, nên mốc tiếp theo phải hấp dẫn và gần (không phải 10 trận nữa). Endowed Progress: hiển thị 5/15 thay vì 0/10 khiến người ta thấy mình đã đi được một đoạn.', 'Zeigarnik: unfinished tasks stick in the mind, so the next milestone must be appealing and close (not 10 more matches). Endowed Progress: show 5/15 instead of 0/10 so players feel already underway.'],
      tip: ['Blood Moon Endless: thiếu vài giây khi hết 7s là lúc mời hồi sinh qua Ads hợp lý nhất.', 'Blood Moon Endless: a few seconds short of the 7s limit is the best moment for a revive ad.'],
    },
    { h: ['Phép thử “nếu họ biết”', 'The “if they knew” test'], tag: ['Đạo đức', 'Ethics'], p: ['Người chơi biết rõ cách làm mà vẫn thấy ổn thì là thiết kế. Họ thấy bị lừa thì là thao túng.', 'If players know and are fine, it is design. If they feel tricked, it is manipulation.'] },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Thanh tiến độ hiện 5/15 thay vì 0/10 là hiệu ứng nào?', 'A bar showing 5/15 instead of 0/10 is...'],
      o: [['Endowed Progress', 'Endowed Progress'], ['Near Miss', 'Near Miss'], ['Bottleneck', 'Bottleneck'], ['Loss Aversion', 'Loss Aversion']],
      a: 0,
      e: ['Cho cảm giác đã đi được một đoạn.', 'It feels like you\'ve already started.'],
    },
    {
      t: 'mc',
      q: ['Người chơi thua khi chỉ thiếu 2 lượt. Hiệu ứng nào?', 'A player loses just 2 moves short. Which effect?'],
      o: [['Near Miss', 'Near Miss'], ['Zeigarnik', 'Zeigarnik'], ['Endowed Progress', 'Endowed Progress'], ['Bottleneck', 'Bottleneck']],
      a: 0,
      e: ['Lúc này lời mời +5 lượt qua Ads là hợp lý.', 'A +5 moves ad offer fits here.'],
    },
    {
      t: 'mc',
      q: ['Một Tile chặn cả đống, phá được thì nổ liên hoàn. Đó là gì?', 'One tile blocks a pile; breaking it chains explosions. What is it?'],
      o: [
        ['Bottleneck, Hook của level', 'A bottleneck, the level\'s hook'],
        ['Loss Aversion', 'Loss Aversion'],
        ['Lỗi thiết kế', 'A design bug'],
        ['Endowed Progress', 'Endowed Progress'],
      ],
      a: 0,
      e: ['Nút thắt tạo cảm giác sướng khi giải.', 'The knot feels great to break.'],
    },
    {
      t: 'fill',
      q: ['Điền hiệu ứng phù hợp:', 'Fill in the effect:'],
      doc: {
        n: 'leaderboard.md',
        l: [['Còn 5 phút, bạn sắp rơi khỏi Top 1', '5 minutes left, you\'re about to lose Top 1'], ['→ hiệu ứng: ___', '→ effect: ___']],
      },
      o: [['Loss Aversion', 'Loss Aversion'], ['Endowed Progress', 'Endowed Progress'], ['Bottleneck', 'Bottleneck'], ['Flow', 'Flow']],
      a: 0,
      e: ['Sợ mất thứ đang có.', 'Fear of losing what you have.'],
    },
    {
      t: 'mc',
      q: ['Theo Zeigarnik, mốc tiếp theo của Battle Pass nên thế nào?', 'Per Zeigarnik, the next Battle Pass milestone should be...'],
      o: [
        ['Hấp dẫn và gần, đạt được sớm', 'Appealing and close'],
        ['Rất xa để giữ chân lâu', 'Very far to retain longer'],
        ['Ẩn đi', 'Hidden'],
        ['Ngẫu nhiên', 'Random'],
      ],
      a: 0,
      e: ['Mốc xa quá thì việc dang dở thành nản.', 'Too far and the unfinished task becomes discouraging.'],
    },
    { t: 'mc', q: ['Đặt gói 500.000 đ cạnh gói 99.000 đ để gói sau trông rẻ là hiệu ứng gì?', 'Placing a 500,000 đ pack beside a 99,000 đ one uses which effect?'], o: [['Neo giá', 'Anchoring'], 'Zeigarnik', 'Near Miss', ['Đỉnh và kết', 'Peak-end']], a: 0, e: ['Con số đầu thành mốc so sánh.', 'The first number becomes the reference.'] },
    { t: 'mc', q: ['Bộ sưu tập 9/10 khiến người chơi cố thêm. Đó là gì?', 'A 9/10 collection makes players push on. This is…'], o: [['Neo giá', 'Anchoring'], ['Càng gần đích càng cố', 'The goal gradient'], ['Sợ mất', 'Loss aversion'], ['Nút thắt', 'Bottleneck']], a: 1, e: ['Khoảng cách còn lại càng ngắn, động lực càng mạnh.', 'The shorter the gap, the stronger the push.'] },
    { t: 'mc', q: ['Đồng hồ “còn 10 phút” chạy hết rồi tự đếm lại. Đánh giá thế nào?', 'A “10 minutes left” timer restarts itself. How do you judge it?'], o: [['Mẹo hay', 'A clever tip'], ['Bình thường', 'Normal'], ['Thao túng, vì tạo khan hiếm giả', 'Manipulation: fake scarcity'], ['Giúp người chơi tiết kiệm', 'It helps players save']], a: 2, e: ['Người chơi biết sự thật sẽ thấy bị lừa, nên trượt phép thử.', 'Players who learned the truth would feel tricked, so it fails the test.'] },
    { t: 'mc', q: ['Theo quy luật đỉnh và kết, nên kết một buổi chơi bằng gì?', 'By peak-end, how should a session end?'], o: [['Popup mời mua', 'A sales popup'], ['Bảng lỗi', 'An error'], ['Màn khó nhất', 'The hardest level'], ['Một thành tựu nhỏ hoặc hình ảnh đẹp', 'A small achievement or lovely image']], a: 3, e: ['Phần cuối ảnh hưởng nhiều tới ký ức về cả buổi.', 'The ending weighs heavily on how the whole is remembered.'] },
    { t: 'mc', q: ['Coyote time cho nhảy trễ một chút sau khi rời mép. Vì sao không phải thao túng?', 'Coyote time lets you jump slightly after leaving a ledge. Why is it not manipulation?'], o: [['Nó phục vụ ý định của người chơi, biết rồi họ vẫn thấy ổn', 'It serves the player’s intent, and knowing it changes nothing'], ['Vì không ai biết', 'Nobody knows'], ['Vì miễn phí', 'It is free'], ['Vì game nào cũng có', 'Every game has it']], a: 0, e: ['Giấu một chi tiết kỹ thuật khác với giấu một mục đích gây hại.', 'Hiding a technical detail differs from hiding a harmful aim.'] },
    { t: 'mc', q: ['Trước khi dùng một hiệu ứng tâm lý, câu hỏi nào nên hỏi đầu tiên?', 'Before using a psychology effect, ask first…'], o: [['Có tăng doanh thu nhanh không?', 'Does it raise revenue fast?'], ['Nó giúp người chơi đạt điều họ muốn, hay chỉ điều mình muốn?', 'Does it help players get what they want, or only what we want?'], ['Đối thủ có dùng không?', 'Do rivals use it?'], ['Code có dễ không?', 'Is it easy to code?']], a: 1, e: ['Hai bên cùng được thì hiệu ứng mới bền.', 'It only lasts when both sides gain.'] },
  ],
};
export default unit;
