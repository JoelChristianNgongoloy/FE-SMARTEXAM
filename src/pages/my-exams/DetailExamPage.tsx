import { useParams, useNavigate } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faLaptopCode, 
  faUsers, 
  faBookOpen, 
  faLayerGroup,
  faCode
} from '@fortawesome/free-solid-svg-icons';

import PageHeader from '@/components/shared/PageHeader';
import Badge from '@/components/shared/Badge'; 

// 🔥 HAPUS DUMMY DATA LOKAL, GANTI DENGAN IMPORT INI
// Sesuaikan dengan nama file dan path folder data-mu yang sebenarnya
import { DUMMY_COURSES } from '@/data/available_exams.data'; 

export default function DetailExamPage() {
  const { examId } = useParams({ strict: false }) as { examId: string };
  const navigate = useNavigate();

  // Data ini sekarang otomatis mengambil dari file available_exams.data.ts
  const courseData = DUMMY_COURSES.find(c => c.id === Number(examId));

  if (!courseData) {
    return (
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        <PageHeader title="Mata Kuliah" description="Detail kelas tidak ditemukan." />
        <div className="p-8 text-center bg-white-00 border border-white-100 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold text-black-900 mb-2">Mata Kuliah Tidak Ditemukan</h2>
          <p className="text-white-500">Mata kuliah yang kamu cari mungkin sudah dihapus atau tidak tersedia.</p>
        </div>
      </div>
    );
  }

  const getBadgeProps = (type: string) => {
    switch(type) {
      case 'Pemrograman': return { background: 'bg-success-50', textColor: 'text-success-700', border: 'border-success-200', icon: faCode };
      case 'Projek': return { background: 'bg-primary-50', textColor: 'text-primary-600', border: 'border-primary-200', icon: faLaptopCode };
      default: return { background: 'bg-white-50', textColor: 'text-black-700', border: 'border-white-200', icon: faBookOpen };
    }
  };

  const badgeProps = getBadgeProps(courseData.type);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      <PageHeader
        title="Detail Mata Kuliah"
        description={`Akses materi dan latihan untuk kelas ${courseData.title}.`}
      />

      <div className="bg-white-00 border border-white-100 rounded-2xl p-8 shadow-sm">
        
        <div className="flex flex-col gap-4 mb-10 pb-6 border-b border-white-100">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-black-900">{courseData.title}</h1>
            
            <Badge 
              background={badgeProps.background}
              textColor={badgeProps.textColor}
              border={badgeProps.border}
              text={courseData.type}
              icon={badgeProps.icon}
            />
          </div>
          
          <div className="flex items-center gap-4 text-sm font-medium text-white-500">
            <span>{courseData.instructor}</span>
            <div className="w-[1.5px] h-4 bg-white-200"></div>
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faUsers} className="w-4 h-4" /> {courseData.studentsCount} Mahasiswa
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
          <button className="flex items-center gap-5 p-5 rounded-2xl border border-white-200 bg-white-00 hover:bg-white-50 hover:border-primary-300 hover:shadow-sm transition-all text-left group">
            <div className="w-14 h-14 rounded-xl bg-black-800 text-white-00 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
              <FontAwesomeIcon icon={faBookOpen} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-lg font-bold text-black-900 group-hover:text-primary-600 transition-colors">Materi</span>
              <span className="text-sm text-white-500">Akses semua modul dan referensi pembelajaran di sini.</span>
            </div>
          </button>

          <button
            onClick={() => navigate({ to: `/my-exams/available/${courseData.id}/aptitude` })}
            className="flex items-center gap-5 p-5 rounded-2xl border border-white-200 bg-white-00 hover:bg-white-50 hover:border-primary-300 hover:shadow-sm transition-all text-left group">
            <div className="w-14 h-14 rounded-xl bg-black-800 text-white-00 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
              <FontAwesomeIcon icon={faLayerGroup} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-lg font-bold text-black-900 group-hover:text-primary-600 transition-colors">Latihan</span>
              <span className="text-sm text-white-500">Kerjakan tugas dan ujian untuk menguji pemahamanmu.</span>
            </div>
          </button>
        </div>

      </div>
    </div>
  );
}