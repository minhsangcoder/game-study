// Nguồn tài liệu của môn Game Design.
import type { Source } from '../types';

export const SOURCES: Record<string, Source> = {
  uci: { t: 'UC Irvine CS 113 – Design Document Structure (Dan Frost, 2014)', u: 'https://ics.uci.edu/~frost/cs113/DesignDoc.html' },
  ryan1: {
    t: 'Tim Ryan – The Anatomy of a Design Document, Part 1 (Game Developer, 1999)',
    u: 'https://www.gamedeveloper.com/design/the-anatomy-of-a-design-document-part-1-documentation-guidelines-for-the-game-concept-and-proposal',
  },
  ryan2: {
    t: 'Tim Ryan – The Anatomy of a Design Document, Part 2 (Game Developer, 1999)',
    u: 'https://www.gamedeveloper.com/design/the-anatomy-of-a-design-document-part-2-documentation-guidelines-for-the-functional-and-technical-specifications',
  },
  ut: {
    t: 'University of Tartu – Game Creation and Design: Design Document (2023)',
    u: 'https://courses.cs.ut.ee/2023/gamedev/fall/Main/DesignDocument',
  },
  mda: {
    t: 'Hunicke, LeBlanc, Zubek – MDA: A Formal Approach to Game Design and Game Research (AAAI 2004)',
    u: 'https://users.cs.northwestern.edu/~hunicke/MDA.pdf',
  },
  meier: { t: 'Sid Meier – Interesting Decisions (GDC 2012)', u: 'https://gdcvault.com/play/1015756/Interesting' },
  juice: { t: 'Martin Jonasson & Petri Purho – Juice It or Lose It (GDC Europe 2012)', u: 'https://gdcvault.com/play/1016487/Juice-It-or-Lose' },
  bartle: { t: 'Richard Bartle – Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs (1996)', u: 'https://mud.co.uk/richard/hcds.htm' },
  schell: { t: 'Jesse Schell – The Art of Game Design: A Book of Lenses (2008; 3rd ed. 2019)' },
  fullerton: { t: 'Tracy Fullerton – Game Design Workshop (4th ed. 2018)' },
  rules: { t: 'Katie Salen & Eric Zimmerman – Rules of Play (MIT Press, 2003)' },
  koster: { t: 'Raph Koster – A Theory of Fun for Game Design (2004)' },
  flow: { t: 'Mihaly Csikszentmihalyi – Flow: The Psychology of Optimal Experience (1990)' },
  swink: { t: 'Steve Swink – Game Feel (2008)' },
  balance: { t: 'Ian Schreiber & Brenda Romero – Game Balance (2021); Ian Schreiber – Game Balance Concepts (2010)' },
  hayashida: { t: 'Koichi Hayashida (Nintendo) – phỏng vấn về thiết kế màn 4 bước Kishōtenketsu trong Super Mario 3D Land (2012)' },
  teddy: {
    t: 'Thầy Teddy Phan – bài viết trong group Làm Game Hiện Đại (2025–2026), tóm tắt có sự cho phép',
    u: 'https://www.facebook.com/groups/gamedesignhiendai/',
  },
  itviec: {
    t: 'ITviec Blog – Câu hỏi phỏng vấn Game Designer (danh sách câu hỏi; phần giải thích và bài tập viết lại)',
    u: 'https://itviec.com/blog/cau-hoi-phong-van-game-designer/',
  },
  sdt: { t: 'Ryan & Deci – Self-Determination Theory (American Psychologist, 2000)' },
  nunes: { t: 'Nunes & Drèze – The Endowed Progress Effect (Journal of Consumer Research, 2006)' },
  ink: { t: 'inkle – Writing with ink', u: 'https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md' },
  celeste: { t: 'Maddy Thorson – Celeste & Forgiveness', u: 'https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html' },
};
