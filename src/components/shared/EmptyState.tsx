import type { ReactNode } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon: IconDefinition;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white-100 bg-white-00 p-8 text-center shadow-sm',
        className,
      )}
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-500">
        <FontAwesomeIcon icon={icon} className="h-5 w-5" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-black-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-white-500">{description}</p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}