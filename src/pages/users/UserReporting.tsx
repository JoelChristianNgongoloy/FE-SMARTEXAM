
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faArrowLeft, 
  faEllipsisV, 
  faFileAlt, 
  faFileCsv, 
  faChevronDown, 
  faEye
} from '@fortawesome/free-solid-svg-icons';
import Table, { type TableColumn } from '@/components/shared/Table';
import Badge from '@/components/shared/Badge';
import { useTranslation } from 'react-i18next';

interface UserInformationProps {
  userId: string;
  onBack: () => void;
}

interface CourseItem {
  id: number;
  name: string;
  time: string;
  progress: string;
  score: string;
  absent: string;
  evaluation: string;
}

// FIX: Pindahkan komponen ke luar agar tidak dibuat ulang setiap render
const CustomHeader = ({ title }: { title: string }) => (
  <div className="text-[#3b82f6] font-semibold text-sm">
    {title}
  </div>
);

// Data Mock
const courseData: CourseItem[] = [
  { id: 1, name: 'Unit Testing', time: '01:50:16', progress: '0%', score: '0%', absent: '0/0 (0%)', evaluation: '0/0 (0%)' },
  { id: 2, name: 'Unit Testing', time: '01:50:16', progress: '0%', score: '0%', absent: '0/0 (0%)', evaluation: '0/0 (0%)' },
  { id: 3, name: 'Unit Testing', time: '01:50:16', progress: '0%', score: '0%', absent: '0/0 (0%)', evaluation: '0/0 (0%)' },
  { id: 4, name: 'Unit Testing', time: '01:50:16', progress: '0%', score: '0%', absent: '0/0 (0%)', evaluation: '0/0 (0%)' },
  { id: 5, name: 'Unit Testing', time: '01:50:16', progress: '0%', score: '0%', absent: '0/0 (0%)', evaluation: '0/0 (0%)' },
  { id: 6, name: 'Unit Testing', time: '01:50:16', progress: '0%', score: '0%', absent: '0/0 (0%)', evaluation: '0/0 (0%)' },
  { id: 7, name: 'Unit Testing', time: '01:50:16', progress: '0%', score: '0%', absent: '0/0 (0%)', evaluation: '0/0 (0%)' },
];

