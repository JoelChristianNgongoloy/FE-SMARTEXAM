interface FooterProps {
  isRegistered?: boolean;
}

const LogoPlaceholder = ({ className = "" }: { className?: string }) => (
  <div className={`w-32 h-8 bg-white-200 bg-opacity-50 rounded shrink-0 ${className}`} style={{
    backgroundImage: 'repeating-linear-gradient(45deg, var(--color-white-200) 25%, transparent 25%, transparent 75%, var(--color-white-200) 75%, var(--color-white-200)), repeating-linear-gradient(45deg, var(--color-white-200) 25%, transparent 25%, transparent 75%, var(--color-white-200) 75%, var(--color-white-200))',
    backgroundPosition: '0 0, 10px 10px',
    backgroundSize: '20px 20px'
  }}></div>
);

export default function Footer({ isRegistered = false }: FooterProps) {
  const currentYear = 2025;
  const companyName = "PT. Padepokan Tujuh Sembilan";

  if (isRegistered) {
    return (
      <footer className="w-full bg-white-00 border-t border-white-100 py-6 font-sans mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <LogoPlaceholder />
            <span className="text-sm text-white-500 md:ml-2">
              © {currentYear} {companyName} | All rights reserved.
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <a href="#" className="text-sm text-primary-500 hover:underline transition-all">How it works</a>
            <a href="#" className="text-sm text-primary-500 hover:underline transition-all">Help Center</a>
            <a href="#" className="text-sm text-primary-500 hover:underline transition-all">Contact Us</a>
          </div>

        </div>
      </footer>
    );
  }

  return (
    <footer className="w-full bg-white-00 border-t border-white-100 pt-16 pb-8 font-sans mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          
          <div className="md:col-span-4 lg:col-span-5">
            <LogoPlaceholder className="mb-6" />
            <p className="text-sm text-white-500 max-w-xs leading-relaxed">
              Description
            </p>
          </div>
          
          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            
            {/* Fitur Utama */}
            <div>
              <h3 className="text-sm font-bold text-black-800 mb-5">Features</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">Upload Image</a></li>
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">Live Camera</a></li>
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">Batch Processing</a></li>
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">Advanced Editor</a></li>
              </ul>
            </div>

            {/* Support & Resources */}
            <div>
              <h3 className="text-sm font-bold text-black-800 mb-5">Support & Resources</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">How it works</a></li>
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">Help Center</a></li>
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">API Documentation</a></li>
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Company & Legal */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-sm font-bold text-black-800 mb-5">Company & Legal</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-sm text-white-500 hover:text-primary-500 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>

          </div>
        </div>

        <hr className="my-10 border-white-200" />

        <div className="text-center text-sm text-white-400">
          © {currentYear} {companyName} | All rights reserved.
        </div>

      </div>
    </footer>
  );
}