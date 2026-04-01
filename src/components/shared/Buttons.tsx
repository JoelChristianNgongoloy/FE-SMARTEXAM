import React, { type ButtonHTMLAttributes,type ReactNode } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'neutral';
  appearance?: 'solid' | 'soft' | 'outline' | 'transparent';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  appearance = 'solid',
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = '',
  disabled,
  ...rest
}: ButtonProps) {
  
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ease-in-out focus:outline-none";
  const widthStyle = fullWidth ? "w-full" : "w-auto";
  
  const disabledStyles = disabled 
    ? "disabled:bg-white-100 disabled:text-white-400 disabled:border-white-200 disabled:cursor-not-allowed disabled:shadow-none" 
    : "cursor-pointer active:scale-[0.98]";

  const getThemeStyles = () => {
    const styles = {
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
      neutral: {
        solid: "bg-white-100 text-black-900 hover:bg-white-200 active:bg-white-300 border border-transparent",
        soft: "bg-white-00 text-black-700 hover:bg-white-100 active:bg-white-200 border border-transparent",
        outline: "bg-transparent border border-white-300 text-black-900 hover:bg-white-100 active:bg-white-200",
        transparent: "bg-transparent text-black-900 hover:bg-white-100 active:bg-white-200 border border-transparent",
      }
    };

    return styles[variant][appearance];
  };

  return (
    <button
      disabled={disabled}
      className={`
        ${baseStyles} 
        ${widthStyle} 
        ${getThemeStyles()} 
        ${disabledStyles} 
        ${className}
      `}
      {...rest}
    >
      {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
      
      <span>{children}</span>
      
      {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </button>
  );
}