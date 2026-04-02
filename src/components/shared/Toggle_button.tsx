import React from 'react'
import type { InputHTMLAttributes } from "react"

export interface Toggle_button_props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label?: string;
}

export default function Toggle_button ({
    label,
    className = '',
    disabled = false,
    ...rest
}: Toggle_button_props) {
    return (
        <label className={`inline-flex items-center ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} ${className}`}>
      <div className="relative">
        <input
          type="checkbox"
          className="sr-only peer"
          disabled={disabled}
          {...rest}
        />
        
        <div className={`
          block w-12 h-7 rounded-full transition-colors duration-200 ease-in-out
          bg-white-200 peer-checked:bg-primary-500
        `}></div>
        
        <div className={`
          absolute left-1 top-1 bg-white-00 w-5 h-5 rounded-full transition-transform duration-200 ease-in-out
          peer-checked:translate-x-5 shadow-sm
        `}></div>
      </div>

      {label && (
        <span className={`ml-3 text-sm font-medium ${disabled ? 'text-white-400' : 'text-black-900'}`}>
          {label}
        </span>
      )}
    </label>
    )
} 
