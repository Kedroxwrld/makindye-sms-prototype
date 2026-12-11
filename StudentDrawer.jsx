import { useMemo } from 'react';
import {
  CalendarDays, FileText, GraduationCap, Home, Lock, MapPin, Phone, ShieldCheck, TriangleAlert, UserRound, Wallet, X,
} from 'lucide-react';
import { SUBJECTS_BY_LEVEL, formatUGX, getMark, gradeFor, isALevel } from '../lib/utils';
import { Avatar, Badge, ProgressBar } from './ui';

export default function StudentDrawer({ student, onClose, actions, perms, classTeacher, overrides }) {
  const academic = useMemo(() => {
    if (!student) return null;
    const subjects = SUBJECTS_BY_LEVEL[student.level] || SUBJECTS_BY_LEVEL['S.1'];
    const total = subjects.reduce((sum, subject) => {
      const mark = getMark(student, subject, overrides);
      return sum + mark.ca + mark.exam;
    }, 0);
    const average = total / subjects.length;
    return {
      average,
      grade: gradeFor(Math.round(average), isALevel(student.level)),
      subjectCount: subjects.length,
    };
  }, [student, overrides]);

  if (!student) return null;

  const paidPercent = Math.round(((student.fee - student.balance) / student.fee) * 100);
  const clearanceTone = student.balance === 0 ? 'green' : student.balance > 200000 ? 'red' : 'amber';

  return (
    <div className="fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-[2px] animate-fadeIn" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${student.name} profile`}
        className="absolute right-0 top-0 flex h-full w-full max-w-xl animate-slideInRight flex-col bg-slate-50 shadow-float"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 px-6 pb-5 pt-6 text-white">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-500/10" />
          <div className="pointer-events-none absolute -bottom-16 right-16 h-40 w-40 rounded-full bg-white/5" />
          <button type="button" onClick={onClose} className="absolute right-4 top-4 z-20 rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Close profile">
            <X size={18} />
          </button>
          <div className="relative flex items-start gap-4">
            <Avatar name={student.name} size="xl" className="border-2 border-gold-400/50 bg-white/10 text-2xl text-white backdrop-blur" />
            <div className="min-w-0 pt-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300">Student profile</p>
              <h2 className="mt-1 truncate text-xl font-extrabold tracking-tight">{student.name}</h2>
              <p className="mt-0.5 text-xs text-slate-300">{student.admissionNo} · {student.className}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <Badge tone="white">{student.residence}</Badge>
                <Badge tone="white">{student.gender}</Badge>
                <Badge tone={student.balance === 0 ? 'green' : 'gold'}>{student.balance === 0 ? 'Fee cleared' : 'Fee owing'}</Badge>
              </div>
            </div>
          </div>
          <div className="relative mt-5 grid grid-cols-3 gap-2">
            {[
              { label: 'Attendance', value: `${student.attendance}%` },
              { label: 'Term average', value: `${academic.average.toFixed(1)}%` },
              { label: 'Discipline', value: student.discipline.length === 0 ? 'Clean' : `${student.discipline.length} log${student.discipline.length > 1 ? 's' : ''}` },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2.5">
                <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">{stat.label}</p>
                <p className="mt-0.5 text-sm font-extrabold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          <section className="card p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                <UserRound size={14} /> Bio-data
              </h3>
              <span className="text-[10px] text-slate-400">Admitted {student.admittedOn}</span>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              {[
                { label: 'Date of birth', value: student.dob },
                { label: 'Home district', value: student.district },
                { label: 'Residence', value: `${student.residence} · ${student.house} House` },
                { label: 'Class teacher', value: classTeacher || '—' },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{item.label}</p>
                  <p className="mt-0.5 font-semibold text-slate-700">{item.value}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-4">
            <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
              <Phone size={14} /> Parent / guardian contact
            </h3>
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-100 text-navy-700">
                <Phone size={17} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-navy-900">{student.guardianName}</p>
                <p className="text-[10px] text-slate-500">{student.guardianRelation}</p>
              </div>
              <a href={`tel:${student.guardianPhone.replace(/\s/g, '')}`} className="btn-outline btn-sm">
                <Phone size={13} /> {student.guardianPhone}
              </a>
            </div>
          </section>

          <section className="card p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                <Wallet size={14} /> Fee summary
              </h3>
              <Badge tone={clearanceTone}>{student.balance === 0 ? 'Cleared' : student.balance > 200000 ? 'Defaulter' : 'Partly paid'}</Badge>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-slate-50 p-2.5">
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Expected</p>
                <p className="mt-1 text-xs font-bold text-slate-800">{formatUGX(student.fee)}</p>
              </div>
              <div className="rounded-lg bg-emerald-50 p-2.5">
                <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-500">Paid</p>
                <p className="mt-1 text-xs font-bold text-emerald-700">{formatUGX(student.fee - student.balance)}</p>
              </div>
              <div className="rounded-lg bg-rose-50 p-2.5">
                <p className="text-[9px] font-bold uppercase tracking-wider text-rose-400">Balance</p>
                <p className="mt-1 text-xs font-bold text-rose-700">{formatUGX(student.balance)}</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>Collection progress</span>
                <span>{paidPercent}%</span>
              </div>
              <ProgressBar value={paidPercent} className="mt-1.5" height="h-2" barClassName="bg-gradient-to-r from-navy-600 to-gold-500" />
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400">
              <span className="flex items-center gap-1"><CalendarDays size={12} /> Last payment</span>
              <span className="font-semibold text-slate-600">{student.lastPayment || 'No payment on file'}</span>
            </div>
          </section>

          <div className="grid gap-4 sm:grid-cols-2">
            <section className="card p-4">
              <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                <CalendarDays size={14} /> Attendance
              </h3>
              <p className="text-2xl font-extrabold text-navy-900">{student.attendance}%</p>
              <p className="mt-0.5 text-[10px] text-slate-400">approx. {Math.round((student.attendance / 100) * 92)} of 92 school days</p>
              <ProgressBar
                value={student.attendance}
                className="mt-2.5"
                height="h-2"
                barClassName={student.attendance >= 85 ? 'bg-emerald-500' : student.attendance >= 75 ? 'bg-gold-500' : 'bg-rose-500'}
              />
            </section>

            <section className="card p-4">
              <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                <GraduationCap size={14} /> Academic snapshot
              </h3>
              <div className="flex items-end gap-2">
                <p className="text-2xl font-extrabold text-navy-900">{academic.average.toFixed(1)}%</p>
                <Badge tone={academic.grade.tone === 'red' ? 'red' : academic.grade.tone === 'amber' ? 'amber' : 'green'} className="mb-1">
                  {academic.grade.grade} · {academic.grade.descriptor}
                </Badge>
              </div>
              <p className="mt-1 text-[10px] text-slate-400">Across {academic.subjectCount} assessed subjects</p>
              <p className="mt-2 flex items-center gap-1 text-[10px] font-medium text-slate-500">
                <MapPin size={11} /> {student.className} · {classTeacher}
              </p>
            </section>
          </div>

          <section className="card p-4">
            <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
              <ShieldCheck size={14} /> Discipline log
            </h3>
            {student.discipline.length === 0 ? (
              <div className="flex items-center gap-2.5 rounded-xl bg-emerald-50 px-3 py-3 text-xs font-medium text-emerald-700">
                <ShieldCheck size={16} /> No recorded incidents this term. Conduct is clean.
              </div>
            ) : (
              <div className="space-y-2">
                {student.discipline.map((entry, index) => (
                  <div key={`${entry.date}-${index}`} className="rounded-xl border border-slate-200 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-800">{entry.issue}</p>
                      <Badge tone={entry.severity === 'Major' ? 'red' : 'amber'}>{entry.severity}</Badge>
                    </div>
                    <p className="mt-1 text-[10px] text-slate-500">{entry.action}</p>
                    <p className="mt-1 flex items-center gap-1 text-[9px] text-slate-400"><CalendarDays size={10} /> {entry.date}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[10px] text-slate-400">
            <Home size={13} className="mt-0.5 shrink-0" />
            Profile records are stored locally and backed up to the school hybrid cloud. Updates sync automatically.
          </div>
        </div>

        <div className="shrink-0 border-t border-slate-200 bg-white p-4">
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => actions.openPayment(student)}
              className={`flex-1 ${perms.payment ? 'btn-primary' : 'btn-outline border-dashed text-slate-400'}`}
            >
              {perms.payment ? <Wallet size={16} /> : <Lock size={14} />} Record Fee Payment
            </button>
            <button
              type="button"
              onClick={() => actions.openReport(student)}
              className={`flex-1 ${perms.reports ? 'btn-outline' : 'btn-outline border-dashed text-slate-400'}`}
            >
              {perms.reports ? <FileText size={16} /> : <Lock size={14} />} Report Card
            </button>
            <button type="button" onClick={onClose} className="btn-ghost sm:flex-none">Close</button>
          </div>
          {!perms.payment && (
            <p className="mt-2 flex items-center gap-1 text-[10px] text-slate-400">
              <TriangleAlert size={11} /> Fee capture is restricted for your current role.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
