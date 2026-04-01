import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHouse, 
  faLayerGroup, 
  faChevronDown, 
  faChevronUp, 
  faAnglesLeft, 
  faAnglesRight 
} from '@fortawesome/free-solid-svg-icons';

export default function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isServicesOpen, setIsServicesOpen] = useState(true);

  return (
    <aside 
      className={`bg-white border-r border-gray-100 min-h-screen flex flex-col transition-all duration-300 ease-in-out ${
        isExpanded ? 'w-64' : 'w-20'
      }`}
    >
      <div className={`flex items-center h-16 border-b border-gray-50 px-4 ${isExpanded ? 'justify-between' : 'justify-center'}`}>
        
        {/* Logo Placeholder */}
        {isExpanded ? (
          <div className="w-32 h-6 bg-gray-200 bg-opacity-50 rounded" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb)',
            backgroundPosition: '0 0, 10px 10px',
            backgroundSize: '20px 20px'
          }}></div>
        ) : (
          <div className="w-8 h-8 bg-gray-200 bg-opacity-50 rounded-md" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb)',
            backgroundPosition: '0 0, 10px 10px',
            backgroundSize: '20px 20px'
          }}></div>
        )}

        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-[#0070F3] hover:text-blue-800 transition-colors focus:outline-none"
          title={isExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
        >
          <FontAwesomeIcon icon={isExpanded ? faAnglesLeft : faAnglesRight} className="w-4 h-4" />
        </button>
      </div>

      {/* --- MENU ITEMS --- */}
      <div className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-2">
          
          <li className="px-3">
            <a 
              href="#" 
              className={`flex items-center space-x-3 py-2.5 px-3 rounded-md transition-colors ${
                isExpanded 
                  ? 'bg-[#F0F7FF] text-[#0070F3] border-l-4 border-[#0070F3]' 
                  : 'bg-[#F0F7FF] text-[#0070F3] justify-center mx-auto w-10 h-10 border-l-4 border-[#0070F3] pl-2' // Disesuaikan saat collapsed
              }`}
            >
              <FontAwesomeIcon icon={faHouse} className="w-5 h-5 flex-shrink-0" />
              {isExpanded && <span className="font-semibold text-sm whitespace-nowrap">Home</span>}
            </a>
          </li>

          <li className="px-3">
            <button 
              onClick={() => {
                setIsExpanded(true);
                setIsServicesOpen(!isServicesOpen);
              }}
              className={`w-full flex items-center py-2.5 px-3 rounded-md text-gray-500 hover:text-gray-900 transition-colors ${
                !isExpanded ? 'justify-center mx-auto w-10 h-10' : 'justify-between'
              }`}
            >
              <div className="flex items-center space-x-3">
                <FontAwesomeIcon icon={faLayerGroup} className="w-5 h-5 flex-shrink-0 text-gray-400" />
                {isExpanded && <span className="font-semibold text-sm whitespace-nowrap">Services</span>}
              </div>
              {isExpanded && (
                <FontAwesomeIcon 
                  icon={isServicesOpen ? faChevronUp : faChevronDown} 
                  className="w-3 h-3 text-gray-400" 
                />
              )}
            </button>

            {isExpanded && isServicesOpen && (
              <ul className="mt-1 mb-4 space-y-1">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <li key={item} className="pl-12 relative">
                    <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gray-200"></div>
                    
                    <a 
                      href="#" 
                      className={`block py-2 text-sm transition-colors ${
                        item === 1 ? 'text-[#0070F3] font-medium bg-blue-50/50 -ml-4 pl-4 rounded-r-md' : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      Placeholder
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

        </ul>
      </div>

    </aside>
  );
}