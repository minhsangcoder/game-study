// Các nhạc cụ dùng trong bài học. Có bản thu thì nằm ở public/nhac/<mã>.mp3 và vi-tri.ts, không có thì tong-hop.ts tự tạo tiếng.
export interface Instrument {
  name: string; kind: 'drum' | 'bass' | 'dan';
  gain: number;       // cân cho các nhạc cụ to ngang nhau
  rel: number;        // nhả phím xong ngân thêm mấy giây
}
export const INSTRUMENTS: Record<string, Instrument> = {
  'trong-that': { name: 'Trống thật', kind: 'drum', gain: 2.5, rel: 0.05 },
  'trong-rock': { name: 'Trống rock', kind: 'drum', gain: 1.67, rel: 0.05 },
  'trong-choi': { name: 'Trống chổi', kind: 'drum', gain: 2.53, rel: 0.05 },
  'bass': { name: 'Bass điện', kind: 'bass', gain: 1.54, rel: 0.08 },
  'bass-dung': { name: 'Bass đứng', kind: 'bass', gain: 1.65, rel: 0.1 },
  'piano': { name: 'Piano', kind: 'dan', gain: 1.54, rel: 0.3 },
  'dan-dien': { name: 'Piano điện', kind: 'dan', gain: 0.51, rel: 0.25 },
  'organ': { name: 'Organ', kind: 'dan', gain: 0.81, rel: 0.08 },
  'chuong': { name: 'Chuông rung', kind: 'dan', gain: 0.84, rel: 0.8 },
  'guitar-go': { name: 'Guitar thùng', kind: 'dan', gain: 0.95, rel: 0.2 },
  'guitar-thep': { name: 'Guitar dây thép', kind: 'dan', gain: 1.16, rel: 0.2 },
  'guitar-dien': { name: 'Guitar điện', kind: 'dan', gain: 1.41, rel: 0.15 },
  'dan-tranh': { name: 'Đàn koto (gần đàn tranh)', kind: 'dan', gain: 1.7, rel: 0.6 },
  'day': { name: 'Dàn dây', kind: 'dan', gain: 1.14, rel: 0.35 },
  'violin': { name: 'Violin', kind: 'dan', gain: 0.71, rel: 0.2 },
  'sao': { name: 'Sáo', kind: 'dan', gain: 0.67, rel: 0.15 },
  'sax': { name: 'Saxophone', kind: 'dan', gain: 0.61, rel: 0.12 },
  'ken': { name: 'Dàn kèn', kind: 'dan', gain: 1.03, rel: 0.12 },
  'trong-808': { name: 'Trống 808', kind: 'drum', gain: 1.27, rel: 0.05 },
  'trong-dance': { name: 'Trống dance', kind: 'drum', gain: 1.07, rel: 0.05 },
  'trong-lofi': { name: 'Trống lo-fi', kind: 'drum', gain: 1.44, rel: 0.05 },
  'bass-808': { name: 'Bass 808', kind: 'bass', gain: 0.73, rel: 0.06 },
  'bass-tong-hop': { name: 'Bass điện tử', kind: 'bass', gain: 0.83, rel: 0.06 },
  'pad': { name: 'Pad ấm', kind: 'dan', gain: 0.7, rel: 0.7 },
  'pluck': { name: 'Pluck', kind: 'dan', gain: 1.05, rel: 0.25 },
  'lead': { name: 'Lead điện tử', kind: 'dan', gain: 0.4, rel: 0.1 },
  'chuong-fm': { name: 'Chuông điện tử', kind: 'dan', gain: 0.67, rel: 0.8 },
};
export const instOf = (id: string) => INSTRUMENTS[id] ?? INSTRUMENTS.piano;
