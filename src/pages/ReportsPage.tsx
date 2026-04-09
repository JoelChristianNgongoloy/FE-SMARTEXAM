import { useAuthStore } from "@/stores/auth.store";
import PageHeader from "@/components/shared/PageHeader";
import Table from "@/components/shared/Table";
import type { TableColumn } from "@/components/shared/Table";
import Badge from "@/components/shared/Badge";
import { REPORT_LIST, type ReportData } from "@/data/report.data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

export default function ReportsPage() {
  const user = useAuthStore((s) => s.user);
  const role = user?.role || "admin";
  const data = REPORT_LIST[role as keyof typeof REPORT_LIST] || [];

  const columns: TableColumn<ReportData>[] = [
    {
      key: "course",
      header: "Mata Kuliah",
      sortable: true,
      render: (item) => (
        <span className="text-sm font-medium text-black-700">{item.course}</span>
      ),
    },
    {
      key: "username",
      header: "Pengguna",
      render: (item) => (
        <span className="text-sm text-black-700">{item.username}</span>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (item) => (
        <span className="text-sm text-black-700">{item.email}</span>
      ),
    },
    {
      key: "jam_kerja",
      header: "Jam Kerja",
      render: (item) => (
        <span className="text-sm text-black-700">
          {item.jam_kerja.toLocaleTimeString('id-ID', { hour12: false })}
        </span>
      ),
    },
    {
      key: "hasil",
      header: "Hasil",
      render: (item) => (
        <Badge 
          appearance="soft"
          className="bg-[#5C5C5C] text-white-00 border-none px-4 py-1 text-[11px] min-w-[60px] justify-center"
        >
          {item.hasil}
        </Badge>
      ),
    },
    {
      key: "selesai",
      header: "Selesai",
      render: (item) => (
        <Badge 
          appearance="soft"
          className="bg-[#5C5C5C] text-white-00 border-none px-4 py-1 text-[11px] min-w-[60px] justify-center"
        >
          {item.selesai}
        </Badge>
      ),
    },
    {
      key: "progress",
      header: "Mata Kuliah",
      render: () => (
        <span className="text-sm text-black-700">0%</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Laporan Perusahaan"
        description="Lorem ipsum dolor sit amet consectetur. Porttitor penatibus felis integer eget aliquam aliquam. Natoque blandit id tellus risus in consectetur justo sit. Nulla et molestie in maecenas aliquet et. Vitae at tellus nunc non viverra placerat pulvinar amet massa."
      />

      <div className="w-full border border-white-100 h-auto bg-white-00 p-8 shadow-sm rounded-2xl space-y-4">
        {/* Header List Section */}
        <div className="flex items-center justify-between border-b border-white-100 pb-2 mb-2">
          <span className="text-sm font-semibold text-white-400">List</span>
          <div className="flex items-center gap-2 text-xs text-white-400 cursor-pointer hover:text-primary-500 transition-colors">
            <span>Tampilkan 10 Data</span>
            <FontAwesomeIcon icon={faChevronDown} className="text-[10px]" />
          </div>
        </div>

        {/* Tabel Utama */}
        <Table
          data={data}
          columns={columns}
          getRowId={(item) => item.email}
          onSortChange={(field, dir) => console.log(field, dir)}
        />
      </div>
    </div>
  );
}