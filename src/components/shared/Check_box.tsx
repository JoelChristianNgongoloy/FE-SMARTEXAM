import { useId, type InputHTMLAttributes } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { cn } from '@/lib/utils';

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
  className,
  disabled,
  checked,
  ...rest
}: CheckboxProps) {
  const id = useId();

  const shapeStyles = {
    sm: "w-5 h-5 rounded-md",    
    md: "w-6 h-6 rounded-lg",    
    full: "w-6 h-6 rounded-full",
  } as const;

  const boxStateStyles = disabled
    ? "bg-white-200 border-white-300 text-white-400"
    : checked
      ? "bg-primary-500 border-primary-500 group-hover:border-primary-600 group-hover:bg-primary-600 focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2"
      : "border-primary-100 bg-primary-50 text-white-00 group-hover:border-primary-600 group-hover:bg-primary-600 focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2";

  const labelBlock = (label || helperText) && (
    <div className={cn("flex flex-col pt-0.5", labelPosition === 'left' && "text-right")}>
      {label && <span className={cn("text-sm font-bold", disabled ? "text-white-400" : "text-black-900")}>{label}</span>}
      {helperText && <span className="text-xs text-white-400">{helperText}</span>}
    </div>
  );

  return (
    <label
      htmlFor={id}
      className={cn(
        "inline-flex items-start gap-3 select-none group w-fit",
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
        className,
      )}
    >
      {labelPosition === 'left' && labelBlock}

      {/* Checkbox Visual */}
      <div className={cn(
        "relative flex items-center justify-center border-2 transition-all duration-200 ease-in-out shrink-0",
        shapeStyles[shape],
        boxStateStyles,
      )}>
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
          className={cn(
            "text-white-00 transition-all duration-200",
            shape === 'sm' ? "text-[10px]" : "text-[12px]",
            checked ? "scale-100 opacity-100" : "scale-0 opacity-0",
          )} 
        />
      </div>

      {labelPosition === 'right' && labelBlock}
    </label>
  );
}