import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useAuthStore } from '@/stores/auth.store';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEllipsisVertical, faUsers } from '@fortawesome/free-solid-svg-icons';
import PageHeader from '@/components/shared/PageHeader';
import TextInput from '@/components/shared/Text_input';
import SelectField from '@/components/shared/Select_field';
import Button from '@/components/shared/Buttons';
import Toggle_button from '@/components/shared/Toggle_button';
import Badge from '@/components/shared/Badge';
import type { Exam } from '@/data/exams.data';
import { DEFAULT_EXAMS, CATEGORY_OPTIONS } from '@/data/exams.data';

export default function ExamListPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const [exams, setExams] = useState<Exam[]>(DEFAULT_EXAMS);

  const [filters, setFilters] = useState({
    search: '',
    category: '',
    sort: '',
  });

  const handleToggleExam = (id: string) => {
    setExams((prev) =>
      prev.map((exam) =>
        exam.id === id ? { ...exam, active: !exam.active } : exam
      )
    );
  };

  const filteredExams = exams.filter((exam) => {
    const matchesSearch = exam.title
      .toLowerCase()
      .includes(filters.search.toLowerCase());
    const matchesCategory =
      !filters.category || exam.category === filters.category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 rounded-2xl border border-white-200 bg-white-00 p-6">
      {/* Page Header */}
      <PageHeader
        title="Daftar Ujian"
        description={`Buat dan kelola jadwal ujian, ${user?.name}.`}
      />

      {/* Filter Section */}
      <div >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-end">
          {/* Search Input */}
          <div className="md:col-span-2">
            <TextInput
              label="Nama Ujian"
              placeholder="Masukkan nama ujian"
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              appearance="outline"
            />
          </div>

          {/* Category Select */}
          <div>
            <SelectField
              label="Kategori"
              placeholder="Pilih kategori"
              options={CATEGORY_OPTIONS}
              value={filters.category}
              onChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  category: value as string,
                }))
              }
            />
          </div>

          {/* Sort & Search Button */}
          <div className="flex gap-3">
            <div className="flex-1">
              <SelectField
                label="Urutkan"
                placeholder="Pilih urutan"
                options={[{ label: 'Tidak Ada', value: '' }]}
                value={filters.sort}
                onChange={(value) =>
                  setFilters((prev) => ({ ...prev, sort: value as string }))
                }
              />
            </div>
            <Button
              variant="primary"
              appearance="soft"
              className="mt-7 h-10"
            >
              Telusuri
            </Button>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="flex items-center justify-between text-sm text-white-500">
        <span>List</span>
        <span>Menampilkan {filteredExams.length} data</span>
      </div>

      {/* Exam Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredExams.map((exam) => (
          <div
            key={exam.id}
            onClick={() => navigate({ to: '/exams/management' })}
            className="flex items-center justify-between rounded-2xl border border-white-200 bg-white-00 px-5 py-4 transition-all duration-200 hover:shadow-md cursor-pointer"
          >
            {/* Left Content */}
            <div className="flex flex-1 items-center gap-4">
              {/* Avatar */}
              <div className="h-10 w-10 flex-shrink-0 rounded-full bg-gradient-to-br from-primary-200 to-primary-400" />

              {/* Exam Info */}
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold leading-tight text-black-900">
                  {exam.title}
                </h3>
                <p className="mt-0.5 text-xs text-white-500">{exam.author}</p>

                {/* Meta Info */}
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1 text-xs text-white-500">
                    <FontAwesomeIcon icon={faUsers} className="w-3 h-3" />
                    {exam.students} Peserta
                  </span>
                  <Badge
                    background={
                      exam.category === 'Teori'
                        ? 'bg-primary-50'
                        : 'bg-secondary-50'
                    }
                    textColor={
                      exam.category === 'Teori'
                        ? 'text-primary-600'
                        : 'text-secondary-600'
                    }
                    border={
                      exam.category === 'Teori'
                        ? 'border-primary-200'
                        : 'border-secondary-200'
                    }
                    text={exam.category}
                  />
                </div>
              </div>
            </div>

            {/* Right Actions */}
            <div className="ml-4 flex flex-shrink-0 items-center gap-4">
              {/* Toggle */}
              <Toggle_button
                checked={exam.active}
                onChange={() => handleToggleExam(exam.id)}
              />

              {/* More Button */}
              <button className="text-white-400 transition-colors duration-200 hover:text-black-600">
                <FontAwesomeIcon
                  icon={faEllipsisVertical}
                  className="w-4 h-4"
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredExams.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white-200 bg-white-50 py-12">
          <div className="mb-3 text-4xl">📋</div>
          <h3 className="font-semibold text-black-900">
            Tidak ada ujian yang ditemukan
          </h3>
          <p className="text-sm text-white-500">
            Coba ubah filter pencarian anda
          </p>
        </div>
      )}
    </div>
  );
}
