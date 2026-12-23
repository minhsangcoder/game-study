// Cân bằng & thiết kế màn: thẻ ghi nhớ và bài tập. Bài giảng ở ../bai-giang/u9.ts.
import lecture from '../bai-giang/u9';
import type { Unit } from '../../types';

const unit: Unit = {
  intro: ['Phần gần nhất với việc chỉnh số debuff và màn chơi của bạn.', 'Closest to tuning your debuffs and levels.'],
  src: ['balance', 'hayashida', 'ryan2'],
  lecture,
  notes: [
    {
      h: ['Cân bằng là gì?', 'What is balance?'],
      tag: ['Schreiber', 'Schreiber'],
      p: ['Cân bằng bắc cầu: cái mạnh hơn thì đắt hơn (chi phí ↔ lợi ích). Cân bằng không bắc cầu: kiểu oẳn tù tì, không có lựa chọn tuyệt đối. Kẻ thù số 1: chiến thuật áp đảo (dominant strategy) khiến mọi lựa chọn khác vô nghĩa.', 'Transitive balance: stronger costs more (cost ↔ benefit). Intransitive: rock-paper-scissors, nothing is always best. Enemy no. 1: a dominant strategy that makes all other choices pointless.'],
      tip: ['Chỉnh từng biến một và ghi lại kết quả mô phỏng.', 'Change one variable at a time and log the simulation.'],
    },
    {
      h: ['Kishōtenketsu – 4 bước', 'Kishōtenketsu – 4 steps'],
      tag: ['Nintendo', 'Nintendo'],
      p: ['Cách Nintendo dựng màn Super Mario 3D Land: Giới thiệu cơ chế an toàn → Phát triển, thử thách hơn → Bước ngoặt bất ngờ → Kết, cho người chơi thể hiện.', 'How Nintendo built Super Mario 3D Land stages: Introduce a mechanic safely → Develop it with more challenge → Twist it unexpectedly → Conclude, letting the player show mastery.'],
      ex: {
        n: 'level.md',
        l: [
          ['Ki: Ice xuất hiện, dễ phá', 'Ki: Ice appears, easy to break'],
          ['Shō: Ice nhiều hơn, ít lượt', 'Shō: more Ice, fewer moves'],
          ['Ten: Ice + Fog cùng lúc', 'Ten: Ice + Fog together'],
          ['Ketsu: màn tổng kết', 'Ketsu: a finale stage'],
        ],
      },
    },
    {
      h: ['Nhịp giới thiệu yếu tố', 'Pacing new elements'],
      tag: ['Màn chơi', 'Levels'],
      p: ['Dùng Asset Revelation Schedule: mỗi màn chỉ giới thiệu ít yếu tố mới, để người chơi kịp học trước khi bị kết hợp.', 'Use an Asset Revelation Schedule: introduce few new elements per level so players learn each before they\'re combined.'],
    },
  ],
  ex: [
    {
      t: 'mc',
      q: ['Oẳn tù tì là ví dụ của cân bằng gì?', 'Rock-paper-scissors is which balance?'],
      o: [['Không bắc cầu', 'Intransitive'], ['Bắc cầu', 'Transitive'], ['Ngẫu nhiên', 'Random'], ['Không cân bằng', 'Unbalanced']],
      a: 0,
      e: ['Không có lựa chọn luôn thắng.', 'No option always wins.'],
    },
    {
      t: 'mc',
      q: ['Vì sao chiến thuật áp đảo là xấu?', 'Why is a dominant strategy bad?'],
      o: [
        ['Khiến các lựa chọn khác vô nghĩa', 'It makes other choices pointless'],
        ['Làm game quá đẹp', 'It makes the game too pretty'],
        ['Tốn RAM', 'It uses RAM'],
        ['Làm nhạc to', 'It makes music loud'],
      ],
      a: 0,
      e: ['Hết quyết định thú vị.', 'No more interesting decisions.'],
    },
    {
      t: 'order',
      q: ['Sắp xếp 4 bước Kishōtenketsu:', 'Order the 4 Kishōtenketsu steps:'],
      items: [
        ['Giới thiệu an toàn', 'Introduce safely'],
        ['Phát triển thử thách', 'Develop the challenge'],
        ['Bước ngoặt', 'Twist'],
        ['Kết thúc, thể hiện', 'Conclude, show mastery'],
      ],
      e: ['Ki → Shō → Ten → Ketsu.', 'Ki → Shō → Ten → Ketsu.'],
    },
    {
      t: 'fill',
      q: ['Điền bước còn thiếu:', 'Fill in the missing step:'],
      doc: {
        n: 'level.md',
        l: [['Ki: giới thiệu', 'Ki: introduce'], ['Shō: phát triển', 'Shō: develop'], ['Ten: ___', 'Ten: ___'], ['Ketsu: kết', 'Ketsu: conclude']],
      },
      o: [['bước ngoặt', 'twist'], ['quảng cáo', 'ad break'], ['tải lại', 'reload'], ['thua', 'lose']],
      a: 0,
      e: ['Ten là bước ngoặt bất ngờ.', 'Ten is the twist.'],
    },
    {
      t: 'mc',
      q: ['Khi giới thiệu debuff mới, cách nào tốt nhất?', 'Best way to introduce a new debuff?'],
      o: [
        ['Cho riêng nó xuất hiện trước, rồi mới kết hợp', 'Show it alone first, combine later'],
        ['Tung cả 5 debuff cùng lúc', 'Drop all 5 at once'],
        ['Không giải thích gì', 'Never explain'],
        ['Chỉ ghi trong GDD', 'Only mention it in the GDD'],
      ],
      a: 0,
      e: ['Học từng khuôn mẫu một.', 'Learn one pattern at a time.'],
    },
  ],
};
export default unit;
