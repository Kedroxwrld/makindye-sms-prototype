import { useEffect } from 'react';
import { AlertCircle, ChevronLeft, ChevronRight, Inbox, Lock, X } from 'lucide-react';
import { cn } from '../lib/utils';

const MODAL_SIZES = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  wide: 'max-w-5xl',
  report: 'max-w-3xl',
};

export function Modal({ open, onClose, title, subtitle, icon: Icon, children, footer, size = 'lg', printSheet = false }) {
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay fixed inset-0 z-50 overflow-y-auto bg-navy-950/55 p-3 backdrop-blur-[3px] animate-fadeIn sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div className="flex min-h-full items-center justify-center py-2 sm:py-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className={cn('modal-panel relative w-full animate-slideUp overflow-hidden rounded-2xl bg-white shadow-float', MODAL_SIZES[size])}
          onMouseDown={(event) => event.stopPropagation()}
        >
          {title && (
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
              <div className="flex items-start gap-3">
                {Icon && (
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                )}
                <div>
                  <h2 className="text-lg font-bold tracking-tight text-navy-900">{title}</h2>
                  {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
                </div>
              </div>
              <button type="button" onClick={onClose} className="icon-btn -mr-1 -mt-1 shrink-0" aria-label="Close dialog">
                <X size={18} />
              </button>
            </div>
          )}

          <div className={cn('modal-body max-h-[calc(100vh-11rem)] overflow-y-auto px-5 py-5 sm:px-6', printSheet && 'print-sheet')}>
            {children}
          </div>

          {footer && <div className="no-print border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:px-6">{footer}</div>}
        </div>
      </div>
    </div>
  );
}

export function Drawer({ open, onClose, children, label = 'Details panel' }) {
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-navy-950/50 backdrop-blur-[2px] animate-fadeIn"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="absolute right-0 top-0 flex h-full w-full max-w-xl animate-slideInRight flex-col bg-white shadow-float"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

const BADGE_TONES = {
  navy: 'bg-navy-50 text-navy-700 ring-navy-600/15',
  gold: 'bg-gold-50 text-gold-800 ring-gold-600/20',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  red: 'bg-rose-50 text-rose-700 ring-rose-600/15',
  amber: 'bg-amber-50 text-amber-800 ring-amber-600/20',
  sky: 'bg-sky-50 text-sky-700 ring-sky-600/15',
  slate: 'bg-slate-100 text-slate-600 ring-slate-500/10',
  white: 'bg-white/10 text-white ring-white/20',
};

export function Badge({ tone = 'slate', children, dot = false, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset whitespace-nowrap',
        BADGE_TONES[tone],
        className,
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', tone === 'green' ? 'bg-emerald-500' : tone === 'red' ? 'bg-rose-500' : tone === 'gold' ? 'bg-gold-500' : 'bg-navy-500')} />}
      {children}
    </span>
  );
}

export function ProgressBar({ value, className, barClassName = 'bg-navy-700', height = 'h-2' }) {
  const width = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className={cn('w-full overflow-hidden rounded-full bg-slate-100', height, className)}>
      <div className={cn('h-full rounded-full transition-all duration-700 ease-out', barClassName)} style={{ width: `${width}%` }} />
    </div>
  );
}

export function RingProgress({ value, size = 124, stroke = 11, color = '#C59B27', track = '#E4EBF3', children }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const offset = circumference - (clamped / 100) * circumference;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 800ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

const AVATAR_TONES = [
  'bg-navy-100 text-navy-800',
  'bg-gold-100 text-gold-800',
  'bg-emerald-100 text-emerald-800',
  'bg-sky-100 text-sky-800',
  'bg-rose-100 text-rose-800',
  'bg-violet-100 text-violet-800',
];

export function Avatar({ name = '', size = 'md', tone, className }) {
  const sizes = {
    xs: 'h-8 w-8 text-[10px]',
    sm: 'h-9 w-9 text-[11px]',
    md: 'h-10 w-10 text-xs',
    lg: 'h-14 w-14 text-base',
    xl: 'h-20 w-20 text-2xl',
  };
  const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % AVATAR_TONES.length;
  const initials = name
    .replace(/^(Mr|Mrs|Ms|Dr|Sr|Sister)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
  return (
    <div
      className={cn(
        'flex shrink-0 select-none items-center justify-center rounded-full font-bold tracking-wide',
        sizes[size],
        tone || AVATAR_TONES[index],
        className,
      )}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

const STAT_TONES = {
  navy: { icon: 'bg-navy-50 text-navy-700', value: 'text-navy-900' },
  gold: { icon: 'bg-gold-50 text-gold-700', value: 'text-navy-900' },
  red: { icon: 'bg-rose-50 text-rose-600', value: 'text-navy-900' },
  green: { icon: 'bg-emerald-50 text-emerald-600', value: 'text-navy-900' },
};

export function StatCard({ label, value, sub, icon: Icon, tone = 'navy', footer }) {
  const styles = STAT_TONES[tone];
  return (
    <div className="card relative overflow-hidden p-5">
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-slate-500">{label}</p>
          <p className={cn('mt-2 truncate text-[25px] font-extrabold leading-none tracking-tight', styles.value)} title={value}>
            {value}
          </p>
        </div>
        {Icon && (
          <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', styles.icon)}>
            <Icon size={19} strokeWidth={2} />
          </div>
        )}
      </div>
      <div className="relative z-10 mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">{footer || sub}</div>
      <span className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-slate-50" />
    </div>
  );
}

export function EmptyState({ title = 'Nothing here yet', description, icon: Icon = Inbox, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <Icon size={26} />
      </div>
      <h3 className="text-sm font-bold text-slate-800">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-slate-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Pagination({ page, pageCount, from, to, total, onPage, label = 'records' }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-4 py-3">
      <p className="text-xs text-slate-500">
        Showing <span className="font-semibold text-slate-700">{from}</span>–<span className="font-semibold text-slate-700">{to}</span> of{' '}
        <span className="font-semibold text-slate-700">{total.toLocaleString()}</span> {label}
      </p>
      <div className="flex items-center gap-1.5">
        <button type="button" className="btn-outline btn-sm" onClick={() => onPage(page - 1)} disabled={page <= 1}>
          <ChevronLeft size={14} /> Prev
        </button>
        <span className="px-2 text-xs font-semibold text-slate-600">
          Page {page} of {Math.max(1, pageCount)}
        </span>
        <button type="button" className="btn-outline btn-sm" onClick={() => onPage(page + 1)} disabled={page >= pageCount}>
          Next <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

export function LockedButton({ children, onClick, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn('btn-outline group relative border-dashed text-slate-400 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-500', className)}
      title="Restricted for your current role"
    >
      <Lock size={14} />
      {children}
    </button>
  );
}

export function InlineAlert({ tone = 'red', children }) {
  const tones = {
    red: 'border-rose-200 bg-rose-50 text-rose-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-800',
    navy: 'border-navy-200 bg-navy-50 text-navy-700',
    green: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  };
  return (
    <div className={cn('flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium', tones[tone])}>
      <AlertCircle size={15} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  );
}

export function Field({ label, hint, error, children, className }) {
  return (
    <div className={className}>
      {label && <label className="label">{label}</label>}
      {children}
      {error ? <p className="mt-1.5 text-[11px] font-medium text-rose-600">{error}</p> : hint ? <p className="mt-1.5 text-[11px] text-slate-400">{hint}</p> : null}
    </div>
  );
}
