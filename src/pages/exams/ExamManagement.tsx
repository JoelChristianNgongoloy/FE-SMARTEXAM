import { useState, useMemo } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlus,
  faSearch,
  faPencil,
  faCog,
  faChartColumn,
  faCopy,
  faLink,
  faTrash,
  faEyeSlash,
  faBell,
  faDatabase,
  faChevronDown,
  faUpload,
  faLayerGroup,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import PageHeader from '@/components/shared/PageHeader';
import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/TextInput';
import Checkbox from '@/components/shared/Checkbox';
import { cn } from '@/lib/utils';
import type { Exercise } from '@/data/exammanage.data';
import { DEFAULT_EXERCISES, ACTION_MENU_ITEMS } from '@/data/exammanage.data';
import { useTranslation } from 'react-i18next';


// ============================================================================
// ACTION BUTTON COMPONENT
// ============================================================================

interface ActionButtonProps {
  icon: IconDefinition;
  children: React.ReactNode;
  isDanger?: boolean;
  onClick?: () => void;
}

function ActionButton({ icon, children, isDanger = false, onClick }: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border',
        isDanger
          ? 'border-red-200 bg-red-50 text-red-600 hover:bg-red-100'
          : 'border-white-200 bg-white-00 text-black-700 hover:bg-white-100'
      )}
    >
      <span
        className={cn(
          'flex items-center justify-center w-8 h-8 rounded-full text-white',
          isDanger ? 'bg-red-500' : 'bg-primary-500'
        )}
      >
        <FontAwesomeIcon icon={icon} size="sm" />
      </span>
      {children}
    </button>
  );
}

// ============================================================================
// DROPDOWN MENU COMPONENT
// ============================================================================

interface DropdownMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (actionId: string) => void;
}

