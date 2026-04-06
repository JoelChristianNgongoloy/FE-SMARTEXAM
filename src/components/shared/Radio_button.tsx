import { useId, forwardRef, type InputHTMLAttributes } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { cn } from '@/lib/utils';

interface RadioButtonProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: boolean;
  icon?: IconDefinition;
}

const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(
  ({ label, helperText, className, disabled, error, icon, ...props }, ref) => {
    const generatedId = useId();
    const id = props.id || generatedId;

    return (
      <div className={cn("flex items-start gap-3 group", disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer")}>
        <div className="relative flex items-center h-5">
          <input
            {...props}
            ref={ref}
            id={id}
            type="radio"
            disabled={disabled}
            className={cn(
              "peer appearance-none w-5 h-5 rounded-full border-2 transition-all duration-200",
              "bg-white-00 checked:bg-primary-600 checked:border-primary-600",
              "hover:border-primary-400 hover:bg-primary-50",
              "focus:outline-none focus:ring-4 focus:ring-primary-100",
              "disabled:bg-white-100 disabled:border-white-300",
              error ? "border-error-500" : "border-white-300",
              className,
            )}
          />
          <div className="absolute w-2 h-2 bg-white rounded-full scale-0 peer-checked:scale-100 transition-transform duration-200 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {(label || helperText || icon) && (
          <label htmlFor={id} className="flex flex-col cursor-inherit select-none">
            <div className="flex items-center gap-2">
              {icon && (
                <FontAwesomeIcon 
                  icon={icon} 
                  className={cn("text-sm", disabled ? "text-white-400" : "text-primary-600")} 
                />
              )}
              {label && (
                <span className={cn("text-sm font-medium", disabled ? "text-white-400" : "text-black-900")}>
                  {label}
                </span>
              )}
            </div>
            {helperText && (
              <span className={cn("text-xs mt-0.5", disabled ? "text-white-300" : "text-white-500")}>
                {helperText}
              </span>
            )}
          </label>
        )}
      </div>
    );
  }
);

RadioButton.displayName = 'RadioButton';

export default RadioButton;