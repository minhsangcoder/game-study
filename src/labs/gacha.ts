// Tính xác suất gacha chính xác bằng công thức, không cần quay ngẫu nhiên.

/** Số lượt để `share` phần người chơi đã có món hiếm. rate: tỉ lệ mỗi lượt (0-1), pity: lượt chắc chắn ra, 0 là không có. */
export function pullsFor(share: number, rate: number, pity: number): number {
  const n = Math.max(1, Math.ceil(Math.log(1 - share) / Math.log(1 - rate) - 1e-9));
  return pity ? Math.min(n, pity) : n;
}
/** Số lượt trung bình để ra món đầu tiên. */
export const average = (rate: number, pity: number) => (pity ? (1 - (1 - rate) ** pity) / rate : 1 / rate);
/** Phần người chơi đã có món hiếm sau n lượt. */
export const ownedAfter = (n: number, rate: number, pity: number) => (pity && n >= pity ? 1 : 1 - (1 - rate) ** n);
