// Môn Nền tảng lập trình: công cụ hằng ngày và cách làm sản phẩm cho tốt.
import type { Course } from '../types';

const course: Course = {
  id: 'nen-tang',
  order: 2,
  title: ['Nền tảng lập trình', 'Programming basics'],
  short: ['Dòng lệnh Linux, Git, thuật toán hay gặp khi phỏng vấn, và cách làm web, app cho nhanh, dễ dùng, ít lỗi.', 'The Linux shell, Git, interview algorithms, and building fast, usable, reliable software.'],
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
      title: ['Thuật toán: mảng và chuỗi', 'Algorithms: arrays and strings'],
      tint: 'lavender',
      units: [
        { id: 'tim-nhi-phan', title: ['Tìm kiếm nhị phân', 'Binary search'], sub: ['Mỗi bước bỏ đi một nửa', 'Halve the search each step'] },
        { id: 'bang-bam', title: ['Bảng băm: Two Sum', 'Hash map: Two Sum'], sub: ['Nhớ thứ đã thấy để khỏi dò lại', 'Remember what you have seen'] },
        { id: 'hai-con-tro', title: ['Hai con trỏ', 'Two pointers'], sub: ['Đi từ hai đầu dồn vào giữa', 'Close in from both ends'] },
        { id: 'cua-so-truot', title: ['Cửa sổ trượt', 'Sliding window'], sub: ['Đoạn liên tiếp dài nhất, ngắn nhất', 'Best contiguous stretch'] },
        { id: 'kadane', title: ['Kadane: đoạn có tổng lớn nhất', 'Kadane: maximum subarray'], sub: ['Đi tiếp hay bắt đầu lại', 'Extend or restart'] },
        { id: 'noi-bot', title: ['Sắp xếp nổi bọt', 'Bubble sort'], sub: ['Đổi chỗ hai số đứng cạnh', 'Swap neighbours'] },
        { id: 'sap-xep-tron', title: ['Sắp xếp trộn', 'Merge sort'], sub: ['Chia đôi rồi trộn lại', 'Split, then merge'] },
        { id: 'sap-xep-nhanh', title: ['Sắp xếp nhanh', 'Quick sort'], sub: ['Chọn chốt, chia hai bên', 'Partition around a pivot'] },
      ],
    },
    {
      title: ['Thuật toán: cây, đồ thị, quy hoạch động', 'Algorithms: trees, graphs, dynamic programming'],
      tint: 'sky',
      units: [
        { id: 'ngan-xep', title: ['Ngăn xếp: kiểm tra ngoặc', 'Stack: valid parentheses'], sub: ['Mở sau thì đóng trước', 'Last opened, first closed'] },
        { id: 'dao-danh-sach', title: ['Đảo danh sách liên kết', 'Reverse a linked list'], sub: ['Ba biến và một mũi tên', 'Three variables, one arrow'] },
        { id: 'duyet-cay', title: ['Duyệt cây nhị phân', 'Binary tree traversal'], sub: ['Đệ quy trái, giữa, phải', 'Left, node, right'] },
        { id: 'dfs', title: ['DFS: đếm số đảo', 'DFS: count islands'], sub: ['Loang hết một vùng', 'Flood one region at a time'] },
        { id: 'bfs', title: ['BFS: đường ngắn nhất', 'BFS: shortest path'], sub: ['Lan ra từng vòng', 'Spread ring by ring'] },
        { id: 'dijkstra', title: ['Dijkstra: đường rẻ nhất', 'Dijkstra: cheapest path'], sub: ['Chốt điểm gần nhất trước', 'Settle the nearest first'] },
        { id: 'quay-lui', title: ['Quay lui: mọi tập con', 'Backtracking: subsets'], sub: ['Chọn, thử, bỏ chọn', 'Choose, explore, undo'] },
        { id: 'quy-hoach-dong', title: ['Quy hoạch động: đổi tiền', 'Dynamic programming: coin change'], sub: ['Ghép từ bài nhỏ hơn', 'Build from smaller answers'] },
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
    visualgo: { t: 'VisuAlgo', u: 'https://visualgo.net' },
    cpalgo: { t: 'CP-Algorithms', u: 'https://cp-algorithms.com' },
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
