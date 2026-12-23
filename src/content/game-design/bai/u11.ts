// Viết GDD chuẩn studio: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u11.ts.
import lecture from '../bai-giang/u11';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Người đọc GDD là Code, Art, Tester, PM chứ không phải người chơi.', 'GDD readers are coders, artists, testers and PMs, not players.'],
  src: ['teddy'],
  lecture,
  notes: [
    {
      h: ['Bộ GDD 6 file', 'The 6-file GDD set'],
      tag: ['Cấu trúc', 'Structure'],
      p: ['01 GDD (xương sống), 02 UI/Wireframe, 03 Art–Anim–Effect–Music, 04 Data, 05 Flowchart, 06 khác (Tracking, cốt truyện, Tutorial...).', '01 GDD (backbone), 02 UI/Wireframe, 03 Art–Anim–Effect–Music, 04 Data, 05 Flowchart, 06 other (tracking, story, tutorial...).'],
      ex: {
        n: 'gdd-set',
        l: [
          ['01-GDD.doc', '01-GDD.doc'],
          ['02-UI-Wireframe', '02-UI-Wireframe'],
          ['03-Art-Anim-Effect.xlsx', '03-Art-Anim-Effect.xlsx'],
          ['04-Data.xlsx', '04-Data.xlsx'],
          ['05-Flowchart', '05-Flowchart'],
        ],
      },
    },
    {
      h: ['Quy ước màu chữ', 'Text colour rules'],
      tag: ['Mẹo', 'Tip'],
      p: ['Chữ đỏ = mới hoặc sửa ở phase này (phase sau đổi thành đen). Chữ xanh = dự kiến tương lai, chỉ GD đọc. Chức năng viết từ Core ra ngoài, theo logic toàn cảnh.', 'Red text = new or changed this phase (turns black next phase). Blue text = future plans, for the GD only. Describe features from the core outward, in whole-game logic.'],
    },
    {
      h: ['Một vật, một tên', 'One object, one name'],
      tag: ['Lỗi', 'Mistake'],
      p: ['Đừng gọi lúc Tướng, lúc Hero. Thống nhất tên tiếng Anh xuyên bộ file và trùng tên biến với Code (E_Zombie, S_FireBlast). Viết đủ case cận biên, dùng Flowchart để kiểm soát nhánh.', 'Don\'t say Tướng here and Hero there. Use one English name across all files, matching code variable names (E_Zombie, S_FireBlast). Cover edge cases; use flowcharts for branches.'],
    },
    {
      h: ['Làm tròn và thưởng “ngấm ngầm”', 'Rounding and silent rewards'],
      tag: ['Lỗi', 'Mistake'],
      p: ['Luôn ghi quy tắc làm tròn (sát thương 7.2 hiển thị 7, nhân đôi thì sao?). Đừng cộng thưởng mà không cho thấy: Gold cộng phải nhảy số, item mới phải có nhãn New, nếu không là mất lời kêu gọi hành động.', 'Always state rounding rules (7.2 damage shows 7; what if doubled?). Never give rewards silently: Gold must tick up visibly, new items need a New badge, or you lose the call to action.'],
      tip: ['Đổi một chức năng thì rà luôn chức năng liên quan (Daily Login có thể phá nhịp Progress).', 'Changing one feature? Check the linked ones too (Daily Login can break progression pacing).'],
    },
  ],
  ex: [
    {
      t: 'order',
      q: ['Sắp xếp bộ GDD theo thứ tự file:', 'Order the GDD file set:'],
      items: [
        ['GDD (xương sống)', 'GDD (backbone)'],
        ['UI / Wireframe', 'UI / Wireframe'],
        ['Art – Anim – Effect – Music', 'Art – Anim – Effect – Music'],
        ['Data', 'Data'],
        ['Flowchart', 'Flowchart'],
      ],
      e: ['01 → 05, file 06 là phần khác.', '01 → 05; file 06 holds the rest.'],
    },
    {
      t: 'mc',
      q: ['Trong GDD, chữ màu đỏ nghĩa là gì?', 'What does red text mean in the GDD?'],
      o: [
        ['Mới hoặc sửa ở phase này', 'New or changed this phase'],
        ['Dự kiến tương lai', 'Future plans'],
        ['Đã xóa', 'Deleted'],
        ['Quan trọng nhất', 'Most important'],
      ],
      a: 0,
      e: ['Phase sau đổi lại thành đen; chữ xanh mới là dự kiến.', 'It turns black next phase; blue is future plans.'],
    },
    {
      t: 'fill',
      q: ['Đặt tên biến cho quái Zombie theo quy ước chung với Code:', 'Name the Zombie enemy variable to match the code:'],
      doc: { n: '01-GDD', l: [['Enemy: Zombie', 'Enemy: Zombie'], ['Tên biến: ___', 'Variable: ___']] },
      o: [['E_Zombie', 'E_Zombie'], ['quái xác sống', 'undead monster'], ['Địch 1', 'Enemy 1'], ['zombie mới', 'new zombie']],
      a: 0,
      e: ['Một vật một tên, khớp tên biến.', 'One object, one name, matching variables.'],
    },
    {
      t: 'mc',
      q: ['Người chơi nhận Gold nhưng số Gold không nhảy. Lỗi gì?', 'Players get Gold but the counter doesn\'t move. What\'s wrong?'],
      o: [
        ['Thưởng ngấm ngầm, mất lời kêu gọi hành động', 'A silent reward that loses the call to action'],
        ['Lỗi làm tròn', 'A rounding error'],
        ['Thiếu Flowchart', 'A missing flowchart'],
        ['Sai màu chữ', 'Wrong text colour'],
      ],
      a: 0,
      e: ['Người chơi phải thấy phần thưởng để muốn dùng nó.', 'Players must see a reward to want to use it.'],
    },
    {
      t: 'mc',
      q: ['Ai là người đọc chính của GDD?', 'Who mainly reads the GDD?'],
      o: [
        ['Code, Art, Tester, PM', 'Coders, artists, testers, PMs'],
        ['Người chơi', 'Players'],
        ['Báo chí', 'The press'],
        ['Nhà phát hành ứng dụng', 'App stores'],
      ],
      a: 0,
      e: ['Viết ngắn, đúng chuyên môn người đọc, không phải walkthrough.', 'Short, fit for each specialist, not a walkthrough.'],
    },
  ],
};
export default unit;
