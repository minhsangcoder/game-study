// Danh sách mục của web: menu trái, thanh dưới đáy và đường dẫn đều lấy từ đây.
/* oxlint-disable react/only-export-components -- file khai báo danh sách mục, không phải component */
import { lazy, type ComponentType, type ReactNode } from 'react';
import { IconBook, IconFile, IconGear, IconHome, IconRepeat, IconTrophy, IconUser } from './components/Icons';
import type { Text } from './content/types';
import { ACCOUNT_ON } from './dong-bo/account';
import HomePage from './features/trang-chu/HomePage';

export const APP_NAME = 'Study Gym';

/** more: trên điện thoại nằm trong nút "Thêm", vì thanh dưới đáy chỉ đủ chỗ cho 5 nút. */
export interface Section { path: string; more?: boolean; label: Text; icon: ReactNode; page: ComponentType; sub?: [string, ComponentType][] }

export const SECTIONS: Section[] = [
  { path: '/', label: ['Trang chủ', 'Home'], icon: <IconHome />, page: HomePage },
  {
    path: '/mon', label: ['Môn học', 'Subjects'], icon: <IconBook />, page: lazy(() => import('./features/mon-hoc/SubjectsPage')),
    sub: [
      ['/mon/:mon', lazy(() => import('./features/mon-hoc/CoursePage'))],
      ['/mon/:mon/:bai', lazy(() => import('./features/bai-hoc/LessonPage'))],
      ['/mon/:mon/:bai/bai-tap', lazy(() => import('./features/bai-tap/PracticePage'))],
    ],
  },
  {
    path: '/cong-cu', more: true, label: ['Công cụ', 'Tools'], icon: <IconFile />, page: lazy(() => import('./features/cong-cu/ToolPage')),
    sub: [['/cong-cu/:mau', lazy(() => import('./features/cong-cu/ToolPage'))]],
  },
  { path: '/on-tap', label: ['Ôn tập', 'Review'], icon: <IconRepeat />, page: lazy(() => import('./features/on-tap/ReviewPage')) },
  ...(ACCOUNT_ON ? [{ path: '/xep-hang', label: ['Xếp hạng', 'Ranks'], icon: <IconTrophy />, page: lazy(() => import('./features/xep-hang/RankPage')) } satisfies Section] : []),
  { path: '/toi', more: true, label: ['Hồ sơ', 'Profile'], icon: <IconUser />, page: lazy(() => import('./features/ca-nhan/MePage')) },
  { path: '/cai-dat', more: true, label: ['Cài đặt', 'Settings'], icon: <IconGear />, page: lazy(() => import('./features/cai-dat/SettingsPage')) },
];

export const isActive = (s: Section, path: string) => (s.path === '/' ? path === '/' : path === s.path || path.startsWith(s.path + '/'));
