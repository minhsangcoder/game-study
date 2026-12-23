// Nhân vật mặt trăng đỏ dẫn bài: vui, ngạc nhiên hoặc buồn.
export type Mood = 'happy' | 'wow' | 'sad';

export default function Mascot({ mood = 'happy', size = 64 }: { mood?: Mood; size?: number }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" style={{ flex: 'none' }}>
      <path d="M22 40 10 22l26 8zM98 40l12-18-26 8z" fill="#a51c34" />
      <circle cx="60" cy="62" r="44" fill="#e8475f" />
      <path d="M60 18a44 44 0 0 1 0 88 44 44 0 0 0 0-88z" fill="#c9304a" />
      <circle cx="34" cy="44" r="6" fill="#f26b80" /><circle cx="86" cy="92" r="5" fill="#b02840" /><circle cx="92" cy="50" r="3.5" fill="#b02840" />
      <ellipse cx="45" cy="60" rx="11" ry="12" fill="#fff" /><ellipse cx="75" cy="60" rx="11" ry="12" fill="#fff" />
      <circle cx="47" cy="62" r="6" fill="#2a0d16" /><circle cx="77" cy="62" r="6" fill="#2a0d16" />
      <circle cx="49" cy="59" r="2" fill="#fff" /><circle cx="79" cy="59" r="2" fill="#fff" />
      <ellipse cx="33" cy="76" rx="6" ry="3.5" fill="#ff8fa0" opacity=".8" /><ellipse cx="87" cy="76" rx="6" ry="3.5" fill="#ff8fa0" opacity=".8" />
      {mood === 'sad' && <path d="M52 82q8-7 16 0" stroke="#4a0f1c" strokeWidth="4" fill="none" strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx="60" cy="80" rx="7" ry="8" fill="#4a0f1c" />}
      {mood === 'happy' && <><path d="M49 76q11 12 22 0z" fill="#4a0f1c" /><path d="M54 81q6 4 12 0" fill="#ff8fa0" /></>}
      <path d="M44 104q-2 6 4 6h6v-4zM76 104q2 6-4 6h-6v-4z" fill="#a51c34" />
    </svg>
  );
}
