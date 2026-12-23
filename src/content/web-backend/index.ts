// Môn Web Backend: HTTP và API, dữ liệu, bảo mật.
import type { Course } from '../types';

const course: Course = {
  id: 'web-backend',
  order: 4,
  title: 'Web Backend',
  short: ['Cách trình duyệt và máy chủ nói chuyện, thiết kế API, database và khóa dữ liệu lại cho an toàn.', 'How browsers and servers talk, API design, databases and keeping data safe.'],
  tint: 'sky',
  icon: 'server',
  viOnly: true,
  chapters: [
    {
      title: ['HTTP và API', 'HTTP and APIs'],
      tint: 'sky',
      units: [
        { id: 'http', title: ['HTTP: cuộc trò chuyện của web', 'HTTP: how the web talks'], sub: ['Request, response và mã trạng thái', 'Requests, responses and status codes'] },
        { id: 'mang', title: ['Mạng, header và CORS', 'Networks, headers and CORS'], sub: ['Từ tên miền tới trang web, và cách tìm lỗi mạng', 'From domain name to page, and debugging'] },
        { id: 'rest', title: ['Thiết kế REST API', 'Designing a REST API'], sub: ['Đường dẫn, phân trang, báo lỗi', 'Paths, paging and errors'] },
        { id: 'api-thuc-te', title: ['API trong dự án thật', 'APIs in real projects'], sub: ['Kiểm tra dữ liệu, chống trùng, OpenAPI, GraphQL', 'Validation, idempotency, OpenAPI, GraphQL'] },
      ],
    },
    {
      title: ['Dữ liệu', 'Data'],
      tint: 'mint',
      units: [
        { id: 'sql', title: ['SQL nâng cao', 'Advanced SQL'], sub: ['Index, window function, transaction', 'Indexes, window functions, transactions'] },
        { id: 'nosql-cache', title: ['NoSQL và caching', 'NoSQL and caching'], sub: ['Redis, cache-aside, ba lỗi của cache', 'Redis, cache-aside, cache failures'] },
      ],
    },
    {
      title: ['An toàn thông tin', 'Security'],
      tint: 'rose',
      units: [
        { id: 'bao-mat', title: ['Bảo mật cho web nhỏ', 'Security for small sites'], sub: ['Phân quyền, SQL injection, mật khẩu', 'Access control, SQL injection, passwords'] },
        { id: 'owasp', title: ['OWASP Top 10, XSS và upload file', 'OWASP Top 10, XSS and uploads'], sub: ['Danh sách soát lỗi cho code của mình và của AI', 'A checklist for your code and AI code'] },
        { id: 'auth', title: ['Đăng nhập và phân quyền', 'Login and permissions'], sub: ['Session, JWT, RBAC, mật mã', 'Sessions, JWT, RBAC, cryptography'] },
        { id: 'pentest', title: ['Kiểm thử xâm nhập', 'Penetration testing'], sub: ['Tự tấn công hệ thống của mình, có phép', 'Attack your own systems, with permission'] },
      ],
    },
  ],
  sources: {
    mdn: { t: 'MDN Web Docs – HTTP', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP' },
    rfc: { t: 'RFC 9110 – HTTP Semantics (IETF, 2022)', u: 'https://www.rfc-editor.org/rfc/rfc9110' },
    query: { t: 'RFC 10008 – The HTTP QUERY Method (IETF, 2026)', u: 'https://www.rfc-editor.org/rfc/rfc10008.html' },
    rfc9457: { t: 'RFC 9457 – Problem Details for HTTP APIs', u: 'https://www.rfc-editor.org/rfc/rfc9457' },
    openapi: { t: 'OpenAPI – Learn', u: 'https://learn.openapis.org' },
    pg: { t: 'PostgreSQL Docs', u: 'https://www.postgresql.org/docs/current/' },
    redis: { t: 'Redis Learn', u: 'https://redis.io/learn' },
    nist: { t: 'NIST SP 800-63B-4 – Authentication', u: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
    hanchungchi: { t: 'DigiCert – TLS certificate validity', u: 'https://www.digicert.com/faq/tls-ssl-certificate-validity' },
    owasp: { t: 'OWASP Top 10:2025', u: 'https://owasp.org/Top10/2025/' },
    sheets: { t: 'OWASP Cheat Sheet Series', u: 'https://cheatsheetseries.owasp.org/' },
    portswigger: { t: 'PortSwigger Web Security Academy', u: 'https://portswigger.net/web-security' },
    tryhackme: { t: 'TryHackMe', u: 'https://tryhackme.com' },
  },
};
export default course;
