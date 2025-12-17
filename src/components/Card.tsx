import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'glass';
  hover?: boolean;
  className?: string;
}

export function Card({
  children,
  variant = 'default',
  hover = true,
  className = '',
}: CardProps) {
  const baseStyles =
    'rounded-lg p-6 transition-all duration-normal ease-standard';

  const variantStyles = {
    default: 'bg-background-surface dark:bg-gray-800 shadow-sm dark:shadow-gray-900/50',
    glass:
      'bg-gradient-glass dark:bg-gray-800/50 backdrop-blur-glass border border-primary-lightGreen dark:border-primary-green border-opacity-12',
  };

  const hoverStyles = hover
    ? 'hover:-translate-y-1.5 hover:shadow-md hover:shadow-primary-mint/20 dark:hover:shadow-primary-aqua/20 hover:scale-[1.02] cursor-pointer group'
    : '';

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
