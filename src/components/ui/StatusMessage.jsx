import { cn } from '../../utils/cn.js';

const toneClasses = {
  info: 'border-sky-200 bg-sky-50 text-sky-700',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  warning: 'border-amber-200 bg-amber-50 text-amber-700',
  danger: 'border-red-200 bg-red-50 text-red-600',
  neutral: 'border-slate-200 bg-slate-50 text-slate-600',
};

const StatusMessage = ({ tone = 'neutral', icon, title, children, className }) => (
  <div
    className={cn(
      'flex gap-3 rounded-2xl border px-4 py-3 text-sm leading-relaxed shadow-sm',
      toneClasses[tone] ?? toneClasses.neutral,
      className,
    )}
  >
    {icon ? <span aria-hidden="true" className="mt-0.5 text-base">{icon}</span> : null}
    <div className="space-y-1">
      {title ? <p className="font-semibold">{title}</p> : null}
      <div>{children}</div>
    </div>
  </div>
);

export default StatusMessage;
