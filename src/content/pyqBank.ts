import type { PyqQuestion } from '../types/pyq.ts';
import { PYQ_GROUP_A } from './pyqGroupA.ts';
import { PYQ_GROUP_BC } from './pyqGroupBC.ts';
import { PYQ_PART2_GROUP_A } from './pyqPart2GroupA.ts';
import { PYQ_PART2_GROUP_BC } from './pyqPart2GroupBC.ts';

export const MAKAUT_PYQS: PyqQuestion[] = [
  ...PYQ_GROUP_A,
  ...PYQ_PART2_GROUP_A,
  ...PYQ_GROUP_BC.filter((q) => q.group === 'B'),
  ...PYQ_PART2_GROUP_BC.filter((q) => q.group === 'B'),
  ...PYQ_GROUP_BC.filter((q) => q.group === 'C'),
  ...PYQ_PART2_GROUP_BC.filter((q) => q.group === 'C'),
];

export const ALL_PYQ_YEARS: number[] = Array.from(
  new Set(MAKAUT_PYQS.flatMap((q) => q.years))
).sort((a, b) => b - a);

export function getPyqById(pyqId: string): PyqQuestion | undefined {
  return MAKAUT_PYQS.find((q) => q.id === pyqId);
}

export function getPyqsByLessonId(lessonId: string): PyqQuestion[] {
  return MAKAUT_PYQS.filter((q) => q.lessonId === lessonId).sort(
    (a, b) => b.years.length - a.years.length || b.marks - a.marks
  );
}
