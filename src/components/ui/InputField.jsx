import { forwardRef, useId } from 'react';
import { cn } from '../../utils/cn.js';

const InputField = forwardRef(
  (
    {
      label,
      hint,
      error,
      className,
      inputClassName,
      required,
      id: providedId,
      type = 'text',
      ...props
    },
    ref,
  ) => {
    const reactId = useId();
    const inputId = providedId ?? reactId;

    return (
      <div className={cn('space-y-2', className)}>
        {label && (
          <label htmlFor={inputId} className="block text-sm font-semibold text-slate-600">
            {label}
            {required ? <span className="ml-1 text-red-500">*</span> : null}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          type={type}
          required={required}
          className={cn(
            'w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-700 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 placeholder:text-slate-400',
            error && 'border-red-300 focus:border-red-400 focus:ring-red-200',
            inputClassName,
          )}
          {...props}
        />
        {hint && !error && <p className="text-xs text-slate-400">{hint}</p>}
        {error && <p className="text-xs font-medium text-red-500">{error}</p>}
      </div>
    );
  },
);

InputField.displayName = 'InputField';

export default InputField;
