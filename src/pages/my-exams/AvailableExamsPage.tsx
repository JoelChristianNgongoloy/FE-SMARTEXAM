import { useState } from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faMagnifyingGlass, 
  faList, 
  faTableCellsLarge,
  faUsers, 
  faBookOpen, 
  faCode, 
  faLaptopCode
} from '@fortawesome/free-solid-svg-icons';
import TextInput from '@/components/shared/TextInput';
import SelectField from '@/components/shared/SelectField';
import Buttons from '@/components/shared/Buttons';
import PageHeader from '@/components/shared/PageHeader';
import Badge from '@/components/shared/Badge';
import Tag from '@/components/shared/Tags';
import { useNavigate } from "@tanstack/react-router";

import { DUMMY_COURSES, CATEGORY_OPTIONS } from '@/data/available_exams.data';

export default function AvailableExamsPage() {
  const { t } = useTranslation();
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
      case 'Pemrograman': 
        return { variant: 'success' as const, appearance: 'soft' as const, icon: faCode };
      case 'Projek': 
        return { variant: 'primary' as const, appearance: 'soft' as const, icon: faLaptopCode };
      default: 
        return { variant: 'neutral' as const, appearance: 'soft' as const, icon: faBookOpen };
    }
  };

  return (
    <div className="space-y-6">
      
      <PageHeader
        title={t('availableExams.title')}
        description={t('availableExams.description', { name: user?.name || 'Mahasiswa' })}
      />

      <div className="bg-white-00 border border-white-100 rounded-2xl p-6 shadow-sm">

        <div className="flex flex-col md:flex-row gap-4 mb-8 items-end">
          <div className="flex-1 w-full md:max-w-md">
            <TextInput 
              label={t('availableExams.searchLabel')}
              placeholder={t('availableExams.searchPlaceholder')}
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
              label={t('availableExams.category')}
              placeholder={t('courseSearch.all')}
              value={selectedCategory}
              onChange={setSelectedCategory}
              options={CATEGORY_OPTIONS}
              variant="outline"
              size="md"
            />
          </div>

          <Buttons variant="primary" appearance="soft" className="h-[46px] px-8">
            {t('common.searchAction')}
          </Buttons>
        </div>

        <div className="flex flex-col gap-6 mb-8">
          
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-white-500 whitespace-nowrap">
              {t('common.showing', { count: filteredCourses.length })}
            </span>
            
            <div className="flex-1 h-px bg-white-200"></div>
            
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

          {activeFilters.length > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-white-400">{t('availableExams.filteredBy')}</span>
              <div className="flex flex-wrap gap-2">
                {activeFilters.map(filter => (
                  <Tag
                    key={filter.id}
                    label={`${filter.prefix}: ${filter.value}`}
                    variant="outline"
                    onRemove={() => removeFilter(filter.id)}
                    className="!py-1.5 !px-3 !text-xs shadow-sm bg-white-00 font-bold" 
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {filteredCourses.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-white-200 rounded-xl">
            <FontAwesomeIcon icon={faBookOpen} className="text-4xl text-white-300 mb-3" />
            <p className="text-sm font-semibold text-black-700">{t('availableExams.emptyTitle')}</p>
            <p className="text-xs text-white-500 mt-1">{t('availableExams.emptyDesc')}</p>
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
                        variant={badgeProps.variant}
                        appearance={badgeProps.appearance}
                        size="sm"
                        text={course.type}
                        icon={badgeProps.icon}
                        className="!text-[10px]" 
                      />
                    </div>
                    <div className="flex-grow flex flex-col">
                      <h3 className="text-base font-bold text-black-900 leading-snug mb-1">{course.title}</h3>
                      <p className="text-xs text-white-500">{course.instructor} | {t('availableExams.students', { count: course.studentsCount })}</p>
                    </div>
                    <div className="mt-6">
                      <Buttons 
                        variant="primary" 
                        appearance="solid" 
                        className="w-full justify-center" 
                        onClick={() => navigate({ to: `/my-exams/available/${course.id}` })}
                      >
                        {t('availableExams.joinClass')}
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
                        {t('availableExams.students', { count: course.studentsCount })}
                      </div>
                      <Badge 
                        variant={badgeProps.variant}
                        appearance={badgeProps.appearance}
                        size="sm"
                        text={course.type}
                        icon={badgeProps.icon}
                        className="!text-[10px]" 
                      />
                    </div>
                    <Buttons 
                      variant="primary" 
                      appearance="solid" 
                      className="px-8 py-2 text-sm" 
                      onClick={() => navigate({ to: `/my-exams/available/${course.id}` })}
                    >
                      {t('availableExams.joinClass')}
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