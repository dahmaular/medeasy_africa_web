import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'info' | 'success' | 'neutral';
  className?: string;
}

export function Badge({
  children,
  variant = 'neutral',
  className = '',
}: BadgeProps) {
  const baseStyles = 'rounded-round px-2.5 py-1.5 text-body-sm font-medium';

  const variantStyles = {
    info: 'bg-semantic-info text-text-onPrimary',
    success: 'bg-semantic-success text-text-onPrimary',
    neutral: 'bg-background-muted dark:bg-gray-700 text-text-primary dark:text-gray-200',
  };

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
}
