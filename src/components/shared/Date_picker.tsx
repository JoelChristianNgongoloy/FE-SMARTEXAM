import React, { useState, type HTMLAttributes } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronLeft, 
  faChevronRight, 
  faChevronDown 
} from '@fortawesome/free-solid-svg-icons';

export interface DatePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  selectedDate?: Date;
  onSelect?: (date: Date | undefined) => void;
  variant?: 'primary' | 'secondary';
}

const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function DatePicker({
  selectedDate,
  onSelect,
  variant = 'primary',
  className = '',
  ...rest
}: DatePickerProps) {
  // --- States ---
  const [viewDate, setViewDate] = useState(selectedDate || new Date());
  const [isYearPickerOpen, setIsYearPickerOpen] = useState(false);
  const [expandedYear, setExpandedYear] = useState<number>(viewDate.getFullYear());

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  // --- Styles Logic (Following your Button style) ---
  const containerBase = "w-80 bg-white rounded-[32px] p-6 shadow-2xl border border-white-200 select-none transition-all duration-300 ease-in-out";
  
  const getThemeColor = () => {
    const themes = {
      primary: {
        text: "text-primary-500",
        bg: "bg-primary-500",
        soft: "bg-primary-50 text-primary-500",
        hover: "hover:bg-primary-50"
      },
      secondary: {
        text: "text-secondary-500",
        bg: "bg-secondary-500",
        soft: "bg-secondary-50 text-secondary-500",
        hover: "hover:bg-secondary-50"
      }
    };
    return themes[variant];
  };

  const theme = getThemeColor();

  // --- Calendar Logic ---
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const startingDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const handleSelectMonthYear = (newMonth: number, newYear: number) => {
    setViewDate(new Date(newYear, newMonth, 1));
    setIsYearPickerOpen(false);
  };

  const handleToday = () => {
    const today = new Date();
    setViewDate(today);
    onSelect?.(today);
    setIsYearPickerOpen(false);
  };

  const years = Array.from({ length: 11 }, (_, i) => 2022 + i);

  return (
    <div className={`${containerBase} ${className}`} {...rest}>
      
      {/* HEADER SECTION */}
      <div className="flex items-center justify-between mb-4">
        <button 
          type="button"
          onClick={() => setIsYearPickerOpen(!isYearPickerOpen)}
          className={`
            flex items-center gap-3 font-semibold px-4 py-2 rounded-full transition-all duration-200
            ${isYearPickerOpen ? `${theme.bg} text-white shadow-md` : "text-black-700 hover:bg-white-100"}
          `}
        >
          {MONTHS_FULL[month]} {year}
          <FontAwesomeIcon 
            icon={faChevronDown} 
            className={`text-[10px] transition-transform duration-300 ${isYearPickerOpen ? "rotate-180" : ""}`} 
          />
        </button>

        {!isYearPickerOpen && (
          <div className="flex gap-1">
            <button 
              type="button"
              onClick={() => setViewDate(new Date(year, month - 1, 1))} 
              className="w-10 h-10 flex items-center justify-center hover:bg-white-100 rounded-full text-white-400 transition-colors"
            >
              <FontAwesomeIcon icon={faChevronLeft} className="text-sm" />
            </button>
            <button 
              type="button"
              onClick={() => setViewDate(new Date(year, month + 1, 1))} 
              className="w-10 h-10 flex items-center justify-center hover:bg-white-100 rounded-full text-white-400 transition-colors"
            >
              <FontAwesomeIcon icon={faChevronRight} className="text-sm" />
            </button>
          </div>
        )}
      </div>

      {/* CONTENT SECTION */}
      <div className="relative h-[280px]">
        {!isYearPickerOpen ? (
          <div className="animate-in fade-in duration-300">
            <div className="grid grid-cols-7 mb-2 text-white-400">
              {DAYS.map(day => (
                <div key={day} className="text-center text-[13px] font-medium py-2">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-1">
              {[...Array(startingDay)].map((_, i) => (
                <div key={`prev-${i}`} className="text-center py-2 text-white-200 text-sm">
                  {daysInPrevMonth - startingDay + i + 1}
                </div>
              ))}
              {[...Array(daysInMonth)].map((_, i) => {
                const dayNum = i + 1;
                const isSelected = selectedDate?.getDate() === dayNum && 
                                 selectedDate?.getMonth() === month && 
                                 selectedDate?.getFullYear() === year;
                
                return (
                  <button
                    key={dayNum}
                    type="button"
                    onClick={() => onSelect?.(new Date(year, month, dayNum))}
                    className={`
                      h-10 w-10 mx-auto flex items-center justify-center rounded-full text-[14px] transition-all duration-200
                      ${isSelected ? `${theme.bg} text-white font-bold` : `text-black-900 ${theme.hover}`}
                    `}
                  >
                    {dayNum}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 overflow-y-auto pr-1 custom-scrollbar">
            {years.map((y) => (
              <div key={y} className="mb-1 last:border-0">
                <button
                  type="button"
                  onClick={() => setExpandedYear(expandedYear === y ? 0 : y)}
                  className={`
                    w-full flex items-center justify-between py-3 px-3 rounded-xl transition-colors
                    ${y === year ? `${theme.text} font-bold` : "text-black-700 font-medium hover:bg-white-50"}
                  `}
                >
                  {y}
                  <FontAwesomeIcon 
                    icon={faChevronDown} 
                    className={`text-[10px] opacity-40 transition-transform duration-200 ${expandedYear === y ? "rotate-180" : ""}`} 
                  />
                </button>
                
                {expandedYear === y && (
                  <div className="grid grid-cols-3 gap-2 p-2">
                    {MONTHS_SHORT.map((m, index) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => handleSelectMonthYear(index, y)}
                        className={`
                          py-3 rounded-2xl text-sm font-medium transition-all
                          ${(month === index && year === y) ? theme.soft : "text-white-500 hover:bg-white-50"}
                        `}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FOOTER SECTION */}
      {!isYearPickerOpen && (
        <div className="mt-4 pt-4 flex justify-end items-center gap-6 border-t border-white-100">
          <button 
            type="button"
            onClick={() => onSelect?.(undefined)} 
            className={`${theme.text} font-semibold text-sm hover:opacity-70 transition-opacity`}
          >
            Clear
          </button>
          <button 
            type="button"
            onClick={handleToday} 
            className={`${theme.soft} px-6 py-2 rounded-full font-bold text-sm hover:brightness-95 transition-all`}
          >
            Today
          </button>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E5E5EA; border-radius: 10px; }
      `}</style>
    </div>
  );
}