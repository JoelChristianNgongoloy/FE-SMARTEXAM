import React, { useId } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import  { type IconDefinition } from '@fortawesome/fontawesome-svg-core';

interface RadioButtonProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: boolean;
  icon?: IconDefinition; // Tambahkan prop untuk icon
}

const RadioButton = React.forwardRef<HTMLInputElement, RadioButtonProps>(
  ({ label, helperText, className, disabled, error, icon, ...props }, ref) => {
    const generatedId = useId();
    const id = props.id || generatedId;

    return (
      <div className={`flex items-start gap-3 group ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
        <div className="relative flex items-center h-5">
          <input
            {...props}
            ref={ref}
            id={id}
            type="radio"
            disabled={disabled}
            className={`
              peer appearance-none w-5 h-5 rounded-full border-2 transition-all duration-200
              bg-white checked:bg-blue-600 checked:border-blue-600
              hover:border-blue-400 hover:bg-blue-50
              focus:outline-none focus:ring-4 focus:ring-blue-100
              disabled:bg-gray-100 disabled:border-gray-300
              ${error ? 'border-red-500' : 'border-gray-300'}
              ${className}
            `}
          />
          {/* Inner Circle (White Dot) */}
          <div className="absolute w-2 h-2 bg-white rounded-full scale-0 peer-checked:scale-100 transition-transform duration-200 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Label, Icon, & Helper Text Container */}
        {(label || helperText || icon) && (
          <label htmlFor={id} className="flex flex-col cursor-inherit select-none">
            <div className="flex items-center gap-2">
              {/* Render Icon jika ada */}
              {icon && (
                <FontAwesomeIcon 
                  icon={icon} 
                  className={`text-sm ${disabled ? 'text-gray-400' : 'text-blue-600'}`} 
                />
              )}
              {label && (
                <span className={`text-sm font-medium ${disabled ? 'text-gray-400' : 'text-gray-900'}`}>
                  {label}
                </span>
              )}
            </div>
            {helperText && (
              <span className={`text-xs mt-0.5 ${disabled ? 'text-gray-300' : 'text-gray-500'}`}>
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