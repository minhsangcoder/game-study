// Môn Cấu trúc dữ liệu và giải thuật: mỗi bài một thuật toán, chạy từng bước cùng code.
import type { Course } from '../types';

const course: Course = {
  id: 'thuat-toan',
  order: 3,
  title: ['Cấu trúc dữ liệu và giải thuật', 'Data structures and algorithms'],
  short: ['16 thuật toán hay gặp khi phỏng vấn: xem chạy từng bước cùng code, rồi tự điền phần còn thiếu.', '16 common interview algorithms: watch each one run with its code, then fill in the gaps.'],
  tint: 'yellow',
  icon: 'book',
  viOnly: true,
  chapters: [
    {
      title: ['Mảng và chuỗi', 'Arrays and strings'],
      tint: 'mint',
      units: [
        { id: 'tim-nhi-phan', title: ['Tìm kiếm nhị phân', 'Binary search'], sub: ['Mỗi bước bỏ đi một nửa', 'Halve the search each step'] },
        { id: 'bang-bam', title: ['Bảng băm: Two Sum', 'Hash map: Two Sum'], sub: ['Nhớ thứ đã thấy để khỏi dò lại', 'Remember what you have seen'] },
        { id: 'hai-con-tro', title: ['Hai con trỏ', 'Two pointers'], sub: ['Đi từ hai đầu dồn vào giữa', 'Close in from both ends'] },
        { id: 'cua-so-truot', title: ['Cửa sổ trượt', 'Sliding window'], sub: ['Đoạn liên tiếp dài nhất, ngắn nhất', 'Best contiguous stretch'] },
        { id: 'kadane', title: ['Kadane: đoạn có tổng lớn nhất', 'Kadane: maximum subarray'], sub: ['Đi tiếp hay bắt đầu lại', 'Extend or restart'] },
      ],
    },
    {
      title: ['Sắp xếp', 'Sorting'],
      tint: 'lavender',
      units: [
        { id: 'noi-bot', title: ['Sắp xếp nổi bọt', 'Bubble sort'], sub: ['Đổi chỗ hai số đứng cạnh', 'Swap neighbours'] },
        { id: 'sap-xep-tron', title: ['Sắp xếp trộn', 'Merge sort'], sub: ['Chia đôi rồi trộn lại', 'Split, then merge'] },
        { id: 'sap-xep-nhanh', title: ['Sắp xếp nhanh', 'Quick sort'], sub: ['Chọn chốt, chia hai bên', 'Partition around a pivot'] },
      ],
    },
    {
      title: ['Ngăn xếp, danh sách liên kết, cây', 'Stacks, linked lists, trees'],
      tint: 'sky',
      units: [
        { id: 'ngan-xep', title: ['Ngăn xếp: kiểm tra ngoặc', 'Stack: valid parentheses'], sub: ['Mở sau thì đóng trước', 'Last opened, first closed'] },
        { id: 'dao-danh-sach', title: ['Đảo danh sách liên kết', 'Reverse a linked list'], sub: ['Ba biến và một mũi tên', 'Three variables, one arrow'] },
        { id: 'duyet-cay', title: ['Duyệt cây nhị phân', 'Binary tree traversal'], sub: ['Đệ quy trái, giữa, phải', 'Left, node, right'] },
      ],
    },
    {
      title: ['Đồ thị', 'Graphs'],
      tint: 'peach',
      units: [
        { id: 'dfs', title: ['DFS: đếm số đảo', 'DFS: count islands'], sub: ['Loang hết một vùng', 'Flood one region at a time'] },
        { id: 'bfs', title: ['BFS: đường ngắn nhất', 'BFS: shortest path'], sub: ['Lan ra từng vòng', 'Spread ring by ring'] },
        { id: 'dijkstra', title: ['Dijkstra: đường rẻ nhất', 'Dijkstra: cheapest path'], sub: ['Chốt điểm gần nhất trước', 'Settle the nearest first'] },
      ],
    },
    {
      title: ['Quay lui và quy hoạch động', 'Backtracking and dynamic programming'],
      tint: 'rose',
      units: [
        { id: 'quay-lui', title: ['Quay lui: mọi tập con', 'Backtracking: subsets'], sub: ['Chọn, thử, bỏ chọn', 'Choose, explore, undo'] },
        { id: 'quy-hoach-dong', title: ['Quy hoạch động: đổi tiền', 'Dynamic programming: coin change'], sub: ['Ghép từ bài nhỏ hơn', 'Build from smaller answers'] },
      ],
    },
  ],
  sources: {
    neetcode: { t: 'NeetCode', u: 'https://neetcode.io' },
    vnoi: { t: 'VNOI Wiki', u: 'https://wiki.vnoi.info' },
    visualgo: { t: 'VisuAlgo', u: 'https://visualgo.net' },
    cpalgo: { t: 'CP-Algorithms', u: 'https://cp-algorithms.com' },
  },
};
export default course;
