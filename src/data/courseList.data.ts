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
