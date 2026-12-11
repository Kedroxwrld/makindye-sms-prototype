import { useEffect, useRef, useState } from 'react';
import {
  Briefcase, CalendarDays, Check, ChevronDown, Cloud, GraduationCap, LayoutDashboard,
  Lock, Menu, RefreshCw, RotateCcw, ShieldCheck, Users, Wallet, X, ClipboardList,
} from 'lucide-react';
import { ROLE_ORDER, ROLES, TERM } from '../data/seed';
import { cn } from '../lib/utils';
import { Avatar } from './ui';

export const NAV_ITEMS = [
  { key: 'dashboard', label: 'Executive Overview', short: 'Overview', navLabel: 'Executive Overview', icon: LayoutDashboard },
  { key: 'students', label: 'Students & Admissions', short: 'Students', navLabel: 'Students', icon: Users },
  { key: 'fees', label: 'Fees, Balances & Receipts', short: 'Fees', navLabel: 'Fees & Receipts', icon: Wallet },
  { key: 'exams', label: 'Examinations & Report Cards', short: 'Examinations', navLabel: 'Examinations', icon: ClipboardList },
  { key: 'staff', label: 'Staff & HR Administration', short: 'Staff & HR', navLabel: 'Staff & HR', icon: Briefcase },
];

function SchoolCrest({ size = 'md' }) {
  const dimensions = size === 'lg' ? 'h-14 w-14' : 'h-11 w-11';
  return (
    <div className={cn('relative flex shrink-0 items-center justify-center rounded-xl bg-gold-500 shadow-soft', dimensions)}>
      <GraduationCap size={size === 'lg' ? 28 : 22} className="text-navy-950" strokeWidth={2.2} />
      <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-navy-900 bg-white">
        <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
      </span>
    </div>
  );
}

function SidebarContent({ role, view, onNavigate, perms, badges, onClose }) {
  return (
    <>
      <div className="flex items-center gap-3 px-5 pb-6 pt-6">
        <SchoolCrest />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-bold leading-tight text-white">Makindye Secondary</p>
          <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-300">Integrated SMS</p>
        </div>
        {onClose && (
          <button type="button" onClick={onClose} className="ml-auto rounded-lg p-1.5 text-slate-300 hover:bg-white/10 lg:hidden" aria-label="Close menu">
            <X size={18} />
          </button>
        )}
      </div>

      <div className="mx-3 mb-5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Academic term</p>
          <span className="rounded-md bg-gold-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-gold-300">Live</span>
        </div>
        <p className="mt-1.5 text-sm font-bold text-white">{TERM.label} · {TERM.year}</p>
        <p className="text-[11px] text-slate-400">{TERM.week}</p>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-4">
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Workspace</p>
        <nav className="space-y-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const allowed = perms[item.key];
            const active = view === item.key;
            const count = badges?.[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate(item.key)}
                className={cn('nav-item group relative', active && 'nav-item-active', !allowed && 'text-slate-500 hover:bg-white/5 hover:text-slate-400')}
                title={allowed ? item.label : `${item.label} — restricted for ${role.label}`}
              >
                {active && <span className="absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-gold-400" />}
                <item.icon size={18} strokeWidth={2} className={cn('shrink-0', active ? 'text-gold-300' : 'text-slate-400 group-hover:text-white')} />
                <span className="flex-1 truncate text-left">{item.navLabel || item.label}</span>
                {!allowed ? (
                  <Lock size={13} className="text-slate-500" />
                ) : count ? (
                  <span className={cn('rounded-md px-1.5 py-0.5 text-[10px] font-bold tabular-nums', active ? 'bg-gold-500/20 text-gold-200' : 'bg-white/10 text-slate-300')}>
                    {count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="mt-7 rounded-xl border border-gold-500/20 bg-gradient-to-br from-gold-500/10 to-transparent p-3.5">
          <div className="flex items-center gap-2 text-gold-300">
            <ShieldCheck size={14} />
            <p className="text-[10px] font-bold uppercase tracking-[0.12em]">Role-based access</p>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
            Signed in as <span className="font-semibold text-slate-200">{role.label}</span>.{' '}
            {NAV_ITEMS.every((item) => perms[item.key])
              ? 'Full access to all five workspaces.'
              : 'Some workspaces are restricted for this role.'}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.05] p-3">
          <Avatar name={role.name} size="sm" className="bg-gold-500 text-navy-950" />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">{role.name}</p>
            <p className="truncate text-[10px] text-slate-400">{role.title}</p>
          </div>
          <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-emerald-400" title="Online" />
        </div>
        <p className="mt-3 flex items-center justify-between px-1 text-[9px] font-medium uppercase tracking-wider text-slate-500">
          <span>Hybrid Cloud · v2.4</span>
          <span className="flex items-center gap-1"><Cloud size={10} /> Synced</span>
        </p>
      </div>
    </>
  );
}

export function Sidebar({ mobileOpen, onClose, ...props }) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] flex-col bg-gradient-to-b from-navy-900 via-navy-800 to-navy-950 lg:flex">
        <SidebarContent {...props} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm animate-fadeIn" onClick={onClose} />
          <aside className="absolute inset-y-0 left-0 flex w-[86%] max-w-[300px] animate-slideInLeft flex-col bg-gradient-to-b from-navy-900 via-navy-800 to-navy-950 shadow-float">
            <SidebarContent {...props} onClose={onClose} />
          </aside>
        </div>
      )}
    </>
  );
}

