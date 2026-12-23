// Viết GDD chuẩn studio: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u11.ts.
import lecture from '../bai-giang/u11';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Người đọc GDD là Code, Art, Tester, PM chứ không phải người chơi.', 'GDD readers are coders, artists, testers and PMs, not players.'],
  src: ['teddy'],
  tu: [
    { t: ['Một nguồn đúng duy nhất', 'Single source of truth'], n: ['Mỗi dữ liệu chỉ được sửa ở đúng một nơi, chỗ khác chỉ trỏ tới nơi đó.', 'Each piece of data is edited in one place only; everywhere else points to it.'], dung: ['Trong GDD viết tên biến, để con số ở bảng dữ liệu.', 'Put variable names in the GDD and numbers in the data table.'], vd: ['Hồ sơ bệnh án điện tử: thông tin người bệnh nằm ở một kho duy nhất, nơi khác dùng đường trỏ thay vì chép lại.', 'Electronic health records: patient identity sits in one repository, others point to it instead of copying.'], loi: ['Chép số ra nhiều trang cho tiện, rồi quên sửa một chỗ.', 'Copying numbers to many pages and missing one.'], src: ['wSsot'] },
    { t: ['Sơ đồ luồng (flowchart)', 'Flowchart'], n: ['Hình vẽ các bước của một quy trình. Hình chữ nhật là một việc, hình thoi là một câu hỏi rẽ nhánh.', 'A drawing of a process. Rectangles are steps, diamonds are decisions.'], dung: ['Kiểm tra mọi nhánh đều có điểm kết, kể cả nhánh “không”.', 'Check every branch ends somewhere, including “no”.'], vd: ['Hai vợ chồng Frank và Lillian Gilbreth giới thiệu dạng sơ đồ quy trình đầu tiên năm 1921. Từ cuối thập niên 1940 nó được dùng để lên kế hoạch cho chương trình máy tính.', 'Frank and Lillian Gilbreth introduced process charts in 1921; from the late 1940s they were used to plan computer programs.'], loi: ['Chỉ vẽ đường suôn sẻ.', 'Drawing only the happy path.'], src: ['wChart'] },
    { t: ['Quy tắc đặt tên', 'Naming convention'], n: ['Bộ quy tắc chung để đặt tên cho biến, hàm, file.', 'Shared rules for naming variables, functions and files.'], dung: ['Chốt từ ngày đầu, ghi vào một trang, cả nhóm theo.', 'Agree on day one, write one page, everybody follows.'], vd: ['Python hay viết `hai_chu` nối bằng gạch dưới, Java hay viết `haiChu` bằng chữ hoa ở giữa.', 'Python favours `two_words`, Java favours `twoWords`.'], loi: ['Một con quái mà ba tên ở ba tài liệu.', 'One monster with three names in three documents.'], src: ['wName'] },
    { t: ['Sai số làm tròn', 'Round-off error'], n: ['Phần lệch giữa kết quả tính chính xác và kết quả tính với số đã làm tròn.', 'The gap between an exact result and one computed with rounded numbers.'], dung: ['Giữ số lẻ trong lúc tính, làm tròn một lần ở cuối.', 'Keep decimals while calculating and round once at the end.'], vd: ['9,945309 làm tròn thành 9,95 rồi làm tròn tiếp thành 10,0. Làm tròn một lần thì ra 9,9.', '9.945309 rounds to 9.95, then to 10.0. Rounded once, it is 9.9.'], loi: ['Làm tròn ở từng bước rồi thắc mắc vì sao máu lệch 1.', 'Rounding at every step, then wondering why health is off by 1.'], src: ['wRound'] },
  ],
  lecture,
  nho: [
    ['Tách file theo người đọc: luật, giao diện, hình âm, số, sơ đồ.', 'Split files by reader: rules, UI, art and sound, data, flows.'],
    ['GDD ghi tên biến, bảng số giữ con số.', 'The GDD names variables, the sheet holds numbers.'],
    ['Một vật một tên, dùng khắp nơi.', 'One thing, one name, everywhere.'],
    ['Chữ hiển thị nằm trong bảng có khóa.', 'Display text lives in a keyed table.'],
    ['Làm tròn một lần ở cuối.', 'Round once, at the end.'],
    ['Thay đổi có ngày, lý do, và báo người liên quan.', 'Changes have a date, a reason and a heads-up.'],
  ],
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
    { h: ['File số cho máy đọc', 'Number files are for machines'], tag: ['Bảng tính', 'Spreadsheet'], p: ['Một hàng một vật, một ô một giá trị, không gộp ô, không mã hóa ý nghĩa bằng màu.', 'One item per row, one value per cell, no merged cells, no meaning hidden in colours.'] },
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
    { t: 'mc', q: ['Ô nào máy đọc được?', 'Which cell can a machine read?'], o: ['220', ['220 máu', '220 HP'], ['khoảng 200', 'about 200'], '200–240'], a: 0, e: ['Đơn vị nằm ở tên cột hoặc tài liệu. Khoảng giá trị thì tách thành hai cột min và max.', 'Put units in the column name or docs. Split ranges into min and max columns.'] },
    { t: 'mc', q: ['Vì sao không gộp ô trong file số?', 'Why avoid merged cells in data files?'], o: [['Nhìn không đẹp', 'It looks bad'], ['Khi xuất ra CSV, chỉ ô đầu có giá trị, các hàng sau bị trống', 'On CSV export only the first cell keeps the value'], ['Tốn bộ nhớ', 'It uses memory'], ['Excel cấm', 'Excel forbids it']], a: 1, e: ['Con quái ở hàng thứ hai sẽ không có tên.', 'The enemy on row two ends up nameless.'] },
    { t: 'mc', q: ['Cột id nên thế nào?', 'What should an id column be like?'], o: [['Giống tên hiển thị', 'Same as the display name'], ['Đánh lại số khi sắp xếp', 'Renumbered after sorting'], ['Duy nhất, không dấu, không đổi khi đổi tên hiển thị', 'Unique, plain, unchanged when the display name changes'], ['Để trống cũng được', 'May be blank']], a: 2, e: ['Code và dữ liệu lưu của người chơi trỏ tới id.', 'Code and player saves point to the id.'] },
    { t: 'mc', q: ['Tỉ lệ rơi đồ trong bảng cộng lại được 98%. Nên làm gì?', 'Drop rates in a sheet total 98%. What now?'], o: [['Bỏ qua 2%', 'Ignore the 2%'], ['Để dev tự chia', 'Let the dev split it'], ['Xóa bảng', 'Delete the sheet'], ['Thêm ô kiểm tra tổng và sửa cho đủ 100%', 'Add a sum check and fix it to 100%']], a: 3, e: ['Một ô `=SUM(C2:C9)=1` bắt lỗi này mãi mãi.', 'A cell with `=SUM(C2:C9)=1` catches this forever.'] },
    { t: 'mc', q: ['Dòng thay đổi nào hữu ích nhất?', 'Which change log line helps most?'], o: [['`golem_01.hp` 260 → 220, vì 5/6 người thua màn 8', '`golem_01.hp` 260 → 220, since 5 of 6 lost at level 8'], ['Sửa vài số', 'Tweaked some numbers'], ['Cập nhật', 'Update'], ['Golem yếu hơn', 'Golem weaker']], a: 0, e: ['Có tên biến, giá trị cũ, giá trị mới và lý do.', 'It has the variable, old value, new value and reason.'] },
    { t: 'fill', q: ['Đặt tên cột theo quy ước chung:', 'Name the column by convention:'], doc: { n: 'enemies.csv', l: ['id,name_key,hp,___'] }, o: ['gold_drop', ['Vàng rơi ra', 'Gold it drops'], 'gold drop!', ['cot5', 'column5']], a: 0, e: ['Chữ thường, gạch dưới, không dấu, nói rõ nghĩa.', 'Lowercase, underscores, plain characters, clear meaning.'] },
  ],
};
export default unit;
