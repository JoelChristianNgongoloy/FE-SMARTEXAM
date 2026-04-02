import React from 'react';
import type { HTMLAttributes } from 'react';

// --- TYPES ---
export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  progress: number;
  label?: string;
}

// --- MAIN COMPONENT ---
export default function ProgressBar({
  progress = 0,
  label,
  className = '',
  ...rest
}: ProgressBarProps) {
  const clampedProgress = Math.max(0, Math.min(100, Math.round(progress)));

  return (
    <div className={`w-full flex flex-col ${className}`} {...rest}>
      {label && (
        <div className="text-xs font-semibold text-blank-700 mb-2">{label}</div>
      )}
      
      <div className="flex items-center gap-4 w-full">
        
        <div className="flex-1 bg-white-100 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-primary-500 h-full rounded-full transition-all duration-300 ease-in-out"
            style={{ width: `${clampedProgress}%` }}
          />
        </div>
        
        <div className="text-xs font-medium text-white-400 whitespace-nowrap w-9 text-right shrink-0">
          {clampedProgress}%
        </div>

      </div>
    </div>
  );
}