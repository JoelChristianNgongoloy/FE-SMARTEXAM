import { cn } from '@/lib/utils';
import { useNavigate } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faXmark, faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import Button from '@/components/shared/Buttons';
import Badge from '@/components/shared/Badge';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

import { RESULT_DATA } from '@/data/result_exam.data';

export default function ResultExamPage() {
  const navigate = useNavigate();
  const data = RESULT_DATA;
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      
      <div className="bg-white-00 border border-white-100 rounded-2xl p-8 shadow-sm">
        
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-black-900">{data.examTitle}{t('resultExam.resultSuffix')}</h1>
          
          <Badge 
            variant="success" 
            appearance="solid" 
            text={data.status} 
            className="!px-5 !py-1.5 !text-sm tracking-wide" 
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-8 border-b border-white-100 gap-8">
          
          <div className="flex items-center gap-5">
            <img src={data.student.avatar} alt="Avatar" className="w-20 h-20 rounded-full border border-white-200 shadow-sm" />
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-black-900 leading-none">{data.student.name}</h2>
              
              <Badge 
                variant="success" 
                appearance="soft" 
                text={t('resultExam.savedAnswers', { count: data.student.savedAnswers })} 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm flex-1 max-w-md mx-auto md:ml-8">
            <div className="flex flex-col gap-0.5">
              <span className="text-black-600 font-medium">{t('resultExam.username')}</span>
              <span className="font-bold text-black-900">{data.student.username}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-black-600 font-medium">{t('resultExam.ip')}</span>
              <span className="font-bold text-black-900">{data.student.ip}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-black-600 font-medium">{t('resultExam.duration')}</span>
              <span className="font-bold text-black-900">{data.student.duration}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-black-600 font-medium">{t('resultExam.startDate')}</span>
              <span className="font-bold text-black-900">{data.student.startTime}</span>
            </div>
          </div>

          <div className="bg-white-00 shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-white-100 rounded-3xl p-5 text-center min-w-[150px] shrink-0">
            <p className="text-sm text-black-600 font-medium mb-1">{t('resultExam.totalScore')}</p>
            <p className="text-4xl font-bold text-black-900 leading-none tracking-tight">
              {data.totalScore}<span className="text-[22px] text-white-400 font-bold tracking-normal">/{data.maxScore}</span>
            </p>
          </div>

        </div>

        <div className="flex flex-col gap-10 pt-8">
          {data.questions.map((q) => {
            const isCorrect = q.userAnswer === q.correctAnswer;

            return (
              <div key={q.id} className="flex flex-col gap-4">
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h3 className="text-base font-bold text-black-900">
                      {q.id}. {q.text}
                    </h3>
                    
                    {q.category && (
                      <Badge 
                        variant="neutral" 
                        appearance="soft" 
                        size="sm" 
                        text={q.category} 
                      />
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3">
                    
                    <Badge 
                      variant={isCorrect ? "success" : "danger"} 
                      appearance="solid" 
                      text={isCorrect ? t('resultExam.correct') : t('resultExam.incorrect')} 
                    />

                    <span className="text-sm font-semibold text-black-600">
                      {t('resultExam.score', { score: q.score, max: q.maxScore })}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {q.options.map((opt) => {
                    const isUserAnswer = q.userAnswer === opt.id;
                    const isCorrectAnswer = q.correctAnswer === opt.id;

                    let containerClass = "bg-white-00 border-white-200 text-black-700";
                    let circleClass = "border-white-200 text-black-500";
                    let iconOrLetter: React.ReactNode = opt.id;
                    let rightBadge = null;

                    if (isUserAnswer && isCorrectAnswer) {
                      containerClass = "bg-success-50 border-success-500 text-success-700";
                      circleClass = "bg-success-500 text-white-00 border-success-500";
                      iconOrLetter = <FontAwesomeIcon icon={faCheck} className="w-3.5 h-3.5" />;
                    } 
                    else if (isUserAnswer && !isCorrectAnswer) {
                      containerClass = "bg-red-100 border-red-500 text-red-700";
                      circleClass = "bg-red-500 text-white-00 border-red-500";
                      iconOrLetter = <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />;
                      rightBadge = t('resultExam.yourAnswer');
                    } 
                    else if (!isUserAnswer && isCorrectAnswer) {
                      containerClass = "bg-white-00 border-success-500 text-black-700 shadow-sm"; 
                      circleClass = "bg-success-500 text-white-00 border-success-500";
                      iconOrLetter = <FontAwesomeIcon icon={faCheck} className="w-3.5 h-3.5" />;
                      rightBadge = t('resultExam.correctAnswer');
                    }

                    return (
                      <div
                        key={opt.id}
                        className={cn(
                          "flex items-center justify-between w-full text-left px-5 py-3 rounded-full border transition-all",
                          containerClass
                        )}
                      >
                        <div className="flex items-center">
                          <span 
                            className={cn(
                              "w-8 h-8 shrink-0 rounded-full border flex items-center justify-center mr-4 text-sm font-bold",
                              circleClass
                            )}
                          >
                            {iconOrLetter}
                          </span>
                          <span className="text-sm font-medium">{opt.text}</span>
                        </div>
                        
                        {rightBadge && (
                          <span className={cn(
                            "text-[11px] font-bold px-2 py-0.5 rounded opacity-90",
                            isUserAnswer ? "text-red-700" : "text-black-500"
                          )}>
                            {rightBadge}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
                
              </div>
            );
          })}
        </div>

        <div className="flex justify-between items-center mt-14 pt-8 border-t border-white-100">
          
          <Button 
            variant="primary" 
            appearance="soft"
            leftIcon={<FontAwesomeIcon icon={faPenToSquare} />}
            className="!px-5 !py-2.5 rounded-full"
            onClick={() => toast.info(t('resultExam.toastRetry'))}
          >
            {t('resultExam.tryAgain')}
          </Button>

          <Button 
            variant="primary" 
            appearance="solid" 
            className="px-8 py-2.5 shadow-sm transform hover:scale-105 active:scale-95"
            onClick={() => navigate({ 
              to: '/my-exams/available/$examId/$testId', 
              params: { examId: '1', 
              testId: 'aptitude' } 
            })} 
          >
            {t('resultExam.backToHome')}
          </Button>

        </div>

      </div>
    </div>
  );
}