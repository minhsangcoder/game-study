// Vòng tròn tiến độ quanh số bài hoặc phần trăm.
import type { ReactNode } from 'react';

export default function Ring({ value, size = 48, children }: { value: number; size?: number; children: ReactNode }) {
  const r = size / 2 - 3, c = 2 * Math.PI * r;
  return (
    <span className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--bar)" strokeWidth="4" />
        {value > 0 && <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--solid)" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${c * Math.min(1, value)} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />}
      </svg>
      <span>{children}</span>
    </span>
  );
}
