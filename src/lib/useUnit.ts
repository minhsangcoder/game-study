// Tải nội dung một bài khi mở trang: đang tải, có dữ liệu, hoặc lỗi (mất mạng).
import { useEffect, useState } from 'react';
import { loadUnit, type UnitRef } from '../content';
import type { Unit } from '../content/types';

export function useUnit(ref: UnitRef | undefined) {
  const [s, setS] = useState<{ key: string; unit?: Unit; failed?: boolean }>({ key: '' });
  useEffect(() => {
    if (!ref) return;
    let live = true;
    loadUnit(ref).then(unit => { if (live) setS({ key: ref.key, unit }); }, () => { if (live) setS({ key: ref.key, failed: true }); });
    return () => { live = false; };
  }, [ref]);
  return s.key === ref?.key ? s : { key: '' };
}
