import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  required?: boolean;
  variant?: 'primary' | 'secondary' | 'neutral';
  appearance?: 'solid' | 'outline';
  leftIcon?: ReactNode;
  inputClassName?: string;
}

const themeStyles = {
  primary: {
    solid: "bg-primary-50 border border-primary-200 text-black-900 placeholder:text-white-400 focus:bg-white-00 focus:border-primary-500 focus:ring-2 focus:ring-primary-100",
    outline: "bg-white-00 border border-white-300 text-black-900 placeholder:text-white-400 hover:border-primary-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100",
  },
  secondary: {
    solid: "bg-secondary-50 border border-secondary-200 text-black-900 placeholder:text-white-400 focus:bg-white-00 focus:border-secondary-500 focus:ring-2 focus:ring-secondary-100",
    outline: "bg-white-00 border border-white-300 text-black-900 placeholder:text-white-400 hover:border-secondary-300 focus:border-secondary-500 focus:ring-2 focus:ring-secondary-100",
  },
  neutral: {
    solid: "bg-white-100 border border-white-200 text-black-900 placeholder:text-white-400 focus:bg-white-00 focus:border-white-400 focus:ring-2 focus:ring-white-100",
    outline: "bg-white-00 border border-white-300 text-black-900 placeholder:text-white-400 hover:border-white-400 focus:border-white-500 focus:ring-2 focus:ring-white-100",
  },
} as const;

export default function TextInput({
  label,
  helperText,
  errorMessage,
  required = false,
  variant = 'primary',
  appearance = 'outline',
  leftIcon,
  inputClassName,
  disabled,
  className,
  id,
  type = 'text',
  ...rest
}: TextInputProps) {
  return (
    <div className="w-full">
      {label && (
        <label 
          htmlFor={id}
          className="block text-sm font-semibold text-black-900 mb-2"
        >
          {label}
          {required && <span className="text-error-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {leftIcon ? (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white-300">
            {leftIcon}
          </span>
        ) : null}

        <input
          id={id}
          type={type}
          disabled={disabled}
          className={cn(
            "w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out focus:outline-none",
            leftIcon ? 'pl-10' : null,
            themeStyles[variant][appearance],
            errorMessage && "border-error-500 focus:ring-error-100",
            disabled
              ? "bg-white-100 text-white-400 border border-white-200 cursor-not-allowed"
              : "cursor-text",
            inputClassName,
            className,
          )}
          {...rest}
        />
      </div>

      {errorMessage && (
        <p className="text-xs font-medium text-error-500 mt-1.5">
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
