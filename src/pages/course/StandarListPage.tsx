import Table from "@/components/shared/Table";
import type { TableColumn } from "@/components/shared/Table";
import { STANDAR_LIST } from "@/data/courseList.data"; // Sesuaikan path dummy data
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faChevronDown,
  faSearch,
  faSliders,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";
import { useAuthStore } from "@/stores/auth.store";
import type { CourseData } from "@/data/courseList.data";
import TextInput from "@/components/shared/TextInput";
import Button from "@/components/shared/Buttons";
import { useState } from "react";
import SelectField from "@/components/shared/SelectField";
import { cn } from "@/lib/utils";
import { useTranslation } from 'react-i18next';

export default function StandarListPage() {
  const role = useAuthStore((s) => s.user?.role || "admin");
  const data = STANDAR_LIST[role] || [];
  const { t } = useTranslation();

  const [search, setSearch] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [filters, setFilters] = useState({
    kategori: "",
    bahasa: "",
    akses: "",
    pendaftaran: "",
    berhenti: "",
  });

  // Definisi Kolom Tabel sesuai screenshot
  const columns: TableColumn<any>[] = [
    {
      key: "judul",
      header: t('standarList.colTitle'),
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
      header: t('standarList.colLanguage'),
      sortable: true,
      render: (item) => (
        <div className="flex flex-col">
          <span className="text-sm text-gray-700">{item.bahasa}</span>
        </div>
      ),
    },
    {
      key: "kategori",
      header: t('standarList.colCategory'),
      sortable: true,
      render: (item) => (
        <span className="text-sm text-gray-700">{item.kategori || "-"}</span>
      ),
    },
    {
      key: "terdaftarDiizinkan",
      header: t('standarList.colRegistered'),
      sortable: true,
      render: (item) => <Badge value={item.terdaftarDiizinkan > 0} />,
    },
    {
      key: "tidakTerdaftarDiizinkan",
      header: t('standarList.colUnregistered'),
      sortable: true,
      render: (item) => <Badge value={item.tidakTerdaftarDiizinkan > 0} />,
    },
  ];

  // Render tombol Aksi di sebelah kanan
  const renderActions = (_item: CourseData) => (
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
    <div className="space-y-6">
      {/* SECTION SEARCH & FILTER */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 text-left">
          <h3 className="text-sm font-semibold text-black-900">{t('courseSearch.searchLabel')}</h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <TextInput
                placeholder={t('courseSearch.searchPlaceholder')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                appearance="outline"
                variant="primary"
              />
            </div>

            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={cn(
                "p-3 rounded-xl transition-all duration-200 border",
                showAdvanced
                  ? "bg-primary-50 border-primary-200 text-primary-600"
                  : "bg-primary-50 text-primary-500 border-transparent hover:bg-primary-100",
              )}
            >
              <FontAwesomeIcon icon={faSliders} />
            </button>
          </div>
        </div>

        {/* ADVANCED SEARCH BOX */}
        {showAdvanced && (
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex items-center gap-4">
              <span className="text-[11px] font-bold text-white-400 uppercase tracking-widest whitespace-nowrap">
                {t('courseSearch.advancedSearch')}
              </span>
              <div className="h-[1px] w-full bg-white-100" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6 text-left">
              <TextInput
                label={t('courseSearch.titleLbl')}
                placeholder={t('courseSearch.titlePlaceholder')}
                appearance="outline"
                variant="primary"
              />
              <TextInput
                label={t('courseSearch.codeLbl')}
                placeholder={t('courseSearch.codePlaceholder')}
                appearance="outline"
                variant="primary"
              />

              <SelectField
                label={t('courseSearch.categoryLbl')}
                placeholder={t('courseSearch.categoryPlaceholder')}
                options={[{ label: "Programming", value: "prog" }]}
                value={filters.kategori}
                onChange={(v) =>
                  setFilters({ ...filters, kategori: v as string })
                }
                variant="outline"
              />

              <SelectField
                label={t('courseSearch.languageLbl')}
                placeholder={t('courseSearch.all')}
                options={[
                  { label: "Indonesia", value: "id" },
                  { label: "English", value: "en" },
                ]}
                value={filters.bahasa}
                onChange={(v) =>
                  setFilters({ ...filters, bahasa: v as string })
                }
                variant="outline"
              />

              <SelectField
                label={t('courseSearch.accessLbl')}
                placeholder={t('courseSearch.all')}
                options={[]}
                onChange={() => {}}
                variant="outline"
              />

              <SelectField
                label={t('courseSearch.registrationLbl')}
                placeholder={t('courseSearch.all')}
                options={[]}
                onChange={() => {}}
                variant="outline"
              />

              <SelectField
                label={t('courseSearch.unsubscribeLbl')}
                placeholder={t('courseSearch.all')}
                options={[]}
                onChange={() => {}}
                variant="outline"
              />
            </div>

            <div className="flex justify-end items-center gap-8 mt-2">
              <button className="flex items-center gap-2 text-sm font-semibold text-white-400 hover:text-primary-500 transition-colors">
                <FontAwesomeIcon icon={faRotateRight} className="text-xs" />
                {t('courseSearch.resetFilters')}
              </button>

              <Button
                variant="primary"
                appearance="soft"
                leftIcon={
                  <FontAwesomeIcon icon={faSearch} className="text-xs" />
                }
                className="px-10 rounded-xl py-3"
              >
                {t('courseSearch.search')}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* TABLE SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-black-900">{t('courseSearch.list')}</h3>
          <div className="flex items-center gap-2 text-xs text-white-400 cursor-pointer hover:text-primary-500 transition-colors">
            <span>{t('courseSearch.showData')}</span>
            <FontAwesomeIcon icon={faChevronDown} className="text-[10px]" />
          </div>
        </div>

        <Table
          data={data}
          columns={columns}
          actions={renderActions}
          getRowId={(item) => item.id}
        />
      </div>
    </div>
  );
}
/**
 * Komponen Kecil untuk Badge Ya/Tidak sesuai screenshot
 */
function Badge({ value }: { value: boolean }) {
  const { t } = useTranslation();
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
      {value ? t('courseSearch.badgeYes') : t('courseSearch.badgeNo')}
    </div>
  );
}