export default function UserInformation({ userId, onBack }: UserInformationProps) {
  const { t } = useTranslation();
  
  // FIX: Ganti 'any' dengan tipe data CourseItem
  const columns: TableColumn<CourseItem>[] = [
    { 
      key: 'name', 
      header: <CustomHeader title={t('userReporting.colCourse')} />, 
      render: (i) => <span className="text-gray-600">{i.name}</span> 
    },
    { 
      key: 'time', 
      header: <CustomHeader title={t('userReporting.colTime')} />, 
      render: (i) => <span className="text-gray-600">{i.time}</span> 
    },
    { 
      key: 'progress', 
      header: <CustomHeader title={t('userReporting.colProgress')} />, 
      render: (i) => <span className="text-gray-600">{i.progress}</span> 
    },
    { 
      key: 'score', 
      header: <CustomHeader title={t('userReporting.colScore')} />, 
      render: (i) => <span className="text-gray-600">{i.score}</span> 
    },
    { 
      key: 'absent', 
      header: <CustomHeader title={t('userReporting.colAbsent')} />, 
      render: (i) => <span className="text-gray-600">{i.absent}</span> 
    },
    { 
      key: 'evaluation', 
      header: <CustomHeader title={t('userReporting.colEvaluation')} />, 
      render: (i) => <span className="text-gray-600">{i.evaluation}</span> 
    },
    {
      key: 'aksi',
      header: <CustomHeader title={t('userReporting.colAction')} />,
      render: () => (
        <div className="flex justify-center">
          <button className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e0f2fe] text-[#0ea5e9] hover:bg-sky-200 transition-all">
            <FontAwesomeIcon icon={faEye} size="xs" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 p-6 bg-[#F8FAFC] min-h-screen">
      {/* Header Halaman */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack} 
            className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-gray-400" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('userReporting.title')}</h1>
            {/* FIX: Menggunakan userId agar tidak error unused vars */}
            <p className="text-[10px] text-gray-400">User ID: {userId}</p>
          </div>
        </div>
        
        <div className="relative group">
          <button className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-400">
            <FontAwesomeIcon icon={faEllipsisV} />
          </button>
          <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute right-0 top-full mt-2 z-50 w-12 bg-white rounded-xl shadow-xl border p-2 transition-all">
             <button className="w-full py-2 flex justify-center text-sky-500 hover:bg-sky-50 rounded-lg">
                <FontAwesomeIcon icon={faFileAlt} />
             </button>
             <button className="w-full py-2 flex justify-center text-sky-500 hover:bg-sky-50 rounded-lg">
                <FontAwesomeIcon icon={faFileCsv} />
             </button>
          </div>
        </div>
      </div>

      {/* Profile Header Section */}
      <div className="bg-white rounded-4xl p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row gap-8 items-start">
        <div className="flex items-center gap-6 border-r border-gray-100 pr-12 h-full shrink-0">
          <div className="relative">
            <img src={`https://ui-avatars.com/api/?name=John+Doe&background=random`} className="w-20 h-20 rounded-full border shadow-sm" alt="User" />
            <div className="absolute bottom-1 right-1 w-4 h-4 bg-[#bbf7d0] border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">John Doe <Badge text={t('userReporting.online')} variant="success" appearance="soft" size="sm" className="ml-1" /></h2>
            <p className="text-gray-400 font-medium">Admin</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 flex-1 gap-x-12 gap-y-4 text-xs">
          <div className="flex justify-between md:block text-gray-400">
            <span>{t('userReporting.codeLbl')}</span>
            <p className="font-bold text-gray-900">ADMIN</p>
          </div>
          <div className="flex justify-between md:block text-gray-400">
            <span>{t('userReporting.phoneLbl')}</span>
            <p className="font-bold text-gray-900">100 001 111</p>
          </div>
          <div className="flex justify-between md:block text-gray-400">
            <span>{t('userReporting.emailLbl')}</span>
            <p className="font-bold text-gray-900">johndoe@mail.com</p>
          </div>
          <div className="flex justify-between md:block text-gray-400">
            <span>{t('userReporting.firstLoginLbl')}</span>
            <p className="font-bold text-gray-900">31 Jul 26</p>
          </div>
          <div className="flex justify-between md:block text-gray-400">
            <span>{t('userReporting.lastLoginPlatformLbl')}</span>
            <p className="font-bold text-gray-900">26 Mar 26</p>
          </div>
          <div className="flex justify-between md:block text-gray-400">
            <span>{t('userReporting.lastLoginCourseLbl')}</span>
            <p className="font-bold text-gray-900">25 Mar 26</p>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-6">
          <h3 className="font-bold text-gray-800">{t('userReporting.sectionTitle')}</h3>
          <button className="text-sky-500 text-sm font-semibold flex items-center gap-1">
            {t('userReporting.dropdown')} <FontAwesomeIcon icon={faChevronDown} size="xs" />
          </button>
        </div>

        <div className="px-6 pb-6">
          <Table data={courseData} columns={columns} className="border-none shadow-none" />
          
          <div className="grid grid-cols-7 border-t border-gray-100 py-4 px-6 bg-gray-50/30 font-bold text-sm text-gray-800">
             <div>{t('userReporting.total')}</div>
             <div>01:50:16</div>
             <div className="text-center md:text-left">0%</div>
             <div className="text-center md:text-left">0%</div>
             <div>0/0 (0%)</div>
             <div>0/0 (0%)</div>
             <div></div>
          </div>
        </div>
      </div>
    </div>
  );
}