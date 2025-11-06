import { cn } from '../../utils/cn.js';

const SectionHeader = ({ title, subtitle, action, className }) => (
  <div
    className={cn(
      'flex flex-col gap-4 border-b border-slate-200 pb-5 text-slate-700 md:flex-row md:items-center md:justify-between',
      className,
    )}
  >
    <div className="space-y-2">
      <h2 className="text-xl font-semibold tracking-tight text-slate-900">{title}</h2>
      {subtitle ? <p className="max-w-prose text-sm text-slate-500">{subtitle}</p> : null}
    </div>
    {action ? <div className="flex shrink-0 items-center gap-3">{action}</div> : null}
  </div>
);

export default SectionHeader;
