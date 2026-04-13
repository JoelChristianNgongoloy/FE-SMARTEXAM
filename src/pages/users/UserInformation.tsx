import { useState, useMemo } from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faArrowLeft, faEllipsisV, faFileAlt, faFileCsv,  faBook, faChartLine, faChevronDown, 
  faEye, faLongArrowAltDown,  faFileExcel, faUserCircle,faEdit, faKey, 
  faCalendarAlt, faEyeSlash, faTrashAlt, faClock
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
import { getLocalAvatar } from '@/lib/avatar';
import Table, { type TableColumn } from '@/components/shared/Table';
import Badge from '@/components/shared/Badge';

import { 
  DUMMY_USERS, 
  USER_REPORTING_DATA, 
  USER_SESSION_DATA, 
  USER_COURSE_DATA,
  type UserData,
  type CourseInfo,
  type CourseReporting 
} from '@/data/admin.data';

const HeaderWithArrow = ({ title, color = "text-primary-500" }: { title: string, color?: string }) => (
  <div className={cn("flex items-center gap-2 group cursor-pointer font-bold", color)}>
    <span>{title}</span>
    <FontAwesomeIcon icon={faLongArrowAltDown} className="text-[10px] opacity-70" />
  </div>
);

interface DropdownItemProps {
  icon: IconDefinition;
  label: string;
  variant?: 'default' | 'danger';
  onClick?: () => void;
}

const DropdownItem = ({ icon, label, variant = 'default', onClick }: DropdownItemProps) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold transition-colors text-left rounded-xl",
      variant === 'danger' ? "text-error-500 hover:bg-error-50" : "text-black-700 hover:bg-primary-50"
    )}
  >
    <div className={cn("w-4 flex justify-center", variant === 'danger' ? "text-error-500" : "text-primary-500")}>
      <FontAwesomeIcon icon={icon} />
    </div>
    <span>{label}</span>
  </button>
);

