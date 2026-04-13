import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye } from '@fortawesome/free-solid-svg-icons';

import Table, { type TableColumn } from '@/components/shared/Table'; 
import Button from '@/components/shared/Buttons';
import PageHeader from '@/components/shared/PageHeader'; 
import Badge from '@/components/shared/Badge';
import { useTranslation } from 'react-i18next';

import { TEST_HISTORY, type TestHistory } from '@/data/view_exam.data';
import { useNavigate } from "@tanstack/react-router";

export default function ViewExamPage() {
    const navigate = useNavigate();
    const { t } = useTranslation();
  
  const columns: TableColumn<TestHistory>[] = [
    {
      key: 'attempt',
      header: <div className="text-center">{t('viewExam.colAttempt')}</div>,
      render: (row) => <div className="text-center">{row.attempt}</div>,
    },
    {
      key: 'date',
      header: t('viewExam.colStartDate'),
      render: (row) => <div className="font-medium text-black-800">{row.date}</div>,
    },
    {
      key: 'ip',
      header: <div className="text-center">{t('viewExam.colIp')}</div>,
      render: (row) => <div className="text-center">{row.ip}</div>,
    },
    {
      key: 'score',
      header: <div className="text-center">{t('viewExam.colScore')}</div>,
      render: (row) => <div className="text-center">{row.score}</div>,
    },
    {
      key: 'detail',
      header: <div className="text-center">{t('viewExam.colDetail')}</div>,
      render: (row) => (
        <div className="flex items-center justify-center gap-3">
          
          <Button 
            variant="primary" 
            appearance="soft" 
            className="!p-0 w-8 h-8 rounded-lg flex items-center justify-center shrink-0" 
            title={t('viewExam.viewDetail')}
            onClick={() => navigate({ to: '/my-exams/result' })}
          >
            <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
          </Button>
          
          <Badge 
            variant="primary"
            appearance="soft"
            size="sm"
            text={row.status}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      
      <PageHeader
        title={t('viewExam.title')}
        description={t('viewExam.description')}
      />

      <div className="bg-white-00 border border-white-100 rounded-2xl p-8 shadow-sm">
        
        <div className="flex justify-center mb-8">
          <Button 
            variant="primary" 
            appearance="solid" 
            className="!bg-success-500 hover:!bg-success-600 !text-white-00 px-8 py-2.5 shadow-sm transform hover:scale-105 active:scale-95"
            onClick={() => navigate({ to: '/my-exams/take-test' })}
          >
            {t('viewExam.startTest')}
          </Button>
        </div>

        <Table 
          data={TEST_HISTORY} 
          columns={columns} 
          emptyMessage={t('viewExam.emptyMessage')}
        />

      </div>
    </div>
  );
}