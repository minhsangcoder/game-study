// Nghề GD cho người mới: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u10.ts.
import lecture from '../bai-giang/u10';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Bài học từ thầy Teddy Phan: người mới làm gì, và cách chơi game như một Game Designer.', 'Lessons from Teddy Phan: what newcomers do, and how to play like a game designer.'],
  src: ['teddy'],
  lecture,
  notes: [
    {
      h: ['Intern, Fresher, Junior', 'Intern, Fresher, Junior'],
      tag: ['Lộ trình', 'Path'],
      p: ['Người mới làm việc lặp lại: xếp level theo tool và yêu cầu của GD chính, mô tả hạng mục art, playtest tìm bug cùng QA, chơi game đối thủ để phân tích. Core gameplay, cân bằng, event chưa đến lượt. Lên Junior thì chịu trách nhiệm thông số đầu ra của level và tracking.', 'Newcomers do repeatable work: build levels with the tools and the lead\'s brief, describe art items, playtest with QA, analyse competitor games. Core gameplay, balance and events come later. A Junior owns level output numbers and tracking.'],
      tip: ['Học đúng thứ studio cần: studio Puzzle không cần bạn múa cân bằng Hero.', 'Learn what that studio needs: a puzzle studio doesn\'t need hero balancing.'],
    },
    {
      h: ['Chơi game như một GD', 'Play like a GD'],
      tag: ['Thói quen', 'Habit'],
      p: ['Có kế hoạch: mỗi game khoảng 20 phút + 10 phút ghi chép, chơi nhiều ngày liên tiếp, trên đúng thiết bị. Chơi cả vào trường hợp thua, tiêu booster thoải mái, xem Ads và nạp tiền thật để hiểu động lực người chơi.', 'Plan it: about 20 minutes per game plus 10 minutes of notes, several days in a row, on the right device. Play into losing cases, spend boosters freely, watch ads and pay for real to understand player motivation.'],
    },
    {
      h: ['Ghi chép gì?', 'What to note'],
      tag: ['Ghi chép', 'Notes'],
      p: ['Thích và khó chịu ở đâu; cảm giác chạm, mượt hay khựng; level khó kiểu gì, giải bằng gì; nhịp khó dễ, chỗ trợ giúp, paywall; xem Ads có giải quyết ngay vấn đề không.', 'What you liked and disliked; touch feel, smooth or jerky; how levels are hard and how you solve them; difficulty rhythm, help points, paywalls; whether an ad fixes your problem right away.'],
    },
    {
      h: ['Review game cho sếp', 'Reviewing a game for a lead'],
      tag: ['Review', 'Review'],
      p: ['“Gameplay hay, hình đẹp” là vô nghĩa. Sếp cần: làm được không và vấn đề bên trong; làm bao lâu, cần ai; kiếm tiền ở đâu (Hook, điểm xem Ads); góp ý cải tiến kèm lý do. Bài review cho thấy tư duy của bạn. Khi xin việc, review chính game của studio đó là tốt nhất.', '“Fun gameplay, nice art” says nothing. A lead needs: can we build it and what\'s inside; how long, who; how it earns (hooks, ad points); improvements with reasons. A review shows how you think. When applying, review that studio\'s own game.'],
    },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Việc nào thường CHƯA giao cho Intern GD?', 'What is usually NOT given to a GD intern?'],
      o: [
        ['Thiết kế cân bằng core gameplay', 'Designing core gameplay balance'],
        ['Xếp level theo tool', 'Building levels with tools'],
        ['Playtest tìm bug', 'Playtesting for bugs'],
        ['Chơi game đối thủ', 'Playing competitor games'],
      ],
      a: 0,
      e: ['Core gameplay, cân bằng, event là việc của người có kinh nghiệm hơn.', 'Core gameplay, balance and events come later.'],
    },
    {
      t: 'mc',
      q: ['Ứng tuyển vào studio game Puzzle, bài review nào thể hiện tốt nhất?', 'Applying to a puzzle studio, which review shows you best?'],
      o: [
        ['Phân tích chính game Puzzle của studio đó', 'An analysis of that studio\'s own puzzle game'],
        ['Review một game MOBA nổi tiếng', 'A review of a famous MOBA'],
        ['Danh sách game bạn thích', 'A list of games you like'],
        ['“Gameplay hay, hình đẹp”', '“Fun gameplay, nice art”'],
      ],
      a: 0,
      e: ['Sản phẩm của công ty đó > cùng dòng > khác dòng.', 'That company\'s product > same genre > other genres.'],
    },
    {
      t: 'mc',
      q: ['Vì sao GD nên xem Ads và nạp tiền thật khi chơi game nghiên cứu?', 'Why should a GD watch ads and pay when studying a game?'],
      o: [
        ['Để hiểu động lực chi trả của người chơi', 'To understand why players pay'],
        ['Để ủng hộ đối thủ', 'To support competitors'],
        ['Vì bắt buộc mới chơi được', 'Because the game forces it'],
        ['Để có điểm cao', 'To get a high score'],
      ],
      a: 0,
      e: ['Chơi kiểu quá hardcore, không dùng gì thì không hiểu người chơi thật.', 'Playing ultra-hardcore hides real player motives.'],
    },
    {
      t: 'fill',
      q: ['Hoàn thành ý của bài review:', 'Complete the review checklist:'],
      doc: {
        n: 'review.md',
        l: [
          ['1. Làm được không, vấn đề bên trong', '1. Buildable? Hidden problems'],
          ['2. Làm bao lâu, cần ai', '2. How long, who'],
          ['3. ___ ở đâu', '3. Where does it ___'],
          ['4. Góp ý cải tiến kèm lý do', '4. Improvements with reasons'],
        ],
      },
      o: [['Kiếm tiền', 'earn money'], ['Nhân vật đẹp', 'look pretty'], ['Nhạc hay', 'sound good'], ['Tải nhanh', 'load fast']],
      a: 0,
      e: ['Monetize: điểm xem Ads, Hook tạo nhu cầu.', 'Monetization: ad points, hooks that create need.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp một buổi chơi game nghiên cứu:', 'Order a study play session:'],
      items: [
        ['Chọn game cùng dòng công ty đang làm', 'Pick a game in your studio\'s genre'],
        ['Chơi khoảng 20 phút trên đúng thiết bị', 'Play about 20 minutes on the right device'],
        ['Ghi chép 10 phút', 'Write notes for 10 minutes'],
        ['Quay lại nhiều ngày liên tiếp', 'Come back several days in a row'],
      ],
      e: ['Có kế hoạch thì mới thành thư viện cá nhân.', 'A plan builds your personal library.'],
    },
  ],
};
export default unit;
