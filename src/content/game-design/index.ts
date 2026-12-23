// Môn Game Design: 26 bài chia 6 chương.
import type { Course } from '../types';
import { SOURCES } from './nguon';

const course: Course = {
  id: 'game-design',
  order: 1,
  title: 'Game Design',
  short: ['Từ tài liệu thiết kế, tâm lý người chơi đến phỏng vấn vào studio.', 'From design documents and player psychology to studio interviews.'],
  tint: 'rose',
  icon: 'gamepad',
  legacyKeys: true,
  chapters: [
    {
      title: ['Viết tài liệu thiết kế', 'Writing design documents'],
      tint: 'peach',
      units: [
        {
          id: 'u1',
          title: ['Tài liệu thiết kế game (GDD)', 'The Game Design Document'],
          sub: ['Khung 4 phần của một GDD', 'The 4-part GDD skeleton'],
        },
        { id: 'u2', title: ['Ý tưởng & Đề xuất', 'Concept & Proposal'], sub: ['Bán ý tưởng game bằng giấy', 'Selling a game idea on paper'] },
        { id: 'u3', title: ['Đặc tả chức năng & kỹ thuật', 'Functional & Technical Specs'], sub: ['Cái gì vs Như thế nào', 'What vs How'] },
        { id: 'u4', title: ['Canvas & MVP', 'Canvas & MVP'], sub: ['Tóm tắt game bằng 6 câu hỏi', 'Summing a game in 6 questions'] },
      ],
    },
    {
      title: ['Lý thuyết nền tảng', 'Core theory'],
      tint: 'lavender',
      units: [
        { id: 'u5', title: ['Khung MDA', 'The MDA Framework'], sub: ['Cơ chế → Động lực → Cảm xúc', 'Mechanics → Dynamics → Aesthetics'] },
        {
          id: 'u6',
          title: ['Yếu tố hình thức & Quyết định', 'Formal elements & Decisions'],
          sub: ['Game được làm từ gì?', 'What is a game made of?'],
        },
        { id: 'u7', title: ['Tâm lý người chơi', 'Player psychology'], sub: ['Flow, niềm vui và kiểu người chơi', 'Flow, fun and player types'] },
      ],
    },
    {
      title: ['Viết truyện cho game', 'Writing stories for games'],
      tint: 'yellow',
      units: [
        { id: 'u18', title: ['Kể chuyện qua lối chơi', 'Storytelling through play'], sub: ['Lựa chọn, nhánh, môi trường biết nói', 'Choices, branches, rooms that speak'] },
        { id: 'u21', title: ['Cấu trúc cốt truyện', 'Plot structure'], sub: ['Story Spine, sườn 12 bước, ba hồi, Kishōtenketsu', 'Story Spine, a 12-step skeleton, three acts, Kishōtenketsu'] },
        { id: 'u26', title: ['Bối cảnh và thế giới game', 'Settings and game worlds'], sub: ['Luật, giới hạn, lore và hình dạng bản đồ', 'Rules, limits, lore and map shapes'] },
        { id: 'u22', title: ['Nhân vật và lời thoại', 'Characters and dialogue'], sub: ['Ẩn ý, ba kiểu đáp, NPC có đời riêng', 'Subtext, three replies, NPCs with lives'] },
        { id: 'u23', title: ['Lựa chọn và nhánh', 'Choices and branches'], sub: ['Lựa chọn có chủ ý, hình dạng nhánh, storylet', 'Intentional choices, branching shapes, storylets'] },
        { id: 'u24', title: ['Kể qua không gian và hệ thống', 'Story through space and systems'], sub: ['Căn phòng đọc được, luật chơi không nói ngược', 'Readable rooms, rules that agree'] },
        { id: 'u25', title: ['Tài liệu truyện và quy trình', 'Story documents and process'], sub: ['Tóm tắt, dàn ý, bảng thoại, chơi thử', 'Summary, outline, dialogue sheet, playtests'] },
      ],
    },
    {
      title: ['Làm thử và cân bằng', 'Prototyping and balance'],
      tint: 'mint',
      units: [
        {
          id: 'u8',
          title: ['Lặp, playtest & cảm giác game', 'Iterate, playtest & game feel'],
          sub: ['Thiết kế là thử và sửa', 'Design is test and fix'],
        },
        {
          id: 'u9',
          title: ['Cân bằng & thiết kế màn', 'Balance & level design'],
          sub: ['Công bằng, nhịp độ, bất ngờ', 'Fairness, pacing, surprise'],
        },
        { id: 'u19', title: ['Dựng màn và nhiệm vụ', 'Building levels and quests'], sub: ['Greybox, nhịp độ, nhiệm vụ không nhàm', 'Greybox, pacing, quests that matter'] },
      ],
    },
    {
      title: ['Làm nghề ở studio', 'Working at a studio'],
      tint: 'sky',
      units: [
        {
          id: 'u10',
          title: ['Nghề GD cho người mới', 'Starting out as a GD'],
          sub: ['Intern, Fresher làm gì và chơi game ra sao', 'What interns do and how to play like a GD'],
        },
        {
          id: 'u11',
          title: ['Viết GDD chuẩn studio', 'Studio-grade GDD'],
          sub: ['Bộ 6 file và các lỗi hay gặp', 'The 6-file set and common mistakes'],
        },
        {
          id: 'u12',
          title: ['Level Design có ý đồ', 'Level design with intent'],
          sub: ['Diffcurve, Hook và tiền vận/hậu vận', 'Diffcurves, hooks and front/back-loaded difficulty'],
        },
        {
          id: 'u13',
          title: ['Hiệu ứng tâm lý trong game', 'Psychology effects in games'],
          sub: ['Near Miss, Bottleneck, Loss Aversion...', 'Near Miss, Bottleneck, Loss Aversion...'],
        },
        {
          id: 'u14',
          title: ['Kiếm tiền và giữ chân', 'Monetization & retention'],
          sub: ['Ads, gói nạp, Gacha, Leaderboard', 'Ads, IAP packs, gacha, leaderboards'],
        },
        {
          id: 'u20',
          title: ['Game sống lâu năm (GaaS)', 'Games that live for years (GaaS)'],
          sub: ['Vòng lặp, kinh tế, Battle Pass, meta, LiveOps', 'Loops, economy, Battle Pass, meta, LiveOps'],
        },
        {
          id: 'u15',
          title: ['Ý tưởng và thử thị trường', 'Ideas & market tests'],
          sub: ['SCAMPER, bản CPI, Pitch deck', 'SCAMPER, CPI tests, pitch decks'],
        },
      ],
    },
    {
      title: ['Phỏng vấn xin việc', 'Job interviews'],
      tint: 'rose',
      units: [
        {
          id: 'u16',
          title: ['Kiến thức nền đi phỏng vấn', 'Interview fundamentals'],
          sub: ['Vai trò, core loop, game feel, dòng game, công cụ', 'Roles, core loop, game feel, genres, tools'],
        },
        {
          id: 'u17',
          title: ['15 câu hỏi phỏng vấn GD', '15 GD interview questions'],
          sub: ['Khung trả lời và cách ghi điểm', 'Answer frames that score'],
        },
      ],
    },
  ],
  sources: SOURCES,
};
export default course;
