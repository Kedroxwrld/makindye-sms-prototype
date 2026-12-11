import { useMemo, useState } from 'react';
import {
  BadgeCheck, Briefcase, CheckCircle2, ClipboardList, Clock3, Lock, Phone, Plus, Search, Users, Wallet, X,
} from 'lucide-react';
import { formatNumber, formatUGX } from '../lib/utils';
import { Avatar, Badge, EmptyState, StatCard } from '../components/ui';

const selectClass = 'rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-600 outline-none transition focus:border-navy-400 focus:ring-2 focus:ring-navy-100';

const dutyTone = (status) => (status === 'In Class' ? 'navy' : status === 'On Leave' ? 'amber' : 'green');

export default function Staff({ staff, perms, actions }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [duty, setDuty] = useState('all');

  const teaching = useMemo(() => staff.filter((member) => member.category === 'Teaching'), [staff]);
  const support = useMemo(() => staff.filter((member) => member.category !== 'Teaching'), [staff]);
  const onDutyToday = teaching.filter((member) => member.dutyStatus !== 'On Leave');
  const inClass = teaching.filter((member) => member.dutyStatus === 'In Class').length;
  const onDuty = teaching.filter((member) => member.dutyStatus === 'On Duty').length;

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return staff.filter((member) => {
      if (category !== 'all' && member.category !== category) return false;
      if (duty !== 'all' && member.dutyStatus !== duty) return false;
      if (query && !`${member.name} ${member.id} ${member.role} ${member.department} ${member.subjects} ${member.classes} ${member.phone}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [staff, search, category, duty]);

  const totalPayroll = staff.reduce((sum, member) => sum + member.salary, 0);
  const pendingPayroll = staff.filter((member) => member.payrollStatus === 'Pending').length;

  const openModal = (tab = 'add', member = null) => actions.openStaffModal(tab, member);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">Human resources</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy-900">Staff &amp; HR Administration</h1>
          <p className="mt-1 text-sm text-slate-500">Teaching and support staff directory · Duty roster and payroll overview</p>
        </div>
        <button
          type="button"
          onClick={() => openModal('add')}
          className={perms.manageStaff ? 'btn-gold' : 'btn-outline border-dashed text-slate-400'}
          title={perms.manageStaff ? 'Add or assign staff' : 'Staff administration is restricted for your role'}
        >
          {perms.manageStaff ? <Plus size={16} /> : <Lock size={14} />} Add Staff / Assign Duty
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Teaching staff"
          value={formatNumber(teaching.length)}
          icon={Users}
          tone="navy"
          footer={<>{inClass} in class · {onDuty} on duty · {teaching.length - onDutyToday.length} on leave</>}
        />
        <StatCard
          label="Non-teaching support"
          value={formatNumber(support.length)}
          icon={Briefcase}
          tone="gold"
          footer={<>Administration, finance, health, security &amp; estates</>}
        />
        <StatCard
          label="Teachers on duty today"
          value={formatNumber(onDutyToday.length)}
          icon={BadgeCheck}
          tone="green"
          footer={<><span className="font-semibold text-emerald-600">18 streams</span> covered · roster live</>}
        />
      </div>

      <div className="card overflow-hidden">
        <div className="border-b border-slate-100 p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="relative w-full xl:max-w-xs">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name, staff ID, subject, phone…"
                className="input py-2 pl-9 pr-8 text-xs"
              />
              {search && (
                <button type="button" onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600" aria-label="Clear search">
                  <X size={13} />
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select value={category} onChange={(event) => setCategory(event.target.value)} className={selectClass} aria-label="Filter staff category">
                <option value="all">All categories</option>
                <option value="Teaching">Teaching</option>
                <option value="Non-Teaching">Non-Teaching</option>
              </select>
              <select value={duty} onChange={(event) => setDuty(event.target.value)} className={selectClass} aria-label="Filter duty status">
                <option value="all">All duty status</option>
                <option value="On Duty">On Duty</option>
                <option value="In Class">In Class</option>
                <option value="On Leave">On Leave</option>
              </select>
              <span className="rounded-lg bg-slate-100 px-2.5 py-2 text-[10px] font-bold text-slate-500">{formatNumber(filtered.length)} staff</span>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-slate-500">
            Monthly payroll: <span className="font-bold text-navy-900">{formatUGX(totalPayroll)}</span>
            <span className="text-slate-300">·</span>
            <span className="text-amber-600">{pendingPayroll} payroll records pending verification</span>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No staff members match"
            description="Try another name, department, subject or duty status."
            action={<button type="button" onClick={() => { setSearch(''); setCategory('all'); setDuty('all'); }} className="btn-outline btn-sm">Reset filters</button>}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1120px] border-collapse">
                <thead>
                  <tr>
                    <th className="table-th">Staff ID</th>
                    <th className="table-th">Name</th>
                    <th className="table-th">Role / Department</th>
                    <th className="table-th">Subjects &amp; classes</th>
                    <th className="table-th">Phone contact</th>
                    <th className="table-th">Duty status</th>
                    <th className="table-th text-right">Monthly payroll</th>
                    <th className="table-th text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((member) => (
                    <tr key={member.id} className="transition hover:bg-slate-50/70">
                      <td className="table-td whitespace-nowrap font-mono text-[10px] font-semibold text-slate-500">{member.id}</td>
                      <td className="table-td">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={member.name} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-navy-900">{member.name}</p>
                            <p className="text-[9px] text-slate-400">{member.category} · joined {member.joinedOn.split(' ').slice(1).join(' ')}</p>
                          </div>
                        </div>
                      </td>
                      <td className="table-td">
                        <p className="text-xs font-semibold text-slate-700">{member.role}</p>
                        <p className="text-[10px] text-slate-400">{member.department}</p>
                      </td>
                      <td className="table-td max-w-[230px]">
                        {member.category === 'Teaching' ? (
                          <>
                            <p className="truncate text-[11px] font-medium text-slate-600" title={member.subjects}>{member.subjects}</p>
                            <p className="truncate text-[10px] text-slate-400" title={member.classes}>{member.classes}</p>
                          </>
                        ) : (
                          <span className="text-[11px] text-slate-400">Support function · no class assignment</span>
                        )}
                      </td>
                      <td className="table-td whitespace-nowrap">
                        <a href={`tel:${member.phone.replace(/\s/g, '')}`} className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 hover:text-navy-800">
                          <Phone size={11} className="text-slate-400" /> {member.phone}
                        </a>
                      </td>
                      <td className="table-td">
                        <Badge tone={dutyTone(member.dutyStatus)} dot>{member.dutyStatus === 'On Leave' ? 'Leave' : member.dutyStatus}</Badge>
                      </td>
                      <td className="table-td text-right">
                        <p className="text-xs font-bold tabular-nums text-navy-900">{formatUGX(member.salary)}</p>
                        <Badge tone={member.payrollStatus === 'Paid' ? 'green' : 'amber'} className="mt-0.5">
                          {member.payrollStatus === 'Paid' ? <CheckCircle2 size={9} /> : <Clock3 size={9} />}
                          {member.payrollStatus}
                        </Badge>
                      </td>
                      <td className="table-td text-right">
                        <button
                          type="button"
                          onClick={() => openModal('assign', member)}
                          className={perms.manageStaff ? 'btn-outline btn-sm' : 'btn-outline btn-sm border-dashed text-slate-400'}
                          title={perms.manageStaff ? 'Assign duty and update status' : 'Restricted for your role'}
                        >
                          {perms.manageStaff ? <ClipboardList size={13} /> : <Lock size={12} />} Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-3 text-[10px] text-slate-500">
              <p>
                Showing <span className="font-semibold text-slate-700">{filtered.length}</span> of {staff.length} staff members ·{' '}
                <span className="font-semibold text-slate-700">{formatUGX(filtered.reduce((sum, member) => sum + member.salary, 0))}</span> monthly payroll
              </p>
              <p className="flex items-center gap-1.5">
                {perms.manageStaff ? (
                  <><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> HR edits enabled</>
                ) : (
                  <><Lock size={10} /> Read-only directory for your role</>
                )}
              </p>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] text-slate-400">
        <span className="flex items-center gap-1.5"><Wallet size={11} /> Allowances are denominated in Ugandan Shillings and paid monthly.</span>
        <span>Duty status updates flow to the live HR summary cards.</span>
      </div>
    </div>
  );
}