export default function UserInformation() {
  const navigate = useNavigate();
  const { userId } = useParams({ strict: false }); 
  const [view, setView] = useState<'info' | 'reporting'>('info');
  const { t } = useTranslation();

  const currentUser = useMemo(() => {
    return DUMMY_USERS.find((user: UserData) => user.id === userId) || DUMMY_USERS[0];
  }, [userId]);

  const handleBack = () => {
    if (view === 'reporting') setView('info');
    else navigate({ to: '/users/list' });
  };

  const infoColumns: TableColumn<CourseInfo>[] = [
    { key: 'code', header: <HeaderWithArrow title={t('userInfo.courseCode')} />, render: (i) => <span className="font-bold text-primary-600">{i.code}</span> },
    { key: 'title', header: <HeaderWithArrow title={t('userInfo.colTitle')} />, render: (i) => <span className="font-medium text-black-700">{i.title}</span> },
    { key: 'status', header: <HeaderWithArrow title={t('userInfo.colStatus')} />, render: (i) => <span className="text-white-500">{i.status}</span> },
    { key: 'duration', header: <HeaderWithArrow title={t('userInfo.colDuration')} />, render: (i) => <span className="text-white-500">{i.duration}</span> },
    { 
      key: 'aksi', 
      header: t('userInfo.colAction'), 
      render: () => (
        <div className="flex items-center gap-2 justify-end">
          <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-500 hover:bg-primary-100 transition-colors"><FontAwesomeIcon icon={faEye} size="sm" /></button>
          <div className="relative group/action">
            <button className="flex h-8 w-8 items-center justify-center rounded-lg text-white-300 hover:bg-white-100"><FontAwesomeIcon icon={faChevronDown} size="sm" /></button>
            <div className="invisible group-hover/action:visible opacity-0 group-hover/action:opacity-100 absolute right-0 top-full mt-1 z-50 w-48 bg-white-00 rounded-xl shadow-2xl border border-white-100 p-2 transition-all">
                <button className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-primary-50 rounded-lg font-semibold text-primary-500 transition-colors tracking-tight">
                  <FontAwesomeIcon icon={faBook} /> {t('userInfo.courseSite')}
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-primary-50 rounded-lg font-semibold text-primary-500 transition-colors tracking-tight">
                  <FontAwesomeIcon icon={faChartLine} /> {t('userInfo.statistics')}
                </button>
            </div>
          </div>
        </div>
      )
    }
  ];

  const reportingColumns: TableColumn<CourseReporting>[] = [
    { key: 'name', header: <HeaderWithArrow title={t('userInfo.colCourse')} color="text-sky-500" />, render: (i) => i.name },
    { key: 'time', header: <HeaderWithArrow title={t('userInfo.colTime')} color="text-sky-500" />, render: (i) => i.time },
    { key: 'progress', header: <HeaderWithArrow title={t('userInfo.colProgress')} color="text-sky-500" />, render: (i) => i.progress },
    { key: 'score', header: <HeaderWithArrow title={t('userInfo.colScore')} color="text-sky-500" />, render: (i) => i.score },
    { key: 'absent', header: <HeaderWithArrow title={t('userInfo.colAbsent')} color="text-sky-500" />, render: (i) => i.absent },
    { key: 'evaluation', header: <HeaderWithArrow title={t('userInfo.colEvaluation')} color="text-sky-500" />, render: (i) => i.evaluation },
    { 
      key: 'aksi', 
      header: <span className="text-sky-500 font-bold">{t('userInfo.colAction')}</span>, 
      render: () => (
        <button className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-50 text-sky-500 hover:bg-sky-100 transition-colors mx-auto"><FontAwesomeIcon icon={faEye} size="xs" /></button>
      )
    }
  ];

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen font-sans">
      {/* Header Halaman */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={handleBack} className="w-10 h-10 rounded-full bg-white-00 border border-white-100 flex items-center justify-center hover:bg-white-50 shadow-sm transition-all active:scale-95">
            <FontAwesomeIcon icon={faArrowLeft} className="text-white-400" />
          </button>
          <h1 className="text-2xl font-bold text-black-900">
            {view === 'info' ? t('userInfo.titleInfo') : t('userInfo.titleReporting')}
          </h1>
        </div>
        
        {/* TITIK 3 HEADER */}
        <div className="relative group">
          <button className="w-10 h-10 rounded-full bg-white-00 border border-white-100 flex items-center justify-center text-white-400 shadow-sm hover:bg-white-50">
            <FontAwesomeIcon icon={faEllipsisV} />
          </button>
          {/* Dropdown Header disesuaikan dengan image_1929e1.png */}
          <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute right-0 top-full mt-2 z-50 w-64 bg-white-00 rounded-2xl shadow-2xl border border-white-100 p-2 transition-all duration-200">
            <DropdownItem icon={faBook} label={t('userInfo.dropdownCourseList')} />
            <DropdownItem icon={faClock} label={t('userInfo.dropdownCourseSessions')} />
            <DropdownItem icon={faUserCircle} label={t('userInfo.dropdownLoginAs')} />
            <DropdownItem icon={faFileAlt} label={t('userInfo.dropdownActivityReport')} />
            <DropdownItem icon={faEdit} label={t('userInfo.dropdownEditProfile')} onClick={() => navigate({ to: `/users/edit/${currentUser.id}` })} />
            <DropdownItem icon={faKey} label={t('userInfo.dropdownAddSkill')} />
            <DropdownItem icon={faCalendarAlt} label={t('userInfo.dropdownCalendar')} />
            <DropdownItem icon={faEyeSlash} label={t('userInfo.dropdownAnonymize')} />
            <div className="h-px bg-white-100 my-1 mx-2" />
            <DropdownItem icon={faTrashAlt} label={t('userInfo.dropdownDeleteUser')} variant="danger" />
          </div>
        </div>
      </div>

      {/* Profile Card Sesuaikan dengan image_3452b7.png */}
      <div className="bg-white-00 rounded-4xl p-8 border border-white-100 shadow-sm flex flex-col md:flex-row gap-8">
        <div className="flex items-center gap-6 border-r border-white-100 pr-12 shrink-0">
          <div className="relative">
            <img src={getLocalAvatar(currentUser.name)} className="w-24 h-24 rounded-full border-4 border-white-50 shadow-md" alt={currentUser.name} />
            <div className={cn("absolute bottom-1 right-1 w-5 h-5 border-4 border-white-00 rounded-full", currentUser.status === 'Aktif' ? "bg-success-500" : "bg-error-500")}></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-black-900">{currentUser.name}</h2>
              <Badge 
                text={currentUser.status === 'Aktif' ? t('userInfo.online') : t('userInfo.offline')} 
                variant={currentUser.status === 'Aktif' ? 'success' : 'neutral'}
                appearance="soft"
                className="px-2 py-0.5 text-[10px]" 
              />
            </div>
            <p className="text-white-400 font-semibold uppercase tracking-wider text-xs">{currentUser.role}</p>
          </div>
        </div>

        {/* Info Grid 2 Kolom sesuai image_3452b7.png */}
        <div className="grid grid-cols-1 md:grid-cols-2 flex-1 gap-x-12 gap-y-4 text-[13px]">
          <div>
            <p className="text-white-400 font-medium mb-0.5">{t('userInfo.codeLbl')}</p>
            <p className="font-bold text-black-900 uppercase">{currentUser.nim_nip}</p>
          </div>
          <div>
            <p className="text-white-400 font-medium mb-0.5">{t('userInfo.phoneLbl')}</p>
            <p className="font-bold text-black-900">{currentUser.phoneNumber}</p>
          </div>
          <div>
            <p className="text-white-400 font-medium mb-0.5">{t('userInfo.emailLbl')}</p>
            <p className="font-bold text-black-900">{currentUser.email}</p>
          </div>
          <div>
            <p className="text-white-400 font-medium mb-0.5">{t('userInfo.firstLoginLbl')}</p>
            <p className="font-bold text-black-900">{currentUser.registrationDate}</p>
          </div>
          <div>
            <p className="text-white-400 font-medium mb-0.5">{t('userInfo.lastLoginLbl')}</p>
            <p className="font-bold text-black-900">{currentUser.lastLogin}</p>
          </div>
          <div>
            <p className="text-white-400 font-medium mb-0.5">{t('userInfo.lastLoginCourseLbl')}</p>
            <p className="font-bold text-black-900">{currentUser.lastLoginCourse}</p>
          </div>
        </div>
      </div>

      {/* Konten Berdasarkan View */}
      {view === 'info' ? (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="bg-white-00 rounded-4xl p-4 border border-white-100 shadow-sm overflow-hidden">
            <div className="flex items-center gap-4 py-4 px-4 border-b border-white-50 mb-2">
              <span className="text-sm font-bold text-black-900 shrink-0 uppercase tracking-widest">{t('userInfo.sessionList')}</span>
              <div className="h-px w-full bg-white-50" />
            </div>
            <Table data={USER_SESSION_DATA} columns={infoColumns} className="border-none shadow-none" />
          </div>

          <div className="bg-white-00 rounded-4xl p-4 border border-white-100 shadow-sm overflow-hidden">
            <div className="flex items-center gap-4 py-4 px-4 border-b border-white-50 mb-2">
              <span className="text-sm font-bold text-black-900 shrink-0 uppercase tracking-widest">{t('userInfo.courseList')}</span>
              <div className="h-px w-full bg-white-50" />
            </div>
            <Table data={USER_COURSE_DATA} columns={infoColumns} className="border-none shadow-none" />
          </div>
        </div>
      ) : (
        <div className="bg-white-00 rounded-4xl border border-white-100 shadow-sm overflow-hidden animate-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center justify-between p-6 border-b border-white-50">
            <h3 className="font-bold text-black-900">{t('userInfo.courseReportTitle')}</h3>
            
            <div className="relative group">
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-white-300 hover:bg-gray-50 transition-colors">
                <FontAwesomeIcon icon={faEllipsisV} size="sm" />
              </button>
              <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute right-0 top-full mt-1 z-50 w-56 bg-white-00 rounded-xl shadow-2xl border border-white-100 p-2 transition-all">
                <DropdownItem icon={faFileCsv} label={t('userInfo.exportCsv')} />
                <DropdownItem icon={faFileExcel} label={t('userInfo.exportXls')} />
              </div>
            </div>
          </div>
          
          <div className="p-4">
            <Table data={USER_REPORTING_DATA} columns={reportingColumns} className="border-none shadow-none" />
            <div className="grid grid-cols-7 border-t border-white-100 py-6 px-6 bg-white-50/20 font-extrabold text-sm text-black-900">
                <div>{t('userInfo.total')}</div>
               <div>02:35:28</div>
               <div className="text-success-600">50%</div>
               <div className="text-primary-600">42%</div>
               <div className="text-error-600">0/0 (0%)</div>
               <div className="text-white-400">1/1 (100%)</div>
               <div></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}