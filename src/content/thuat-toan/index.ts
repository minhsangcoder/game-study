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
    cpBin: { t: 'CP-Algorithms – Binary search', u: 'https://cp-algorithms.com/num_methods/binary_search.html' },
    cpKad: { t: 'CP-Algorithms – Maximum sum subarray', u: 'https://cp-algorithms.com/others/maximum_average_segment.html' },
    cpDfs: { t: 'CP-Algorithms – Depth First Search', u: 'https://cp-algorithms.com/graph/depth-first-search.html' },
    cpBfs: { t: 'CP-Algorithms – Breadth-first search', u: 'https://cp-algorithms.com/graph/breadth-first-search.html' },
    cpDij: { t: 'CP-Algorithms – Dijkstra', u: 'https://cp-algorithms.com/graph/dijkstra.html' },
    cpDp: { t: 'CP-Algorithms – Introduction to Dynamic Programming', u: 'https://cp-algorithms.com/dynamic_programming/intro-to-dp.html' },
    us2p: { t: 'USACO Guide – Two Pointers', u: 'https://usaco.guide/silver/two-pointers' },
    usSw: { t: 'USACO Guide – Sliding Window', u: 'https://usaco.guide/gold/sliding-window' },
    usFf: { t: 'USACO Guide – Flood Fill', u: 'https://usaco.guide/silver/flood-fill' },
    wHash: { t: 'Wikipedia – Hash table', u: 'https://en.wikipedia.org/wiki/Hash_table' },
    wBigO: { t: 'Wikipedia – Big O notation', u: 'https://en.wikipedia.org/wiki/Big_O_notation' },
    wKad: { t: 'Wikipedia – Maximum subarray problem', u: 'https://en.wikipedia.org/wiki/Maximum_subarray_problem' },
    wDp: { t: 'Wikipedia – Dynamic programming', u: 'https://en.wikipedia.org/wiki/Dynamic_programming' },
    wBubble: { t: 'Wikipedia – Bubble sort', u: 'https://en.wikipedia.org/wiki/Bubble_sort' },
    wSort: { t: 'Wikipedia – Sorting algorithm', u: 'https://en.wikipedia.org/wiki/Sorting_algorithm' },
    wMerge: { t: 'Wikipedia – Merge sort', u: 'https://en.wikipedia.org/wiki/Merge_sort' },
    wQuick: { t: 'Wikipedia – Quicksort', u: 'https://en.wikipedia.org/wiki/Quicksort' },
    wStack: { t: 'Wikipedia – Stack (abstract data type)', u: 'https://en.wikipedia.org/wiki/Stack_(abstract_data_type)' },
    wRec: { t: 'Wikipedia – Recursion (computer science)', u: 'https://en.wikipedia.org/wiki/Recursion_(computer_science)' },
    wLinked: { t: 'Wikipedia – Linked list', u: 'https://en.wikipedia.org/wiki/Linked_list' },
    wBst: { t: 'Wikipedia – Binary search tree', u: 'https://en.wikipedia.org/wiki/Binary_search_tree' },
    wTree: { t: 'Wikipedia – Tree traversal', u: 'https://en.wikipedia.org/wiki/Tree_traversal' },
    wGraph: { t: 'Wikipedia – Graph (discrete mathematics)', u: 'https://en.wikipedia.org/wiki/Graph_(discrete_mathematics)' },
    wPq: { t: 'Wikipedia – Priority queue', u: 'https://en.wikipedia.org/wiki/Priority_queue' },
    wBack: { t: 'Wikipedia – Backtracking', u: 'https://en.wikipedia.org/wiki/Backtracking' },
  },
};
export default course;
