import React from 'react';
import type { InputHTMLAttributes } from 'react';

export interface RadioOptionsProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    title: string;
    description?: string;
    isError?: boolean;
}

export default function RadioOptions({
    title,
    description,
    isError = false,
    className = '',
    id,
    ...rest
}: RadioOptionsProps) {
    const inputId = id || `radio-${title.replace(/\s+/g, '-').toLowerCase()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const isChecked = rest.checked;
    const isDisabled = rest.disabled;

    return (
        <label 
            htmlFor={inputId}
            className={`
                group relative flex items-start gap-4 rounded-xl border p-4 transition-all duration-200
                /* Mengatur kursor dan opacity jika disabled */
                ${isDisabled ? 'cursor-not-allowed opacity-60 bg-white-50 border-white-200' : 'cursor-pointer'}
                
                /* Styling Kotak Luar (Hanya berlaku jika TIDAK disabled) */
                ${!isDisabled && isError ? 'border-error-500 bg-error-50' : ''}
                ${!isDisabled && !isError && isChecked ? 'border-primary-500 bg-primary-50' : ''}
                ${!isDisabled && !isError && !isChecked ? 'border-white-100 bg-white-00 hover:bg-white-50' : ''}
                ${className}
            `}
        >
            <input
                type="radio"
                id={inputId}
                className="sr-only" // Disembunyikan, kita pakai UI kustom di bawah
                {...rest}
            />

            {/* Lingkaran Luar Radio */}
            <div className={`
                mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors
                ${isDisabled ? 'border-white-300 bg-white-100' : ''}
                ${!isDisabled && isError ? 'border-error-500' : ''}
                ${!isDisabled && !isError && isChecked ? 'border-primary-500' : ''}
                ${!isDisabled && !isError && !isChecked ? 'border-white-300 group-hover:border-primary-300' : ''}
            `}>
                {/* Titik Dalam Radio (Membesar saat checked) */}
                <div className={`
                    h-2.5 w-2.5 rounded-full transition-transform duration-200
                    ${isChecked ? 'scale-100' : 'scale-0'}
                    ${isDisabled ? 'bg-white-400' : isError ? 'bg-error-500' : 'bg-primary-500'}
                `} />
            </div>

            {/* Teks Konten */}
            <div className="flex flex-col">
                {/* Teks dibuat sedikit lebih pucat kalau disabled */}
                <span className={`text-sm font-semibold ${isDisabled ? 'text-white-500' : 'text-black-900'}`}>
                    {title}
                </span>
                {description && (
                    <span className={`mt-1 text-xs leading-relaxed ${isDisabled ? 'text-white-400' : 'text-white-500'}`}>
                        {description}
                    </span>
                )}
            </div>
        </label>
    )
}