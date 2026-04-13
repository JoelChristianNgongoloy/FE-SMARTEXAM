import { useMemo, useState } from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faArrowsRotate, faPencil, faTrash, faListCheck, faFilePen } from "@fortawesome/free-solid-svg-icons";
import PageHeader from '@/components/shared/PageHeader';
import SelectField from '@/components/shared/SelectField';
import TextInput from '@/components/shared/TextInput';
import Buttons from '@/components/shared/Buttons';
import type { TableColumn } from '@/components/shared/Table';
import { questionBankData } from '@/data/banksoal.data';
import Table from '@/components/shared/Table';

interface BankSoal {
  id: number;
  soal: string;
  tipe: string;
  kategori: string;
  kesulitan: string;
}

export default function QuestionBankPage() {
  const { t } = useTranslation();
  const [isEmpty] = useState(false);
  const [sortField, setSortField] = useState<string>("id");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  
  const user = useAuthStore((s) => s.user);

  const columns: TableColumn<BankSoal>[] = [
    {
      key: 'soal',
      header: 'Soal',
      render: (item) => <span>{item.soal}</span>,
    },
    {
      key: 'tipe',
      header: 'Tipe',
      render: (item) => {
        const tipeSoal = item.tipe.toLowerCase();
        if (tipeSoal === 'esai') {
          return <span><FontAwesomeIcon icon={faFilePen} /></span>;
        } else if (tipeSoal === 'pilihan ganda') {
          return <span><FontAwesomeIcon icon={faListCheck} /></span>;
        } else {
          return <span>{item.tipe}</span>;
        }
      },
    },
    {
      key: 'kategori',
      header: 'Kategori',
      render: (item) => <span>{item.kategori}</span>,
    },
    {
      key: 'kesulitan',
      header: 'Kesulitan',
      render: (item) => <span>{item.kesulitan}</span>,

    },
    {
      key: 'aksi',
      header: 'Aksi',
      render: () => (
        <div className="flex gap-2 justify-center">
          <Buttons variant={"primary"}>
            <span className="text-xs"><FontAwesomeIcon icon={faPencil} /></span>
          </Buttons>
          <Buttons variant={"danger"}>
            <span className="text-xs"><FontAwesomeIcon icon={faTrash} /></span>
          </Buttons>
        </div>
      )

    }
  ]

  const dataBankSoal = useMemo(() => {
    if (isEmpty) return [];

    const dataCopy = [...questionBankData];

    dataCopy.sort((a, b) => {
      let aValue: any = '';
      let bValue: any = '';

      switch (sortField) {
        case 'id':
          aValue = typeof a.id === 'string' ? Number.parseInt(a.id) : a.id;
          bValue = typeof b.id === 'string' ? Number.parseInt(b.id) : b.id;
          break;
        case 'soal':
          aValue = a.soal.toLowerCase();
          bValue = b.soal.toLowerCase();
          break;
        case 'tipe':
          aValue = a.tipe.toLowerCase();
          bValue = b.tipe.toLowerCase();
          break;
        case 'kategori':
          aValue = a.kategori.toLowerCase();
          bValue = b.kategori.toLowerCase();
          break;
        case 'kesulitan':
          aValue = a.kesulitan.toLowerCase();
          bValue = b.kesulitan.toLowerCase();
          break;
        default:
          break;
      }

      if (aValue < bValue) return sortDir === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDir === 'asc' ? 1 : -1;

      return 0;
    });
    return dataCopy;
  }, [isEmpty, sortField, sortDir]);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('questionBank.title')}
        description={t('questionBank.description', { name: user?.name })}
        actions={
          <Buttons variant={"primary"} leftIcon={<span className="text-xs"><FontAwesomeIcon icon={faPlus} /></span>}>
            {t('questionBank.addQuestion')}
          </Buttons>
        }
      />
      <div className="rounded-2xl border border-white-100 bg-white p-8 shadow-sm">
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
          <div className="grid grid-cols-3 gap-4">
        
            <SelectField label={t('questionBank.selectSession')} placeholder={t('questionBank.selectSession')} options={[{ value: '1', label: 'Sesi 1' }, { value: '2', label: 'Sesi 2' }]} onChange={() => {}} />

            <SelectField label={t('questionBank.subject')} placeholder={t('questionBank.subjectPlaceholder')} options={[{ value: 'matematika', label: 'Matematika' }, { value: 'fisika', label: 'Fisika' }, { value: 'kimia', label: 'Kimia' }, { value: 'logika', label: 'Logika' }, { value: 'teologi', label: 'Teologi' }]} onChange={() => {}} />
            
            <SelectField label={t('questionBank.categoryLabel')} placeholder={t('questionBank.categoryPlaceholder')} options={[{ value: '1', label: 'Kategori 1' }, { value: '2', label: 'Kategori 2' }]} onChange={() => {}} />
            
            <SelectField label={t('questionBank.testLabel')} placeholder={t('questionBank.testPlaceholder')} options={[{ value: '1', label: 'Seluruh Latihan' }, { value: '2', label: 'Tes' }, { value: '3', label: 'Tes' }]} onChange={() => {}} />

            <SelectField label={t('questionBank.difficulty')} placeholder={t('questionBank.difficultyPlaceholder')} options={[{ value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }]} onChange={() => {}} />

            <SelectField label={t('questionBank.answerType')} placeholder={t('questionBank.answerTypePlaceholder')} options={[{ value: '1', label: 'Esai' }, { value: '2', label: 'Pilihan Ganda' }]} onChange={() => {}} />
            
            <TextInput label={t('questionBank.questionId')} placeholder={t('questionBank.questionIdPlaceholder')} />

            <TextInput label={t('questionBank.questionDesc')} placeholder={t('questionBank.questionDescPlaceholder')} />

          </div>

          <div className="flex justify-end mt-4 gap-2">
            <Buttons variant={"neutral"} leftIcon={<span className="text-sm"><FontAwesomeIcon icon={faArrowsRotate} /></span>}>
              {t('common.reset')}
            </Buttons>
            <Buttons variant={"primary"}>
              {t('common.filter')}
            </Buttons>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <Table<BankSoal>
            columns={columns}
            data={dataBankSoal}
            sortField={sortField}
            sortDirection={sortDir}
            onSortChange={(field, direction) => {
              setSortField(field);
              setSortDir(direction);
            }}
          />
        </div>

      </div>
    </div>
  );
}
