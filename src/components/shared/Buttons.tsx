import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'neutral';
  appearance?: 'solid' | 'soft' | 'outline' | 'transparent';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

const themeStyles = {
  primary: {
    solid: "bg-primary-500 text-white-00 hover:bg-primary-600 active:bg-primary-700 border border-transparent shadow-sm hover:shadow-md",
    soft: "bg-primary-50 text-primary-500 hover:bg-primary-100 active:bg-primary-200 border border-transparent",
    outline: "bg-transparent border border-primary-500 text-primary-500 hover:bg-primary-50 active:bg-primary-100",
    transparent: "bg-transparent text-primary-500 hover:bg-primary-50 active:bg-primary-100 border border-transparent",
  },
  secondary: {
    solid: "bg-secondary-500 text-white-00 hover:bg-secondary-600 active:bg-secondary-700 border border-transparent shadow-sm hover:shadow-md",
    soft: "bg-secondary-50 text-secondary-500 hover:bg-secondary-100 active:bg-secondary-200 border border-transparent",
    outline: "bg-transparent border border-secondary-500 text-secondary-500 hover:bg-secondary-50 active:bg-secondary-100",
    transparent: "bg-transparent text-secondary-500 hover:bg-secondary-50 active:bg-secondary-100 border border-transparent",
  },
  danger: {
    solid: "bg-red-500 text-white-00 hover:bg-red-600 active:bg-red-700 border border-transparent shadow-sm hover:shadow-md",
    soft: "bg-red-50 text-red-500 hover:bg-red-100 active:bg-red-200 border border-transparent",
    outline: "bg-transparent border border-red-500 text-red-500 hover:bg-red-50 active:bg-red-100",
    transparent: "bg-transparent text-red-500 hover:bg-red-50 active:bg-red-100 border border-transparent",
  },
  neutral: {
    solid: "bg-white-100 text-black-900 hover:bg-white-200 active:bg-white-300 border border-transparent",
    soft: "bg-white-00 text-black-700 hover:bg-white-100 active:bg-white-200 border border-transparent",
    outline: "bg-transparent border border-white-300 text-black-900 hover:bg-white-100 active:bg-white-200",
    transparent: "bg-transparent text-black-900 hover:bg-white-100 active:bg-white-200 border border-transparent",
  },
} as const;

export default function Button({
  children,
  variant = 'primary',
  appearance = 'solid',
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ease-in-out focus:outline-none",
        fullWidth ? "w-full" : "w-auto",
        themeStyles[variant][appearance],
        disabled
          ? "disabled:bg-white-100 disabled:text-white-400 disabled:border-white-200 disabled:cursor-not-allowed disabled:shadow-none"
          : "cursor-pointer active:scale-[0.98]",
        className,
      )}
      {...rest}
    >
      {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </button>
  );
}