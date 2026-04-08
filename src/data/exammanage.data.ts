// ---------------------------------------------------------------------------
// Exercise Management
// ---------------------------------------------------------------------------

export interface Exercise {
  id: string;
  name: string;
  questions: number;
}

export const DEFAULT_EXERCISES: Exercise[] = [
  { id: '1', name: 'AI Test', questions: 3 },
  { id: '2', name: 'Exam Common - 10Q', questions: 10 },
  { id: '3', name: 'Exam Common - 50Q', questions: 50 },
  { id: '4', name: 'Exam Common - 100Q', questions: 100 },
  { id: '5', name: 'Exam Essay - 5Q', questions: 5 },
  { id: '6', name: 'Exam Multiple Answer - 5Q', questions: 5 },
  { id: '7', name: 'Exam Multiple Choice - 5Q', questions: 5 },
  { id: '8', name: 'Exam Variation - 15Q', questions: 15 },
  { id: '9', name: 'IQ Test', questions: 150 },
  { id: '10', name: 'Exam', questions: 100 },
];

// ---------------------------------------------------------------------------
// Action Menu Items
// ---------------------------------------------------------------------------

export interface ActionMenuItem {
  id: string;
  label: string;
  icon: string;
  isDanger?: boolean;
}

export const ACTION_MENU_ITEMS: ActionMenuItem[] = [
  { id: 'edit', label: 'Sunting', icon: 'faPencil' },
  { id: 'settings', label: 'Setel', icon: 'faCog' },
  { id: 'results', label: 'Hasil dan Umpan Balik', icon: 'faChartColumn' },
  { id: 'copy', label: 'Salin Sebagai Baru', icon: 'faCopy' },
  { id: 'embed', label: 'Dapatkan Tautan untuk Disematkan', icon: 'faLink' },
  { id: 'clear-results', label: 'Hapus Semua Hasil Belajar', icon: 'faTrash' },
  { id: 'disable', label: 'Nonaktifkan', icon: 'faEyeSlash' },
  { id: 'qti', label: 'IMS/QTI', icon: 'faDatabase' },
  { id: 'notify', label: 'Beritahu Pelanggan Melalui Email', icon: 'faBell' },
  { id: 'delete', label: 'Hapus Latihan', icon: 'faTrash', isDanger: true },
];
