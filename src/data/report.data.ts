import type { Role } from "@/stores/auth.store";

interface ReportData {
  course: string;
  username: string;
  email: string;
  jam_kerja: Date;
  hasil: "Tidak" | "Iya";
  selesai: "Iya" | "Tidak";
}

export type { ReportData };

export const REPORT_LIST: Partial<Record<Role, ReportData[]>> = {
  admin: [
    {
      course: "React Fundamental",
      username: "joel",
      email: "joel@mail.com",
      jam_kerja: new Date("2026-04-07T09:00:00"),
      hasil: "Iya",
      selesai: "Iya",
    },
    {
      course: "Next.js Advanced",
      username: "steven",
      email: "steven@mail.com",
      jam_kerja: new Date("2026-04-07T10:30:00"),
      hasil: "Iya",
      selesai: "Tidak",
    },
    {
      course: "NestJS Backend",
      username: "andrew",
      email: "andrew@mail.com",
      jam_kerja: new Date("2026-04-06T13:15:00"),
      hasil: "Tidak",
      selesai: "Tidak",
    },
    {
      course: "Database Prisma",
      username: "michael",
      email: "michael@mail.com",
      jam_kerja: new Date("2026-04-05T15:00:00"),
      hasil: "Iya",
      selesai: "Iya",
    },
    {
      course: "System Design Basic",
      username: "kevin",
      email: "kevin@mail.com",
      jam_kerja: new Date("2026-04-04T11:45:00"),
      hasil: "Tidak",
      selesai: "Iya",
    },
  ],
};