// Danh sách môn học. Tự gom mọi thư mục con có index.ts, nên thêm môn mới không phải sửa file này.
import { currentKey } from '../lib/chuyen-mon';
import type { Chapter, Course, Unit, UnitMeta } from './types';

const courseFiles = import.meta.glob<Course>('./*/index.ts', { eager: true, import: 'default' });
const unitFiles = import.meta.glob<Unit>('./*/bai/*.ts', { import: 'default' });

export const COURSES: Course[] = Object.values(courseFiles).sort((a, b) => a.order - b.order);

export interface UnitRef { course: Course; chapter: Chapter; unit: UnitMeta; index: number; key: string }

/** Khóa lưu tiến độ của một bài. Không đổi cách ghép khóa: sẽ mất tiến độ đã lưu. */
export const unitKey = (c: Course, id: string) => (c.legacyKeys ? id : `${c.id}/${id}`);

const byCourse = new Map(COURSES.map(c => {
  let index = 0;
  const refs = c.chapters.flatMap(chapter => chapter.units.map((unit): UnitRef => ({ course: c, chapter, unit, index: index++, key: unitKey(c, unit.id) })));
  return [c.id, refs] as const;
}));

export const unitsOf = (c: Course): UnitRef[] => byCourse.get(c.id) ?? [];
export const ALL_UNITS: UnitRef[] = COURSES.flatMap(unitsOf);
export const findCourse = (id?: string) => COURSES.find(c => c.id === id);
/** Đường dẫn cũ của bài đã chuyển môn vẫn mở đúng bài. */
export const findUnit = (course?: string, unit?: string) => (byCourse.get(course ?? '') ?? []).find(r => r.unit.id === unit) ?? findByKey(currentKey(`${course}/${unit}`));
export const findByKey = (key: string) => ALL_UNITS.find(r => r.key === key);

export function loadUnit(r: UnitRef): Promise<Unit> {
  const f = unitFiles[`./${r.course.id}/bai/${r.unit.id}.ts`];
  return f ? f() : Promise.reject(new Error(`Thiếu nội dung bài ${r.key}`));
}
