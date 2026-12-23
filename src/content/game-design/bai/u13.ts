// Hiệu ứng tâm lý trong game: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u13.ts.
import lecture from '../bai-giang/u13';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['5 hiệu ứng thầy hay dùng cho game Puzzle. Dùng vừa phải, ép quá thì người chơi bỏ game.', 'Five effects used in puzzle games. Use gently; push too hard and players quit.'],
  src: ['teddy', 'nunes'],
  lecture,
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
  ],
};
export default unit;
