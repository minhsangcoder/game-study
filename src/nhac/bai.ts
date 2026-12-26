// Kiểu dữ liệu của một đoạn phối ngắn trong bài học (không đụng tới âm thanh hay giao diện).
// Nốt thường không ghi ra: dung.ts tự dựng từ hợp âm + kiểu chơi + số biến thể. Có `notes` thì chơi đúng các nốt đó.

/** Hợp âm tính theo tông: r là số nửa cung từ chủ âm, q là loại ('' trưởng, 'm' thứ, 'm7'...), b là nốt trầm nếu khác gốc (C/E). */
export interface Chord { r: number; q: string; b?: number }
/** Một nốt: [bước bắt đầu, dài mấy bước, cao độ MIDI hoặc số thứ tự tiếng trống, độ mạnh 0..1, trượt mấy nửa cung]. */
export type Note = [t: number, d: number, m: number, v: number, slide?: number];
export type Kind = 'drum' | 'bass' | 'chord' | 'lead';
export type PartKind = 'intro' | 'verse' | 'pre' | 'chorus' | 'bridge' | 'outro';
export type Level = 1 | 2 | 3;

export interface Track {
  id: string; kind: Kind; inst: string; play: string;                    // inst: mã nhạc cụ, play: mã kiểu chơi
  vol: number; pan: number; rev: number; echo: number; tone: number; duck: number; // 0..100, riêng pan -100..100
  solo?: boolean;
}
export interface Lane { on: boolean; seed: number; play?: string; notes?: Note[] } // một nhạc cụ trong một đoạn. notes: các nốt ghi sẵn
export interface Part { id: string; kind: PartKind; bars: number; lv: Level; chords: (Chord | null)[]; tr: Record<string, Lane> } // chords: 2 ô mỗi ô nhịp, null là giữ hợp âm trước
export interface Song {
  v: 1; id: string; name: string; bpm: number; swing: number; key: number; minor: boolean;
  spb: 16 | 12;          // số bước trong một ô nhịp: 16 là nhịp 4/4, 12 là mỗi phách chia ba (slow rock, 6/8)
  vinyl: number;         // tiếng đĩa than 0..100
  tracks: Track[]; parts: [Part];
}

export const LANES = ['kick', 'snare', 'rim', 'clap', 'hat', 'ohat', 'ride', 'crash', 'tom1', 'tom2', 'tom3', 'tamb', 'shaker', 'conga1', 'conga2', 'bongo1', 'bongo2', 'cowbell', 'clave',
  'maraca', 'cabasa', 'guiro', 'tri', 'timb1', 'timb2', 'agogo1', 'agogo2', 'block1', 'block2', 'casta', 'vibra', 'splash', 'china', 'bell', 'pedal'] as const; // thêm tiếng mới thì nối vào cuối: nốt trống ghi số thứ tự này
export type LaneId = typeof LANES[number];
export const LANE_NAME: Record<LaneId, string> = {
  kick: 'Trống cái', snare: 'Trống lẫy', rim: 'Gõ vành', clap: 'Vỗ tay', hat: 'Chập đóng', ohat: 'Chập mở', ride: 'Chập ride', crash: 'Chập crash', tom1: 'Tom cao', tom2: 'Tom vừa', tom3: 'Tom trầm',
  tamb: 'Lục lạc', shaker: 'Shaker', conga1: 'Conga cao', conga2: 'Conga trầm', bongo1: 'Bongo cao', bongo2: 'Bongo trầm', cowbell: 'Chuông bò', clave: 'Phách gỗ',
  maraca: 'Maraca', cabasa: 'Cabasa', guiro: 'Guiro', tri: 'Kẻng tam giác', timb1: 'Timbale cao', timb2: 'Timbale trầm', agogo1: 'Agogo cao', agogo2: 'Agogo trầm', block1: 'Mõ cao', block2: 'Mõ trầm', casta: 'Castanet', vibra: 'Vibraslap', splash: 'Chập splash', china: 'Chập china', bell: 'Núm ride', pedal: 'Chập đạp',
};

export const partSteps = (s: Song, p: Part) => p.bars * s.spb;
export const stepSec = (s: Song) => 60 / s.bpm / (s.spb / 4);

/** Đung đưa (swing): bước lẻ trong mỗi cặp bước bị đẩy trễ. swing 0..100, 100 là chia ba hẳn. */
export function swung(t: number, s: Pick<Song, 'swing' | 'spb'>) {
  if (s.spb !== 16 || !s.swing) return t;
  const a = s.swing / 300, base = Math.floor(t / 2) * 2, p = t - base; return base + (p < 1 ? p * (1 + a) : 1 + a + (p - 1) * (1 - a));
}
