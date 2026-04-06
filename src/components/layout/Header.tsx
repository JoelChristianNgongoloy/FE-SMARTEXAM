import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronDown, 
  faChevronUp, 
  faBars, 
  faXmark, 
  faBell, 
  faHouse, 
  faLayerGroup, 
  faRightToBracket 
} from '@fortawesome/free-solid-svg-icons';

// --- TYPE DEFINITIONS ---
interface HeaderProps {
  isRegistered?: boolean;
}

// --- MAIN COMPONENT ---
export default function Header({ isRegistered = false }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(true);

  return (
    <header className="relative w-full bg-white-00 shadow-sm font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
             {/* Placeholder Logo */}
            <div className="w-32 h-8 bg-white-200 bg-opacity-50 rounded" style={{
              backgroundImage: 'repeating-linear-gradient(45deg, var(--color-white-200) 25%, transparent 25%, transparent 75%, var(--color-white-200) 75%, var(--color-white-200)), repeating-linear-gradient(45deg, var(--color-white-200) 25%, transparent 25%, transparent 75%, var(--color-white-200) 75%, var(--color-white-200))',
              backgroundPosition: '0 0, 10px 10px',
              backgroundSize: '20px 20px'
            }}></div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#" className="text-white-500 hover:text-black-900 text-sm font-medium">Navigation 1</a>
            <div className="flex items-center space-x-2 cursor-pointer group">
              <span className="text-white-500 group-hover:text-black-900 text-sm font-medium">Navigation 2</span>
              <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 text-white-400 group-hover:text-black-900 transition-colors" />
            </div>
            {!isRegistered && (
               <a href="#" className="text-white-500 hover:text-black-900 text-sm font-medium">Navigation 1</a>
            )}
          </nav>

          {/* Desktop Actions (Right Side) */}
          <div className="hidden md:flex items-center space-x-6">
            {!isRegistered ? (
              // --- UNREGISTERED STATE ---
              <>
                <div className="flex items-center space-x-2 cursor-pointer text-primary-500">
                  <span className="text-sm font-medium">English</span>
                  <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3" />
                </div>
                <button className="bg-primary-0 text-primary-700 hover:bg-primary-50 transition px-5 py-2 rounded-full text-sm font-semibold">
                  Sign Up
                </button>
                <button className="bg-primary-500 text-white-00 hover:bg-primary-700 transition px-5 py-2 rounded-full text-sm font-semibold flex items-center space-x-2">
                  <span>Log In</span>
                  <FontAwesomeIcon icon={faRightToBracket} className="w-4 h-4" />
                </button>
              </>
            ) : (
              // --- REGISTERED STATE ---
              <>
                {/* Notification Bell */}
                <button className="relative text-white-500 hover:text-black-900 transition-colors">
                  <FontAwesomeIcon icon={faBell} className="w-5 h-5" />
                  <span className="absolute -top-1.5 -right-1.5 flex h-4 w-5 items-center justify-center rounded-full bg-error-500 text-[9px] font-bold text-white-00 border-2 border-white-00">
                    99+
                  </span>
                </button>

                {/* User Profile */}
                <div className="flex items-center space-x-3 cursor-pointer">
                  <div className="w-9 h-9 rounded-full bg-white-200 border border-white-300" style={{
                      backgroundImage: 'repeating-linear-gradient(45deg, var(--color-white-200) 25%, transparent 25%, transparent 75%, var(--color-white-200) 75%, var(--color-white-200)), repeating-linear-gradient(45deg, var(--color-white-200) 25%, transparent 25%, transparent 75%, var(--color-white-200) 75%, var(--color-white-200))',
                      backgroundPosition: '0 0, 5px 5px',
                      backgroundSize: '10px 10px'
                  }}></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-black-800 leading-tight">User Name</span>
                    <div className="flex items-center space-x-1">
                      <span className="w-2 h-2 rounded-full bg-success-500"></span>
                      <span className="text-[10px] text-success-700 font-bold bg-success-50 px-1 rounded-sm">Online</span>
                    </div>
                  </div>
                  <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 text-white-400" />
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white-500 hover:text-black-900 focus:outline-none transition-colors"
            >
              {isMobileMenuOpen ? (
                <FontAwesomeIcon icon={faXmark} className="w-6 h-6" />
              ) : (
                <FontAwesomeIcon icon={faBars} className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE DROPDOWN MENU --- */}
      {isMobileMenuOpen && (
        <div className="absolute top-0 right-0 w-full sm:w-80 h-screen bg-white-00 shadow-2xl z-50 flex flex-col md:hidden">
          {/* Mobile Header */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-white-100">
            <span className="text-xl font-bold text-white-300">Dropdown</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-white-500 hover:text-error-500 transition-colors">
              <FontAwesomeIcon icon={faXmark} className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Content */}
          <div className="flex-1 overflow-y-auto px-4 py-6">
            
            {/* Active Nav Item */}
            <div className="flex items-center space-x-3 bg-primary-0 text-primary-500 px-4 py-3 rounded-lg cursor-pointer mb-2 border-l-4 border-primary-500">
              <FontAwesomeIcon icon={faHouse} className="w-5 h-5" />
              <span className="font-semibold text-sm">Home</span>
            </div>

            {/* Accordion Nav Item */}
            <div className="flex flex-col mb-6">
              <div 
                className="flex items-center justify-between px-4 py-3 text-white-500 cursor-pointer"
                onClick={() => setIsServicesOpen(!isServicesOpen)}
              >
                <div className="flex items-center space-x-3">
                  <FontAwesomeIcon icon={faLayerGroup} className="w-5 h-5 text-white-400" />
                  <span className="font-semibold text-sm text-white-500">Services</span>
                </div>
                {isServicesOpen ? (
                  <FontAwesomeIcon icon={faChevronUp} className="w-3 h-3" />
                ) : (
                  <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3" />
                )}
              </div>
              
              {/* Sub-items list */}
              {isServicesOpen && (
                <div className="ml-10 border-l-2 border-white-200 pl-4 py-2 flex flex-col space-y-4">
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <span key={item} className="text-sm text-white-400 hover:text-black-700 cursor-pointer transition-colors">Placeholder</span>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Actions (Bottom) */}
            <div className="mt-8 pt-6 border-t border-white-100">
              <div className="flex items-center justify-center space-x-2 cursor-pointer text-primary-500 mb-6">
                <span className="text-sm font-medium">English</span>
                <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3" />
              </div>
              
              <div className="flex flex-col space-y-3">
                <button className="w-full bg-primary-0 text-primary-700 hover:bg-primary-50 transition py-3 rounded-xl text-sm font-semibold">
                  Sign Up
                </button>
                <button className="w-full bg-primary-500 text-white-00 hover:bg-primary-700 transition py-3 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2">
                  <span>Log In</span>
                  <FontAwesomeIcon icon={faRightToBracket} className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}