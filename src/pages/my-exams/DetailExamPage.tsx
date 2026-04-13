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
import { useTranslation } from 'react-i18next';

import { DUMMY_COURSES } from '@/data/available_exams.data'; 

export default function DetailExamPage() {
  const { examId } = useParams({ strict: false }) as { examId: string };
  const navigate = useNavigate();
  const { t } = useTranslation();

  const courseData = DUMMY_COURSES.find(c => c.id === Number(examId));

  if (!courseData) {
    return (
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        <PageHeader title={t('detailExam.pageTitle')} description={t('detailExam.notFoundDesc')} />
        <div className="p-8 text-center bg-white-00 border border-white-100 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold text-black-900 mb-2">{t('detailExam.notFoundTitle')}</h2>
          <p className="text-white-500">{t('detailExam.notFoundMessage')}</p>
        </div>
      </div>
    );
  }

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

  const badgeProps = getBadgeProps(courseData.type);

  return (
    <div className="space-y-6">
      
      <PageHeader
        title={t('detailExam.title')}
        description={t('detailExam.descriptionTemplate', { title: courseData.title })}
      />

      <div className="bg-white-00 border border-white-100 rounded-2xl p-8 shadow-sm">
        
        <div className="flex flex-col gap-4 mb-10 pb-6 border-b border-white-100">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-black-900">{courseData.title}</h1>
            
            <Badge 
              variant={badgeProps.variant}
              appearance={badgeProps.appearance}
              text={courseData.type}
              icon={badgeProps.icon}
            />
          </div>
          
          <div className="flex items-center gap-4 text-sm font-medium text-white-500">
            <span>{courseData.instructor}</span>
            <div className="w-[1.5px] h-4 bg-white-200"></div>
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faUsers} className="w-4 h-4" /> {t('detailExam.students', { count: courseData.studentsCount })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
          <button className="flex items-center gap-5 p-5 rounded-2xl border border-white-200 bg-white-00 hover:bg-white-50 hover:border-primary-300 hover:shadow-sm transition-all text-left group">
            <div className="w-14 h-14 rounded-xl bg-black-800 text-white-00 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
              <FontAwesomeIcon icon={faBookOpen} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-lg font-bold text-black-900 group-hover:text-primary-600 transition-colors">{t('detailExam.materialTitle')}</span>
              <span className="text-sm text-white-500">{t('detailExam.materialDesc')}</span>
            </div>
          </button>

          <button
            onClick={() => navigate({ 
              to: '/my-exams/available/$examId/$testId',
              params: { 
                examId: courseData.id.toString(), 
                testId: 'aptitude' 
              }
            })}
            className="flex items-center gap-5 p-5 rounded-2xl border border-white-200 bg-white-00 hover:bg-white-50 hover:border-primary-300 hover:shadow-sm transition-all text-left group">
            <div className="w-14 h-14 rounded-xl bg-black-800 text-white-00 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
              <FontAwesomeIcon icon={faLayerGroup} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-lg font-bold text-black-900 group-hover:text-primary-600 transition-colors">{t('detailExam.exerciseTitle')}</span>
              <span className="text-sm text-white-500">{t('detailExam.exerciseDesc')}</span>
            </div>
          </button>
        </div>

      </div>
    </div>
  );
}