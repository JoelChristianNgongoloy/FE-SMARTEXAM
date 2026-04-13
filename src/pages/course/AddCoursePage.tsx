import PageHeader from "@/components/shared/PageHeader";
import TextInput from "@/components/shared/TextInput";
import SelectField from "@/components/shared/SelectField";
import Badge from "@/components/shared/Badge";
import RadioButton from "@/components/shared/RadioButton";
import Button from "@/components/shared/Buttons";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from 'react-i18next';


export default function AddCoursePage() {
  const [langganan, setLangganan] = useState("guru");
  const { t } = useTranslation();

  return (
    <div className="space-y-6 pb-10">
      <div className="w-full flex">
        <PageHeader title={t('addCourse.title')} />
      </div>

      <div className="w-full border border-white-100 h-auto bg-white-00 p-8 shadow-sm rounded-2xl space-y-6">
        
        {/* Judul & Kode */}
        <div className="space-y-6">
          <TextInput
            label={t('addCourse.fieldTitle')}
            placeholder={t('addCourse.titlePlaceholder')}
            required
            variant="neutral"
            appearance="outline"
          />
          
          <TextInput
            label={t('addCourse.fieldCode')}
            placeholder={t('addCourse.codePlaceholder')}
            helperText={t('addCourse.codeHelper')}
            variant="neutral"
            appearance="outline"
          />
        </div>

        {/* Kategori */}
        <SelectField
          label={t('addCourse.category')}
          placeholder={t('addCourse.categoryPlaceholder')}
          options={[]}
          onChange={() => {}}
          className="max-w-full"
        />

        {/* Guru (Multi-select style with Badges) */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-black-900 ml-1.5">{t('addCourse.teacher')}</label>
          <div className="w-full min-h-[45px] p-2 border border-white-200 rounded-[32px] flex flex-wrap gap-2 items-center bg-white-00">
            <Badge variant="neutral" appearance="soft" size="md" className="py-1.5 px-4 border border-black-900 text-black-900">
              John Doe <FontAwesomeIcon icon={faTimes} className="ml-2 cursor-pointer text-[10px]" />
            </Badge>
            <Badge variant="neutral" appearance="soft" size="md" className="py-1.5 px-4 border border-black-900 text-black-900">
              John Doe X <FontAwesomeIcon icon={faTimes} className="ml-2 cursor-pointer text-[10px]" />
            </Badge>
          </div>
        </div>

        {/* Departemen & URL */}
        <div className="grid grid-cols-1 gap-6">
          <TextInput
            label={t('addCourse.department')}
            placeholder={t('addCourse.departmentPlaceholder')}
            variant="neutral"
          />
          <TextInput
            label={t('addCourse.departmentUrl')}
            placeholder={t('addCourse.departmentUrlPlaceholder')}
            variant="neutral"
          />
        </div>

        {/* Bahasa & Templat */}
        <div className="space-y-6">
          <SelectField
            label={t('addCourse.language')}
            placeholder={t('addCourse.languagePlaceholder')}
            options={[]}
            onChange={() => {}}
            className="max-w-full"
          />
          <SelectField
            label={t('addCourse.courseTemplate')}
            placeholder={t('addCourse.courseTemplatePlaceholder')}
            options={[]}
            onChange={() => {}}
            className="max-w-full"
            hintText={t('addCourse.courseTemplateHint')}
          />
          {/* Checkbox style (Isi dengan konten demo) */}
          <div className="flex items-center gap-2 px-1.5 text-sm text-black-900">
            <input type="checkbox" className="w-4 h-4 rounded border-white-300" />
            <span>{t('addCourse.fillDemoContent')}</span>
          </div>
        </div>

        {/* Akses Mata Kuliah */}
        <SelectField
          label={t('addCourse.courseAccess')}
          placeholder={t('addCourse.courseAccessPlaceholder')}
          options={[]}
          onChange={() => {}}
          className="max-w-full"
        />

        {/* Langganan (Radio Button Row) */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-black-900 ml-1.5">{t('addCourse.subscription')}</label>
          <div className="flex items-center gap-8 px-1.5">
            <RadioButton 
              label={t('addCourse.subscriptionAllowed')} 
              name="langganan" 
              checked={langganan === 'diizinkan'} 
              onChange={() => setLangganan('diizinkan')}
            />
            <RadioButton 
              label={t('addCourse.subscriptionTeacherOnly')} 
              name="langganan" 
              checked={langganan === 'guru'} 
              onChange={() => setLangganan('guru')}
            />
          </div>
        </div>

        {/* Berhenti Berlangganan */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-black-900 ml-1.5">{t('addCourse.unsubscribe')}</label>
          <div className="flex flex-col gap-3 px-1.5">
            <RadioButton 
              label={t('addCourse.unsubscribeAllowed')} 
              name="berhenti" 
            />
            <RadioButton 
              label={t('addCourse.unsubscribeNotAllowed')} 
              name="berhenti" 
              defaultChecked 
            />
          </div>
        </div>

        {/* Ruang Penyimpanan */}
        <div className="relative">
          <TextInput
            label={t('addCourse.storage')}
            placeholder={t('addCourse.storagePlaceholder')}
            variant="neutral"
            className="pr-12"
          />
          <div className="absolute right-0 top-[34px] h-[45px] w-12 flex items-center justify-center border-l border-white-200 text-sm font-semibold text-white-400">
            {t('addCourse.storageUnit')}
          </div>
        </div>

        {/* Mata Kuliah Khusus */}
        <div className="space-y-2">
           <label className="text-sm font-semibold text-black-900 ml-1.5">{t('addCourse.specialCourse')}</label>
           <div className="flex items-center gap-2 px-1.5 text-sm">
             <input type="checkbox" className="w-4 h-4 rounded" />
             <span>{t('addCourse.yes')}</span>
           </div>
        </div>

        {/* Tags */}
        <TextInput
          label={t('addCourse.tags')}
          placeholder={t('addCourse.tagsPlaceholder')}
          variant="neutral"
        />

        {/* URL Video */}
        <TextInput
          label={t('addCourse.videoUrl')}
          placeholder={t('addCourse.videoUrlPlaceholder')}
          variant="neutral"
        />

        {/* Submit Button */}
        <div className="pt-4">
          <Button variant="primary" appearance="solid" className="px-10">
            {t('addCourse.createCourse')}
          </Button>
        </div>
      </div>
    </div>
  );
}