function RoleSwitcher({ roleKey, onRoleChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const role = ROLES[roleKey];

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 max-w-[250px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white pl-1.5 pr-2.5 text-left shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Avatar name={role.name} size="xs" className="h-7 w-7 bg-navy-800 text-[10px] text-white" />
        <div className="hidden min-w-0 sm:block">
          <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">Role view</p>
          <p className="truncate text-[12px] font-bold leading-tight text-navy-900">{role.label}</p>
        </div>
        <ChevronDown size={14} className={cn('ml-auto shrink-0 text-slate-400 transition', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[310px] max-w-[calc(100vw-2rem)] animate-slideUp rounded-2xl border border-slate-200 bg-white p-2 shadow-float" role="listbox">
          <p className="px-2.5 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Switch role view</p>
          {ROLE_ORDER.map((key) => {
            const item = ROLES[key];
            const active = key === roleKey;
            return (
              <button
                key={key}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onRoleChange(key);
                  setOpen(false);
                }}
                className={cn('flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition hover:bg-slate-50', active && 'bg-navy-50/70')}
              >
                <Avatar name={item.name} size="xs" className={cn('mt-0.5 h-7 w-7 text-[10px]', active ? 'bg-navy-800 text-white' : 'bg-slate-100 text-slate-600')} />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-navy-900">{item.label}</span>
                  <span className="mt-0.5 block text-[10px] leading-snug text-slate-500">{item.name}</span>
                </span>
                {active && <Check size={14} className="mt-1 shrink-0 text-gold-600" />}
              </button>
            );
          })}
          <p className="border-t border-slate-100 px-2.5 pb-1 pt-2 text-[9px] leading-relaxed text-slate-400">
            Switching role updates navigation and action access instantly — no sign-out required.
          </p>
        </div>
      )}
    </div>
  );
}

function SyncPill({ syncInfo, onSync }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-50"
        title="Hybrid sync status"
      >
        <span className="pulse-dot" />
        <Cloud size={14} className="text-emerald-600" />
        <span className="hidden md:inline">Hybrid Sync: Online &amp; Backed Up</span>
        <span className="md:hidden">Online</span>
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[290px] max-w-[calc(100vw-2rem)] animate-slideUp rounded-2xl border border-slate-200 bg-white p-4 shadow-float">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-navy-900">Hybrid sync status</p>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Healthy
            </span>
          </div>
          <div className="mt-3 space-y-2 text-[11px]">
            <div className="flex justify-between"><span className="text-slate-500">Local device</span><span className="font-semibold text-slate-700">Online</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Cloud backup</span><span className="font-semibold text-slate-700">2,384 records</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Pending queue</span><span className="font-semibold text-emerald-600">0 records</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Last sync</span><span className="font-semibold text-slate-700">{syncInfo.lastSync}</span></div>
          </div>
          <button type="button" onClick={() => { onSync(); setOpen(false); }} className="btn-soft-navy btn-sm mt-3.5 w-full">
            <RefreshCw size={13} /> Sync now
          </button>
        </div>
      )}
    </div>
  );
}

export function Topbar({ role, roleKey, onRoleChange, view, onMenu, syncInfo, onSync, onReset }) {
  const current = NAV_ITEMS.find((item) => item.key === view);
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="flex h-[68px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button type="button" onClick={onMenu} className="icon-btn lg:hidden" aria-label="Open menu">
          <Menu size={20} />
        </button>
        <div className="hidden min-w-0 items-center gap-2 text-xs sm:flex">
          <span className="font-medium text-slate-400">Makindye SS</span>
          <span className="text-slate-300">/</span>
          <span className="truncate font-semibold text-navy-900">{current?.short}</span>
        </div>
        <div className="ml-auto flex items-center gap-2 sm:gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-semibold text-slate-500 xl:flex">
            <CalendarDays size={12} /> {TERM.label} · {TERM.year}
          </span>
          <SyncPill syncInfo={syncInfo} onSync={onSync} />
          <RoleSwitcher roleKey={roleKey} onRoleChange={onRoleChange} />
          <button
            type="button"
            onClick={onReset}
            className="flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-600 shadow-sm transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 sm:px-3"
            title="Restore the original demo data"
          >
            <RotateCcw size={14} />
            <span className="hidden xl:inline">Reset Demo Data</span>
          </button>
          <span className="hidden items-center gap-2 border-l border-slate-200 pl-3 lg:flex">
            <Avatar name={role.name} size="xs" className="h-8 w-8 bg-navy-800 text-[10px] text-white" />
            <span className="max-w-[110px]">
              <span className="block truncate text-[11px] font-bold text-navy-900">{role.short}</span>
              <span className="block text-[9px] font-medium uppercase tracking-wider text-slate-400">{role.label}</span>
            </span>
          </span>
        </div>
      </div>
    </header>
  );
}
