import { useState, useRef, useEffect, type FC } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronDown, 
  faCheck, 
  faExclamationCircle,
  faCircleCheck,
  faSearch
} from '@fortawesome/free-solid-svg-icons';
import { cn } from '@/lib/utils';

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
  className?: string;
}

const sizeStyles = {
  sm: { trigger: "py-2 px-3.5 text-xs", label: "text-xs", dropdown: "mt-1", dropdownP: "p-3", searchP: "py-2" },
  md: { trigger: "py-3 px-5 text-sm", label: "text-sm", dropdown: "mt-2", dropdownP: "p-4", searchP: "py-2.5" },
  lg: { trigger: "py-4 px-6 text-base", label: "text-base", dropdown: "mt-3", dropdownP: "p-5", searchP: "py-3" },
} as const;

const SelectField: FC<SelectFieldProps> = ({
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
  size = 'md',
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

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

  const triggerBase = "w-full flex items-center justify-between transition-all duration-200 rounded-[32px] cursor-pointer outline-none";

  const getTriggerStyles = () => {
    if (disabled) return cn(triggerBase, "opacity-50 cursor-not-allowed bg-white-100 text-white-400");

    if (variant === 'inline') {
      return cn(
        triggerBase,
        isOpen
          ? "bg-white-00 border-b-2 border-primary-500 rounded-b-[32px] shadow-sm"
          : "bg-white-00 border-b-2 border-transparent hover:bg-white-100",
      );
    }

    return cn(
      triggerBase,
      "border bg-white-00",
      error
        ? "border-error-500"
        : success
          ? "border-success-500"
          : isOpen
            ? "border-primary-500 ring-4 ring-primary-0"
            : "border-white-200 hover:border-white-300",
    );
  };

  return (
    <div className={cn("flex flex-col w-full max-w-sm gap-1.5 font-sans", className)} ref={containerRef}>
      <label className={cn(sizeStyles[size].label, "font-medium text-black-600 ml-1.5")}>
        {label} {required && <span className="text-error-500">*</span>}
      </label>

      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            getTriggerStyles(),
            sizeStyles[size].trigger,
            !selectedOption && variant === 'outline' && "text-white-400",
            !selectedOption && variant === 'inline' && !isOpen && "text-white-500",
          )}
        >
          <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
          <FontAwesomeIcon 
            icon={faChevronDown} 
            className={cn("w-3.5 h-3.5 text-white-400 transition-transform duration-300", isOpen && "rotate-180 text-primary-500")} 
          />
        </button>

        {isOpen && !disabled && (
          <div className={cn("absolute z-50 w-full bg-white-00 border border-white-100 rounded-[24px] shadow-2xl animate-in fade-in zoom-in-95", sizeStyles[size].dropdown, sizeStyles[size].dropdownP)}>
            <div className="relative mb-3">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white-400">
                <FontAwesomeIcon icon={faSearch} size="sm" />
              </div>
              <input
                type="text"
                className={cn("w-full pl-11 pr-4 text-sm bg-white-00 border border-white-100 rounded-[18px] focus:outline-none focus:border-primary-300 focus:bg-white-00 transition-all", sizeStyles[size].searchP)}
                placeholder="Cari..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
            </div>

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
                    className={cn(
                      "flex flex-col px-4 py-3 cursor-pointer rounded-xl transition-colors",
                      value === option.value ? "bg-primary-50" : "hover:bg-white-00",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className={cn("text-sm", value === option.value ? "font-bold text-primary-600" : "text-black-700")}>
                        {option.label}
                      </span>
                      {value === option.value && <FontAwesomeIcon icon={faCheck} className="w-3.5 h-3.5 text-primary-600" />}
                    </div>
                    {option.description && (
                      <span className="text-[11px] text-white-400 mt-1">{option.description}</span>
                    )}
                  </div>
                ))
              ) : (
                <div className="px-4 py-8 text-xs text-center text-white-400 italic">Data tidak ditemukan</div>
              )}
            </div>
          </div>
        )}
      </div>

      {(error || success || hintText) && (
        <div className="flex items-start gap-2 px-1.5 mt-0.5">
          <FontAwesomeIcon 
            icon={error ? faExclamationCircle : faCircleCheck} 
            className={cn("mt-1 text-xs", error ? "text-error-500" : success ? "text-success-500" : "text-white-400")} 
          />
          <div className="flex flex-col gap-0.5">
             <span className={cn("text-xs font-semibold", error ? "text-error-500" : success ? "text-success-500" : "text-black-600")}>Caption</span>
             {hintText && <p className="text-[11px] text-white-400 font-normal">{hintText}</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectField;