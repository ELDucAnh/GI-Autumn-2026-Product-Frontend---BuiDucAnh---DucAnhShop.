import { twMerge } from 'tailwind-merge';
import { clsx } from 'clsx';
import { Loader2 } from 'lucide-react';

export const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'md',
  isLoading = false,
  disabled,
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center uppercase tracking-widest font-inter font-medium transition-all duration-300';
  
  const variants = {
    primary: 'bg-black text-white hover:bg-[#333333]',
    outline: 'bg-transparent text-black border border-black hover:bg-black hover:text-white',
    hero: 'bg-black text-white rounded-full hover:scale-105 hover:bg-[#333333]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base w-full',
    hero: 'px-16 py-5 text-base',
  };

  return (
    <button
      className={twMerge(
        clsx(
          baseStyles,
          variants[variant],
          sizes[size],
          (disabled || isLoading) && 'opacity-70 cursor-not-allowed pointer-events-none',
          className
        )
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : null}
      {children}
    </button>
  );
};
