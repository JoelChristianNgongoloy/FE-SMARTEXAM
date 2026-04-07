import { useState } from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faMagnifyingGlass, 
  faList, 
  faTableCellsLarge,
  faUsers, 
  faBookOpen, 
  faCode, 
  faLaptopCode,
  faCircleXmark // 🔥 1. Import ikon X dalam lingkaran
} from '@fortawesome/free-solid-svg-icons';
import TextInput from '@/components/shared/Text_input';
import SelectField from '@/components/shared/Select_field';
import Buttons from '@/components/shared/Buttons';
import PageHeader from '@/components/shared/PageHeader';
import Badge from '@/components/shared/Badge';
import { useNavigate } from "@tanstack/react-router";

import { DUMMY_COURSES, CATEGORY_OPTIONS } from '@/data/available_exams.data';

export default function AvailableExamsPage() {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | number>('semua');

  // --- LOGIKA FILTERING ---
  const filteredCourses = DUMMY_COURSES.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = 
      selectedCategory === 'semua' || 
      course.type.toLowerCase() === String(selectedCategory).toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const activeFilters: { id: string; prefix: string; value: string }[] = [];
  
  if (selectedCategory !== 'semua') {
    const categoryLabel = CATEGORY_OPTIONS.find(opt => opt.value === selectedCategory)?.label;
    if (categoryLabel) {
      activeFilters.push({ id: 'category', prefix: 'Kategori', value: categoryLabel });
    }
  }

  if (searchQuery.trim() !== '') {
    activeFilters.push({ id: 'search', prefix: 'Pencarian', value: searchQuery });
  }

  const removeFilter = (id: string) => {
    if (id === 'category') setSelectedCategory('semua');
    if (id === 'search') setSearchQuery('');
  };

  const getBadgeProps = (type: string) => {
    switch(type) {
      case 'Pemrograman': return { background: 'bg-success-50', textColor: 'text-success-700', border: 'border-success-200', icon: faCode };
      case 'Projek': return { background: 'bg-primary-50', textColor: 'text-primary-600', border: 'border-primary-200', icon: faLaptopCode };
      default: return { background: 'bg-white-50', textColor: 'text-black-700', border: 'border-white-200', icon: faBookOpen };
    }
  };

  return (
    <div className="space-y-6">
      
      <PageHeader
        title="Pengelolaan Mata Kuliah"
        description={`Temukan kelas yang bisa kamu ikuti, ${user?.name || 'Mahasiswa'}.`}
      />

      <div className="bg-white-00 border border-white-100 rounded-2xl p-6 shadow-sm">

        <div className="flex flex-col md:flex-row gap-4 mb-8 items-end">
          <div className="flex-1 w-full md:max-w-md">
            <TextInput 
              label="Nama Mata Kuliah"
              placeholder="Masukkan nama mata kuliah"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              variant="neutral"
              appearance="outline"
              leftIcon={<FontAwesomeIcon icon={faMagnifyingGlass} className="w-4 h-4" />} 
              inputClassName="!pl-10" 
            />
          </div>

          <div className="w-full md:w-64">
             <SelectField
              label="Kategori"
              placeholder="Semua"
              value={selectedCategory}
              onChange={setSelectedCategory}
              options={CATEGORY_OPTIONS}
              variant="outline"
              size="md"
            />
          </div>

          <Buttons variant="primary" appearance="soft" className="h-[46px] px-8">
            Telusuri
          </Buttons>
        </div>

        {/* 🔥 3. BAGIAN HEADER DATA & FILTER YANG BARU */}
        <div className="flex flex-col gap-6 mb-8">
          
          {/* Baris Pertama: Menampilkan Data + Garis + View Toggles */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-white-500 whitespace-nowrap">
              Menampilkan {filteredCourses.length} data
            </span>
            
            {/* Garis pemisah yang memanjang otomatis */}
            <div className="flex-1 h-px bg-white-200"></div>
            
            {/* Toggles View Mode */}
            <div className="flex items-center bg-white-50 border border-white-200 rounded-full p-1 gap-1 shrink-0">
              <button
                onClick={() => setViewMode('list')}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  viewMode === 'list' ? 'bg-white-00 shadow-sm text-primary-500' : 'text-white-400 hover:text-black-700'
                }`}
              >
                <FontAwesomeIcon icon={faList} className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  viewMode === 'grid' ? 'bg-white-00 shadow-sm text-primary-500' : 'text-white-400 hover:text-black-700'
                }`}
              >
                <FontAwesomeIcon icon={faTableCellsLarge} className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Baris Kedua: Deretan Badge Filter (Sesuai Gambar) */}
          {activeFilters.length > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-white-400">Difilter berdasarkan :</span>
              <div className="flex flex-wrap gap-2">
                {activeFilters.map(filter => (
                  <div 
                    key={filter.id} 
                    // Style badge putih dengan border biru muda persis seperti desainmu
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-500 bg-white-00 text-primary-600 text-xs shadow-sm"
                  >
                    <span>
                      {filter.prefix} : <span className="font-bold">{filter.value}</span>
                    </span>
                    <button 
                      onClick={() => removeFilter(filter.id)} 
                      className="hover:text-primary-800 transition-colors flex items-center justify-center ml-1"
                    >
                      <FontAwesomeIcon icon={faCircleXmark} className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        {/* --- AKHIR BAGIAN FILTER BARU --- */}

        {filteredCourses.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-white-200 rounded-xl">
            <FontAwesomeIcon icon={faBookOpen} className="text-4xl text-white-300 mb-3" />
            <p className="text-sm font-semibold text-black-700">Mata kuliah tidak ditemukan</p>
            <p className="text-xs text-white-500 mt-1">Coba sesuaikan kata kunci pencarian atau filter kategori.</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6' : 'flex flex-col gap-4'}>
            {filteredCourses.map((course) => {
              const badgeProps = getBadgeProps(course.type);

              if (viewMode === 'grid') {
                return (
                  <div key={course.id} className="bg-white-00 border border-white-200 rounded-2xl p-5 hover:border-primary-300 hover:shadow-md transition-all flex flex-col h-full">
                    <img src={course.avatarUrl} alt="Instructor" className="w-12 h-12 rounded-full bg-primary-50 border border-white-100 mb-4" />
                    <div className="mb-3 flex">
                      <Badge 
                        background={badgeProps.background}
                        textColor={badgeProps.textColor}
                        border={badgeProps.border}
                        text={course.type}
                        icon={badgeProps.icon}
                        className="text-[10px]" 
                      />
                    </div>
                    <div className="flex-grow flex flex-col">
                      <h3 className="text-base font-bold text-black-900 leading-snug mb-1">{course.title}</h3>
                      <p className="text-xs text-white-500">{course.instructor} | {course.studentsCount} Mahasiswa</p>
                    </div>
                    <div className="mt-6">
                      <Buttons 
                        variant="primary" 
                        appearance="solid" 
                        className="w-full justify-center" 
                        onClick={() => navigate({ to: `/my-exams/available/${course.id}` })}
                      >
                        Masuk Kelas
                      </Buttons>
                    </div>
                  </div>
                );
              }

              return (
                <div key={course.id} className="bg-white-00 border border-white-200 rounded-2xl p-5 hover:border-primary-300 hover:shadow-sm transition-all flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img src={course.avatarUrl} alt="Instructor" className="w-12 h-12 rounded-full bg-primary-50 border border-white-100" />
                    <div className="flex flex-col gap-1">
                      <h3 className="text-base font-bold text-black-900 leading-snug">{course.title}</h3>
                      <p className="text-xs text-white-500">{course.instructor} | {course.studentsCount}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-4 shrink-0">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-white-500">
                        <FontAwesomeIcon icon={faUsers} className="w-3.5 h-3.5" />
                        {course.studentsCount} Mahasiswa
                      </div>
                      <Badge 
                        background={badgeProps.background}
                        textColor={badgeProps.textColor}
                        border={badgeProps.border}
                        text={course.type}
                        icon={badgeProps.icon}
                        className="text-[10px]" 
                      />
                    </div>
                    <Buttons 
                      variant="primary" 
                      appearance="solid" 
                      className="px-8 py-2 text-sm" 
                      onClick={() => navigate({ to: `/my-exams/available/${course.id}` })}
                    >
                      Masuk Kelas
                    </Buttons>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}