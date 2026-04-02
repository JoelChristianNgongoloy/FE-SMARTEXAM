import React, { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronDown, 
  faCheck, 
  faExclamationCircle,
  faCircleCheck,
  faSearch
} from '@fortawesome/free-solid-svg-icons';

export interface SelectOption {
  label: string;
  value: string | number;
  description?: string;
}

export interface SelectFieldProps {
  label: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string | number;
  onChange: (value: string | number) => void;
  error?: string;
  success?: boolean;
  disabled?: boolean;
  hintText?: string;
  required?: boolean;
  variant?: 'outline' | 'inline';
  size?: 'sm' | 'md' | 'lg';
}

const SelectField: React.FC<SelectFieldProps> = ({
  label,
  placeholder = "Select option...",
  options,
  value,
  onChange,
  error,
  success,
  disabled,
  hintText,
  required,
  variant = 'outline',
  size = 'md'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  // Logika untuk menutup dropdown saat klik di luar komponen
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value);
  const filteredOptions = options.filter(opt =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Konfigurasi Ukuran (Size)
  const sizeStyles = {
    sm: { trigger: "py-2 px-3.5 text-xs", label: "text-xs", dropdown: "mt-1", dropdownP: "p-3", searchP: "py-2" },
    md: { trigger: "py-3 px-5 text-sm", label: "text-sm", dropdown: "mt-2", dropdownP: "p-4", searchP: "py-2.5" },
    lg: { trigger: "py-4 px-6 text-base", label: "text-base", dropdown: "mt-3", dropdownP: "p-5", searchP: "py-3" }
  };

  // Logika Styling Adaptif Berdasarkan Status Aktif/Tidak Aktif
const getTriggerStyles = () => {
    // Base style: Bentuk kapsul super rounded
    const base = "w-full flex items-center justify-between transition-all duration-200 rounded-[32px] cursor-pointer outline-none";
    const disabledState = "opacity-50 cursor-not-allowed bg-gray-100 text-gray-400";

    // --- LOGIKA VARIAN INLINE (Garis Bawah Saat Aktif) ---
    if (variant === 'inline') {
      if (disabled) return `${base} ${disabledState}`;
      
      if (isOpen) {
        // Efek Aktif: Background tetap ada, tapi border hanya di bawah (border-b-2)
        // Kita pakai border-blue-500 hanya di bawah untuk simulasi gambar
        return `${base} bg-[#F8F9FA] border-b-2 border-blue-500 rounded-b-[32px] shadow-sm`;
      }

      // Saat Diam: Polos abu-abu
      return `${base} bg-[#F8F9FA] border-b-2 border-transparent hover:bg-[#F1F3F5]`;
    }
    
    // --- LOGIKA VARIAN OUTLINE (Border Keliling) ---
    const outlineBorder = error 
      ? 'border-red-500' 
      : success 
      ? 'border-green-500' 
      : isOpen 
      ? 'border-blue-500 ring-4 ring-blue-50' 
      : 'border-gray-200 hover:border-gray-300';
    
    return `${base} border bg-white ${outlineBorder} ${disabled ? disabledState : ''}`;
  };

  return (
    <div className="flex flex-col w-full max-w-sm gap-1.5 font-sans" ref={containerRef}>
      {/* Label Sesuai Gambar */}
      <label className={`${sizeStyles[size].label} font-medium text-gray-600 ml-1.5`}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {/* Select Box Adaptif */}
      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          className={`
            ${getTriggerStyles()}
            ${sizeStyles[size].trigger}
            ${!selectedOption && variant === 'outline' ? 'text-gray-400' : ''}
            ${!selectedOption && variant === 'inline' && !isOpen ? 'text-gray-500' : ''}
          `}
        >
          <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
          <FontAwesomeIcon 
            icon={faChevronDown} 
            className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-500' : ''}`} 
          />
        </button>

        {/* Dropdown Menu (Sesuai Screenshot Detail image_4.png) */}
        {isOpen && !disabled && (
          <div className={`absolute z-50 w-full ${sizeStyles[size].dropdown} bg-white border border-gray-100 rounded-[24px] shadow-2xl ${sizeStyles[size].dropdownP} animate-in fade-in zoom-in-95`}>
            {/* Search Input Area */}
            <div className="relative mb-3">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <FontAwesomeIcon icon={faSearch} size="sm" />
              </div>
              <input
                type="text"
                className={`w-full pl-11 pr-4 ${sizeStyles[size].searchP} text-sm bg-gray-50 border border-gray-100 rounded-[18px] focus:outline-none focus:border-blue-300 focus:bg-white transition-all`}
                placeholder="Cari..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
            </div>

            {/* List of Options */}
            <div className="max-h-60 overflow-y-auto space-y-1">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option) => (
                  <div
                    key={option.value}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                      setSearchTerm("");
                    }}
                    className={`
                      flex flex-col px-4 py-3 cursor-pointer rounded-xl transition-colors
                      ${value === option.value ? 'bg-blue-50' : 'hover:bg-gray-50'}
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-sm ${value === option.value ? 'font-bold text-blue-600' : 'text-gray-700'}`}>
                        {option.label}
                      </span>
                      {value === option.value && <FontAwesomeIcon icon={faCheck} className="w-3.5 h-3.5 text-blue-600" />}
                    </div>
                    {option.description && (
                      <span className="text-[11px] text-gray-400 mt-1">{option.description}</span>
                    )}
                  </div>
                ))
              ) : (
                <div className="px-4 py-8 text-xs text-center text-gray-400 italic">Data tidak ditemukan</div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Caption & Hint Area (Sesuai Referensi image_5.png) */}
      {(error || success || hintText) && (
        <div className="flex items-start gap-2 px-1.5 mt-0.5">
          <FontAwesomeIcon 
            icon={error ? faExclamationCircle : success ? faCircleCheck : faCircleCheck} 
            className={`mt-1 text-xs ${error ? 'text-red-500' : success ? 'text-green-500' : 'text-gray-400'}`} 
          />
          <div className="flex flex-col gap-0.5">
             <span className={`text-xs font-semibold ${error ? 'text-red-500' : success ? 'text-green-500' : 'text-gray-600'}`}>Caption</span>
             {hintText && <p className={`text-[11px] text-gray-400 font-normal`}>{hintText}</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectField;