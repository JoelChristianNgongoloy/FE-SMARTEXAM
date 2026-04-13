import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { 
  faPlus, faSearch, faSlidersH, faEye, faChevronDown, 
  faBookOpen, faChartPie, faUserCircle, faFileAlt, 
  faEdit, faKey, faCalendarAlt, faEyeSlash, faTrashAlt, 
  faLongArrowAltDown, faUndo 
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { cn } from '@/lib/utils';
import { getLocalAvatar } from '@/lib/avatar';

// Import Dummy Data & Interface
import { DUMMY_USERS, type UserData } from '@/data/admin.data';

import PageHeader from '@/components/shared/PageHeader';
import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/TextInput';
import Table, { type TableColumn } from '@/components/shared/Table';
import Badge from '@/components/shared/Badge';
import Checkbox from '@/components/shared/Checkbox';
import RadioButton from '@/components/shared/RadioButton';
import SelectField from '@/components/shared/SelectField';

const HeaderWithArrow = ({ title }: { title: string }) => (
  <div className="flex items-center gap-2 group cursor-pointer text-primary-500 font-bold">
    <span>{title}</span>
    <FontAwesomeIcon icon={faLongArrowAltDown} className="text-[10px] text-primary-400" />
  </div>
);

interface DropdownItemProps {
  icon: IconDefinition;
  label: string;
  variant?: 'default' | 'danger';
  onClick?: () => void;
}

function DropdownItem({ icon, label, variant = 'default', onClick }: DropdownItemProps) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold rounded-xl transition-colors",
        variant === 'danger' ? "text-error-500 hover:bg-error-50" : "text-black-700 hover:bg-primary-50"
      )}
    >
      <div className={cn("w-5 flex justify-center", variant === 'danger' ? "text-error-500" : "text-primary-500")}>
        <FontAwesomeIcon icon={icon} className="text-sm" />
      </div>
      <span>{label}</span>
    </button>
  );
}

export default function UserListPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [users] = useState<UserData[]>(DUMMY_USERS);

  const columns: TableColumn<UserData>[] = [
    {
      key: 'select',
      header: <Checkbox shape="sm" />,
      width: '50px',
      render: () => <Checkbox shape="sm" />
    },
    {
      key: 'name',
      header: <span className="text-primary-500 font-bold">{t('userList.colName')}</span>,
      render: (item) => (
        <div className="flex items-center gap-3">
          <img 
            src={getLocalAvatar(item.name)} 
            alt="" 
            className="w-10 h-10 rounded-full" 
          />
          <div>
            <div className="font-bold text-black-900">{item.name}</div>
            <div className="text-[11px] text-white-400">{item.nim_nip}</div>
          </div>
        </div>
      ),
    },
    { 
      key: 'status', 
      header: <HeaderWithArrow title={t('userList.colStatus')} />, 
      render: (item) => (
        <Badge 
          text={item.status} 
          variant={item.status === 'Aktif' ? 'success' : 'danger'}
          appearance="soft"
        />
      )
    },
    { 
      key: 'role', 
      header: <HeaderWithArrow title={t('userList.colProfile')} />, 
      render: (item) => <span className="text-black-700">{item.role}</span> 
    },
    { key: 'email', header: <HeaderWithArrow title={t('userList.colEmail')} />, render: (item) => <span className="text-primary-500 underline text-xs">{item.email}</span> },
    { key: 'registrationDate', header: <HeaderWithArrow title={t('userList.colRegDate')} />, render: (item) => <span className="text-white-500 text-[11px]">{item.registrationDate}</span> },
    { key: 'lastLogin', header: <HeaderWithArrow title={t('userList.colLastLogin')} />, render: (item) => <span className="text-white-500 text-[11px]">{item.lastLogin}</span> },
  ];

  return (
    <div className="space-y-8 p-6 bg-gray-50 min-h-screen font-sans">
      <PageHeader
        title={t('userList.title')}
        description={t('userList.description')}
        actions={
          <Button 
            onClick={() => navigate({ to: '/users/add' })} 
            leftIcon={<FontAwesomeIcon icon={faPlus} className="text-[10px]" />} 
            className="px-5 py-2.5 h-fit active:scale-100 hover:shadow-sm transition-all duration-200"
          >
            {t('userList.addUser')}
          </Button>
        }
      />

      {/* CARD UTAMA: Search & List Tabel */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-white-50 space-y-6">
        
        {/* BAGIAN TELUSURI */}
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold text-black-900 opacity-60 ml-1">{t('userList.searchLabel')}</p>
          <div className="flex items-center gap-3">
            <div className="w-full max-w-xl">
              <TextInput 
                placeholder={t('userList.searchPlaceholder')} 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                appearance="outline" 
                inputClassName="rounded-2xl bg-white-00 border-white-100" 
              />
            </div>
            
            <button 
              onClick={() => setIsAdvancedOpen(!isAdvancedOpen)} 
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-xl transition-all shadow-sm border active:scale-95", 
                isAdvancedOpen 
                  ? "bg-primary-100 text-primary-700 border-transparent" 
                  : "bg-white-00 text-primary-500 border-white-100" 
              )}
            >
              <FontAwesomeIcon icon={faSlidersH} />
            </button>

            <button 
              className="flex items-center gap-2 px-6 py-2.5 rounded-2xl font-bold text-sm transition-all active:scale-95 shadow-sm hover:brightness-95 bg-primary-50 text-primary-500"
            >
              <FontAwesomeIcon icon={faSearch} />
              <span>{t('common.searchAction')}</span>
            </button>
          </div>
        </div>

        {/* BAGIAN ADVANCED SEARCH (Diletakkan di dalam card sebelum tabel) */}
        {isAdvancedOpen && (
          <div className="bg-gray-50/50 p-6 rounded-2xl animate-in fade-in slide-in-from-top-2 duration-300 border border-white-100">
             <div className="flex items-center gap-4 mb-6">
               <span className="text-xs font-bold text-white-400 shrink-0 uppercase tracking-widest">{t('userList.advancedSearch')}</span>
               <div className="h-px w-full bg-white-100" />
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
              <TextInput label={t('userList.firstName')} placeholder={t('userList.firstNamePlaceholder')} appearance="outline" inputClassName="rounded-2xl bg-white-00" />
              <TextInput label={t('userList.lastName')} placeholder={t('userList.lastNamePlaceholder')} appearance="outline" inputClassName="rounded-2xl bg-white-00" />
              <TextInput label={t('userList.registeredName')} placeholder={t('userList.registeredNamePlaceholder')} appearance="outline" inputClassName="rounded-2xl bg-white-00" />
              <TextInput label={t('userList.email')} placeholder={t('userList.emailPlaceholder')} appearance="outline" inputClassName="rounded-2xl bg-white-00" />
              <TextInput label={t('userList.userCode')} placeholder={t('userList.userCodePlaceholder')} appearance="outline" inputClassName="rounded-2xl bg-white-00" />
              <SelectField label={t('userList.group')} placeholder={t('userList.groupPlaceholder')} options={[]} onChange={() => {}} variant="outline" className="max-w-full" />
              <SelectField label={t('userList.profile')} placeholder={t('userList.profilePlaceholder')} options={[]} onChange={() => {}} variant="outline" className="max-w-full" />
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-black-900">{t('userList.accountStatus')}</label>
                <div className="flex items-center gap-6 mt-1">
                  <RadioButton label={t('userList.active')} name="status_adv" />
                  <RadioButton label={t('userList.inactive')} name="status_adv" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-10 border-t border-white-100 pt-6">
              <Checkbox label={t('userList.weakPassword')} shape="sm" />
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-2 text-white-400 hover:text-black-900 font-bold text-sm transition-colors">
                  <FontAwesomeIcon icon={faUndo} className="text-xs" />
                  <span>{t('common.reset')}</span>
                </button>
                <button className="px-8 py-2.5 rounded-2xl font-bold text-sm bg-primary-50 text-primary-500 hover:brightness-95 transition-all shadow-sm">
                  {t('common.searchAction')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* GARIS PEMISAH LIST */}
        <div className="flex items-center gap-4 pt-2">
          <span className="text-sm font-bold text-white-400 shrink-0 uppercase tracking-widest">{t('common.list')}</span>
          <div className="h-px w-full bg-white-100" />
          <div className="flex items-center gap-2 shrink-0 cursor-pointer group">
            <span className="text-xs font-bold text-black-700">{t('userList.showData')}</span>
            <FontAwesomeIcon icon={faChevronDown} className="text-[10px] text-white-400" />
          </div>
        </div>

        {/* TABEL LIST */}
        <Table
          data={users}
          columns={columns}
          getRowId={(item) => item.id}
          className="border-none shadow-none"
          actions={(item) => (
            <div className="flex items-center justify-end gap-3">
              <button 
                onClick={() => navigate({ to: `/users/detail/${item.id}` })} 
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-500 hover:bg-primary-100 transition-all active:scale-95"
              >
                <FontAwesomeIcon icon={faEye} size="sm" />
              </button>
              <div className="relative group">
                <button className="flex h-9 w-9 items-center justify-center rounded-xl text-primary-500 hover:bg-primary-100 transition-all active:scale-95">
                  <FontAwesomeIcon icon={faChevronDown} size="sm" />
                </button>
                <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute right-0 top-full mt-2 z-999 w-56 bg-white-00 rounded-2xl shadow-2xl border border-white-100 p-2 transition-all duration-300">
                  <DropdownItem icon={faBookOpen} label={t('userList.courseList')} />
                  <DropdownItem icon={faChartPie} label={t('userList.courseSessions')} />
                  <DropdownItem icon={faUserCircle} label={t('userList.loginAs')} />
                  <DropdownItem icon={faFileAlt} label={t('userList.activityReport')} />
                  <DropdownItem 
                    icon={faEdit} 
                    label={t('userList.editProfile')} 
                    onClick={() => navigate({ to: `/users/edit/${item.id}` })}
                  />
                  <DropdownItem icon={faKey} label={t('userList.addSkill')} />
                  <DropdownItem icon={faCalendarAlt} label={t('userList.calendarSchedule')} />
                  <DropdownItem icon={faEyeSlash} label={t('userList.anonymizeData')} />
                  <div className="my-2 border-t border-white-100 mx-2" />
                  <DropdownItem icon={faTrashAlt} label={t('userList.deleteUser')} variant="danger" />
                </div>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}