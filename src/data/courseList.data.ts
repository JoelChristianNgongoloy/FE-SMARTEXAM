import type { Role } from "@/stores/auth.store";

interface CourseData {
  id: string | number;
  judul: string;
  bahasa: string;
  kategori: string;
  terdaftarDiizinkan: number;
  tidakTerdaftarDiizinkan: number;
  status?: "aktif" | "non-aktif";
}

export type { CourseData };

export const STANDAR_LIST: Partial<Record<Role, CourseData[]>> = {
  admin: [
    {
      id: 1,
      judul: "English for Business",
      bahasa: "English",
      kategori: "Language",
      terdaftarDiizinkan: 50,
      tidakTerdaftarDiizinkan: 10,
      status: "aktif",
    },
    {
      id: 2,
      judul: "Pemrograman React Modern",
      bahasa: "Indonesia",
      kategori: "Technology",
      terdaftarDiizinkan: 120,
      tidakTerdaftarDiizinkan: 0,
      status: "aktif",
    },
    {
      id: 3,
      judul: "Matematika Dasar",
      bahasa: "Indonesia",
      kategori: "Education",
      terdaftarDiizinkan: 200,
      tidakTerdaftarDiizinkan: 5,
      status: "non-aktif",
    },
    {
      id: 4,
      judul: "Advanced UI/UX Design",
      bahasa: "English",
      kategori: "Design",
      terdaftarDiizinkan: 75,
      tidakTerdaftarDiizinkan: 15,
      status: "aktif",
    },
    {
      id: 5,
      judul: "Manajemen Proyek Agile",
      bahasa: "Indonesia",
      kategori: "Business",
      terdaftarDiizinkan: 30,
      tidakTerdaftarDiizinkan: 2,
      status: "aktif",
    },
  ],
};

interface ManajemenData {
  id: string | number;
  judul: string;
  guru: {
    nama: string;
    avatar?: string;
  }[]; // Dibuat array of object biar bisa lebih dari 1 guru
  created_date: string;
  access_date: string;
}

export type { ManajemenData };

export const MANAJEMEN_LIST: Partial<Record<Role, ManajemenData[]>> = {
  admin: [
    {
      id: 1,
      judul: "English Proficiency Test",
      guru: [{ nama: "Joel Christian" }, { nama: "Ngongoloy" }],
      created_date: "2026-01-10",
      access_date: "2026-04-07",
    },
    {
      id: 2,
      judul: "Advanced React Patterns",
      guru: [{ nama: "Alex Doe" }],
      created_date: "2026-02-15",
      access_date: "2026-04-06",
    },
    {
      id: 3,
      judul: "Mobile Dev with Flutter",
      guru: [{ nama: "Budi Setiawan" }, { nama: "Sifa" }],
      created_date: "2026-03-01",
      access_date: "2026-04-05",
    },
    {
      id: 4,
      judul: "Backend with NestJS",
      guru: [{ nama: "Siti Aminah" }],
      created_date: "2026-03-20",
      access_date: "2026-04-01",
    },
    {
      id: 5,
      judul: "UI/UX Design Fundamental",
      guru: [{ nama: "Rian Ardiansyah" }],
      created_date: "2026-04-01",
      access_date: "2026-04-07",
    },
  ],
};
