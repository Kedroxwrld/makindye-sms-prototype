import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle, Check, CheckCircle2, Info, Lock, RotateCcw, ShieldCheck, TriangleAlert, X,
} from 'lucide-react';
import {
  CLASS_TEACHERS, PERMISSION_LABELS, ROLES, ROLE_PERMISSIONS, TERM, createSeedData,
} from './data/seed';
import { CLASS_LEVELS, formatUGX, todayLabel } from './lib/utils';
import { NAV_ITEMS, Sidebar, Topbar } from './components/layout';
import { Modal } from './components/ui';
import Dashboard from './views/Dashboard';
import Students from './views/Students';
import Fees from './views/Fees';
import Exams from './views/Exams';
import Staff from './views/Staff';
import PaymentModal from './components/modals/PaymentModal';
import ReceiptModal from './components/modals/ReceiptModal';
import AdmitStudentModal from './components/modals/AdmitStudentModal';
import DefaultersModal from './components/modals/DefaultersModal';
import ReportCardModal from './components/modals/ReportCardModal';
import AddStaffModal from './components/modals/AddStaffModal';
import StudentDrawer from './components/StudentDrawer';

const BOOTSTRAP = createSeedData();

const TOAST_STYLES = {
  success: { icon: CheckCircle2, tone: 'bg-emerald-50 text-emerald-600' },
  error: { icon: AlertCircle, tone: 'bg-rose-50 text-rose-600' },
  info: { icon: Info, tone: 'bg-navy-50 text-navy-600' },
  warning: { icon: TriangleAlert, tone: 'bg-amber-50 text-amber-600' },
};

const MODULE_LABELS = {
  dashboard: 'Executive Overview',
  students: 'Students & Admissions',
  fees: 'Fees, Balances & Receipts',
  exams: 'Examinations & Report Cards',
  staff: 'Staff & HR Administration',
};

