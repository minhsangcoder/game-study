import { useEffect, useState } from 'react';
import { fire, type Fire } from './lua';
import { useProgress } from './progress';

/** Lửa và giờ hiện tại. Tự tính lại mỗi phút và khi mở lại web, để qua nửa đêm vẫn đúng. */
export function useFire(): Fire & { now: Date } {
  const { days } = useProgress(), [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const again = () => setNow(new Date()), id = setInterval(again, 6e4);
    document.addEventListener('visibilitychange', again);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', again); };
  }, []);
  return { ...fire(days), now };
}
