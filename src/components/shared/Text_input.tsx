import React, { type InputHTMLAttributes } from 'react';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  required?: boolean;
  variant?: 'primary' | 'secondary' | 'neutral';
  appearance?: 'solid' | 'outline';
}

export default function TextInput({
  label,
  helperText,
  errorMessage,
  required = false,
  variant = 'primary',
  appearance = 'outline',
  disabled,
  className = '',
  id,
  type = 'text',
  ...rest
}: TextInputProps) {
  const baseStyles = "w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out focus:outline-none";
  
  const disabledStyles = disabled
    ? "bg-white-100 text-white-400 border border-white-200 cursor-not-allowed"
    : "cursor-text";

  const getThemeStyles = () => {
    const styles = {
      primary: {
        solid: `bg-primary-50 border border-primary-200 text-black-900 placeholder:text-white-400 focus:bg-white-00 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 ${errorMessage ? 'border-red-500 focus:ring-red-100' : ''}`,
        outline: `bg-white-00 border border-white-300 text-black-900 placeholder:text-white-400 hover:border-primary-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 ${errorMessage ? 'border-red-500 focus:ring-red-100' : ''}`,
      },
      secondary: {
        solid: `bg-secondary-50 border border-secondary-200 text-black-900 placeholder:text-white-400 focus:bg-white-00 focus:border-secondary-500 focus:ring-2 focus:ring-secondary-100 ${errorMessage ? 'border-red-500 focus:ring-red-100' : ''}`,
        outline: `bg-white-00 border border-white-300 text-black-900 placeholder:text-white-400 hover:border-secondary-300 focus:border-secondary-500 focus:ring-2 focus:ring-secondary-100 ${errorMessage ? 'border-red-500 focus:ring-red-100' : ''}`,
      },
      neutral: {
        solid: `bg-white-100 border border-white-200 text-black-900 placeholder:text-white-400 focus:bg-white-00 focus:border-white-400 focus:ring-2 focus:ring-white-100 ${errorMessage ? 'border-red-500 focus:ring-red-100' : ''}`,
        outline: `bg-white-00 border border-white-300 text-black-900 placeholder:text-white-400 hover:border-white-400 focus:border-white-500 focus:ring-2 focus:ring-white-100 ${errorMessage ? 'border-red-500 focus:ring-red-100' : ''}`,
      }
    };

    return styles[variant][appearance];
  };

  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label 
          htmlFor={id}
          className="block text-sm font-semibold text-black-900 mb-2"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input Field */}
      <input
        id={id}
        type={type}
        disabled={disabled}
        className={`
          ${baseStyles}
          ${getThemeStyles()}
          ${disabledStyles}
          ${className}
        `}
        {...rest}
      />

      {/* Helper Text or Error Message */}
      {errorMessage && (
        <p className="text-xs font-medium text-red-500 mt-1.5">
          {errorMessage}
        </p>
      )}
      {helperText && !errorMessage && (
        <p className="text-xs font-medium text-white-500 mt-1.5">
          {helperText}
        </p>
      )}
    </div>
  );
}
