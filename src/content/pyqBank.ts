import { PyqQuestion } from '../types/pyq';
import { PYQ_GROUP_A } from './pyqGroupA';
import { PYQ_GROUP_BC } from './pyqGroupBC';
import { PYQ_PART2_GROUP_A } from './pyqPart2GroupA';
import { PYQ_PART2_GROUP_BC } from './pyqPart2GroupBC';

export const MAKAUT_PYQS: PyqQuestion[] = [
  ...PYQ_GROUP_A,
  ...PYQ_PART2_GROUP_A,
  ...PYQ_GROUP_BC.filter((q) => q.group === 'B'),
  ...PYQ_PART2_GROUP_BC.filter((q) => q.group === 'B'),
  ...PYQ_GROUP_BC.filter((q) => q.group === 'C'),
  ...PYQ_PART2_GROUP_BC.filter((q) => q.group === 'C'),
];

export const PYQ_PDF_SOURCES = [
  {
    id: 'part-1',
    shortLabel: 'Part 1 PDF',
    label: 'MAKAUT Organizer Part 1 (Intro, Stacks, Queues, Linked Lists)',
    path: '/assets/aistudio/DSA_PART1_49b2ea1a.pdf',
  },
  {
    id: 'part-2',
    shortLabel: 'Part 2 PDF',
    label: 'MAKAUT Organizer Part 2 (Trees & Graphs)',
    path: '/assets/aistudio/DSA_PART2_6a48ce8b.pdf',
  },
  {
    id: 'part-3',
    shortLabel: 'Part 3 PDF',
    label: 'MAKAUT Organizer Part 3 (Sorting, Hashing & 2016–2022 Papers)',
    path: '/assets/aistudio/DSA_PART_3_97cdd99a.pdf',
  },
] as const;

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