function DropdownMenu({ isOpen, onClose, onSelectAction }: DropdownMenuProps) {
  if (!isOpen) return null;

  const iconMap: Record<string, IconDefinition> = {
    faPencil,
    faCog,
    faChartColumn,
    faCopy,
    faLink,
    faTrash,
    faEyeSlash,
    faDatabase,
    faBell,
  };

  return (
    <div className="absolute right-0 top-12 w-80 bg-white-00 rounded-2xl shadow-lg border border-white-200 py-2 z-50">
      {ACTION_MENU_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => {
            onSelectAction(item.id);
            onClose();
          }}
          className={cn(
            'w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-white-50',
            item.isDanger ? 'text-red-600' : 'text-black-700'
          )}
        >
          <span
            className={cn(
              'flex items-center justify-center w-6 h-6',
              item.isDanger ? 'text-red-500' : 'text-primary-500'
            )}
          >
            <FontAwesomeIcon
              icon={iconMap[item.icon] || faCog}
              size="sm"
            />
          </span>
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function ExamManagementPage() {
  const navigate = useNavigate();
  const [exercises, setExercises] = useState<Exercise[]>(DEFAULT_EXERCISES);
  const [searchQuery, setSearchQuery] = useState('');
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const { t } = useTranslation();

  const itemsPerPage = 10;

  // Filter exercises based on search
  const filteredExercises = useMemo(() => {
    return exercises.filter((ex) =>
      ex.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [exercises, searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredExercises.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedExercises = filteredExercises.slice(startIndex, startIndex + itemsPerPage);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(paginatedExercises.map((ex) => ex.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectItem = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedIds);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedIds(newSelected);
  };

  const handleActionMenuSelect = (actionId: string, exerciseId: string) => {
    if (actionId === 'delete') {
      setExercises(exercises.filter((ex) => ex.id !== exerciseId));
    } else {
      // Handle other actions here
    }
  };

  const isAllSelected = selectedIds.size > 0 && selectedIds.size === paginatedExercises.length;
 
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title={t('examManagement.title')}
        description={t('examManagement.description')}
      />

      {/* Main Card */}
      <div className="rounded-2xl border border-white-200 bg-white-00 p-6 space-y-6">
        {/* Action Buttons - Responsive Grid */}
        <div className="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          <ActionButton icon={faPlus} onClick={() => navigate({ to: '/exams/add-new' })}>{t('examManagement.newExercise')}</ActionButton>
          <ActionButton icon={faPlus}>{t('examManagement.addQuestion')}</ActionButton>
          <ActionButton icon={faLayerGroup}>{t('examManagement.questionCategory')}</ActionButton>
          <ActionButton icon={faDatabase}>{t('examManagement.questionBank')}</ActionButton>
          <ActionButton icon={faUpload}>{t('examManagement.importHotPotatoes')}</ActionButton>
          <ActionButton icon={faUpload}>{t('examManagement.importQti2')}</ActionButton>
          <ActionButton icon={faUpload}>{t('examManagement.importAiken')}</ActionButton>
          <ActionButton icon={faUpload}>{t('examManagement.importExcel')}</ActionButton>
          <ActionButton icon={faUpload}>{t('examManagement.exportResults')}</ActionButton>
          <ActionButton icon={faTrash} isDanger>
            {t('examManagement.deleteResults')}
          </ActionButton>
        </div>


        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <TextInput
              placeholder={t('examManagement.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              appearance="outline"
            />
          </div>
          <Button variant="primary" appearance="soft" leftIcon={<FontAwesomeIcon icon={faSearch} />}>
            {t('examManagement.search')}
          </Button>
        </div>

        {/* Table */}
        <div className="border border-white-200 rounded-xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[40px_1fr_120px_80px] bg-primary-50 text-primary-500 font-semibold text-sm px-4 py-3 border-b border-white-200">
            <div className="flex items-center">
              <Checkbox
                checked={isAllSelected}
                onChange={(e) => handleSelectAll(e.currentTarget.checked)}
                className="scale-90"
              />
            </div>
            <div>{t('examManagement.colExerciseName')}</div>
            <div>{t('examManagement.colQuestions')}</div>
            <div className="text-right">{t('examManagement.colAction')}</div>
          </div>

          {/* Table Rows */}
          {paginatedExercises.length > 0 ? (
            paginatedExercises.map((exercise) => (
              <div
                key={exercise.id}
                className="grid grid-cols-[40px_1fr_120px_80px] items-center px-4 py-3 border-b border-white-100 hover:bg-white-50 transition-colors relative"
              >
                <div className="flex items-center">
                  <Checkbox
                    checked={selectedIds.has(exercise.id)}
                    onChange={(e) => handleSelectItem(exercise.id, e.currentTarget.checked)}
                    className="scale-90"
                  />
                </div>
                <div className="text-sm text-black-700">{exercise.name}</div>
                <div className="text-sm text-white-500">{exercise.questions}</div>
                <div className="flex justify-end relative">
                  <button
                    onClick={() =>
                      setOpenDropdownId(openDropdownId === exercise.id ? null : exercise.id)
                    }
                    className="p-2 hover:bg-white-100 rounded-lg transition-colors"
                  >
                    <FontAwesomeIcon icon={faChevronDown} className="text-primary-500" size="sm" />
                  </button>
                  <DropdownMenu
                    isOpen={openDropdownId === exercise.id}
                    onClose={() => setOpenDropdownId(null)}
                    onSelectAction={(actionId) =>
                      handleActionMenuSelect(actionId, exercise.id)
                    }
                  />
                </div>
              </div>
            ))
          ) : (
            <div className="px-4 py-8 text-center text-white-500">
              {t('examManagement.emptyMessage')}
            </div>
          )}
        </div>

        {/* Footer with Pagination */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="text-sm text-white-500">
            {t('examManagement.showing', { start: filteredExercises.length > 0 ? startIndex + 1 : 0, end: Math.min(startIndex + itemsPerPage, filteredExercises.length), total: filteredExercises.length })}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center sm:justify-end gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="w-8 h-8 rounded-full hover:bg-white-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
              >
                ‹
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={cn(
                    'w-8 h-8 rounded-full text-sm font-medium transition-all',
                    currentPage === page
                      ? 'bg-primary-500 text-white-00'
                      : 'hover:bg-white-100 text-black-700'
                  )}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="w-8 h-8 rounded-full hover:bg-white-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