function RoleBanner({ role, perms }) {
  return (
    <div className="mb-5 overflow-hidden rounded-2xl bg-gradient-to-r from-navy-900 via-navy-800 to-navy-700 shadow-soft">
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-500/15 text-gold-300 ring-1 ring-inset ring-gold-400/20">
            <ShieldCheck size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-300">Role-based access · {role.label} view</p>
            <p className="mt-0.5 text-sm font-bold text-white">{role.name}</p>
            <p className="mt-0.5 max-w-2xl text-[11px] leading-snug text-slate-300">{role.summary}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:max-w-[390px] sm:justify-end">
          {NAV_ITEMS.map((module) => {
            const allowed = perms[module.key];
            return (
              <span
                key={module.key}
                className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[9px] font-bold ${allowed ? 'bg-emerald-400/10 text-emerald-200 ring-1 ring-inset ring-emerald-300/20' : 'bg-black/20 text-slate-400 ring-1 ring-inset ring-white/5'}`}
                title={allowed ? 'Access enabled' : 'Restricted for this role'}
              >
                {allowed ? <Check size={9} /> : <Lock size={8} />}
                {module.short}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ToastStack({ toasts, onDismiss }) {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[80] flex w-[320px] max-w-[calc(100vw-2rem)] flex-col gap-2">
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.tone] || TOAST_STYLES.info;
        return (
          <div key={toast.id} className="pointer-events-auto flex animate-toastIn items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-float">
            <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${style.tone}`}>
              <style.icon size={15} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-navy-900">{toast.title}</p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{toast.message}</p>
            </div>
            <button type="button" onClick={() => onDismiss(toast.id)} className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600" aria-label="Dismiss notification">
              <X size={13} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

function ResetModal({ open, onClose, onReset }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Reset demo data?"
      subtitle="Restore the prototype to its original pre-populated state"
      icon={RotateCcw}
      size="md"
      footer={
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-outline">Cancel</button>
          <button type="button" onClick={onReset} className="btn-primary">
            <RotateCcw size={15} /> Reset Demo Data
          </button>
        </div>
      }
    >
      <div className="space-y-3 text-sm text-slate-600">
        <p>This will restore all client-side mock records:</p>
        <ul className="space-y-2 rounded-xl bg-slate-50 p-4 text-xs">
          {[
            '1,240 learner profiles and any admissions you added',
            'Fee ledger, receipts and collection totals',
            'Examination marks and edited report-card scores',
            'Staff directory, duty roster and payroll status',
            'Recent activity feed, role view (back to Principal) and sync status',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-[11px] font-medium text-amber-800">
          <TriangleAlert size={14} className="mt-0.5 shrink-0" />
          This only affects this browser session. No production systems or real school data are touched.
        </div>
      </div>
    </Modal>
  );
}

export default function App() {
  const [roleKey, setRoleKey] = useState('principal');
  const [view, setView] = useState('dashboard');
  const [students, setStudents] = useState(BOOTSTRAP.students);
  const [staff, setStaff] = useState(BOOTSTRAP.staff);
  const [activities, setActivities] = useState(BOOTSTRAP.activities);
  const [overrides, setOverrides] = useState({});
  const [receiptCounter, setReceiptCounter] = useState(BOOTSTRAP.receiptCounter);
  const [toasts, setToasts] = useState([]);
  const toastSequence = useRef(0);
  const [mobileNav, setMobileNav] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [lastAdmittedId, setLastAdmittedId] = useState(null);
  const [syncInfo, setSyncInfo] = useState({ lastSync: '2 min ago' });

  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentTargetId, setPaymentTargetId] = useState('');
  const [admitOpen, setAdmitOpen] = useState(false);
  const [defaultersOpen, setDefaultersOpen] = useState(false);
  const [reportId, setReportId] = useState(null);
  const [profileId, setProfileId] = useState(null);
  const [staffModal, setStaffModal] = useState({ open: false, tab: 'add', staffId: null });
  const [resetOpen, setResetOpen] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const role = ROLES[roleKey];
  const perms = ROLE_PERMISSIONS[roleKey];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view, resetKey]);

  const dismissToast = useCallback((id) => {
    setToasts((previous) => previous.filter((toast) => toast.id !== id));
  }, []);

  const pushToast = useCallback((tone, title, message) => {
    toastSequence.current += 1;
    const id = toastSequence.current;
    setToasts((previous) => [...previous, { id, tone, title, message }]);
    window.setTimeout(() => dismissToast(id), 4800);
  }, [dismissToast]);

  const touchSync = useCallback(() => {
    setSyncInfo({ lastSync: 'Just now' });
  }, []);

  const addActivity = useCallback((type, title, detail, meta) => {
    setActivities((previous) => [
      {
        id: `ACT-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type,
        title,
        detail,
        meta,
        time: 'Just now',
      },
      ...previous,
    ].slice(0, 30));
  }, []);

  const guard = useCallback((permission) => {
    if (perms[permission]) return true;
    pushToast(
      'error',
      'Access restricted',
      `The ${role.label} role does not include ${PERMISSION_LABELS[permission] || 'this action'}. Use the role switcher in the top bar to continue.`,
    );
    return false;
  }, [perms, pushToast, role.label]);

  const closeOverlays = () => {
    setPaymentOpen(false);
    setAdmitOpen(false);
    setDefaultersOpen(false);
    setReportId(null);
    setProfileId(null);
    setStaffModal({ open: false, tab: 'add', staffId: null });
    setResetOpen(false);
    setMobileNav(false);
  };

  const navigate = (nextView) => {
    if (!perms[nextView]) {
      pushToast('error', 'Module restricted', `${role.label} view cannot open ${MODULE_LABELS[nextView]}. Switch role to continue.`);
      setMobileNav(false);
      return;
    }
    setView(nextView);
    setProfileId(null);
    setMobileNav(false);
  };

  const changeRole = (nextKey) => {
    const nextPerms = ROLE_PERMISSIONS[nextKey];
    setRoleKey(nextKey);
    closeOverlays();
    if (!nextPerms[view]) setView('dashboard');
    pushToast('info', `Role switched · ${ROLES[nextKey].label}`, ROLES[nextKey].summary);
  };

  const openPayment = (student = null) => {
    if (!guard('payment')) return;
    setPaymentTargetId(student?.id || '');
    setPaymentOpen(true);
  };

  const openAdmit = () => {
    if (!guard('admit')) return;
    setAdmitOpen(true);
  };

  const openDefaulters = () => {
    if (!guard('defaulters')) return;
    setDefaultersOpen(true);
  };

  const openReport = (student) => {
    if (!guard('reports')) return;
    setReportId(student.id);
  };

  const openSampleReport = () => {
    if (!guard('reports')) return;
    const sample = students.find((student) => student.className === 'S.3 East') || students[0];
    setReportId(sample.id);
  };

  const openProfile = (student) => {
    setProfileId(student.id);
  };

  const openStaffModal = (tab = 'add', member = null) => {
    if (!guard('manageStaff')) return;
    setStaffModal({ open: true, tab, staffId: member?.id || null });
  };

  const metrics = useMemo(() => {
    let expected = 0;
    let collected = 0;
    let outstanding = 0;
    let defaultersCount = 0;
    const classRows = CLASS_LEVELS.map((level) => ({ level, expected: 0, collected: 0, count: 0 }));
    const rowByLevel = Object.fromEntries(classRows.map((row) => [row.level, row]));

    for (const student of students) {
      const paid = student.fee - student.balance;
      expected += student.fee;
      collected += paid;
      outstanding += student.balance;
      if (student.balance > 200000) defaultersCount += 1;
      const row = rowByLevel[student.level];
      if (row) {
        row.expected += student.fee;
        row.collected += paid;
        row.count += 1;
      }
    }

    const teaching = staff.filter((member) => member.category === 'Teaching');
    const support = staff.filter((member) => member.category !== 'Teaching');
    const onDutyToday = teaching.filter((member) => member.dutyStatus !== 'On Leave').length;

    return {
      expected,
      collected,
      outstanding,
      collectionRate: expected > 0 ? Math.round((collected / expected) * 100) : 0,
      defaultersCount,
      byClass: classRows.map((row) => ({
        ...row,
        rate: row.expected > 0 ? Math.round((row.collected / row.expected) * 100) : 0,
      })),
      teaching: teaching.length,
      support: support.length,
      activeStaff: staff.filter((member) => member.dutyStatus !== 'On Leave').length,
      onDutyToday,
    };
  }, [students, staff]);

  const defaulters = useMemo(
    () => [...students.filter((student) => student.balance > 200000)].sort((a, b) => b.balance - a.balance),
    [students],
  );

  const handlePayment = (payment) => {
    const student = students.find((item) => item.id === payment.studentId);
    if (!student) return;
    const amount = Math.max(0, Math.min(Math.round(payment.amount), student.balance));
    if (amount <= 0) return;

    const balanceAfter = student.balance - amount;
    const nextCounter = receiptCounter + 1;
    const receiptNo = `MSS/RCP/2026/${String(nextCounter).padStart(4, '0')}`;

    setStudents((previous) => previous.map((item) => (
      item.id === student.id
        ? { ...item, balance: balanceAfter, paid: item.paid + amount, lastPayment: todayLabel() }
        : item
    )));
    setReceiptCounter(nextCounter);
    setPaymentOpen(false);
    setPaymentTargetId('');
    touchSync();

    setReceipt({
      receiptNo,
      date: todayLabel(),
      student,
      amount,
      method: payment.method,
      reference: payment.reference,
      balanceBefore: student.balance,
      balanceAfter,
      cashier: role.name,
    });

    addActivity(
      'payment',
      'Fee payment received',
      `${formatUGX(amount)} received from ${student.name} · ${student.className}`,
      `${payment.method} · Receipt ${receiptNo}`,
    );
    pushToast('success', 'Payment recorded', `${formatUGX(amount)} received from ${student.name}. Receipt ${receiptNo} issued.`);
  };

  const handleAdmit = (form) => {
    let sequence = students.length + 1;
    while (students.some((student) => student.id === `STU-${String(sequence).padStart(4, '0')}`)) sequence += 1;
    const id = `STU-${String(sequence).padStart(4, '0')}`;
    const names = form.name.split(/\s+/);
    const houses = ['Nile', 'Rwenzori', 'Elgon', 'Bwindi'];
    const newStudent = {
      id,
      admissionNo: form.admissionNo,
      name: form.name,
      firstName: names[0],
      lastName: names[names.length - 1],
      gender: form.gender,
      dob: form.dob,
      district: form.district,
      level: form.level,
      stream: form.stream,
      className: `${form.level} ${form.stream}`,
      residence: form.residence,
      house: houses[students.length % houses.length],
      guardianName: form.guardianName,
      guardianPhone: form.guardianPhone,
      guardianRelation: form.guardianRelation,
      fee: form.fee,
      balance: form.fee,
      paid: 0,
      attendance: 100,
      discipline: [],
      admittedOn: todayLabel(),
      lastPayment: null,
    };

    setStudents((previous) => [newStudent, ...previous]);
    setLastAdmittedId(newStudent.id);
    setAdmitOpen(false);
    touchSync();
    addActivity(
      'admission',
      'New student admitted',
      `${newStudent.name} joined ${newStudent.className} (${newStudent.residence})`,
      `Admission ${newStudent.admissionNo}`,
    );
    pushToast('success', 'Student admitted', `${newStudent.name} added to ${newStudent.className}. Enrollment is now ${(students.length + 1).toLocaleString()}.`);
  };

  const handleAddStaff = (form) => {
    let sequence = staff.length + 1;
    while (staff.some((member) => member.id === `MSS/STF/${String(sequence).padStart(3, '0')}`)) sequence += 1;
    const id = `MSS/STF/${String(sequence).padStart(3, '0')}`;
    const newMember = {
      id,
      name: form.name,
      role: form.role,
      category: form.category,
      department: form.department,
      subjects: form.category === 'Teaching' ? (form.subjects || '—') : '—',
      classes: form.category === 'Teaching' ? (form.classes || '—') : '—',
      phone: form.phone,
      dutyStatus: form.dutyStatus,
      salary: form.salary,
      payrollStatus: 'Pending',
      joinedOn: todayLabel(),
      qualification: '—',
    };

    setStaff((previous) => [newMember, ...previous]);
    setStaffModal({ open: false, tab: 'add', staffId: null });
    touchSync();
    addActivity(
      'staff',
      'Staff member added',
      `${newMember.name} joined ${newMember.department} as ${newMember.role}`,
      `${newMember.id} · ${formatUGX(newMember.salary)} / month`,
    );
    pushToast('success', 'Staff member added', `${newMember.name} was added to the ${newMember.department} department.`);
  };

  const handleAssignDuty = (staffId, status, note) => {
    const member = staff.find((item) => item.id === staffId);
    setStaff((previous) => previous.map((item) => (
      item.id === staffId ? { ...item, dutyStatus: status, dutyNote: note || null } : item
    )));
    setStaffModal({ open: false, tab: 'assign', staffId: null });
    touchSync();
    addActivity(
      'staff',
      'Duty roster updated',
      `${member?.name || 'Staff member'} marked ${status}${note ? ` · ${note}` : ''}`,
      `Duty roster · ${member?.department || 'General'}`,
    );
    pushToast('success', 'Duty updated', `${member?.name || 'Staff member'} is now ${status === 'On Leave' ? 'on leave' : status.toLowerCase()}.`);
  };

  const handleSaveMarks = (level, stream, subject) => {
    const count = students.filter((student) => student.level === level && student.stream === stream).length;
    touchSync();
    addActivity(
      'academics',
      'Marks synced for review',
      `${level} ${stream} — ${subject} · ${count} learners`,
      `Submitted by ${role.name}`,
    );
    pushToast('success', 'Marks saved & synced', `${subject} marks for ${level} ${stream} are now available on report cards.`);
  };

  const handleSendReminders = (count) => {
    touchSync();
    addActivity(
      'reminder',
      'Fee reminder batch queued',
      `${count} guardians queued for outstanding-balance reminders`,
      'SMS · Hybrid delivery queue',
    );
    pushToast('success', 'Reminder batch queued', `${count} guardian SMS reminders have been added to the delivery queue.`);
  };

  const handleSync = () => {
    touchSync();
    pushToast('success', 'Hybrid sync complete', '2,384 records backed up to the school cloud ledger · 0 conflicts.');
  };

  const handleReset = () => {
    const fresh = createSeedData();
    setStudents(fresh.students);
    setStaff(fresh.staff);
    setActivities(fresh.activities);
    setOverrides({});
    setReceiptCounter(fresh.receiptCounter);
    setRoleKey('principal');
    setView('dashboard');
    setLastAdmittedId(null);
    setReceipt(null);
    setSyncInfo({ lastSync: 'Just now' });
    closeOverlays();
    setResetKey((key) => key + 1);
    pushToast('success', 'Demo data restored', 'All learner, finance, academic and HR records are back to their original state.');
  };

  const reportStudent = students.find((student) => student.id === reportId) || null;
  const profileStudent = students.find((student) => student.id === profileId) || null;

  const viewProps = { students, staff, metrics, activities, perms, role, actions: {
    openPayment, openAdmit, openDefaulters, openReport, openSampleReport, openProfile, openStaffModal,
  } };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        mobileOpen={mobileNav}
        onClose={() => setMobileNav(false)}
        role={role}
        view={view}
        onNavigate={navigate}
        perms={perms}
        badges={{
          students: students.length.toLocaleString(),
          fees: metrics.defaultersCount.toLocaleString(),
          staff: staff.length.toLocaleString(),
        }}
      />

      <div className="app-chrome lg:pl-[264px]">
        <Topbar
          role={role}
          roleKey={roleKey}
          onRoleChange={changeRole}
          view={view}
          onMenu={() => setMobileNav(true)}
          syncInfo={syncInfo}
          onSync={handleSync}
          onReset={() => setResetOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
          <RoleBanner role={role} perms={perms} />

          <div key={`${resetKey}-${view}`} className="animate-fadeIn">
            {view === 'dashboard' && (
              <Dashboard
                {...viewProps}
                perms={perms}
                actions={viewProps.actions}
              />
            )}
            {view === 'students' && (
              <Students
                students={students}
                perms={perms}
                actions={viewProps.actions}
                lastAdmittedId={lastAdmittedId}
              />
            )}
            {view === 'fees' && (
              <Fees
                students={students}
                metrics={metrics}
                perms={perms}
                actions={viewProps.actions}
                term={TERM}
              />
            )}
            {view === 'exams' && (
              <Exams
                students={students}
                overrides={overrides}
                updateMark={(studentId, subject, ca, exam) => setOverrides((previous) => ({
                  ...previous,
                  [`${studentId}::${subject}`]: { ca, exam },
                }))}
                saveMarks={handleSaveMarks}
                actions={viewProps.actions}
                perms={perms}
                term={TERM}
              />
            )}
            {view === 'staff' && (
              <Staff staff={staff} perms={perms} actions={viewProps.actions} />
            )}
          </div>

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 py-4 text-[10px] text-slate-400">
            <p>Makindye Secondary School · Integrated School Management System · Prototype</p>
            <p className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Client-side demo · Hybrid cloud simulation · No production data</p>
          </footer>
        </main>
      </div>

      <PaymentModal
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        students={students}
        initialStudentId={paymentTargetId}
        onConfirm={handlePayment}
        user={role}
        term={TERM}
      />

      <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />

      <AdmitStudentModal
        open={admitOpen}
        onClose={() => setAdmitOpen(false)}
        onAdmit={handleAdmit}
        students={students}
        term={TERM}
      />

      <DefaultersModal
        open={defaultersOpen}
        onClose={() => setDefaultersOpen(false)}
        defaulters={defaulters}
        onSendReminders={handleSendReminders}
      />

      <ReportCardModal
        open={Boolean(reportStudent)}
        onClose={() => setReportId(null)}
        student={reportStudent}
        overrides={overrides}
        allStudents={students}
        classTeacher={reportStudent ? (CLASS_TEACHERS[reportStudent.className] || 'Class Teacher') : ''}
        term={TERM}
      />

      <AddStaffModal
        open={staffModal.open}
        onClose={() => setStaffModal({ open: false, tab: 'add', staffId: null })}
        staff={staff}
        initialStaffId={staffModal.staffId}
        initialTab={staffModal.tab}
        onAdd={handleAddStaff}
        onAssign={handleAssignDuty}
      />

      <StudentDrawer
        student={profileStudent}
        onClose={() => setProfileId(null)}
        actions={viewProps.actions}
        perms={perms}
        classTeacher={profileStudent ? (CLASS_TEACHERS[profileStudent.className] || 'Class Teacher') : ''}
        overrides={overrides}
      />

      <ResetModal open={resetOpen} onClose={() => setResetOpen(false)} onReset={handleReset} />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
