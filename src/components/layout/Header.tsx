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
    <header className="relative w-full bg-white shadow-sm font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
             {/* Placeholder Logo */}
            <div className="w-32 h-8 bg-gray-200 bg-opacity-50 rounded" style={{
              backgroundImage: 'repeating-linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb), repeating-linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb)',
              backgroundPosition: '0 0, 10px 10px',
              backgroundSize: '20px 20px'
            }}></div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#" className="text-gray-500 hover:text-gray-900 text-sm font-medium">Navigation 1</a>
            <div className="flex items-center space-x-2 cursor-pointer group">
              <span className="text-gray-500 group-hover:text-gray-900 text-sm font-medium">Navigation 2</span>
              <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 text-gray-400 group-hover:text-gray-900 transition-colors" />
            </div>
            {!isRegistered && (
               <a href="#" className="text-gray-500 hover:text-gray-900 text-sm font-medium">Navigation 1</a>
            )}
          </nav>

          {/* Desktop Actions (Right Side) */}
          <div className="hidden md:flex items-center space-x-6">
            {!isRegistered ? (
              // --- UNREGISTERED STATE ---
              <>
                <div className="flex items-center space-x-2 cursor-pointer text-[#0070F3]">
                  <span className="text-sm font-medium">English</span>
                  <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3" />
                </div>
                <button className="bg-[#E0F7FA] text-[#00838F] hover:bg-[#B2EBF2] transition px-5 py-2 rounded-full text-sm font-semibold">
                  Sign Up
                </button>
                <button className="bg-[#0070F3] text-white hover:bg-blue-700 transition px-5 py-2 rounded-full text-sm font-semibold flex items-center space-x-2">
                  <span>Log In</span>
                  <FontAwesomeIcon icon={faRightToBracket} className="w-4 h-4" />
                </button>
              </>
            ) : (
              // --- REGISTERED STATE ---
              <>
                {/* Notification Bell */}
                <button className="relative text-gray-500 hover:text-gray-900 transition-colors">
                  <FontAwesomeIcon icon={faBell} className="w-5 h-5" />
                  <span className="absolute -top-1.5 -right-1.5 flex h-4 w-5 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white border-2 border-white">
                    99+
                  </span>
                </button>

                {/* User Profile */}
                <div className="flex items-center space-x-3 cursor-pointer">
                  <div className="w-9 h-9 rounded-full bg-gray-200 border border-gray-300" style={{
                      backgroundImage: 'repeating-linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb), repeating-linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb)',
                      backgroundPosition: '0 0, 5px 5px',
                      backgroundSize: '10px 10px'
                  }}></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-800 leading-tight">User Name</span>
                    <div className="flex items-center space-x-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1 rounded-sm">Online</span>
                    </div>
                  </div>
                  <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 text-gray-400" />
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-500 hover:text-gray-900 focus:outline-none transition-colors"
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
        <div className="absolute top-0 right-0 w-full sm:w-80 h-screen bg-white shadow-2xl z-50 flex flex-col md:hidden">
          {/* Mobile Header */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
            <span className="text-xl font-bold text-gray-300">Dropdown</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-500 hover:text-red-500 transition-colors">
              <FontAwesomeIcon icon={faXmark} className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Content */}
          <div className="flex-1 overflow-y-auto px-4 py-6">
            
            {/* Active Nav Item */}
            <div className="flex items-center space-x-3 bg-[#F0F7FF] text-[#0070F3] px-4 py-3 rounded-lg cursor-pointer mb-2 border-l-4 border-[#0070F3]">
              <FontAwesomeIcon icon={faHouse} className="w-5 h-5" />
              <span className="font-semibold text-sm">Home</span>
            </div>

            {/* Accordion Nav Item */}
            <div className="flex flex-col mb-6">
              <div 
                className="flex items-center justify-between px-4 py-3 text-gray-500 cursor-pointer"
                onClick={() => setIsServicesOpen(!isServicesOpen)}
              >
                <div className="flex items-center space-x-3">
                  <FontAwesomeIcon icon={faLayerGroup} className="w-5 h-5 text-gray-400" />
                  <span className="font-semibold text-sm text-gray-500">Services</span>
                </div>
                {isServicesOpen ? (
                  <FontAwesomeIcon icon={faChevronUp} className="w-3 h-3" />
                ) : (
                  <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3" />
                )}
              </div>
              
              {/* Sub-items list */}
              {isServicesOpen && (
                <div className="ml-10 border-l-2 border-gray-200 pl-4 py-2 flex flex-col space-y-4">
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <span key={item} className="text-sm text-gray-400 hover:text-gray-700 cursor-pointer transition-colors">Placeholder</span>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Actions (Bottom) */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center justify-center space-x-2 cursor-pointer text-[#0070F3] mb-6">
                <span className="text-sm font-medium">English</span>
                <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3" />
              </div>
              
              <div className="flex flex-col space-y-3">
                <button className="w-full bg-[#E0F7FA] text-[#00838F] hover:bg-[#B2EBF2] transition py-3 rounded-xl text-sm font-semibold">
                  Sign Up
                </button>
                <button className="w-full bg-[#0070F3] text-white hover:bg-blue-700 transition py-3 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2">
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