export interface ExamsData {
  id: number;
  title: string;
  instructor: string;
  avatarUrl: string;
  studentsCount: number;
  type: 'Teori' | 'Pemrograman' | 'Projek';
}

export const DUMMY_COURSES: ExamsData[] = [
  { id: 1, title: 'AI for Beginners', instructor: 'Albert Mandala, S. Pd', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Albert', studentsCount: 34, type: 'Projek' },
  { id: 2, title: 'Web Development', instructor: 'Nurmala, S. Pd, M.T', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Nurmala', studentsCount: 36, type: 'Pemrograman' },
  { id: 3, title: 'Dasar Perancangan Antarmuka', instructor: 'Nurmala, S. Pd, M.T', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Nurmala2', studentsCount: 42, type: 'Pemrograman' },
  { id: 4, title: 'Dasar-dasar Pemrograman', instructor: 'Albert Mandala, S. Pd', avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Albert2', studentsCount: 32, type: 'Pemrograman' },
];

export const CATEGORY_OPTIONS = [
  { label: 'Semua', value: 'semua' },
  { label: 'Projek', value: 'projek' },
  { label: 'Pemrograman', value: 'pemrograman' },
  { label: 'Teori', value: 'teori' },
];