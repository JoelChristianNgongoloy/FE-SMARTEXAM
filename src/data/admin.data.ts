// ---------------------------------------------------------------------------
// User Management Data
// ---------------------------------------------------------------------------

export interface UserData {
  id: string;
  name: string;
  nim_nip: string;
  status: 'Aktif' | 'Nonaktif';
  role: 'Mahasiswa' | 'Dosen' | 'Admin';
  email: string;
  phoneNumber: string; // Tambahan
  registrationDate: string; // Login Pertama Kali di Platform
  lastLogin: string; // Login Terakhir di Platform
  lastLoginCourse: string; // Login Terakhir di Mata Kuliah
  avatarUrl?: string;
}

export const DUMMY_USERS: UserData[] = [
  {
    id: 'USR-100',
    name: 'Kevin Ardian',
    nim_nip: 'CX001',
    status: 'Aktif',
    role: 'Admin',
    email: 'johndoe@mail.com',
    phoneNumber: '100 001 111',
    registrationDate: '31 Jul 26',
    lastLogin: '26 Mar 26',
    lastLoginCourse: '25 Mar 26'
  },
  {
    id: 'USR-101',
    name: 'Priscilla Mary',
    nim_nip: '7241985',
    status: 'Aktif',
    role: 'Mahasiswa',
    email: 'priscilla.m@gmail.com',
    phoneNumber: '100 002 222',
    registrationDate: '28 April 2022, 16:00',
    lastLogin: '5 Apr 2026, 14:20',
    lastLoginCourse: '4 Apr 2026, 10:00'
  },
  {
    id: 'USR-102',
    name: 'Budi Santoso',
    nim_nip: '1988021',
    status: 'Aktif',
    role: 'Dosen',
    email: 'budi.dosen@smartedu.id',
    phoneNumber: '100 003 333',
    registrationDate: '15 Jan 2021, 08:00',
    lastLogin: '7 Apr 2026, 07:30',
    lastLoginCourse: '6 Apr 2026, 15:00'
  },
  {
    id: 'USR-103',
    name: 'Siti Nurhaliza',
    nim_nip: '7241990',
    status: 'Aktif',
    role: 'Mahasiswa',
    email: 'siti.n@gmail.com',
    phoneNumber: '100 004 444',
    registrationDate: '10 Feb 2023, 10:00',
    lastLogin: '6 Apr 2026, 21:00',
    lastLoginCourse: '5 Apr 2026, 14:00'
  },
  {
    id: 'USR-104',
    name: 'Ahmad Dhani',
    nim_nip: '1975032',
    status: 'Nonaktif',
    role: 'Dosen',
    email: 'dhani.dosen@smartedu.id',
    phoneNumber: '100 005 555',
    registrationDate: '05 Mei 2020, 09:00',
    lastLogin: '1 Apr 2026, 11:45',
    lastLoginCourse: '31 Mar 2026, 16:00'
  },
];

export interface CourseInfo {
  code: string;
  title: string;
  status: string;
  duration: string;
  posts: string;
}

export interface CourseReporting {
  name: string;
  time: string;
  progress: string;
  score: string;
  absent: string;
  evaluation: string;
}

export const USER_REPORTING_DATA: CourseReporting[] = [
  { name: 'Unit Testing', time: '01:50:16', progress: '0%', score: '0%', absent: '0/0 (0%)', evaluation: '0/0 (0%)' },
  { name: 'English Exam', time: '00:45:12', progress: '100%', score: '85%', absent: '0/0 (0%)', evaluation: '1/1 (100%)' },
];

export const USER_SESSION_DATA: CourseInfo[] = [
  { code: 'ENG-EXAM', title: 'English Exam', status: 'Pengajar', duration: '00:00:33', posts: '-' },
  { code: 'DDP001', title: 'Dasar-Dasar Pemrograman', status: 'Pengajar', duration: '00:00:33', posts: '-' },
];

export const USER_COURSE_DATA: CourseInfo[] = [
  { code: 'UNITTESTING', title: 'Unit Testing', status: 'Pengajar', duration: '00:00:33', posts: '-' },
  { code: 'ENG-EXAM', title: 'English Exam', status: 'Pengajar', duration: '00:00:33', posts: '-' },
];
