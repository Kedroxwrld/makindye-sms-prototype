import { useEffect, useState } from 'react';
import { CheckCircle2, GraduationCap, MessageSquareText, Printer, TriangleAlert } from 'lucide-react';
import { SCHOOL, TERM } from '../../data/seed';
import { formatUGX, todayLabel } from '../../lib/utils';
import { Badge, Modal } from '../ui';

export default function DefaultersModal({ open, onClose, defaulters, onSendReminders }) {
  const [reminded, setReminded] = useState(false);

  useEffect(() => {
    if (open) setReminded(false);
  }, [open]);

  const totalOutstanding = defaulters.reduce((sum, student) => sum + student.balance, 0);
  const sorted = [...defaulters].sort((a, b) => b.balance - a.balance);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Fee Defaulters Report"
      subtitle={`${defaulters.length} accounts above UGX 200,000 · ${formatUGX(totalOutstanding)} outstanding`}
      icon={TriangleAlert}
      size="wide"
      printSheet
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <MessageSquareText size={13} /> Reminders are sent to the guardian numbers on file.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                if (reminded) return;
                onSendReminders?.(defaulters.length);
                setReminded(true);
              }}
              disabled={reminded}
            >
              {reminded ? <CheckCircle2 size={16} className="text-emerald-600" /> : <MessageSquareText size={16} />}
              {reminded ? 'Reminders queued' : 'Queue Guardian SMS'}
            </button>
            <button type="button" onClick={() => window.print()} className="btn-primary">
              <Printer size={16} /> Print Defaulters List
            </button>
            <button type="button" onClick={onClose} className="btn-outline">Close</button>
          </div>
        </div>
      }
    >
      <div className="mb-4 no-print flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-[11px] font-medium text-amber-800">
        <TriangleAlert size={15} className="mt-0.5 shrink-0" />
        This preview reflects live ledger balances. Sending reminders does not alter balances and is logged in the activity feed.
      </div>

      <div className="mx-auto max-w-3xl">
        <div className="border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b-2 border-navy-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-2 border-navy-800 bg-gold-50">
                <GraduationCap size={22} className="text-navy-800" strokeWidth={2.2} />
                <span className="text-[6px] font-extrabold tracking-[0.18em] text-navy-800">MSS</span>
              </div>
              <div>
                <p className="text-base font-extrabold uppercase tracking-wide text-navy-900">{SCHOOL.name}</p>
                <p className="text-[9px] uppercase tracking-[0.14em] text-slate-500">{SCHOOL.location} · Fee Office</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-gold-700">Fee Defaulters List</p>
              <p className="mt-0.5 text-[10px] text-slate-500">{TERM.label} · {TERM.year}</p>
              <p className="text-[10px] text-slate-500">Generated {todayLabel()}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="rounded border border-slate-200 p-2.5">
              <p className="uppercase tracking-wide text-slate-400">Accounts</p>
              <p className="mt-1 text-base font-extrabold text-navy-900">{defaulters.length}</p>
            </div>
            <div className="rounded border border-rose-200 bg-rose-50 p-2.5">
              <p className="uppercase tracking-wide text-rose-400">Total outstanding</p>
              <p className="mt-1 text-base font-extrabold text-rose-700">{formatUGX(totalOutstanding)}</p>
            </div>
            <div className="rounded border border-slate-200 p-2.5">
              <p className="uppercase tracking-wide text-slate-400">Threshold</p>
              <p className="mt-1 text-base font-extrabold text-navy-900">UGX 200,000</p>
            </div>
          </div>

          <table className="mt-5 w-full border-collapse text-[10px]">
            <thead>
              <tr className="bg-navy-800 text-white">
                <th className="border border-navy-700 px-2 py-2 text-left font-bold uppercase tracking-wider">#</th>
                <th className="border border-navy-700 px-2 py-2 text-left font-bold uppercase tracking-wider">Admission No.</th>
                <th className="border border-navy-700 px-2 py-2 text-left font-bold uppercase tracking-wider">Student name</th>
                <th className="border border-navy-700 px-2 py-2 text-left font-bold uppercase tracking-wider">Class</th>
                <th className="border border-navy-700 px-2 py-2 text-left font-bold uppercase tracking-wider">Guardian contact</th>
                <th className="border border-navy-700 px-2 py-2 text-right font-bold uppercase tracking-wider">Balance (UGX)</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((student, index) => (
                <tr key={student.id} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <td className="border border-slate-200 px-2 py-1.5 text-slate-500">{index + 1}</td>
                  <td className="border border-slate-200 px-2 py-1.5 font-mono text-[9px] font-semibold text-slate-700">{student.admissionNo}</td>
                  <td className="border border-slate-200 px-2 py-1.5 font-semibold text-slate-800">{student.name}</td>
                  <td className="border border-slate-200 px-2 py-1.5 text-slate-600">{student.className}</td>
                  <td className="border border-slate-200 px-2 py-1.5 text-slate-600">{student.guardianPhone}</td>
                  <td className="border border-slate-200 px-2 py-1.5 text-right font-bold tabular-nums text-rose-700">{formatUGX(student.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-[9px] text-slate-500">
            <p>Balances above UGX 200,000 as at {todayLabel()}. Prepared by the Bursar’s Office.</p>
            <Badge tone="red" className="print:hidden">{defaulters.length} defaulters</Badge>
          </div>
        </div>
      </div>
    </Modal>
  );
}
