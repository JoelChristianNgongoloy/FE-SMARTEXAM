import type { ReactNode } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  icon?: IconDefinition;
  helperText?: string;
  accent?: ReactNode;
  className?: string;
}

export default function StatCard({
  label,
  value,
  icon,
  helperText,
  accent,
  className,
}: StatCardProps) {
  return (
    <div className={cn('rounded-2xl border border-white-100 bg-white-00 p-6 shadow-sm', className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-black-900">{value}</p>
          {helperText ? <p className="mt-2 text-xs text-white-400">{helperText}</p> : null}
        </div>
        {icon ? (
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-500">
            <FontAwesomeIcon icon={icon} className="h-4 w-4" />
          </div>
        ) : null}
      </div>
      {accent ? <div className="mt-4">{accent}</div> : null}
    </div>
  );
}