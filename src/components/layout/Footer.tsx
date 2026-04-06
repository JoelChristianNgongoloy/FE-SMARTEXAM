export default function Footer() {
  const currentYear = new Date().getFullYear();
  const companyName = 'PT. Padepokan Tujuh Sembilan';

  return (
    <footer className="w-full bg-white-00 border-t border-white-100 font-sans h-14">
      <div className="flex items-center justify-between h-full px-6">
        {/* Left: logo + copyright */}
        <div className="flex items-center gap-3">
          <img src="/smart_exam.svg" alt="SmartExam" className="h-6 w-auto" />
          <span className="text-xs text-white-400">
            © {currentYear} {companyName} | All rights reserved.
          </span>
        </div>

        {/* Right: links */}
        <div className="flex items-center space-x-5">
          <a href="#" className="text-xs text-primary-500 hover:underline transition-all">How it works</a>
          <a href="#" className="text-xs text-primary-500 hover:underline transition-all">Help Center</a>
          <a href="#" className="text-xs text-primary-500 hover:underline transition-all">Contact Us</a>
        </div>
      </div>
    </footer>
  );
}