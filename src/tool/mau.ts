// Danh sách mẫu tài liệu. Mỗi mẫu là một file .md trong src/mau/, thêm file là có mẫu mới (cách viết: xem README).
import type { Text } from '../content/types';

export interface Part { h: Text; hint: Text; keys: string[]; sample: string }
export interface Template { id: string; name: Text; use: Text; lesson: string; order: number; title: string; parts: Part[] }

const files = import.meta.glob<string>('../mau/*.md', { eager: true, query: '?raw', import: 'default' });
const text = (s: string): Text => { const p = s.split('‖').map(x => x.trim()); return p.length > 1 ? [p[0], p[1]] : p[0]; };

export function parseTemplate(id: string, raw: string): Template {
  const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw.replace(/\r\n/g, '\n')) ?? [];
  if (!head) throw new Error(`Mẫu ${id}: thiếu phần đầu ---`);
  const meta = Object.fromEntries(head.split('\n').map(l => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
  const parts = body.split(/^## /m).slice(1).map(s => {
    const [h, ...rest] = s.split('\n');
    const hint = rest.find(l => l.startsWith('? '))?.slice(2) ?? '', keys = rest.find(l => l.startsWith('= '))?.slice(2) ?? '';
    return { h: text(h), hint: text(hint), keys: keys.split(',').map(k => k.trim()).filter(Boolean), sample: rest.filter(l => !l.startsWith('? ') && !l.startsWith('= ')).join('\n').trim() };
  });
  return { id, name: text(meta.ten), use: text(meta.dung), lesson: meta.bai, order: Number(meta.thu), title: meta['tieu-de'], parts };
}

export const TEMPLATES: Template[] = Object.entries(files).map(([f, raw]) => parseTemplate(f.replace(/^.*\/|\.md$/g, ''), raw)).sort((a, b) => a.order - b.order);
export const findTemplate = (id?: string) => TEMPLATES.find(t => t.id === id);
