import { useEffect, useMemo, useState } from 'react';
import { Banknote, CheckCircle2, Landmark, Receipt, Search, Smartphone, UserRound, Wallet, X } from 'lucide-react';
import { formatUGX } from '../../lib/utils';
import { Avatar, Badge, Field, InlineAlert, Modal, ProgressBar } from '../ui';

const METHODS = [
  { key: 'Mobile Money', icon: Smartphone, hint: 'MTN / Airtel' },
  { key: 'Bank Slip', icon: Landmark, hint: 'Stanbic / Centenary' },
  { key: 'Cash', icon: Banknote, hint: 'Bursar counter' },
];

const randomDigits = (length) => Array.from({ length }, () => Math.floor(Math.random() * 10)).join('');

const makeReference = (method) => {
  const prefix = method === 'Mobile Money' ? 'MM' : method === 'Bank Slip' ? 'BS' : 'CSH';
  return `${prefix}-${randomDigits(7)}`;
};

export default function PaymentModal({ open, onClose, students, initialStudentId, onConfirm, user, term }) {
  const [selectedId, setSelectedId] = useState('');
  const [query, setQuery] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('Mobile Money');
  const [reference, setReference] = useState(makeReference('Mobile Money'));
  const [referenceTouched, setReferenceTouched] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const initial = initialStudentId ? students.find((student) => student.id === initialStudentId) : null;
    setSelectedId(initial?.id || '');
    setQuery('');
    setAmount(initial && initial.balance > 0 ? String(initial.balance) : '');
    setMethod('Mobile Money');
    setReference(makeReference('Mobile Money'));
    setReferenceTouched(false);
    setError('');
  }, [open, initialStudentId, students]);

  const selected = students.find((student) => student.id === selectedId) || null;

  const results = useMemo(() => {
    const clean = query.trim().toLowerCase();
    const pool = clean
      ? students.filter((student) => `${student.name} ${student.admissionNo} ${student.className}`.toLowerCase().includes(clean))
      : students;
    return pool.slice(0, 6);
  }, [query, students]);

  const numericAmount = Number(amount) || 0;
  const remaining = selected ? Math.max(0, selected.balance - numericAmount) : 0;

  const handleMethod = (nextMethod) => {
    setMethod(nextMethod);
    if (!referenceTouched) setReference(makeReference(nextMethod));
  };

  const chooseStudent = (student) => {
    setSelectedId(student.id);
    setAmount(student.balance > 0 ? String(student.balance) : '');
    setQuery('');
    setError('');
  };

  const submit = (event) => {
    event.preventDefault();
    if (!selected) {
      setError('Select a student account before recording a payment.');
      return;
    }
    if (selected.balance <= 0) {
      setError('This student’s account is already fully settled.');
      return;
    }
    if (!numericAmount || numericAmount <= 0) {
      setError('Enter a valid payment amount greater than zero.');
      return;
    }
    if (numericAmount > selected.balance) {
      setError(`The amount cannot exceed the outstanding balance of ${formatUGX(selected.balance)}.`);
      return;
    }
    if (!reference.trim()) {
      setError('Enter the payment reference from the bank slip, mobile money or cash book.');
      return;
    }
    setError('');
    onConfirm({
      studentId: selected.id,
      amount: Math.round(numericAmount),
      method,
      reference: reference.trim(),
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Record Fee Payment"
      subtitle={`${term.label} · ${term.year} · Issue an official school receipt`}
      icon={Wallet}
      size="lg"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <Receipt size={13} /> Receipt will be serialized automatically
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="btn-outline flex-1 sm:flex-none">Cancel</button>
            <button type="submit" form="payment-form" className="btn-gold flex-1 sm:flex-none" disabled={!selected || selected.balance <= 0}>
              <CheckCircle2 size={16} /> Confirm Payment &amp; Issue Receipt
            </button>
          </div>
        </div>
      }
    >
      <form id="payment-form" onSubmit={submit} className="space-y-5">
        <div>
          <label className="label">Student account</label>
          {selected ? (
            <div className="rounded-xl border border-navy-100 bg-navy-50/60 p-3.5">
              <div className="flex items-start gap-3">
                <Avatar name={selected.name} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-bold text-navy-900">{selected.name}</p>
                    <Badge tone={selected.balance > 200000 ? 'red' : selected.balance > 0 ? 'amber' : 'green'}>
                      {selected.balance > 0 ? 'Owing' : 'Cleared'}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                    {selected.admissionNo} · {selected.className} · {selected.residence}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
                    <span className="text-slate-500">Outstanding: <span className="font-bold text-rose-600">{formatUGX(selected.balance)}</span></span>
                    <span className="text-slate-500">Term fee: <span className="font-semibold text-slate-700">{formatUGX(selected.fee)}</span></span>
                  </div>
                </div>
                <button type="button" onClick={() => setSelectedId('')} className="icon-btn h-7 w-7 shrink-0" aria-label="Change student">
                  <X size={14} />
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-100 px-3">
                <Search size={15} className="text-slate-400" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by name, admission number or class…"
                  className="w-full bg-transparent py-3 text-sm font-medium text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400"
                />
              </div>
              <div className="max-h-52 overflow-y-auto p-1.5">
                <p className="px-2.5 pb-1 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {query ? `${results.length} matching account(s)` : 'Recently active accounts'}
                </p>
                {results.length === 0 ? (
                  <p className="px-3 py-6 text-center text-xs text-slate-500">No student matched that search.</p>
                ) : (
                  results.map((student) => (
                    <button
                      type="button"
                      key={student.id}
                      onClick={() => chooseStudent(student)}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-slate-50"
                    >
                      <Avatar name={student.name} size="xs" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-semibold text-slate-800">{student.name}</span>
                        <span className="block text-[10px] text-slate-500">{student.admissionNo} · {student.className}</span>
                      </span>
                      <span className={`shrink-0 text-[10px] font-bold ${student.balance > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                        {student.balance > 0 ? formatUGX(student.balance) : 'Cleared'}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Payment amount (UGX)" hint={selected ? `Available balance: ${formatUGX(selected.balance)}` : 'Select a student to see their balance'}>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">UGX</span>
              <input
                type="number"
                min="0"
                step="1000"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="0"
                className="input pl-11 text-base font-bold tabular-nums"
                disabled={!selected}
              />
            </div>
            {selected && selected.balance > 0 && (
              <div className="mt-2 flex gap-2">
                <button type="button" onClick={() => setAmount(String(selected.balance))} className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600 hover:bg-slate-200">
                  Full balance
                </button>
                <button type="button" onClick={() => setAmount(String(Math.round((selected.balance / 2) / 1000) * 1000))} className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600 hover:bg-slate-200">
                  Half balance
                </button>
              </div>
            )}
          </Field>

          <Field label="Payment method">
            <div className="grid grid-cols-3 gap-2">
              {METHODS.map((item) => (
                <button
                  type="button"
                  key={item.key}
                  onClick={() => handleMethod(item.key)}
                  className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-center transition ${
                    method === item.key
                      ? 'border-navy-700 bg-navy-800 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <item.icon size={17} />
                  <span className="text-[10px] font-bold leading-tight">{item.key}</span>
                  <span className={`text-[8px] ${method === item.key ? 'text-slate-300' : 'text-slate-400'}`}>{item.hint}</span>
                </button>
              ))}
            </div>
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Reference number" hint="Bank slip no., mobile money transaction ID or cash book ref.">
            <input
              value={reference}
              onChange={(event) => {
                setReference(event.target.value);
                setReferenceTouched(true);
              }}
              className="input font-mono text-xs uppercase tracking-wide"
              placeholder="e.g. MM-4829103"
            />
          </Field>
          <Field label="Received by">
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
              <UserRound size={15} className="text-slate-400" />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-700">{user.name}</p>
                <p className="text-[10px] text-slate-400">{user.title}</p>
              </div>
            </div>
          </Field>
        </div>

        {selected && selected.balance > 0 && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span>Collection progress</span>
              <span>{Math.round(((selected.fee - selected.balance) / selected.fee) * 100)}% paid</span>
            </div>
            <ProgressBar
              value={((selected.fee - selected.balance + numericAmount) / selected.fee) * 100}
              className="mt-2"
              height="h-2.5"
              barClassName="bg-gradient-to-r from-navy-600 to-gold-500"
            />
            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">Balance after this payment</span>
              <span className={`text-sm font-extrabold ${remaining === 0 ? 'text-emerald-600' : 'text-navy-900'}`}>{formatUGX(remaining)}</span>
            </div>
          </div>
        )}

        {selected && selected.balance <= 0 && (
          <InlineAlert tone="green">This account is fully settled. No further payment is required for {term.label}.</InlineAlert>
        )}

        {error && <InlineAlert tone="red">{error}</InlineAlert>}
      </form>
    </Modal>
  );
}
