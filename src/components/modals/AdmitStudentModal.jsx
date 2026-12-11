import { useEffect, useMemo, useState } from 'react';
import { Building2, CheckCircle2, Home, Info, UserPlus } from 'lucide-react';
import { CLASS_LEVELS, STREAMS, feeFor, formatUGX, nextAdmissionNumber } from '../../lib/utils';
import { Field, InlineAlert, Modal } from '../ui';

const DISTRICTS = ['Kampala', 'Wakiso', 'Mukono', 'Jinja', 'Masaka', 'Entebbe', 'Mbarara', 'Gulu', 'Mbale', 'Fort Portal', 'Soroti', 'Arua'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const initialForm = {
  name: '',
  gender: 'Male',
  level: 'S.1',
  stream: 'East',
  residence: 'Boarding',
  dob: '',
  district: 'Kampala',
  guardianName: '',
  guardianRelation: 'Father / Guardian',
  guardianPhone: '',
};

const formatDob = (iso) => {
  if (!iso) return '—';
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '—';
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
};

export default function AdmitStudentModal({ open, onClose, onAdmit, students, term }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(initialForm);
      setErrors({});
    }
  }, [open]);

  const admissionNo = useMemo(() => nextAdmissionNumber(students), [students]);
  const fee = feeFor(form.level, form.residence);

  const update = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 3) nextErrors.name = 'Enter the student’s full name.';
    if (!form.guardianName.trim()) nextErrors.guardianName = 'Guardian name is required.';
    if (form.guardianPhone.replace(/\D/g, '').length < 10) nextErrors.guardianPhone = 'Enter a valid Ugandan phone number.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onAdmit({
      ...form,
      name: form.name.trim(),
      guardianName: form.guardianName.trim(),
      dob: formatDob(form.dob),
      fee,
      admissionNo,
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Admit New Student"
      subtitle={`${term.label} · ${term.year} intake`}
      icon={UserPlus}
      size="lg"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <Info size={13} /> Enrollment and class registers update immediately.
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="btn-outline flex-1 sm:flex-none">Cancel</button>
            <button type="submit" form="admit-form" className="btn-gold flex-1 sm:flex-none">
              <CheckCircle2 size={16} /> Admit Student
            </button>
          </div>
        </div>
      }
    >
      <form id="admit-form" onSubmit={submit} className="space-y-5">
        <div className="rounded-xl border border-navy-100 bg-navy-50/60 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-navy-500">Admission number</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-navy-900">{admissionNo}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-navy-500">Term fee</p>
              <p className="mt-0.5 text-sm font-extrabold text-navy-900">{formatUGX(fee)}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" error={errors.name} className="sm:col-span-2">
            <input value={form.name} onChange={(event) => update('name', event.target.value)} className="input" placeholder="e.g. Brenda Nakato Ssemakula" />
          </Field>

          <Field label="Gender">
            <div className="grid grid-cols-2 gap-2">
              {['Male', 'Female'].map((gender) => (
                <button
                  type="button"
                  key={gender}
                  onClick={() => update('gender', gender)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    form.gender === gender ? 'border-navy-700 bg-navy-800 text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {gender}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Date of birth">
            <input type="date" value={form.dob} onChange={(event) => update('dob', event.target.value)} className="input" />
          </Field>

          <Field label="Class">
            <select value={form.level} onChange={(event) => update('level', event.target.value)} className="select">
              {CLASS_LEVELS.map((level) => <option key={level} value={level}>{level}</option>)}
            </select>
          </Field>

          <Field label="Stream">
            <select value={form.stream} onChange={(event) => update('stream', event.target.value)} className="select">
              {STREAMS.map((stream) => <option key={stream} value={stream}>{stream}</option>)}
            </select>
          </Field>

          <Field label="Residence" className="sm:col-span-2">
            <div className="grid grid-cols-2 gap-2">
              {[
                { key: 'Boarding', icon: Building2, hint: `Fee incl. boarding · ${formatUGX(feeFor(form.level, 'Boarding'))}` },
                { key: 'Day', icon: Home, hint: `Day scholar · ${formatUGX(feeFor(form.level, 'Day'))}` },
              ].map((option) => (
                <button
                  type="button"
                  key={option.key}
                  onClick={() => update('residence', option.key)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                    form.residence === option.key ? 'border-navy-700 bg-navy-50' : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <option.icon size={17} className={form.residence === option.key ? 'text-navy-700' : 'text-slate-400'} />
                  <span>
                    <span className="block text-xs font-bold text-slate-800">{option.key}</span>
                    <span className="block text-[10px] text-slate-500">{option.hint}</span>
                  </span>
                </button>
              ))}
            </div>
          </Field>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">Parent / guardian details</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Guardian full name" error={errors.guardianName}>
              <input value={form.guardianName} onChange={(event) => update('guardianName', event.target.value)} className="input" placeholder="e.g. Mr. Robert Ssemakula" />
            </Field>
            <Field label="Relationship">
              <select value={form.guardianRelation} onChange={(event) => update('guardianRelation', event.target.value)} className="select">
                <option>Father / Guardian</option>
                <option>Mother / Guardian</option>
                <option>Sponsor</option>
                <option>Other relative</option>
              </select>
            </Field>
            <Field label="Guardian phone" error={errors.guardianPhone} hint="Used for fee reminders and emergency contact.">
              <input value={form.guardianPhone} onChange={(event) => update('guardianPhone', event.target.value)} className="input" placeholder="+256 772 123 456" />
            </Field>
            <Field label="Home district">
              <select value={form.district} onChange={(event) => update('district', event.target.value)} className="select">
                {DISTRICTS.map((district) => <option key={district}>{district}</option>)}
              </select>
            </Field>
          </div>
        </div>

        <InlineAlert tone="navy">
          Fee balance will open at {formatUGX(fee)}. Record the first payment from the Fees module once the learner reports.
        </InlineAlert>
      </form>
    </Modal>
  );
}
