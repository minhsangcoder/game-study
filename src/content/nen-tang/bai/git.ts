// Git và quản lý phiên bản.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Ai dùng Git cũng có ngày lỡ tay. Biết cách quay lại thì bạn dám thử, và đỡ sợ khi giao code cho AI sửa.',
  src: ['progit'],
  lecture: [
    { k: 'h', t: 'Bộ lệnh cho lúc nguy cấp' },
    { k: 'ma', l: [
      'git switch -c feat/tool-ocr         # nhánh mới cho mỗi tính năng',
      'git add -p                          # chọn từng đoạn thay đổi để commit',
      'git commit --amend                  # sửa commit cuối (chưa push)',
      'git rebase -i main                  # gộp, sửa, sắp xếp commit trước khi mở PR',
      'git stash push -m "dang lam do"     # cất tạm thay đổi',
      'git reflog                          # CỨU MẠNG: xem mọi vị trí HEAD từng đi qua',
      'git reset --hard HEAD@{2}           # quay về trạng thái trước khi lỡ tay',
      'git bisect start / good / bad       # tìm commit gây lỗi bằng tìm kiếm nhị phân',
      'git worktree add ../app-ai feat/x   # thư mục riêng cho một AI agent làm song song',
      'git revert abc123                   # huỷ commit đã push mà không viết lại lịch sử',
    ] },
    { k: 'h', t: 'Merge, rebase và cách đặt tên commit' },
    { k: 'list', items: [
      '**Merge vs rebase:** merge giữ lịch sử thật, rebase cho lịch sử thẳng. Quy tắc: chỉ rebase nhánh của riêng mình, chưa ai khác dùng.',
      '**Conventional Commits:** `feat:`, `fix:`, `docs:`, `refactor:`, giúp tự sinh changelog trong CI/CD.',
      '**.gitignore** phải có `.env`, `node_modules/`, `dist/`. Lỡ commit secret thì **đổi secret ngay**, xoá khỏi lịch sử là chưa đủ.',
    ] },
    { k: 'hoi', q: 'Bạn lỡ `git reset --hard` và mất 3 commit chưa push. Làm gì trước?', o: ['Mở `git reflog` để tìm lại vị trí cũ', 'Viết lại code từ đầu', 'Xóa thư mục `.git`'], a: 0, e: 'Commit vẫn còn trong máy một thời gian. reflog cho bạn mã của nó, rồi `git reset --hard <mã>` là quay về. Thay đổi chưa commit thì không cứu được cách này.' },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Vừa:** Tạo 5 commit lộn xộn, dùng `rebase -i` gộp thành 2 commit sạch.',
      '**Khó:** Cố tình `reset --hard` mất 3 commit, rồi cứu lại bằng `reflog`. Dùng `bisect` tìm commit làm hỏng một test.',
    ] },
  ],
  notes: [
    { h: 'reflog', tag: 'Cứu dữ liệu', p: 'Nhật ký mọi vị trí HEAD từng đi qua. Commit bị mất do reset hay rebase thường tìm lại được ở đây.' },
    { h: 'Đã push rồi thì revert', tag: 'Sửa sai', p: '`git revert` tạo một commit đảo ngược, không viết lại lịch sử nên không làm khó người khác.' },
    { h: 'Quy tắc rebase', tag: 'Làm nhóm', p: 'Chỉ rebase nhánh của riêng mình. Nhánh người khác đang dùng thì merge.' },
    { h: 'Worktree', tag: 'Làm song song', p: 'Mỗi nhánh một thư mục riêng, nên hai AI agent sửa hai tính năng mà không giẫm lên nhau.' },
  ],
  ex: [
    { t: 'mc', q: 'Commit lỗi đã được push lên main chung. Cách hủy an toàn?', o: ['git revert', 'git reset --hard rồi push đè', 'Xóa repo', 'git stash'], a: 0, e: 'revert thêm một commit đảo ngược, lịch sử của mọi người vẫn khớp.' },
    { t: 'mc', q: 'Bạn lỡ commit file .env chứa mật khẩu và đã push. Việc đầu tiên?', o: ['Đổi mật khẩu đó ngay', 'Xóa file rồi commit tiếp', 'Đổi tên nhánh', 'Không sao, repo ít người xem'], a: 0, e: 'Bí mật đã lộ thì coi như mất. Dọn lịch sử là việc làm sau.' },
    { t: 'mc', q: 'Có 200 commit và một commit nào đó làm hỏng test. Tìm nhanh bằng gì?', o: ['git bisect', 'git add -p', 'git stash', 'git commit --amend'], a: 0, e: 'bisect tìm nhị phân, 200 commit chỉ cần khoảng 8 lần thử.' },
    { t: 'fill', q: 'Điền lệnh để chọn từng đoạn thay đổi trước khi commit:', doc: { n: 'terminal', l: ['git add ___'] }, o: ['-p', '--hard', '-m', '--amend'], a: 0, e: '-p hiện từng đoạn và hỏi có đưa vào commit không.' },
    { t: 'order', q: 'Sắp xếp luồng làm một tính năng:', items: ['Tạo nhánh mới', 'Commit từng bước nhỏ', 'Gộp các commit lộn xộn cho sạch', 'Mở pull request', 'Merge khi test qua'], e: 'Mỗi tính năng một nhánh thì hỏng cũng không ảnh hưởng main.' },
  ],
};
export default unit;
