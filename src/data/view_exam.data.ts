export interface TestHistory {
  id: number;
  attempt: number;
  date: string;
  ip: string;
  score: string;
  status: string;
}

export const TEST_HISTORY: TestHistory[] = [
  { id: 4, attempt: 4, date: '02:37 AM, 15 Oktober 2025', ip: '192.168.0.55', score: '50% (25/50)', status: 'Belum Ditinjau' },
  { id: 3, attempt: 3, date: '03:53 PM, 15 September 2025', ip: '192.168.0.55', score: '0% (0/50)', status: 'Belum Ditinjau' },
  { id: 2, attempt: 2, date: '08:36 AM, 26 Agustus 2025', ip: '192.168.0.55', score: '70% (35/50)', status: 'Belum Ditinjau' },
  { id: 1, attempt: 1, date: '08:34 AM, 26 Agustus 2025', ip: '192.168.0.55', score: '70% (35/50)', status: 'Belum Ditinjau' },
];