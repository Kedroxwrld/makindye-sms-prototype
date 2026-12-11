import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2, ChevronRight, CircleDollarSign, Lock, Plus, Printer, Receipt, Search, TrendingUp, TriangleAlert, Wallet, X,
} from 'lucide-react';
import { TERM } from '../data/seed';
import { CLASS_LEVELS, cn, formatNumber, formatUGX } from '../lib/utils';
import { Avatar, Badge, EmptyState, Pagination, ProgressBar } from '../components/ui';

const PAGE_SIZE = 15;

export default function Fees({ students, metrics, perms, actions, term = TERM }) {
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('all');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [tab, search, level]);

  const defaulters = useMemo(() => students.filter((student) => student.balance > 200000), [students]);
  const cleared = useMemo(() => students.filter((student) => student.balance === 0), [students]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const pool = students.filter((student) => {
      if (tab === 'cleared' && student.balance !== 0) return false;
      if (tab === 'defaulters' && student.balance <= 200000) return false;
      if (level !== 'all' && student.level !== level) return false;
      if (query && !`${student.name} ${student.admissionNo} ${student.className} ${student.guardianPhone}`.toLowerCase().includes(query)) return false;
      return true;
    });
    return [...pool].sort((a, b) => b.balance - a.balance);
  }, [students, tab, level, search]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const tabs = [
    { key: 'all', label: 'All Ledgers', count: students.length },
    { key: 'cleared', label: 'Cleared (UGX 0)', count: cleared.length },
    { key: 'defaulters', label: 'Defaulters (> UGX 200,000)', count: defaulters.length },
  ];

  const collectionRate = metrics.collectionRate;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">Finance office</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy-900">Fees, Balances &amp; Receipts</h1>
          <p className="mt-1 text-sm text-slate-500">{term.label} {term.year} · Live fee ledger · All amounts in Ugandan Shillings</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={actions.openDefaulters}
            className={perms.defaulters ? 'btn-outline' : 'btn-outline border-dashed text-slate-400'}
            title={perms.defaulters ? 'Preview the defaulters report' : 'Restricted for your current role'}
          >
            {perms.defaulters ? <Printer size={15} /> : <Lock size={14} />} Print Defaulters List
          </button>
          <button
            type="button"
            onClick={() => actions.openPayment()}
            className={perms.payment ? 'btn-gold' : 'btn-outline border-dashed text-slate-400'}
            title={perms.payment ? 'Record a fee payment' : 'Restricted for your current role'}
          >
            {perms.payment ? <Plus size={16} /> : <Lock size={14} />} Record Fee Payment
          </button>
        </div>
      </div>

      <section className="card grid divide-y divide-slate-100 overflow-hidden sm:grid-cols-2 sm:divide-x sm:divide-y-0 xl:grid-cols-4">
        <div className="p-4 xl:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">Expected term revenue</p>
            <CircleDollarSign size={16} className="text-slate-300" />
          </div>
          <p className="mt-2 text-lg font-extrabold tracking-tight text-navy-900 xl:text-xl">{formatUGX(metrics.expected)}</p>
          <p className="mt-0.5 text-[10px] text-slate-400">{formatNumber(students.length)} learner accounts</p>
        </div>
        <div className="p-4 xl:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">Total collected</p>
            <CheckCircle2 size={16} className="text-emerald-500" />
          </div>
          <p className="mt-2 text-lg font-extrabold tracking-tight text-emerald-700 xl:text-xl">{formatUGX(metrics.collected)}</p>
          <p className="mt-0.5 text-[10px] text-slate-400">{formatNumber(cleared.length)} fully cleared accounts</p>
        </div>
        <div className="p-4 xl:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">Collection rate</p>
            <TrendingUp size={16} className="text-gold-500" />
          </div>
          <p className="mt-2 text-lg font-extrabold tracking-tight text-navy-900 xl:text-xl">{collectionRate}%</p>
          <ProgressBar value={collectionRate} className="mt-2" height="h-1.5" barClassName="bg-gold-500" />
        </div>
        <div className="p-4 xl:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">Fee defaulters</p>
            <TriangleAlert size={16} className="text-rose-400" />
          </div>
          <p className="mt-2 text-lg font-extrabold tracking-tight text-rose-600 xl:text-xl">{formatNumber(defaulters.length)}</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Above UGX 200,000 · {formatUGX(defaulters.reduce((sum, student) => sum + student.balance, 0))} due</p>
        </div>
      </section>

      <div className="card overflow-hidden">
        <div className="border-b border-slate-100 px-4 pt-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-wrap gap-1">
              {tabs.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={cn(
                    'relative flex items-center gap-1.5 rounded-t-lg px-3 py-2.5 text-[11px] font-bold transition',
                    tab === item.key ? 'text-navy-900' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700',
                  )}
                >
                  {item.label}
                  <span className={cn('rounded-full px-1.5 py-0.5 text-[9px] font-bold', tab === item.key ? 'bg-navy-100 text-navy-800' : 'bg-slate-100 text-slate-500')}>
                    {formatNumber(item.count)}
                  </span>
                  {tab === item.key && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-gold-500" />}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 pb-2.5">
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search ledger…"
                  className="input w-52 py-1.5 pl-8 pr-7 text-[11px]"
                />
                {search && (
                  <button type="button" onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600" aria-label="Clear search">
                    <X size={12} />
                  </button>
                )}
              </div>
              <select value={level} onChange={(event) => setLevel(event.target.value)} className="select w-auto py-1.5 pl-2.5 pr-8 text-[11px]" aria-label="Filter ledger by class">
                <option value="all">All classes</option>
                {CLASS_LEVELS.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>
        </div>

        {tab === 'defaulters' && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-100 bg-rose-50/60 px-4 py-2.5">
            <p className="flex items-center gap-1.5 text-[10px] font-medium text-rose-700">
              <TriangleAlert size={12} /> Showing accounts above the UGX 200,000 defaulter threshold.
            </p>
            <button type="button" onClick={actions.openDefaulters} className="text-[10px] font-bold text-rose-700 underline-offset-2 hover:underline">
              Open printable defaulters list →
            </button>
          </div>
        )}

        {visible.length === 0 ? (
          <EmptyState
            icon={Wallet}
            title="No ledger entries match this view"
            description="Adjust the tab, class filter or search term to see student fee accounts."
            action={<button type="button" onClick={() => { setTab('all'); setSearch(''); setLevel('all'); }} className="btn-outline btn-sm">Reset ledger view</button>}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[940px] border-collapse">
                <thead>
                  <tr>
                    <th className="table-th">Student</th>
                    <th className="table-th">Class / Stream</th>
                    <th className="table-th text-right">Expected (UGX)</th>
                    <th className="table-th text-right">Paid (UGX)</th>
                    <th className="table-th text-right">Balance (UGX)</th>
                    <th className="table-th">Status</th>
                    <th className="table-th text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((student) => {
                    const status = student.balance === 0 ? 'Cleared' : student.balance > 200000 ? 'Defaulter' : 'Partly paid';
                    const tone = student.balance === 0 ? 'green' : student.balance > 200000 ? 'red' : 'amber';
                    return (
                      <tr key={student.id} className="transition hover:bg-slate-50/80">
                        <td className="table-td">
                          <div className="flex items-center gap-2.5">
                            <Avatar name={student.name} size="sm" />
                            <div className="min-w-0">
                              <button type="button" onClick={() => actions.openProfile(student)} className="block truncate text-left text-xs font-bold text-navy-900 hover:text-navy-600 hover:underline">
                                {student.name}
                              </button>
                              <p className="font-mono text-[9px] text-slate-400">{student.admissionNo}</p>
                            </div>
                          </div>
                        </td>
                        <td className="table-td">
                          <p className="text-xs font-semibold text-slate-700">{student.className}</p>
                          <p className="text-[10px] text-slate-400">{student.residence}</p>
                        </td>
                        <td className="table-td text-right text-xs tabular-nums text-slate-600">{formatNumber(student.fee)}</td>
                        <td className="table-td text-right text-xs tabular-nums text-emerald-700">{formatNumber(student.fee - student.balance)}</td>
                        <td className={cn('table-td text-right text-xs font-bold tabular-nums', student.balance === 0 ? 'text-emerald-600' : student.balance > 200000 ? 'text-rose-600' : 'text-amber-600')}>
                          {formatNumber(student.balance)}
                        </td>
                        <td className="table-td"><Badge tone={tone}>{status}</Badge></td>
                        <td className="table-td text-right">
                          {student.balance > 0 ? (
                            <button
                              type="button"
                              onClick={() => actions.openPayment(student)}
                              className={cn('btn-sm', perms.payment ? 'btn-soft-navy' : 'btn-outline border-dashed text-slate-400')}
                            >
                              {perms.payment ? <Receipt size={13} /> : <Lock size={12} />} Receive
                            </button>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                              <CheckCircle2 size={13} /> Settled
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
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
              label="ledger accounts"
            />
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] text-slate-400">
        <span className="flex items-center gap-1.5"><Receipt size={11} /> Each payment reduces the balance, updates collection metrics and issues a serialized receipt.</span>
        <span className="flex items-center gap-1">Hybrid ledger · {term.label} {term.year} <ChevronRight size={10} /></span>
      </div>
    </div>
  );
}
