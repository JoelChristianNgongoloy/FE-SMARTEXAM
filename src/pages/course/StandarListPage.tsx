import Table from "@/components/shared/Table";
import type { TableColumn } from "@/components/shared/Table";
import { STANDAR_LIST } from "@/data/courseList.data"; // Sesuaikan path dummy data
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faChevronDown,
  faSearch,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";
import { useAuthStore } from "@/stores/auth.store";
import type { CourseData } from "@/data/courseList.data";
import TextInput from "@/components/shared/Text_input";
import Button from "@/components/shared/Buttons";
import { useState } from "react";

export default function StandarListPage() {
  const role = useAuthStore((s) => s.user?.role || "admin");
  const data = STANDAR_LIST[role] || [];

  const [search, setSearch] = useState("");

  // Definisi Kolom Tabel sesuai screenshot
  const columns: TableColumn<any>[] = [
    {
      key: "judul",
      header: "Judul",
      sortable: true,
      render: (item) => (
        <div className="flex flex-col">
          <span className="font-medium text-black-100 text-sm">
            {item.judul}
          </span>
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">
            {item.judul}
          </span>
        </div>
      ),
    },
    {
      key: "bahasa",
      header: "Bahasa",
      sortable: true,
      render: (item) => (
        <div className="flex flex-col">
          <span className="text-sm text-gray-700">{item.bahasa}</span>
        </div>
      ),
    },
    {
      key: "kategori",
      header: "Kategori",
      sortable: true,
      render: (item) => (
        <span className="text-sm text-gray-700">{item.kategori || "-"}</span>
      ),
    },
    {
      key: "terdaftarDiizinkan",
      header: "Terdaftar Diizinkan",
      sortable: true,
      render: (item) => <Badge value={item.terdaftarDiizinkan > 0} />,
    },
    {
      key: "tidakTerdaftarDiizinkan",
      header: "Tidak Terdaftar Diizinkan",
      sortable: true,
      render: (item) => <Badge value={item.tidakTerdaftarDiizinkan > 0} />,
    },
  ];

  // Render tombol Aksi di sebelah kanan
  const renderActions = (item: CourseData) => (
    <div className="flex items-center justify-end gap-3">
      <button className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors">
        <FontAwesomeIcon icon={faEye} size="sm" />
      </button>
      <button className="text-gray-400 hover:text-gray-600 transition-colors">
        <FontAwesomeIcon icon={faChevronDown} size="xs" />
      </button>
    </div>
  );

  return (
    // <div className="w-full">
    //   <div>

    //   </div>
    //   <Table
    //     data={data}
    //     columns={columns}
    //     actions={renderActions}
    //     onSortChange={(field, dir) => console.log(field, dir)}
    //     getRowId={(item) => item.id}
    //   />
    // </div>
    <div className="space-y-6">
      {/* Bagian Telusuri (Search & Filter) sesuai screenshot */}
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold text-black-900">Telusuri</h3>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <TextInput
              placeholder="Masukkan nama mata kuliah"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              appearance="outline"
              variant="neutral"
            />
          </div>

          {/* Tombol Icon Filter */}
          <button className="p-2.5 text-primary-500 hover:bg-primary-50 rounded-lg transition-colors border border-transparent">
            <FontAwesomeIcon icon={faSliders} />
          </button>

          {/* Tombol Telusuri */}
          <Button
            variant="primary"
            appearance="soft"
            leftIcon={<FontAwesomeIcon icon={faSearch} className="text-xs" />}
            className="px-8 rounded-lg" // Override rounded-full menjadi lg sesuai screenshot
          >
            Telusuri
          </Button>
        </div>
      </div>

      {/* Bagian List Header & Tampilkan Data */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-black-900">List</h3>
        <div className="flex items-center gap-2 text-xs text-white-400">
          <span>Tampilkan 10 Data</span>
          <FontAwesomeIcon icon={faChevronDown} className="text-[10px]" />
        </div>
      </div>

      {/* Tabel Utama */}
      <Table
        data={data}
        columns={columns}
        actions={renderActions}
        onSortChange={(field, dir) => console.log(field, dir)}
        getRowId={(item) => item.id}
      />
    </div>
  );
}
/**
 * Komponen Kecil untuk Badge Ya/Tidak sesuai screenshot
 */
function Badge({ value }: { value: boolean }) {
  return (
    <div
      className={`
        inline-flex items-center justify-center px-3 py-1 rounded-full text-[11px] font-bold
        ${
          value
            ? "bg-green-50 text-green-500 border border-green-100"
            : "bg-red-50 text-red-500 border border-red-100"
        }
      `}
    >
      {value ? "Ya" : "Tidak"}
    </div>
  );
}
