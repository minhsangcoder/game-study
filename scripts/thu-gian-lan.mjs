// Thử gian lận điểm trên Firebase giả lập: npx firebase-tools@14 emulators:start --project demo-study-gym, rồi node scripts/thu-gian-lan.mjs
// Gọi thẳng máy chủ như một người bỏ qua trang web, nên đây là kiểm tra của firestore.rules chứ không phải của giao diện.
import { nextScore } from '../src/lib/so-diem.ts';

const ROOT = 'projects/demo-study-gym/databases/(default)/documents', API = `http://127.0.0.1:8080/v1/${ROOT}`;
const DAY = 864e5, now = Math.floor(Date.now() / DAY), until = (now + 2) * DAY;
let bad = 0;
const ok = (name, pass, got) => { if (!pass) bad++; console.log(pass ? '✓' : '✗ SAI', name, pass ? '' : got); };
const enc = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? { integerValue: v } : { stringValue: v }]));

const user = await (await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo', {
  method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: `thu${Date.now()}@example.com`, password: 'matkhau1', returnSecureToken: true }),
})).json();
const headers = token => ({ authorization: `Bearer ${token}`, 'content-type': 'application/json' });
/** Ghi nhiều tài liệu cùng lúc, `at` do máy chủ điền. */
const write = async (docs, token = user.idToken) => (await fetch(`${API}:commit`, { method: 'POST', headers: headers(token), body: JSON.stringify({
  writes: Object.entries(docs).map(([col, o]) => ({ update: { name: `${ROOT}/${col}/${user.localId}`, fields: enc(o) }, updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }] })),
}) })).status;
const wipe = async (col, token = 'owner') => (await fetch(`${API}/${col}/${user.localId}`, { method: 'DELETE', headers: headers(token) })).status;
const row = (s, name = 'Mèo Học Bài') => ({ name, xp: s.xp, fire: s.fire, until: s.until });
const denied = async (name, docs) => { const s = await write(docs); ok(name, s === 403, s); };
const allowed = async (name, docs) => { const s = await write(docs); ok(name, s === 200, s); };

const first = nextScore(null, { xp: 120, fire: 3, until }, now);
await denied('ghi thẳng bảng khi chưa có sổ', { ranks: row(first) });
await denied('ngày đầu khai 999.999 XP', { scores: { ...first, xp: 999_999 } });
await denied('ngày đầu tự nâng trần', { scores: { ...first, xp: 999_999, topXp: 999_999 } });
await denied('ngày đầu khai 100 ngày lửa', { scores: { ...first, fire: 100 } });
await denied('khai ngày trong quá khứ để dành trần', { scores: { ...first, day: now - 30 } });
await denied('lửa không bao giờ tắt', { scores: { ...first, until: until + 30 * DAY } });
await allowed('người học thật vào bảng', { scores: first, ranks: row(first) });
await denied('bảng khác sổ', { ranks: { ...row(first), xp: 5000 } });
await denied('thêm email vào bảng', { ranks: { ...row(first), email: 'x' } });
await denied('tên quá dài', { ranks: row(first, 'x'.repeat(30)) });
await denied('cùng ngày tự nâng trần', { scores: { ...first, xp: 3000, topXp: 3000 } });
await denied('khai trước ngày mai xa', { scores: nextScore(first, { xp: 5000, fire: 9, until }, now + 3) });
const more = nextScore(first, { xp: 160, fire: 4, until }, now);
await allowed('học thêm trong ngày', { scores: more, ranks: row(more) });

for (const [gap, xp, fire] of [[1, 700, 6], [5, 3100, 10], [40, 8500, 14]]) {
  const old = { ...more, day: now - gap, xp: 100, fire: 5, topXp: 700, topFire: 6 };
  await write({ scores: old }, 'owner');
  const s = nextScore(old, { xp: 50_000, fire: 300, until }, now);
  ok(`cách ${gap} ngày: trần ${xp} XP, ${fire} ngày lửa`, s.xp === xp && s.fire === fire, s);
  await denied(`cách ${gap} ngày: hơn trần 1 XP`, { scores: { ...s, xp: xp + 1, topXp: xp + 1 } });
  await denied(`cách ${gap} ngày: hơn trần 1 ngày lửa`, { scores: { ...s, fire: fire + 1, topFire: fire + 1 } });
  await allowed(`cách ${gap} ngày: đúng trần`, { scores: s, ranks: row(s) });
}
await wipe('scores', user.idToken);
await denied('xóa sổ rồi khai lại số cao', { scores: { ...first, xp: 8500, topXp: 8500 } });
await wipe('ranks');
console.log(bad ? `${bad} chỗ sai` : 'Mọi cách gian lận đều bị chặn, người học thật ghi được.');
process.exit(bad ? 1 : 0);
