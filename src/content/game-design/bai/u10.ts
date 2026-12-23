// Nghề GD cho người mới: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u10.ts.
import lecture from '../bai-giang/u10';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Bài học từ thầy Teddy Phan: người mới làm gì, và cách chơi game như một Game Designer.', 'Lessons from Teddy Phan: what newcomers do, and how to play like a game designer.'],
  src: ['teddy'],
  tu: [
    { t: ['Người thiết kế hệ thống (systems designer)', 'Systems designer'], n: ['Người thiết kế và cân bằng luật chơi cùng phần toán bên dưới.', 'Designs and balances the rules and the maths beneath them.'], dung: ['Hợp với bạn nếu bạn thích bảng tính và câu hỏi “tăng số này thì sao?”.', 'A fit if you like spreadsheets and “what if this number goes up?”.'], vd: ['Ví dụ minh họa: tính xem người chơi cần bao nhiêu trận để đủ vàng mua cây kiếm thứ hai.', 'Illustration: working out how many matches it takes to afford the second sword.'], loi: ['Nghĩ đây là việc của lập trình viên.', 'Assuming it is a programmer’s job.'], src: ['wDes'] },
    { t: ['Người thiết kế màn (level designer)', 'Level designer'], n: ['Người dựng môi trường, màn chơi và nhiệm vụ, dùng ánh sáng, không gian và khung nhìn để dẫn hoặc đánh lạc hướng người chơi.', 'Builds environments, levels and missions, using light, space and framing to guide or mislead.'], dung: ['Muốn vào vị trí này thì có màn chạy được quan trọng hơn bài viết.', 'To get this role, a playable level beats an essay.'], vd: ['Super Mario Bros. dạy người mới ngay trong màn 1-1. Đó là một bài level design hay được đem ra phân tích.', 'Super Mario Bros. teaches newcomers inside World 1-1, a level often studied.'], loi: ['Chỉ lo cho đẹp. Phần đẹp thường do họa sĩ môi trường làm sau.', 'Caring only about looks, which environment artists usually add later.'], src: ['wDes'] },
    { t: ['Alpha và beta', 'Alpha and beta'], n: ['Alpha: đủ tính năng chính, hình và tiếng còn dở. Beta: đủ cả nội dung, chỉ còn sửa lỗi.', 'Alpha: key features in, assets partly done. Beta: all content in, only bug fixing left.'], dung: ['Hỏi nhóm đang ở mốc nào trước khi đề xuất tính năng mới.', 'Ask which stage you are in before proposing features.'], vd: ['Dota 2 và Counter-Strike: Global Offensive đều mời người chơi thử qua giai đoạn beta.', 'Dota 2 and Counter-Strike: Global Offensive were both playtested through beta invites.'], loi: ['Xin thêm tính năng khi đã vào beta.', 'Asking for new features during beta.'], src: ['wDev'] },
    { t: ['Game jam', 'Game jam'], n: ['Sự kiện làm một game từ đầu trong thời gian ngắn, thường 24, 48 hoặc 72 giờ.', 'An event for making a game from scratch, often in 24, 48 or 72 hours.'], dung: ['Cách nhanh để có một game đã làm xong cho hồ sơ. Chọn ý thật nhỏ.', 'A fast way to a finished game for your portfolio. Pick something tiny.'], vd: ['Surgeon Simulator bắt đầu từ Global Game Jam 2013.', 'Surgeon Simulator began at the 2013 Global Game Jam.'], loi: ['Ôm ý tưởng to rồi không có gì chạy được khi hết giờ.', 'Taking a big idea and finishing with nothing playable.'], src: ['wJam'] },
  ],
  lecture,
  nho: [
    ['Người mới làm việc nhỏ, lặp lại, kiểm chứng được. Làm đúng là được tin.', 'Newcomers do small, repeatable, checkable work. Getting it right earns trust.'],
    ['Chơi có mục đích: ghi giờ, cảm xúc, nguyên nhân.', 'Play with purpose: time, feeling, cause.'],
    ['Kết luận trước, bằng chứng sau.', 'Conclusion first, evidence after.'],
    ['Góp ý là giải pháp của một vấn đề, hãy tìm vấn đề.', 'Feedback is a solution to a problem, find the problem.'],
    ['Hỏi kèm số, lựa chọn và đề xuất.', 'Ask with numbers, options and a recommendation.'],
    ['Ghi lại việc mình làm mỗi tuần.', 'Log your work every week.'],
  ],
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
    { h: ['Review 4 đoạn', '4-paragraph review'], tag: ['Mẫu', 'Template'], p: ['Kết luận, thấy gì, vì sao có tác dụng, áp dụng cho mình.', 'Verdict, what I saw, why it works, what we should do.'] },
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
    { t: 'mc', q: ['Trong review cho sếp, câu nào nên đứng đầu?', 'What goes first in a review for your boss?'], o: [['Kết luận và việc nên làm', 'The verdict and what to do'], ['Lịch sử studio làm game đó', 'The studio’s history'], ['Danh sách mọi tính năng', 'A full feature list'], ['Điểm đồ họa', 'An art score']], a: 0, e: ['Người bận chỉ đọc vài dòng đầu.', 'Busy people read the first lines.'] },
    { t: 'mc', q: ['Câu nào là quan sát chứ không phải cảm tính?', 'Which is an observation rather than taste?'], o: [['“Quảng cáo khó chịu”', '“The ads are annoying”'], ['“Quảng cáo đầu tiên hiện sau màn 5, ở phút 3:10”', '“The first ad appears after level 5, at 3:10”'], ['“Game này tham tiền”', '“This game is greedy”'], ['“Mình không thích”', '“I do not like it”']], a: 1, e: ['Người khác mở game ra kiểm tra lại được câu đó.', 'Someone else can open the game and verify it.'] },
    { t: 'mc', q: ['Bạn ghét một game đang rất thành công. Là GD, nên làm gì?', 'You hate a very successful game. As a GD you…'], o: [['Kết luận người chơi kém gu', 'Decide players have bad taste'], ['Bỏ qua', 'Skip it'], ['Tìm hiểu nó làm tốt điều gì cho ai', 'Find out what it does well, and for whom'], ['Viết review 1 sao', 'Write a 1-star review']], a: 2, e: ['Bạn không phải người chơi mục tiêu của mọi game.', 'You are not the target player of every game.'] },
    { t: 'mc', q: ['Vì sao ghi mốc thời gian khi tháo game?', 'Why log timestamps in a teardown?'], o: [['Để tính tiền công', 'To bill hours'], ['Để chép y nguyên', 'To clone it exactly'], ['Không cần thiết', 'No reason'], ['Để thấy nhịp: bao lâu có một thứ mới, một phần thưởng', 'To see pacing: how often something new or rewarding arrives']], a: 3, e: ['So nhịp của 5 game cùng loại sẽ thấy quy ước chung và chỗ khác biệt.', 'Compare 5 similar games and conventions and outliers appear.'] },
    { t: 'mc', q: ['Tuần đầu đi làm, bạn không hiểu một từ trong cuộc họp. Tốt nhất là?', 'In week one you do not know a term used in a meeting. Best move?'], o: [['Ghi lại rồi hỏi ngay sau họp, thêm vào sổ thuật ngữ', 'Note it, ask right after, add it to your glossary'], ['Gật đầu', 'Nod along'], ['Đoán', 'Guess'], ['Nghỉ họp lần sau', 'Skip the next one']], a: 0, e: ['Người mới được hỏi thoải mái. Ba tháng sau hỏi lại thì khó hơn.', 'Newcomers may ask freely; it is harder three months in.'] },
    { t: 'order', q: ['Từ chơi tới đề xuất:', 'From playing to proposing:'], items: [['Chơi một lượt cho vui', 'Play once for fun'], ['Chơi lại, ghi mốc và cảm giác', 'Replay, logging times and feelings'], ['Hỏi vì sao nó có tác dụng', 'Ask why it works'], ['So với 2 game cùng loại', 'Compare 2 similar games'], ['Viết đề xuất cho game mình', 'Write a proposal for your game']], e: ['Lượt đầu chơi như người chơi, để giữ cảm giác thật.', 'The first run is as a player, to keep the real feeling.'] },
  ],
};
export default unit;
