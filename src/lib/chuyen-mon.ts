// Bài đã chuyển sang môn khác. Tiến độ lưu theo khóa "môn/bài" nên khóa cũ phải đổi theo, cả ở máy này lẫn bản trên mạng.
const THUAT_TOAN = ['tim-nhi-phan', 'bang-bam', 'hai-con-tro', 'cua-so-truot', 'kadane', 'noi-bot', 'sap-xep-tron', 'sap-xep-nhanh', 'ngan-xep', 'dao-danh-sach', 'duyet-cay', 'dfs', 'bfs', 'dijkstra', 'quay-lui', 'quy-hoach-dong'];
const MOVED = new Map(THUAT_TOAN.map(id => [`nen-tang/${id}`, `thuat-toan/${id}`]));

/** Khóa hiện nay của một bài hoặc một câu ("môn/bài#số câu"). Khóa không chuyển thì giữ nguyên. */
export function currentKey(k: string): string {
  const [unit, ex] = k.split('#'), to = MOVED.get(unit);
  return !to ? k : ex === undefined ? to : `${to}#${ex}`;
}
