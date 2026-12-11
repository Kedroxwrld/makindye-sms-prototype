import { useEffect, useMemo, useState } from 'react';
import { Briefcase, ClipboardList, Info, UserPlus } from 'lucide-react';
import { formatUGX } from '../../lib/utils';
import { Avatar, Badge, Field, InlineAlert, Modal } from '../ui';

const emptyForm = {
  name: '',
  category: 'Teaching',
  role: '',
  department: '',
  phone: '',
  subjects: '',
  classes: '',
  dutyStatus: 'On Duty',
  salary: '',
};

const DUTY_OPTIONS = ['On Duty', 'In Class', 'On Leave'];

const dutyTone = (status) => (status === 'In Class' ? 'navy' : status === 'On Leave' ? 'amber' : 'green');

export default function AddStaffModal({ open, onClose, staff, initialStaffId, initialTab = 'add', onAdd, onAssign }) {
  const [tab, setTab] = useState(initialTab);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [assignment, setAssignment] = useState({ staffId: '', dutyStatus: 'On Duty', note: '' });

  useEffect(() => {
    if (!open) return;
    setTab(initialTab || 'add');
    setForm(emptyForm);
    setErrors({});
    const initialStaff = staff.find((member) => member.id === initialStaffId) || staff[0];
    setAssignment({
      staffId: initialStaff?.id || '',
      dutyStatus: initialStaff?.dutyStatus || 'On Duty',
      note: '',
    });
  }, [open, initialTab, initialStaffId, staff]);

  const selectedStaff = useMemo(() => staff.find((member) => member.id === assignment.staffId), [staff, assignment.staffId]);

  useEffect(() => {
    if (selectedStaff) {
      setAssignment((previous) => ({ ...previous, dutyStatus: selectedStaff.dutyStatus }));
    }
  }, [selectedStaff?.id]);

  const update = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    if (tab === 'add') {
      const nextErrors = {};
      if (form.name.trim().length < 3) nextErrors.name = 'Enter the staff member’s full name.';
      if (!form.role.trim()) nextErrors.role = 'Role or job title is required.';
      if (form.phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Enter a valid phone contact.';
      if (!Number(form.salary) || Number(form.salary) <= 0) nextErrors.salary = 'Enter a valid monthly allowance.';
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) return;
      onAdd({
        ...form,
        name: form.name.trim(),
        role: form.role.trim(),
        department: form.department.trim() || 'General',
        salary: Math.round(Number(form.salary)),
      });
      return;
    }

    if (!assignment.staffId) {
      setErrors({ staffId: 'Select a staff member to assign.' });
      return;
    }
    onAssign(assignment.staffId, assignment.dutyStatus, assignment.note.trim());
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Staff & Duty Administration"
      subtitle="Add a new staff member or update today’s duty roster"
      icon={Briefcase}
      size="lg"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <Info size={13} /> Changes are reflected in HR summaries immediately.
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="btn-outline flex-1 sm:flex-none">Cancel</button>
            <button type="submit" form="staff-form" className="btn-gold flex-1 sm:flex-none">
              {tab === 'add' ? <UserPlus size={16} /> : <ClipboardList size={16} />}
              {tab === 'add' ? 'Add Staff Member' : 'Save Duty Assignment'}
            </button>
          </div>
        </div>
      }
    >
      <form id="staff-form" onSubmit={submit} className="space-y-5">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => { setTab('add'); setErrors({}); }}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition ${tab === 'add' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <UserPlus size={15} /> Add New Staff
          </button>
          <button
            type="button"
            onClick={() => { setTab('assign'); setErrors({}); }}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition ${tab === 'assign' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <ClipboardList size={15} /> Assign Duty
          </button>
        </div>

        {tab === 'add' ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.name} className="sm:col-span-2">
                <input value={form.name} onChange={(event) => update('name', event.target.value)} className="input" placeholder="e.g. Moses Kalyango" />
              </Field>
              <Field label="Staff category">
                <div className="grid grid-cols-2 gap-2">
                  {['Teaching', 'Non-Teaching'].map((category) => (
                    <button
                      type="button"
                      key={category}
                      onClick={() => update('category', category)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        form.category === category ? 'border-navy-700 bg-navy-800 text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </Field>
              <Field label="Role / job title" error={errors.role}>
                <input value={form.role} onChange={(event) => update('role', event.target.value)} className="input" placeholder={form.category === 'Teaching' ? 'e.g. Teacher — Mathematics' : 'e.g. Library Assistant'} />
              </Field>
              <Field label="Department">
                <input value={form.department} onChange={(event) => update('department', event.target.value)} className="input" placeholder="e.g. Science" />
              </Field>
              <Field label="Phone contact" error={errors.phone}>
                <input value={form.phone} onChange={(event) => update('phone', event.target.value)} className="input" placeholder="+256 772 123 456" />
              </Field>
              <Field label="Subjects taught" className={form.category === 'Teaching' ? '' : 'opacity-60'}>
                <input
                  value={form.subjects}
                  onChange={(event) => update('subjects', event.target.value)}
                  className="input"
                  placeholder="e.g. Mathematics, Physics"
                  disabled={form.category !== 'Teaching'}
                />
              </Field>
              <Field label="Classes assigned" className={form.category === 'Teaching' ? '' : 'opacity-60'}>
                <input
                  value={form.classes}
                  onChange={(event) => update('classes', event.target.value)}
                  className="input"
                  placeholder="e.g. S.2 East, S.3 West"
                  disabled={form.category !== 'Teaching'}
                />
              </Field>
              <Field label="Duty status today">
                <select value={form.dutyStatus} onChange={(event) => update('dutyStatus', event.target.value)} className="select">
                  {DUTY_OPTIONS.map((status) => <option key={status}>{status}</option>)}
                </select>
              </Field>
              <Field label="Monthly allowance / pay (UGX)" error={errors.salary}>
                <input
                  type="number"
                  min="0"
                  step="10000"
                  value={form.salary}
                  onChange={(event) => update('salary', event.target.value)}
                  className="input tabular-nums"
                  placeholder="e.g. 1400000"
                />
              </Field>
            </div>
            <InlineAlert tone="navy">
              New payroll records start as <span className="font-bold">Pending</span> until verified by the Bursar’s office.
            </InlineAlert>
          </>
        ) : (
          <>
            <Field label="Select staff member" error={errors.staffId}>
              <select
                value={assignment.staffId}
                onChange={(event) => setAssignment((previous) => ({ ...previous, staffId: event.target.value }))}
                className="select"
              >
                {staff.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name} — {member.role} ({member.id})
                  </option>
                ))}
              </select>
            </Field>

            {selectedStaff && (
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <Avatar name={selectedStaff.name} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-bold text-navy-900">{selectedStaff.name}</p>
                    <Badge tone={dutyTone(selectedStaff.dutyStatus)}>{selectedStaff.dutyStatus}</Badge>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">{selectedStaff.role} · {selectedStaff.department}</p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {selectedStaff.category === 'Teaching' ? `${selectedStaff.subjects} · ${selectedStaff.classes}` : 'Support staff'} · {formatUGX(selectedStaff.salary)} / month
                  </p>
                </div>
              </div>
            )}

            <div>
              <label className="label">New duty status</label>
              <div className="grid grid-cols-3 gap-2">
                {DUTY_OPTIONS.map((status) => (
                  <button
                    type="button"
                    key={status}
                    onClick={() => setAssignment((previous) => ({ ...previous, dutyStatus: status }))}
                    className={`rounded-xl border px-2 py-2.5 text-xs font-semibold transition ${
                      assignment.dutyStatus === status ? 'border-navy-700 bg-navy-800 text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {status === 'On Leave' ? 'Leave' : status}
                  </button>
                ))}
              </div>
            </div>

            <Field label="Duty note (optional)" hint="Visible on the daily duty roster.">
              <input
                value={assignment.note}
                onChange={(event) => setAssignment((previous) => ({ ...previous, note: event.target.value }))}
                className="input"
                placeholder="e.g. Covering S.2 East Mathematics"
              />
            </Field>

            <InlineAlert tone="amber">
              Marking a teacher as <span className="font-bold">On Leave</span> removes them from today’s duty count until they are marked back on duty.
            </InlineAlert>
          </>
        )}
      </form>
    </Modal>
  );
}
