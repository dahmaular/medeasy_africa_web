import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    'h-12 px-5 rounded-md font-heading font-semibold text-body transition-all duration-normal ease-standard min-w-[44px] min-h-[44px]';

  const variantStyles = {
    primary:
      'bg-gradient-cta text-text-onPrimary shadow-glow hover:shadow-glow-hover hover:-translate-y-1 hover:scale-105 active:translate-y-0 active:scale-100 disabled:opacity-40 disabled:cursor-not-allowed animate-glowPulse',
    secondary:
      'bg-transparent border-2 border-primary-deepGreen dark:border-primary-lightGreen text-primary-deepGreen dark:text-primary-lightGreen hover:bg-primary-deepGreen dark:hover:bg-primary-lightGreen hover:bg-opacity-5 dark:hover:bg-opacity-10 hover:-translate-y-0.5 active:translate-y-0',
    ghost: 'bg-transparent text-text-primary dark:text-white hover:underline hover:scale-105 active:scale-100',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
