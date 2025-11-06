import { cn } from '../../utils/cn.js';

const Card = ({
  as: Component = 'div',
  className,
  padding = 'p-6',
  tone = 'default',
  ...props
}) => {
  const toneClasses = {
    default: 'border-slate-200 bg-white',
    tinted: 'border-indigo-100 bg-indigo-50',
    outline: 'border-slate-300 bg-white',
  };

  return (
    <Component
      className={cn(
        'rounded-3xl border shadow-sm transition-shadow duration-200 ease-out hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2',
        toneClasses[tone] ?? toneClasses.default,
        padding,
        className,
      )}
      {...props}
    />
  );
};

export default Card;
