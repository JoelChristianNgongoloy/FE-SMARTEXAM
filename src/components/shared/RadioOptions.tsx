import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface RadioOptionsProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    title: string;
    description?: string;
    isError?: boolean;
}

export default function RadioOptions({
    title,
    description,
    isError = false,
    className,
    id,
    ...rest
}: RadioOptionsProps) {
    const inputId = id || `radio-${title.replace(/\s+/g, '-').toLowerCase()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const isChecked = rest.checked;
    const isDisabled = rest.disabled;

    return (
        <label 
            htmlFor={inputId}
            className={cn(
                "group relative flex items-start gap-4 rounded-xl border p-4 transition-all duration-200",
                isDisabled && "cursor-not-allowed opacity-60 bg-white-50 border-white-200",
                !isDisabled && isError && "border-error-500 bg-error-50",
                !isDisabled && !isError && isChecked && "border-primary-500 bg-primary-50",
                !isDisabled && !isError && !isChecked && "border-white-100 bg-white-00 hover:bg-white-50",
                !isDisabled && "cursor-pointer",
                className,
            )}
        >
            <input
                type="radio"
                id={inputId}
                className="sr-only"
                {...rest}
            />

            {/* Radio Circle */}
            <div className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                isDisabled && "border-white-300 bg-white-100",
                !isDisabled && isError && "border-error-500",
                !isDisabled && !isError && isChecked && "border-primary-500",
                !isDisabled && !isError && !isChecked && "border-white-300 group-hover:border-primary-300",
            )}>
                <div className={cn(
                    "h-2.5 w-2.5 rounded-full transition-transform duration-200",
                    isChecked ? "scale-100" : "scale-0",
                    isDisabled ? "bg-white-400" : isError ? "bg-error-500" : "bg-primary-500",
                )} />
            </div>

            {/* Text Content */}
            <div className="flex flex-col">
                <span className={cn("text-sm font-semibold", isDisabled ? "text-white-500" : "text-black-900")}>
                    {title}
                </span>
                {description && (
                    <span className={cn("mt-1 text-xs leading-relaxed", isDisabled ? "text-white-400" : "text-white-500")}>
                        {description}
                    </span>
                )}
            </div>
        </label>
    )
}