import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2, ChevronRight, Filter, Lock, Phone, Plus, Search, SlidersHorizontal, UserPlus, Users, X,
} from 'lucide-react';
import { CLASS_LEVELS, STREAMS, formatNumber, formatUGX } from '../lib/utils';
import { Avatar, Badge, EmptyState, Pagination } from '../components/ui';

const PAGE_SIZE = 12;

const selectClass = 'rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-600 outline-none transition focus:border-navy-400 focus:ring-2 focus:ring-navy-100';

export default function Students({ students, perms, actions, lastAdmittedId }) {
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('all');
  const [stream, setStream] = useState('all');
  const [residence, setResidence] = useState('all');
  const [clearance, setClearance] = useState('all');
  const [page, setPage] = useState(1);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  useEffect(() => {
    setSearch('');
    setLevel('all');
    setStream('all');
    setResidence('all');
    setClearance('all');
    setPage(1);
    setBannerDismissed(false);
  }, [lastAdmittedId]);

  useEffect(() => {
    setPage(1);
  }, [search, level, stream, residence, clearance]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return students.filter((student) => {
      if (level !== 'all' && student.level !== level) return false;
      if (stream !== 'all' && student.stream !== stream) return false;
      if (residence !== 'all' && student.residence !== residence) return false;
      if (clearance === 'cleared' && student.balance !== 0) return false;
      if (clearance === 'owing' && student.balance === 0) return false;
      if (query && !`${student.name} ${student.admissionNo} ${student.className} ${student.guardianPhone}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [students, search, level, stream, residence, clearance]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const admittedStudent = students.find((student) => student.id === lastAdmittedId);
  const hasFilters = search || level !== 'all' || stream !== 'all' || residence !== 'all' || clearance !== 'all';

  const resetFilters = () => {
    setSearch('');
    setLevel('all');
    setStream('all');
    setResidence('all');
    setClearance('all');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">Student affairs</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy-900">Students &amp; Admissions</h1>
          <p className="mt-1 text-sm text-slate-500">Live learner register · {formatNumber(students.length)} enrolled across S.1–S.6</p>
        </div>
        <button
          type="button"
          onClick={actions.openAdmit}
          className={perms.admit ? 'btn-gold' : 'btn-outline border-dashed text-slate-400'}
          title={perms.admit ? 'Admit a new student' : 'Admissions are restricted to the Principal'}
        >
          {perms.admit ? <Plus size={16} /> : <Lock size={14} />} Admit New Student
        </button>
      </div>

      {admittedStudent && !bannerDismissed && (
        <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-emerald-900">New admission added to the live register</p>
            <p className="mt-0.5 text-[11px] text-emerald-700">
              {admittedStudent.name} · {admittedStudent.admissionNo} · {admittedStudent.className} · {admittedStudent.residence}
            </p>
          </div>
          <button type="button" onClick={() => actions.openProfile(admittedStudent)} className="btn-outline btn-sm shrink-0 border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50">
            View profile <ChevronRight size={13} />
          </button>
          <button type="button" onClick={() => setBannerDismissed(true)} className="rounded p-1 text-emerald-600 hover:bg-emerald-100" aria-label="Dismiss">
            <X size={14} />
          </button>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="border-b border-slate-100 p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="relative w-full xl:max-w-xs">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name, admission no., phone…"
                className="input py-2 pl-9 pr-8 text-xs"
              />
              {search && (
                <button type="button" onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600" aria-label="Clear search">
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="hidden items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:flex">
                <SlidersHorizontal size={12} /> Filters
              </span>
              <select value={level} onChange={(event) => setLevel(event.target.value)} className={selectClass} aria-label="Filter by class">
                <option value="all">All classes</option>
                {CLASS_LEVELS.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <select value={stream} onChange={(event) => setStream(event.target.value)} className={selectClass} aria-label="Filter by stream">
                <option value="all">All streams</option>
                {STREAMS.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <select value={residence} onChange={(event) => setResidence(event.target.value)} className={selectClass} aria-label="Filter by residence">
                <option value="all">Boarding &amp; Day</option>
                <option value="Boarding">Boarding</option>
                <option value="Day">Day</option>
              </select>
              <select value={clearance} onChange={(event) => setClearance(event.target.value)} className={selectClass} aria-label="Filter by fee clearance">
                <option value="all">All clearance</option>
                <option value="cleared">Cleared (UGX 0)</option>
                <option value="owing">Owing</option>
              </select>
              {hasFilters && (
                <button type="button" onClick={resetFilters} className="flex items-center gap-1 rounded-lg px-2 py-2 text-[10px] font-bold text-rose-600 hover:bg-rose-50">
                  <Filter size={12} /> Clear
                </button>
              )}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-slate-500">
            <span className="font-semibold text-slate-700">{formatNumber(filtered.length)}</span> learners match
            <span className="text-slate-300">·</span>
            <span>{formatNumber(filtered.filter((student) => student.residence === 'Boarding').length)} boarding</span>
            <span className="text-slate-300">·</span>
            <span>{formatNumber(filtered.filter((student) => student.residence === 'Day').length)} day</span>
            <span className="text-slate-300">·</span>
            <span className="text-rose-600">{formatNumber(filtered.filter((student) => student.balance > 0).length)} with balances</span>
          </div>
        </div>

        {visible.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No learners match these filters"
            description="Try a different class, residence or clearance status, or clear the filters to see the full register."
            action={<button type="button" onClick={resetFilters} className="btn-outline btn-sm">Clear all filters</button>}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse">
                <thead>
                  <tr>
                    <th className="table-th">Admission No.</th>
                    <th className="table-th">Student</th>
                    <th className="table-th">Class / Stream</th>
                    <th className="table-th">Status</th>
                    <th className="table-th">Guardian contact</th>
                    <th className="table-th text-right">Fee balance</th>
                    <th className="table-th text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((student) => (
                    <tr key={student.id} className="group transition hover:bg-slate-50/80">
                      <td className="table-td whitespace-nowrap font-mono text-[11px] font-semibold text-slate-500">{student.admissionNo}</td>
                      <td className="table-td">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={student.name} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-navy-900">{student.name}</p>
                            <p className="text-[10px] text-slate-400">{student.gender} · {student.house} House</p>
                          </div>
                        </div>
                      </td>
                      <td className="table-td whitespace-nowrap">
                        <p className="text-xs font-semibold text-slate-700">{student.className}</p>
                        <p className="text-[10px] text-slate-400">{student.stream} stream</p>
                      </td>
                      <td className="table-td">
                        <Badge tone={student.residence === 'Boarding' ? 'navy' : 'gold'} dot>{student.residence}</Badge>
                      </td>
                      <td className="table-td whitespace-nowrap">
                        <a href={`tel:${student.guardianPhone.replace(/\s/g, '')}`} className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 hover:text-navy-800">
                          <Phone size={11} className="text-slate-400" /> {student.guardianPhone}
                        </a>
                        <p className="mt-0.5 truncate text-[9px] text-slate-400">{student.guardianName}</p>
                      </td>
                      <td className="table-td text-right">
                        <p className={`text-xs font-bold tabular-nums ${student.balance === 0 ? 'text-emerald-600' : student.balance > 200000 ? 'text-rose-600' : 'text-amber-600'}`}>
                          {formatUGX(student.balance)}
                        </p>
                        <Badge tone={student.balance === 0 ? 'green' : student.balance > 200000 ? 'red' : 'amber'} className="mt-0.5">
                          {student.balance === 0 ? 'Cleared' : student.balance > 200000 ? 'Defaulter' : 'Partly paid'}
                        </Badge>
                      </td>
                      <td className="table-td text-right">
                        <button type="button" onClick={() => actions.openProfile(student)} className="btn-outline btn-sm group-hover:border-navy-200 group-hover:text-navy-700">
                          View Profile <ChevronRight size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination
              page={currentPage}
              pageCount={pageCount}
              from={(currentPage - 1) * PAGE_SIZE + 1}
              to={Math.min(currentPage * PAGE_SIZE, filtered.length)}
              total={filtered.length}
              onPage={setPage}
              label="learners"
            />
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] text-slate-400">
        <span className="flex items-center gap-1.5"><UserPlus size={11} /> New admissions appear first and update all dashboards instantly.</span>
        <span>18 streams · 3 houses · Day &amp; Boarding</span>
      </div>
    </div>
  );
}
