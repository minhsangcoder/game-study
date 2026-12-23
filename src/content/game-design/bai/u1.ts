// Tài liệu thiết kế game (GDD): thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u1.ts.
import lecture from '../bai-giang/u1';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Ba người cùng gật đầu nhưng đang nghĩ tới ba game khác nhau. GDD sinh ra để chữa chuyện đó.', 'Three people nod while picturing three different games. The GDD exists to fix that.'],
  src: ['uci'],
  lecture,
  notes: [
    {
      h: ['Tài liệu sống', 'A living document'],
      tag: ['Tư duy', 'Mindset'],
      p: ['GDD là kim chỉ nam của cả dự án. Nó được cập nhật liên tục, và có thể mô tả nhiều hơn những gì team kịp làm, miễn là ghi rõ phần nào sẽ hoàn thành.', 'The GDD is the project\'s guide. It is updated all the time and may describe more than the team can build, as long as it says which parts will actually be finished.'],
      tip: ['Ghi ngày sửa và lý do ở đầu mỗi mục thay đổi để cả team theo kịp.', 'Date each change and note why, so the whole team can keep up.'],
    },
    {
      h: ['4 phần chính', 'The 4 main parts'],
      tag: ['Cấu trúc', 'Structure'],
      p: ['Một GDD gồm: Tổng quan, Đặc tả Game, Đặc tả Kỹ thuật, Lịch trình và Nhân sự. Dàn ý tối đa 3 cấp, nằm ở một đường dẫn duy nhất.', 'A GDD has: Overview, Game Specification, Technical Specification, Schedule and Personnel. Outline at most 3 levels deep, all at one single URL.'],
      ex: {
        n: 'gdd.md',
        l: [
          ['1. Tổng quan (Overview)', '1. Overview'],
          ['2. Đặc tả Game (Game Spec)', '2. Game Specification'],
          ['3. Đặc tả Kỹ thuật (Tech Spec)', '3. Technical Specification'],
          ['4. Lịch trình & Nhân sự', '4. Schedule & Personnel'],
        ],
      },
    },
    {
      h: ['Tổng quan đúng 1 trang', 'A one-page overview'],
      tag: ['Tổng quan', 'Overview'],
      p: ['Đặt ở đầu tài liệu, dài đúng 1 trang: tên game, team, gameplay, tính năng chính, điều kiện thắng, thể loại, game ảnh hưởng, cốt truyện, mỹ thuật, nền tảng. Người đọc chỉ cần trang này là hình dung được game.', 'At the top, exactly one page: title, team, gameplay, key features, win conditions, genre, influences, story, art, platform. A reader should picture the game from this page alone.'],
    },
    {
      h: ['Đặc tả kỹ thuật phải đo được', 'Tech specs must be exact'],
      tag: ['Đặc tả', 'Spec'],
      p: ['Biến luật chơi thành mô tả lập trình được, có ngoại lệ và giới hạn chính xác.', 'Turn rules into something a programmer can build, with exceptions and exact limits.'],
      ex: {
        n: 'speed.md',
        l: [
          ['✗ Nhấn ↑ để tăng tốc', '✗ Press ↑ to speed up'],
          ['✓ Mỗi lần nhấn ↑: tốc độ × 1.01', '✓ Each ↑ press: speed × 1.01'],
          ['✓ Tối đa 500 khi tiến, -100 khi lùi', '✓ Max 500 forward, -100 reverse'],
        ],
      },
      tip: ['Blood Moon: “Ice mỗi 5 bước đóng băng 3 Tile, tối đa 6 ô” là kiểu viết đúng.', 'Blood Moon: “Ice freezes 3 tiles every 5 moves, max 6” is the right style.'],
    },
    {
      h: ['Deliverable cụ thể', 'Concrete deliverables'],
      tag: ['Lịch trình', 'Schedule'],
      p: ['Mỗi người có vai trò rõ và việc theo tuần. “Dọn dẹp” không chấp nhận, “Làm AI” còn yếu, “Hoàn thành AI cho lính quái” là tốt. Làm gameplay cốt lõi trước, có bản chơi thử nhỏ sớm. Cuối cùng mọi thành viên đều soát lỗi.', 'Each person gets a clear role and weekly tasks. “Clean up” is rejected, “Work on AI” is weak, “Complete AI for enemy minions” is good. Core gameplay first, a playable mini-version early. Everyone proofreads at the end.'],
    },
  ],
  ex: [
    {
      t: 'mc',
      q: ['GDD được gọi là “tài liệu sống” vì sao?', 'Why is the GDD called a “living document”?'],
      o: [
        ['Vì nó được cập nhật suốt dự án', 'It is updated throughout the project'],
        ['Vì chỉ viết một lần lúc đầu', 'It is written once at the start'],
        ['Vì chỉ producer được đọc', 'Only the producer may read it'],
        ['Vì nó thay thế mọi cuộc họp', 'It replaces all meetings'],
      ],
      a: 0,
      e: ['Tài liệu thay đổi cùng dự án; ghi rõ phần nào sẽ hoàn thành.', 'It changes with the project; mark what will be finished.'],
    },
    {
      t: 'fill',
      q: ['Điền phần còn thiếu của khung GDD:', 'Fill in the missing GDD part:'],
      doc: {
        n: 'gdd.md',
        l: [
          ['1. Tổng quan', '1. Overview'],
          ['2. Đặc tả Game', '2. Game Specification'],
          ['3. ___', '3. ___'],
          ['4. Lịch trình & Nhân sự', '4. Schedule & Personnel'],
        ],
      },
      o: [['Đặc tả Kỹ thuật', 'Technical Specification'], ['Kế hoạch Marketing', 'Marketing Plan'], ['Nhật ký Bug', 'Bug Log'], ['Fanart', 'Fan Art']],
      a: 0,
      e: ['Phần 3 biến luật chơi thành mô tả lập trình được.', 'Part 3 turns rules into buildable descriptions.'],
    },
    {
      t: 'mc',
      q: ['Phần Tổng quan nên dài bao nhiêu?', 'How long should the Overview be?'],
      o: [['Đúng 1 trang', 'Exactly one page'], ['Càng dài càng tốt', 'As long as possible'], ['Nửa dòng', 'Half a line'], ['10 trang', '10 pages']],
      a: 0,
      e: ['Đúng 1 trang, đặt ở đầu tài liệu.', 'Exactly one page, at the top.'],
    },
    {
      t: 'mc',
      q: ['Câu nào là đặc tả kỹ thuật tốt?', 'Which is a good technical spec line?'],
      o: [
        ['Tile rơi nhanh và mượt', 'Tiles fall fast and smooth'],
        ['Tile rơi 0.12s mỗi ô, nảy 1 lần cao 8px', 'Tiles fall 0.12s per cell, bounce once 8px high'],
        ['Tile rơi giống game kia', 'Tiles fall like that other game'],
        ['Tile rơi tùy lập trình viên', 'Tiles fall however the coder likes'],
      ],
      a: 1,
      e: ['Có số liệu và giới hạn chính xác thì lập trình được.', 'Exact numbers and limits make it buildable.'],
    },
    {
      t: 'mc',
      q: ['Deliverable nào được viết tốt nhất?', 'Which deliverable is written best?'],
      o: [
        ['Làm debuff', 'Work on debuffs'],
        ['Dọn dẹp', 'Clean up'],
        ['Hoàn thành GIF + mô tả 3 câu cho Drill', 'Finish the GIF + 3-sentence spec for Drill'],
        ['Cố gắng hơn', 'Try harder'],
      ],
      a: 2,
      e: ['Cụ thể, kiểm tra được là xong hay chưa.', 'Specific and checkable.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp 4 phần của GDD theo đúng thứ tự:', 'Put the 4 GDD parts in order:'],
      items: [
        ['Tổng quan', 'Overview'],
        ['Đặc tả Game', 'Game Specification'],
        ['Đặc tả Kỹ thuật', 'Technical Specification'],
        ['Lịch trình & Nhân sự', 'Schedule & Personnel'],
      ],
      e: ['Tổng quan → Game → Kỹ thuật → Lịch trình.', 'Overview → Game → Technical → Schedule.'],
    },
  ],
};
export default unit;
