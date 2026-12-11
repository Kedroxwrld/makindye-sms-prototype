import { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, BellRing, BookOpen, Briefcase, Clock3, FileText, GraduationCap,
  Lock, Plus, Receipt, RefreshCw, TriangleAlert, UserPlus, Users, Wallet,
} from 'lucide-react';
import { TERM } from '../data/seed';
import { cn, formatCompactUGX, formatNumber, todayLong } from '../lib/utils';
import { Badge, ProgressBar, RingProgress, StatCard } from '../components/ui';

const ACTIVITY_META = {
  payment: { icon: Wallet, bg: 'bg-emerald-50 text-emerald-600' },
  admission: { icon: UserPlus, bg: 'bg-navy-50 text-navy-600' },
  academics: { icon: BookOpen, bg: 'bg-gold-50 text-gold-700' },
  staff: { icon: Briefcase, bg: 'bg-violet-50 text-violet-600' },
  reminder: { icon: BellRing, bg: 'bg-amber-50 text-amber-600' },
  system: { icon: RefreshCw, bg: 'bg-sky-50 text-sky-600' },
};

function QuickAction({ icon: Icon, title, description, tone = 'navy', locked, lockHint, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group flex items-start gap-3 rounded-xl border p-3.5 text-left transition duration-150',
        locked
          ? 'border-dashed border-slate-200 bg-slate-50/50 hover:border-slate-300'
          : 'border-slate-200 bg-white hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-soft',
      )}
      title={locked ? lockHint : title}
    >
      <span
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
          locked ? 'bg-slate-100 text-slate-400' : tone === 'gold' ? 'bg-gold-50 text-gold-700' : tone === 'red' ? 'bg-rose-50 text-rose-600' : 'bg-navy-50 text-navy-700',
        )}
      >
        <Icon size={17} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn('flex items-center gap-1.5 text-xs font-bold', locked ? 'text-slate-500' : 'text-navy-900')}>
          {title}
          {locked ? <Lock size={11} className="text-slate-400" /> : <ArrowUpRight size={12} className="text-slate-300 transition group-hover:text-navy-600" />}
        </span>
        <span className="mt-0.5 block text-[10px] leading-snug text-slate-500">{locked ? lockHint : description}</span>
      </span>
    </button>
  );
}

