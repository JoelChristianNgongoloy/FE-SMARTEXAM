import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye } from '@fortawesome/free-solid-svg-icons';

import Table, { type TableColumn } from '@/components/shared/Table'; 
import Button from '@/components/shared/Buttons';
import PageHeader from '@/components/shared/PageHeader'; 
import Badge from '@/components/shared/Badge'; 

import { TEST_HISTORY, type TestHistory } from '@/data/view_exam.data';
import { useNavigate } from "@tanstack/react-router";

export default function ViewExamPage() {
    const navigate = useNavigate();
  
  const columns: TableColumn<TestHistory>[] = [
    {
      key: 'attempt',
      header: <div className="text-center">Percobaan</div>,
      render: (row) => <div className="text-center">{row.attempt}</div>,
    },
    {
      key: 'date',
      header: 'Tanggal Mulai',
      render: (row) => <div className="font-medium text-black-800">{row.date}</div>,
    },
    {
      key: 'ip',
      header: <div className="text-center">IP</div>,
      render: (row) => <div className="text-center">{row.ip}</div>,
    },
    {
      key: 'score',
      header: <div className="text-center">Nilai</div>,
      render: (row) => <div className="text-center">{row.score}</div>,
    },
    {
      key: 'detail',
      header: <div className="text-center">Detail</div>,
      render: (row) => (
        <div className="flex items-center justify-center gap-3">
          
          <Button 
            variant="primary" 
            appearance="transparent" 
            className="!px-0 !py-0 w-8 h-8 rounded-full flex items-center justify-center" 
            title="Lihat Detail"
            onClick={() => navigate({ to: '/my-exams/result' })}
          >
            <FontAwesomeIcon icon={faEye} className="w-4 h-4" />
          </Button>
          
          <Badge 
            background="bg-primary-50"
            textColor="text-primary-600"
            border="border-primary-200"
            text={row.status}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      
      <PageHeader
        title="Aptitude Test"
        description="Tes ini berguna untuk menjamin kualitas dari seorang kandidat apabila dikerjakan dengan penuh kesungguhan."
      />

      <div className="bg-white-00 border border-white-100 rounded-2xl p-8 shadow-sm">
        
        <div className="flex justify-center mb-8">
          <Button 
            variant="primary" 
            appearance="solid" 
            className="!bg-success-500 hover:!bg-success-600 !text-white-00 px-8 py-2.5 shadow-sm transform hover:scale-105 active:scale-95"
            onClick={() => navigate({ to: '/my-exams/take-test' })}
          >
            Mulai Tes
          </Button>
        </div>

        <Table 
          data={TEST_HISTORY} 
          columns={columns} 
          emptyMessage="Belum ada riwayat tes."
        />

      </div>
    </div>
  );
}