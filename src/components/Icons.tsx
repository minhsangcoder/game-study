// Biểu tượng nét mảnh dùng chung, cùng cỡ khung 24 và đổi màu theo chữ.
import type { ReactNode } from 'react';
import type { Course } from '../content/types';

const I = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
export const IconHome = () => <I><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" /></I>;
export const IconBook = () => <I><path d="M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14" /></I>;
export const IconRepeat = () => <I><path d="M4 11a7 7 0 0 1 12-4.5L19 9M20 13a7 7 0 0 1-12 4.5L5 15M19 4v5h-5M5 20v-5h5" /></I>;
export const IconUser = () => <I><circle cx="12" cy="8" r="4" /><path d="M4 20c1-4 4-6 8-6s7 2 8 6" /></I>;
export const IconBack = () => <I><path d="M15 5l-7 7 7 7" /></I>;
export const IconNext = () => <I><path d="M9 5l7 7-7 7" /></I>;
export const IconClose = () => <I><path d="M6 6l12 12M18 6L6 18" /></I>;
export const IconCheck = () => <I><path d="M5 12.5l4.5 4.5L19 7.5" /></I>;
export const IconFlask = () => <I><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9" /></I>;
export const IconPencil = () => <I><path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" /></I>;
export const IconBulb = () => <I><path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-.7.7-1 1.4-1 2H9c0-.6-.3-1.3-1-2z" /></I>;
export const IconAlert = () => <I><path d="M12 4l9 16H3zM12 10v4M12 17v.01" /></I>;
export const IconFile = () => <I><path d="M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v5h4M8.5 12.5h7M8.5 16h7" /></I>;
export const IconShield = () => <I><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2.2 2.2L15 10" /></I>;
export const IconTrophy = () => <I><path d="M8 4h8v6a4 4 0 0 1-8 0zM8 5H4c0 3.5 1.5 5 4 5M16 5h4c0 3.5-1.5 5-4 5M12 14v4M8 20h8" /></I>;
export const IconGear = () => <I><path d="M4 7h9M19 7h1M4 17h1M11 17h9" /><circle cx="16" cy="7" r="3" /><circle cx="8" cy="17" r="3" /></I>;
export const IconMore = () => <I><path d="M5 12v.01M12 12v.01M19 12v.01" strokeWidth="3.4" /></I>;
export const IconFire = () => <I><path d="M12 3c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2.5 1.2-3.5 2.5-4.5.2 1.5 1 2.5 2 3C11.5 8.5 11 6 12 3z" /></I>;

export const IconPlay = () => <I><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></I>;
export const IconPause = () => <I><path d="M8.5 6v12M15.5 6v12" strokeWidth="3.4" /></I>;
export const IconEar = () => <I><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z" /></I>;

const COURSE: Record<Course['icon'], ReactNode> = {
  gamepad: <I><path d="M7 7h10a5 5 0 0 1 4.8 6.2l-.9 3.2a2.3 2.3 0 0 1-4 .8L15 15H9l-1.9 2.2a2.3 2.3 0 0 1-4-.8l-.9-3.2A5 5 0 0 1 7 7zM8 10v3M6.5 11.5h3M15.5 10.5v.01M17.5 12.5v.01" /></I>,
  server: <I><rect x="4" y="4" width="16" height="7" rx="1.5" /><rect x="4" y="13" width="16" height="7" rx="1.5" /><path d="M8 7.5v.01M8 16.5v.01M12 7.5h4M12 16.5h4" /></I>,
  book: <IconBook />,
  code: <I><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></I>,
  palette: <I><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.7-1.5.2-3 2-3H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10zM7.5 11v.01M10 7.5v.01M14.5 7.5v.01M17 11v.01" /></I>,
  chart: <I><path d="M4 20h16M7 16v-5M12 16V5M17 16V9" /></I>,
  music: <I><path d="M9 18V6l11-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="17.5" cy="16" r="2.5" /></I>,
  drum: <I><ellipse cx="12" cy="10" rx="8" ry="3" /><path d="M4 10v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7M12 10l6-7M9 9L4 3" /></I>,
  globe: <I><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></I>,
};
export const CourseIcon = ({ name }: { name: Course['icon'] }) => COURSE[name];