export default function Dashboard({ students, metrics, activities, perms, actions, role }) {
  const [showAllActivity, setShowAllActivity] = useState(false);
  const visibleActivities = showAllActivity ? activities.slice(0, 12) : activities.slice(0, 6);
  const boarding = students.filter((student) => student.residence === 'Boarding').length;
  const day = students.length - boarding;
  const boardingPercent = Math.round((boarding / students.length) * 100);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">Executive command centre</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy-900">Good morning, {role.short}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {todayLong()} · {TERM.label} {TERM.year} · {TERM.week}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="green" dot>Live data</Badge>
          <span className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-slate-500">
            <GraduationCap size={12} className="text-navy-600" /> {students.length.toLocaleString()} learners · 18 streams
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total enrollment"
          value={formatNumber(students.length)}
          icon={Users}
          tone="navy"
          footer={<><span className="font-semibold text-emerald-600">+18</span> new admissions this term</>}
        />
        <StatCard
          label="Term fees collected"
          value={formatCompactUGX(metrics.collected)}
          icon={Wallet}
          tone="gold"
          footer={
            <div className="w-full">
              <div className="flex items-center justify-between text-[10px]">
                <span>{metrics.collectionRate}% collected</span>
                <span className="font-semibold text-slate-600">{formatCompactUGX(metrics.expected)} expected</span>
              </div>
              <ProgressBar value={metrics.collectionRate} className="mt-1.5" height="h-1.5" barClassName="bg-gold-500" />
            </div>
          }
        />
        <StatCard
          label="Outstanding balances"
          value={formatCompactUGX(metrics.outstanding)}
          icon={TriangleAlert}
          tone="red"
          footer={<><span className="font-semibold text-rose-600">{metrics.defaultersCount.toLocaleString()}</span> accounts above UGX 200k</>}
        />
        <StatCard
          label="Active staff"
          value={formatNumber(metrics.activeStaff)}
          icon={Briefcase}
          tone="green"
          footer={<>{metrics.teaching} teaching · {metrics.support} support</>}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="space-y-5 xl:col-span-2">
          <section className="card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="flex items-center gap-2 text-sm font-bold text-navy-900">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy-50 text-navy-700"><Wallet size={15} /></span>
                  Term fee collection by class
                </h2>
                <p className="mt-1 text-[11px] text-slate-500">Live ledger · {TERM.label} {TERM.year}</p>
              </div>
              <Badge tone="gold">{metrics.collectionRate}% overall</Badge>
            </div>
            <div className="grid gap-6 p-5 lg:grid-cols-[152px_1fr]">
              <div className="flex flex-col items-center justify-center rounded-xl bg-slate-50/70 p-4">
                <RingProgress value={metrics.collectionRate} size={118} stroke={10} color="#C59B27">
                  <span className="text-2xl font-extrabold tracking-tight text-navy-900">{metrics.collectionRate}%</span>
                  <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">collected</span>
                </RingProgress>
                <p className="mt-3 text-center text-[10px] leading-relaxed text-slate-500">
                  <span className="font-bold text-navy-900">{formatCompactUGX(metrics.collected)}</span> of {formatCompactUGX(metrics.expected)}
                </p>
              </div>

              <div className="space-y-3.5">
                {metrics.byClass.map((row) => (
                  <div key={row.level} className="grid grid-cols-[42px_1fr_46px] items-center gap-3">
                    <span className="inline-flex items-center justify-center rounded-lg bg-navy-800 px-1.5 py-1 text-[10px] font-bold text-white">{row.level}</span>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[10px]">
                        <span className="font-medium text-slate-500">
                          {formatCompactUGX(row.collected)} <span className="text-slate-400">of {formatCompactUGX(row.expected)}</span>
                        </span>
                        <span className="text-slate-400">{row.count} learners</span>
                      </div>
                      <ProgressBar
                        value={row.rate}
                        height="h-2"
                        barClassName={row.rate >= 80 ? 'bg-emerald-500' : row.rate >= 65 ? 'bg-gold-500' : 'bg-rose-400'}
                      />
                    </div>
                    <span className={cn('text-right text-[11px] font-bold tabular-nums', row.rate >= 80 ? 'text-emerald-600' : row.rate >= 65 ? 'text-gold-700' : 'text-rose-600')}>
                      {row.rate}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-navy-900">Quick actions</h2>
                <p className="mt-0.5 text-[11px] text-slate-500">Role-aware shortcuts for the tasks you perform most.</p>
              </div>
              <span className="text-[10px] font-semibold text-slate-400">{role.label} view</span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <QuickAction
                icon={Wallet}
                title="Record Fee Payment"
                description="Receive a payment and issue an official receipt"
                tone="gold"
                locked={!perms.payment}
                lockHint="Restricted — available to the Bursar and Principal"
                onClick={() => actions.openPayment()}
              />
              <QuickAction
                icon={UserPlus}
                title="Admit New Student"
                description="Add a learner to the live register instantly"
                locked={!perms.admit}
                lockHint="Restricted — available to the Principal"
                onClick={actions.openAdmit}
              />
              <QuickAction
                icon={TriangleAlert}
                title="Generate Defaulters List"
                description="Preview and print balances above UGX 200,000"
                tone="red"
                locked={!perms.defaulters}
                lockHint="Restricted — available to the Bursar and Principal"
                onClick={actions.openDefaulters}
              />
              <QuickAction
                icon={FileText}
                title="Preview Sample Report Card"
                description="Open a formal S.3 end-of-term report card"
                locked={!perms.reports}
                lockHint="Restricted — available to academic staff"
                onClick={actions.openSampleReport}
              />
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <section className="card flex flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="text-sm font-bold text-navy-900">Recent activity</h2>
                <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live audit trail</p>
              </div>
              <button type="button" onClick={() => setShowAllActivity((value) => !value)} className="text-[10px] font-bold text-navy-600 hover:text-navy-800">
                {showAllActivity ? 'Show less' : 'View all'}
              </button>
            </div>
            <div className="divide-y divide-slate-100 px-2 py-1">
              {visibleActivities.map((activity) => {
                const meta = ACTIVITY_META[activity.type] || ACTIVITY_META.system;
                return (
                  <div key={activity.id} className="flex gap-2.5 px-3 py-2.5 transition hover:bg-slate-50/70">
                    <span className={cn('mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full', meta.bg)}>
                      <meta.icon size={13} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-slate-800">{activity.title}</p>
                      <p className="mt-0.5 text-[10px] leading-snug text-slate-500">{activity.detail}</p>
                      <p className="mt-0.5 truncate text-[9px] text-slate-400">{activity.meta}</p>
                    </div>
                    <span className="shrink-0 pt-0.5 text-[9px] font-medium text-slate-400">{activity.time}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-slate-100 px-5 py-2.5">
              <p className="flex items-center gap-1 text-[9px] font-medium text-slate-400">
                <Clock3 size={11} /> All actions are timestamped and backed up automatically.
              </p>
            </div>
          </section>

          <section className="card p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-navy-900">Enrollment mix</h2>
              <Badge tone="navy">Live</Badge>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="text-2xl font-extrabold tracking-tight text-navy-900">{formatNumber(students.length)}</p>
                <p className="text-[10px] text-slate-400">Active learners · 6 classes</p>
              </div>
              <div className="text-right text-[10px]">
                <p className="font-semibold text-navy-800">{boardingPercent}% boarding</p>
                <p className="text-slate-400">{100 - boardingPercent}% day scholars</p>
              </div>
            </div>
            <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div className="bg-navy-700 transition-all duration-700" style={{ width: `${boardingPercent}%` }} />
              <div className="bg-gold-400 transition-all duration-700" style={{ width: `${100 - boardingPercent}%` }} />
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-navy-700" /> Boarding · {formatNumber(boarding)}</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-gold-400" /> Day · {formatNumber(day)}</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center">
              <div>
                <p className="text-sm font-extrabold text-navy-900">18</p>
                <p className="text-[9px] uppercase tracking-wider text-slate-400">Streams</p>
              </div>
              <div>
                <p className="text-sm font-extrabold text-navy-900">{metrics.onDutyToday}</p>
                <p className="text-[9px] uppercase tracking-wider text-slate-400">On duty</p>
              </div>
              <div>
                <p className="text-sm font-extrabold text-navy-900">0</p>
                <p className="text-[9px] uppercase tracking-wider text-slate-400">Sync alerts</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
