import React, { useId, type InputHTMLAttributes } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  helperText?: string;
  variant?: 'primary' | 'secondary';
  labelPosition?: 'right' | 'left';
}

export default function Checkbox({
  label,
  helperText,
  variant = 'primary',
  labelPosition = 'right',
  className = '',
  disabled,
  checked,
  ...rest
}: CheckboxProps) {
  const id = useId();

  // --- Logic Styles (Mengikuti pola Button kamu) ---
  const containerBase = "inline-flex items-start gap-3 select-none group cursor-pointer w-fit";
  const disabledContainer = disabled ? "cursor-not-allowed opacity-60" : "";

  const getThemeStyles = () => {
    const themes = {
      primary: {
        box: "border-primary-100 bg-primary-50 text-white-00",
        checked: "bg-primary-500 border-primary-500",
        hover: "group-hover:border-primary-600 group-hover:bg-primary-600",
        focus: "focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2",
      },
      secondary: {
        box: "border-secondary-100 bg-secondary-50 text-white-00",
        checked: "bg-secondary-500 border-secondary-500",
        hover: "group-hover:border-secondary-600 group-hover:bg-secondary-600",
        focus: "focus-within:ring-2 focus-within:ring-secondary-500 focus-within:ring-offset-2",
      }
    };
    return themes[variant];
  };

  const theme = getThemeStyles();

  // Box Appearance Logic
  const boxBaseStyles = "relative flex items-center justify-center w-6 h-6 rounded-lg border-2 transition-all duration-200 ease-in-out shrink-0";
  
  const getBoxStateStyles = () => {
    if (disabled) return "bg-white-200 border-white-300 text-white-400";
    if (checked) return `${theme.checked} ${theme.hover} ${theme.focus}`;
    return `${theme.box} ${theme.hover} ${theme.focus}`;
  };

  return (
    <label htmlFor={id} className={`${containerBase} ${disabledContainer} ${className}`}>
      
      {/* Label di KIRI */}
      {labelPosition === 'left' && (label || helperText) && (
        <div className="flex flex-col text-right">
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
          className={`text-[12px] text-white-00 transition-all duration-200 ${checked ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} 
        />
      </div>

      {/* Label di KANAN */}
      {labelPosition === 'right' && (label || helperText) && (
        <div className="flex flex-col">
          {label && <span className={`text-sm font-bold ${disabled ? 'text-white-400' : 'text-black-900'}`}>{label}</span>}
          {helperText && <span className="text-xs text-white-400">{helperText}</span>}
        </div>
      )}
    </label>
  );
}