import { forwardRef } from 'react';
import { cn } from '../../utils/cn.js';

const variantClasses = {
  primary:
    'bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:ring-indigo-500 disabled:bg-indigo-300 disabled:text-indigo-100',
  secondary:
    'bg-white text-slate-700 border border-slate-200 hover:text-indigo-600 hover:border-indigo-400 focus-visible:ring-indigo-500 disabled:bg-slate-100 disabled:text-slate-400',
  subtle:
    'bg-indigo-50 text-indigo-600 hover:bg-indigo-100 focus-visible:ring-indigo-400 disabled:bg-indigo-100 disabled:text-indigo-300',
  danger:
    'bg-red-600 text-white hover:bg-red-500 focus-visible:ring-red-500 disabled:bg-red-300 disabled:text-red-100',
  ghost:
    'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 focus-visible:ring-indigo-400 disabled:text-slate-400 disabled:hover:bg-transparent',
};

const sizeClasses = {
  sm: 'h-9 px-3 text-xs font-semibold',
  md: 'h-10 px-4 text-sm font-semibold',
  lg: 'h-12 px-6 text-base font-semibold',
  icon: 'h-10 w-10',
};

const Button = forwardRef(
  ({ as: Component = 'button', variant = 'primary', size = 'md', className, ...props }, ref) => (
    <Component
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center rounded-xl transition duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed',
        variantClasses[variant] ?? variantClasses.primary,
        sizeClasses[size] ?? sizeClasses.md,
        className,
      )}
      {...props}
    />
  ),
);

Button.displayName = 'Button';

export default Button;
