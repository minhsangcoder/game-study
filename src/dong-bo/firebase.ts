// Phần duy nhất gọi Firebase. Chỉ tải khi cần (account.ts), vì thư viện nặng.
import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence, browserPopupRedirectResolver, connectAuthEmulator, createUserWithEmailAndPassword, deleteUser, EmailAuthProvider, GoogleAuthProvider,
  indexedDBLocalPersistence, initializeAuth, onAuthStateChanged, reauthenticateWithCredential, reauthenticateWithPopup, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, type User,
} from 'firebase/auth';
import { collection, connectFirestoreEmulator, deleteDoc, doc, getCount, getDocs, getFirestore, limit, orderBy, query, runTransaction, serverTimestamp, where } from 'firebase/firestore/lite';
import { EMULATOR, firebaseConfig } from './config';

const app = initializeApp(firebaseConfig!);
const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence], popupRedirectResolver: browserPopupRedirectResolver });
const db = getFirestore(app);
if (EMULATOR) { connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); connectFirestoreEmulator(db, '127.0.0.1', 8080); }

export const watchUser = (f: (u: User | null) => void) => onAuthStateChanged(auth, f);
export const loginGoogle = () => { auth.useDeviceLanguage(); return signInWithPopup(auth, new GoogleAuthProvider()); };
export const loginEmail = (email: string, pass: string) => signInWithEmailAndPassword(auth, email, pass);
export const signUp = (email: string, pass: string) => createUserWithEmailAndPassword(auth, email, pass);
export const resetPassword = (email: string) => { auth.useDeviceLanguage(); return sendPasswordResetEmail(auth, email); };
export const logout = () => signOut(auth);

/** Bản lưu trên mạng. `rev` là mã của lần ghi, để biết lần ghi trước đã tới nơi hay chưa khi mạng chập chờn. */
export interface Saved { data: string; rev: string }
export interface Rank { name: string; xp: number; fire: number; until: number }
export interface RankRow extends Rank { uid: string }

/**
 * Đọc bản trên mạng, để `merge` quyết định bản mới, rồi ghi lại trong cùng một giao dịch.
 * Firebase tự chạy lại nếu máy khác vừa ghi chen vào, nên `merge` không được có tác dụng phụ.
 */
export function exchange(uid: string, merge: (cloud: Saved | null, rank: Rank | null) => { save?: Saved; rank?: Rank | null }) {
  const own = doc(db, 'progress', uid), board = doc(db, 'ranks', uid);
  return runTransaction(db, async tx => {
    const [a, b] = await Promise.all([tx.get(own), tx.get(board)]);
    const out = merge(a.exists() ? (a.data() as Saved) : null, b.exists() ? (b.data() as Rank) : null);
    if (out.save) tx.set(own, { ...out.save, at: serverTimestamp() });
    if (out.rank) tx.set(board, { ...out.rank, at: serverTimestamp() });
    else if (out.rank === null) tx.delete(board);
  });
}

/** Tài khoản này đăng nhập bằng mật khẩu (true) hay bằng Google (false). */
export const usesPassword = (u: User) => !u.providerData.some(p => p.providerId === GoogleAuthProvider.PROVIDER_ID);

/**
 * Xóa sạch dữ liệu rồi xóa tài khoản. Firebase chỉ cho xóa khi vừa đăng nhập, nên xác nhận lại chủ tài khoản trước:
 * nhập mật khẩu, hoặc mở cửa sổ Google nếu đăng nhập đã quá 4 phút. Xác nhận hỏng thì chưa có gì bị xóa.
 */
export async function removeAccount(password?: string) {
  const u = auth.currentUser;
  if (!u?.email) return;
  if (usesPassword(u)) await reauthenticateWithCredential(u, EmailAuthProvider.credential(u.email, password ?? ''));
  else if (Date.now() - new Date(u.metadata.lastSignInTime ?? 0).getTime() > 4 * 6e4) await reauthenticateWithPopup(u, new GoogleAuthProvider());
  await deleteDoc(doc(db, 'ranks', u.uid));
  await deleteDoc(doc(db, 'progress', u.uid));
  await deleteUser(u);
}

const ranks = collection(db, 'ranks');
export async function topRanks(by: 'fire' | 'xp'): Promise<RankRow[]> {
  const res = await getDocs(query(ranks, orderBy(by, 'desc'), limit(100)));
  return res.docs.map(d => ({ uid: d.id, ...(d.data() as Rank) }));
}
/** Có bao nhiêu người nhiều kinh nghiệm hơn: để biết hạng của mình khi ở ngoài top 100. */
export const countAbove = async (xp: number) => (await getCount(query(ranks, where('xp', '>', xp)))).data().count;
