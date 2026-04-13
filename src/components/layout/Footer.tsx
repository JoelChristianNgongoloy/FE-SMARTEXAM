import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();
  const companyName = 'PT. Padepokan Tujuh Sembilan';

  return (
    <footer className="w-full bg-white-00 border-t border-white-100 font-sans h-14">
      <div className="flex items-center justify-between h-full px-6">
        {/* Left: logo + copyright */}
        <div className="flex items-center gap-3">
          <img src="/smart_exam.svg" alt="SmartExam" className="h-6 w-auto" />
          <span className="text-xs text-white-400">
            {t('app.copyright', { year: currentYear, company: companyName })}
          </span>
        </div>

        {/* Right: links */}
        <div className="flex items-center space-x-5">
          <span className="text-xs text-white-400">{t('footer.howItWorks')}</span>
          <span className="text-xs text-white-400">{t('footer.helpCenter')}</span>
          <span className="text-xs text-white-400">{t('footer.contactUs')}</span>
        </div>
      </div>
    </footer>
  );
}