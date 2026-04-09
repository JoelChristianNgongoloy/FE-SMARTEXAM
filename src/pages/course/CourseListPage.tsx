import { useState } from "react";
import PageHeader from "@/components/shared/PageHeader";
import Button from "@/components/shared/Buttons";
import Tabs from "@/components/shared/Tabs";
import StandarListPage from "./StandarListPage";
import ManajemenListPage from "./ManajemenListPage";
import { useNavigate } from "@tanstack/react-router";

export default function CourseListPage() {
  const myTabs = [
    { label: "List Standar", key: "standar" },
    { label: "List Manajemen", key: "manajemen" },
  ];

  const [activeTab, setActiveTab] = useState("standar");
  const navigate = useNavigate();

  const handleTabChange = (key: string) => {
    console.log("tes:", key);
    setActiveTab(key);
  };

  return (
    <div className="space-y-6">
      <div className="w-full flex">
        <PageHeader
          title="Daftar Mata Kuliah"
          description="Kelola seluruh mata kuliah di Smart Exam."
        />
      </div>

      <div className="w-full border border-white-100 h-auto bg-white-00 p-8 shadow-sm rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <Tabs
            tabs={myTabs}
            defaultActive="standar"
            onChange={handleTabChange}
            variant="horizontal"
            className="p-0 w-auto"
          />

          <Button
            variant="primary"
            className="mb-2"
            onClick={() => navigate({ to: "/course/list/add" })}
          >
            Tambah Mata Kuliah
          </Button>
        </div>

        {/* 4. Render konten berdasarkan tab yang aktif */}
        <div className="mt-4">
          {activeTab === "standar" ? (
            <StandarListPage />
          ) : (
            <ManajemenListPage />
          )}

          {/* Atau jika datanya kosong, tampilkan EmptyState secara global atau per view */}
          {/* <EmptyState
            icon={faFileLines}
            title="Belum ada data"
            description="Silahkan tambah mata kuliah baru"
          /> */}
        </div>
      </div>
    </div>
  );
}
