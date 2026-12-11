import { CheckCircle2, GraduationCap, Printer } from 'lucide-react';
import { SCHOOL, TERM } from '../../data/seed';
import { amountInWords, formatUGX } from '../../lib/utils';
import { Modal } from '../ui';

export default function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;
  const { student } = receipt;

  return (
    <Modal
      open={Boolean(receipt)}
      onClose={onClose}
      title="Official Fee Receipt"
      subtitle="Payment captured locally and queued to the hybrid cloud ledger"
      icon={CheckCircle2}
      size="report"
      printSheet
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-slate-500">Keep this receipt for the learner’s records.</p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="btn-outline flex-1 sm:flex-none">Done</button>
            <button type="button" onClick={() => window.print()} className="btn-gold flex-1 sm:flex-none">
              <Printer size={16} /> Print Receipt
            </button>
          </div>
        </div>
      }
    >
      <div className="mb-4 no-print flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
        <CheckCircle2 size={16} /> Payment recorded. Balance updated and receipt {receipt.receiptNo} issued.
      </div>

      <div className="mx-auto max-w-2xl print:max-w-none">
        <div className="border-2 border-navy-800 bg-white p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-navy-800 bg-gold-50">
                <GraduationCap size={25} className="text-navy-800" strokeWidth={2.2} />
                <span className="mt-0.5 text-[8px] font-extrabold tracking-[0.16em] text-navy-800">MSS</span>
              </div>
              <div>
                <p className="text-[15px] font-extrabold uppercase leading-tight tracking-[0.05em] text-navy-900 sm:text-lg">
                  {SCHOOL.name}
                </p>
                <p className="mt-0.5 text-[10px] italic text-slate-500">{SCHOOL.motto}</p>
                <p className="mt-1 text-[9px] font-medium uppercase tracking-wide text-slate-500">{SCHOOL.address}</p>
              </div>
            </div>
            <span className="hidden shrink-0 rounded border border-slate-300 px-2 py-1 text-[8px] font-bold uppercase tracking-widest text-slate-500 sm:block">
              Original Copy
            </span>
          </div>

          <div className="mt-5 border-y-2 border-navy-800 py-1">
            <div className="border-y border-gold-500 py-0.5" />
          </div>

          <div className="mt-5 text-center">
            <p className="text-[13px] font-extrabold uppercase tracking-[0.22em] text-navy-900">Official Fee Receipt</p>
            <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.14em] text-slate-500">Integrated School Management System</p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[10px] sm:grid-cols-4">
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Receipt No.</p>
              <p className="mt-0.5 text-xs font-extrabold text-navy-900">{receipt.receiptNo}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Date issued</p>
              <p className="mt-0.5 font-semibold text-slate-800">{receipt.date}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Term</p>
              <p className="mt-0.5 font-semibold text-slate-800">{TERM.label} · {TERM.year}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Status</p>
              <p className="mt-0.5 font-extrabold uppercase tracking-wide text-emerald-700">Paid</p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 border-y border-slate-200 py-4 text-[11px] sm:grid-cols-2">
            <div className="space-y-1.5">
              <div className="flex gap-2"><span className="w-24 shrink-0 text-slate-400">Student</span><span className="font-bold text-slate-900">{student.name}</span></div>
              <div className="flex gap-2"><span className="w-24 shrink-0 text-slate-400">Admission No.</span><span className="font-semibold text-slate-800">{student.admissionNo}</span></div>
              <div className="flex gap-2"><span className="w-24 shrink-0 text-slate-400">Class / Stream</span><span className="font-semibold text-slate-800">{student.className}</span></div>
            </div>
            <div className="space-y-1.5">
              <div className="flex gap-2"><span className="w-24 shrink-0 text-slate-400">Residence</span><span className="font-semibold text-slate-800">{student.residence}</span></div>
              <div className="flex gap-2"><span className="w-24 shrink-0 text-slate-400">Guardian</span><span className="font-semibold text-slate-800">{student.guardianName}</span></div>
              <div className="flex gap-2"><span className="w-24 shrink-0 text-slate-400">Guardian Tel.</span><span className="font-semibold text-slate-800">{student.guardianPhone}</span></div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-4 rounded-lg bg-navy-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-navy-500">Amount received</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight text-navy-900">{formatUGX(receipt.amount)}</p>
              <p className="mt-1 max-w-sm text-[9px] italic leading-relaxed text-slate-500">{amountInWords(receipt.amount)}</p>
            </div>
            <div className="shrink-0 text-[10px] sm:text-right">
              <p className="text-slate-400">Payment method</p>
              <p className="font-bold text-slate-800">{receipt.method}</p>
              <p className="mt-1 text-slate-400">Reference</p>
              <p className="font-mono text-[10px] font-semibold text-slate-700">{receipt.reference}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="rounded border border-slate-200 p-2">
              <p className="font-bold uppercase tracking-wide text-slate-400">Balance before</p>
              <p className="mt-1 font-bold text-slate-800">{formatUGX(receipt.balanceBefore)}</p>
            </div>
            <div className="rounded border border-slate-200 p-2">
              <p className="font-bold uppercase tracking-wide text-slate-400">Amount paid</p>
              <p className="mt-1 font-bold text-emerald-700">− {formatUGX(receipt.amount)}</p>
            </div>
            <div className="rounded border-2 border-navy-800 bg-gold-50 p-2">
              <p className="font-bold uppercase tracking-wide text-navy-600">New balance</p>
              <p className="mt-1 font-extrabold text-navy-900">{formatUGX(receipt.balanceAfter)}</p>
            </div>
          </div>

          <div className="mt-7 flex items-end justify-between gap-6">
            <div className="flex-1">
              <div className="h-8 border-b border-slate-400" />
              <p className="mt-1.5 text-[10px] font-bold text-slate-800">{receipt.cashier}</p>
              <p className="text-[9px] uppercase tracking-wider text-slate-400">Received by · Bursar’s Office</p>
            </div>
            <div className="flex h-[74px] w-[74px] shrink-0 -rotate-12 flex-col items-center justify-center rounded-full border-[3px] border-emerald-600/40 text-emerald-700/80">
              <span className="text-[9px] font-extrabold uppercase tracking-widest">Makindye</span>
              <span className="text-sm font-extrabold tracking-[0.2em]">PAID</span>
              <span className="text-[7px] font-bold uppercase tracking-wider">{TERM.label} {TERM.year}</span>
            </div>
          </div>

          <p className="mt-6 border-t border-slate-200 pt-3 text-center text-[8px] leading-relaxed text-slate-400">
            This is a computer-generated receipt issued through the Makindye SS Integrated SMS. Retain it as proof of payment.
            Records are backed up to the school’s hybrid cloud ledger. Enquiries: bursar@makindyess.ac.ug
          </p>
        </div>
      </div>
    </Modal>
  );
}
