// ---------------------------------------------------------------------------
// Exam List
// ---------------------------------------------------------------------------

export interface Exam {
  id: string;
  title: string;
  author: string;
  students: number;
  category: 'Teori' | 'Pemrograman';
  active: boolean;
  avatar?: string;
}

export const DEFAULT_EXAMS: Exam[] = [
  {
    id: '1',
    title: 'AI for Beginners',
    author: 'Albert Mandala, S. Pd, M.T',
    students: 42,
    category: 'Teori',
    active: true,
  },
  {
    id: '2',
    title: 'Dasar-dasar Pemrograman',
    author: 'Albert Mandala, S. Pd, M.T',
    students: 27,
    category: 'Pemrograman',
    active: true,
  },
  {
    id: '3',
    title: 'Web Development',
    author: 'Albert Mandala, S. Pd, M.T',
    students: 36,
    category: 'Pemrograman',
    active: false,
  },
];

// ---------------------------------------------------------------------------
// Filter Options
// ---------------------------------------------------------------------------

export interface CategoryOption {
  label: string;
  value: string;
}

export const CATEGORY_OPTIONS: CategoryOption[] = [
  { label: 'Semua', value: '' },
  { label: 'Teori', value: 'Teori' },
  { label: 'Pemrograman', value: 'Pemrograman' },
];
