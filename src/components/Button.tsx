import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'small' | 'medium' | 'block';
  variant?: 'primary' | 'secondary' | 'transparent';
  type: 'button' | 'submit';
  icon?: React.ReactNode;
  className?: string;
  loading?: boolean;
}

const Button = ({
  size = 'medium',
  variant = 'primary',
  type,
  icon,
  children = '',
  className,
  loading = false,
  disabled,
  ...props
}: ButtonProps) => {
  const sizeClasses = {
    small: 'h-11 px-4 text-sm',
    medium: 'px-5',
    block: 'w-full px-5',
  };

  const variantClasses = {
    primary:
      'bg-primary text-primary-contrast border-transparent hover:bg-primaryDark',
    secondary:
      'bg-field-background text-secondary-contrast border-transparent hover:bg-gray-300',
    transparent:
      'bg-transparent text-secondary-contrast border border-border-gray hover:bg-gray-100',
  };

  return (
    <button
      type={type}
      className={cn(
        'rounded-xl h-[52px] text-base leading-6 font-semibold border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-900/40 flex items-center justify-center',
        sizeClasses[size],
        variantClasses[variant],
        'text-white',
        loading || disabled ? 'opacity-60 cursor-not-allowed' : '',
        className,
      )}
      disabled={loading || disabled}
      aria-busy={loading}
      {...props}
    >
      {icon && !loading && (
        <span className={`mr-2 ${size === 'block' ? 'text-white' : ''}`}>
          {icon}
        </span>
      )}
      <span className="flex-1 flex items-center justify-center text-center whitespace-nowrap">
        {children}
      </span>
    </button>
  );
};

export default Button;
