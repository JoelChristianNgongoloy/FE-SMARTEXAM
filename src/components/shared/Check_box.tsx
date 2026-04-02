import React, { useId, type InputHTMLAttributes } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  helperText?: string;
  labelPosition?: 'right' | 'left';
  shape?: 'md' | 'sm' | 'full'; 
}

export default function Checkbox({
  label,
  helperText,
  labelPosition = 'right',
  shape = 'md',
  className = '',
  disabled,
  checked,
  ...rest
}: CheckboxProps) {
  const id = useId();

  // --- Logic Styles (Hanya Primary) ---
  const containerBase = "inline-flex items-start gap-3 select-none group cursor-pointer w-fit";
  const disabledContainer = disabled ? "cursor-not-allowed opacity-60" : "";

  // Theme styles disederhanakan
  const theme = {
    box: "border-primary-100 bg-primary-50 text-white-00",
    checked: "bg-primary-500 border-primary-500",
    hover: "group-hover:border-primary-600 group-hover:bg-primary-600",
    focus: "focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2",
  };

  // Logic untuk Radius & Ukuran (sm lebih kecil sedikit)
  const getShapeStyles = () => {
    const shapes = {
      sm: "w-5 h-5 rounded-md",    
      md: "w-6 h-6 rounded-lg",    
      full: "w-6 h-6 rounded-full" 
    };
    return shapes[shape];
  };

  // Box Appearance Logic
  const boxBaseStyles = `relative flex items-center justify-center border-2 transition-all duration-200 ease-in-out shrink-0 ${getShapeStyles()}`;
  
  const getBoxStateStyles = () => {
    if (disabled) return "bg-white-200 border-white-300 text-white-400";
    if (checked) return `${theme.checked} ${theme.hover} ${theme.focus}`;
    return `${theme.box} ${theme.hover} ${theme.focus}`;
  };

  return (
    <label htmlFor={id} className={`${containerBase} ${disabledContainer} ${className}`}>
      
      {/* Label di KIRI */}
      {labelPosition === 'left' && (label || helperText) && (
        <div className="flex flex-col text-right pt-0.5">
          {label && <span className={`text-sm font-bold ${disabled ? 'text-white-400' : 'text-black-900'}`}>{label}</span>}
          {helperText && <span className="text-xs text-white-400">{helperText}</span>}
        </div>
      )}

      {/* Checkbox Visual */}
      <div className={`${boxBaseStyles} ${getBoxStateStyles()}`}>
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          className="absolute inset-0 opacity-0 cursor-inherit w-full h-full"
          {...rest}
        />
        <FontAwesomeIcon 
          icon={faCheck} 
          className={`
            text-white-00 transition-all duration-200 
            ${shape === 'sm' ? 'text-[10px]' : 'text-[12px]'}
            ${checked ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}
          `} 
        />
      </div>

      {/* Label di KANAN */}
      {labelPosition === 'right' && (label || helperText) && (
        <div className="flex flex-col pt-0.5">
          {label && <span className={`text-sm font-bold ${disabled ? 'text-white-400' : 'text-black-900'}`}>{label}</span>}
          {helperText && <span className="text-xs text-white-400">{helperText}</span>}
        </div>
      )}
    </label>
  );
}