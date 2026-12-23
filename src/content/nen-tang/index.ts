// Môn Nền tảng lập trình: công cụ hằng ngày và cách làm sản phẩm cho tốt.
import type { Course } from '../types';

const course: Course = {
  id: 'nen-tang',
  order: 2,
  title: ['Nền tảng lập trình', 'Programming basics'],
  short: ['Dòng lệnh Linux, Git, giải thuật cơ bản, và cách làm web, app cho nhanh, dễ dùng, ít lỗi.', 'The Linux shell, Git, basic algorithms, and building fast, usable, reliable software.'],
  tint: 'mint',
  icon: 'code',
  viOnly: true,
  chapters: [
    {
      title: ['Công cụ hằng ngày', 'Everyday tools'],
      tint: 'mint',
      units: [
        { id: 'linux', title: ['Linux và dòng lệnh', 'Linux and the shell'], sub: ['Thư mục, pipe, quyền file, Bash', 'Folders, pipes, permissions, Bash'] },
        { id: 'linux-server', title: ['Tự quản lý một server', 'Running your own server'], sub: ['systemd, SSH, hẹn giờ sao lưu', 'systemd, SSH, scheduled backups'] },
        { id: 'git', title: ['Git lúc nguy cấp', 'Git under pressure'], sub: ['reflog, rebase, revert, bisect', 'reflog, rebase, revert, bisect'] },
        { id: 'giai-thuat', title: ['Cấu trúc dữ liệu và giải thuật', 'Data structures and algorithms'], sub: ['Big-O, Map, BFS và A*', 'Big-O, maps, BFS and A*'] },
      ],
    },
    {
      title: ['Làm sản phẩm cho tốt', 'Building it well'],
      tint: 'peach',
      units: [
        { id: 'web-nang-cao', title: ['Web: từ chạy được tới chạy tốt', 'Web: from working to good'], sub: ['A11y, TypeScript, hiệu năng, kiến trúc', 'A11y, TypeScript, performance, architecture'] },
        { id: 'mobile', title: ['Ứng dụng di động', 'Mobile apps'], sub: ['Offline, thông báo, phát hành', 'Offline, notifications, release'] },
        { id: 'kiem-thu', title: ['Kiểm thử', 'Testing'], sub: ['Kim tự tháp test, giá trị biên, test code của AI', 'Test pyramid, edge values, testing AI code'] },
      ],
    },
  ],
  sources: {
    journey: { t: 'Linux Journey', u: 'https://linuxjourney.com' },
    bandit: { t: 'OverTheWire Bandit', u: 'https://overthewire.org/wargames/bandit/' },
    progit: { t: 'Pro Git', u: 'https://git-scm.com/book' },
    neetcode: { t: 'NeetCode', u: 'https://neetcode.io' },
    vnoi: { t: 'VNOI Wiki', u: 'https://wiki.vnoi.info' },
    webdev: { t: 'web.dev', u: 'https://web.dev/learn' },
    tshandbook: { t: 'TypeScript Handbook', u: 'https://www.typescriptlang.org/docs/handbook/' },
    pwa: { t: 'MDN – Progressive web apps', u: 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps' },
    expo: { t: 'Expo Docs', u: 'https://docs.expo.dev' },
    playwright: { t: 'Playwright', u: 'https://playwright.dev' },
    fastcheck: { t: 'fast-check', u: 'https://fast-check.dev' },
    stryker: { t: 'Stryker Mutator', u: 'https://stryker-mutator.io' },
  },
};
export default course;
