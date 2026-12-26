// Lộ trình gợi ý trên trang Môn học: thứ tự học qua nhiều môn. Mỗi bài ghi theo khóa của nó.
import type { Text } from './types';

export const PATHWAY: { t: Text; keys: string[] }[] = [
  { t: ['Tuần 1–2 · Nền móng', 'Weeks 1–2 · Foundations'], keys: ['nen-tang/linux', 'nen-tang/linux-server', 'web-backend/http', 'web-backend/mang', 'web-backend/rest', 'web-backend/api-thuc-te'] },
  { t: ['Tuần 3 · Bảo mật', 'Week 3 · Security'], keys: ['web-backend/bao-mat', 'web-backend/owasp', 'web-backend/auth'] },
  { t: ['Tuần 4 · Dữ liệu nhanh', 'Week 4 · Fast data'], keys: ['web-backend/sql', 'web-backend/nosql-cache', 'ha-tang/giam-sat'] },
  { t: ['Tuần 5 · Tự động hóa', 'Week 5 · Automation'], keys: ['ha-tang/docker', 'ha-tang/cicd', 'ha-tang/cloud', 'ha-tang/iac-k8s'] },
  { t: ['Tuần 6 · Giải thuật và xác suất', 'Week 6 · Algorithms and probability'], keys: ['nen-tang/giai-thuat', 'du-lieu-ai/thong-ke'] },
  { t: ['Tuần 7–8 · Dữ liệu và AI', 'Weeks 7–8 · Data and AI'], keys: ['du-lieu-ai/python-data', 'du-lieu-ai/etl', 'du-lieu-ai/truc-quan', 'du-lieu-ai/ml', 'du-lieu-ai/deep-learning', 'du-lieu-ai/llm'] },
  { t: ['Khi viết dự án lớn dần · Hướng đối tượng', 'As your projects grow · Object-oriented programming'], keys: ['lop-doi-tuong', 'tham-chieu', 'thanh-vien-tinh', 'dong-goi', 'ke-thua', 'da-hinh', 'truu-tuong', 'giao-dien', 'ghi-de-nap-chong', 'hop-thanh', 'mot-trach-nhiem', 'dong-mo', 'thay-the', 'tach-giao-dien', 'dao-phu-thuoc', 'singleton', 'factory', 'strategy', 'observer', 'state'].map(id => `oop/${id}`) },
  { t: ['Khi sắp phỏng vấn · Thuật toán hay gặp', 'Before interviews · Common algorithms'], keys: ['tim-nhi-phan', 'bang-bam', 'hai-con-tro', 'cua-so-truot', 'kadane', 'noi-bot', 'sap-xep-tron', 'sap-xep-nhanh', 'ngan-xep', 'dao-danh-sach', 'duyet-cay', 'dfs', 'bfs', 'dijkstra', 'quay-lui', 'quy-hoach-dong'].map(id => `thuat-toan/${id}`) },
  { t: ['Học nhạc từ đầu · Nhạc lý', 'Music from scratch · Theory'], keys: ['am-thanh', 'not-nhac', 'cung-nua-cung', 'khuong-khoa-sol', 'khoa-fa-khoa-do', 'doc-not', 'hinh-not', 'dau-lang', 'cham-noi', 'o-nhip', 'nhip-don-phuc', 'hon-hop-lay-da', 'tempo-dao-phach', 'quang', 'ten-quang', 'nghe-quang', 'gam', 'gam-thu', 'hoa-bieu', 'bac-ngu-cung', 'hop-am', 'dao-bay', 'vong-hop-am', 'luyen-tai'].map(id => `nhac-ly/${id}`) },
  { t: ['Học nhạc tiếp · Làm beat', 'Music, next · Beat making'], keys: ['beat-la-gi', 'nhip-va-luoi', 'trong-co-ban', 'trong-co-hon', 'hop-am-cho-beat', 'hop-am-mau', 'bass', 'giai-dieu', 'choi-tay', 'chon-tieng', 'cau-truc', 'the-loai', 'keo-dai', 'mix', 'eq', 'nen', 'khong-gian', 'master', 'beat-cho-giong', 'ban-quyen', 'phat-hanh', 'ableton', 'dua-file', 'thuc-hanh'].map(id => `lam-beat/${id}`) },
];
