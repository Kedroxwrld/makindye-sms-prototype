import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen, CheckCircle2, ClipboardList, CloudUpload, FileText, GraduationCap, Info, Lock, Search, TrendingUp, Users,
} from 'lucide-react';
import { CLASS_TEACHERS, TERM } from '../data/seed';
import {
  CLASS_LEVELS, ENTRY_SUBJECTS_BY_LEVEL, STREAMS, getMark, gradeFor, isALevel,
} from '../lib/utils';
import { Avatar, Badge, StatCard } from '../components/ui';

const selectClass = 'select py-2 text-xs font-semibold';

export default function Exams({ students, overrides, updateMark, saveMarks, actions, perms, term = TERM }) {
  const [level, setLevel] = useState('S.3');
  const [stream, setStream] = useState('East');
  const [subject, setSubject] = useState('Mathematics');

  useEffect(() => {
    const options = ENTRY_SUBJECTS_BY_LEVEL[level] || [];
    if (!options.includes(subject)) setSubject(options[0]);
  }, [level, subject]);

  const classStudents = useMemo(
    () => students.filter((student) => student.level === level && student.stream === stream),
    [students, level, stream],
  );

  const aLevel = isALevel(level);
  const rows = useMemo(
    () => classStudents.map((student) => {
      const mark = getMark(student, subject, overrides);
      const total = mark.ca + mark.exam;
      return { student, ...mark, total, grade: gradeFor(total, aLevel) };
    }),
    [classStudents, subject, overrides, aLevel],
  );

  const stats = useMemo(() => {
    if (rows.length === 0) return { average: 0, highest: 0, passRate: 0, topStudent: null };
    const total = rows.reduce((sum, row) => sum + row.total, 0);
    const highest = Math.max(...rows.map((row) => row.total));
    const passed = rows.filter((row) => row.total >= 40).length;
    const top = rows.find((row) => row.total === highest);
    return {
      average: total / rows.length,
      highest,
      passRate: Math.round((passed / rows.length) * 100),
      topStudent: top?.student,
    };
  }, [rows]);

  const classTeacher = CLASS_TEACHERS[`${level} ${stream}`];

  const handleScore = (student, field, value, max) => {
    const clamped = Math.max(0, Math.min(max, Math.round(Number(value) || 0)));
    const current = getMark(student, subject, overrides);
    const next = field === 'ca' ? { ...current, ca: clamped } : { ...current, exam: clamped };
    updateMark(student.id, subject, next.ca, next.exam);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-600">Academic office</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy-900">Examinations &amp; Report Cards</h1>
          <p className="mt-1 text-sm text-slate-500">{term.label} {term.year} · Continuous assessment and end-of-term marks</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="green" dot>Auto-saving</Badge>
          <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-slate-500">Ugandan curriculum grading</span>
        </div>
      </div>

      <section className="card p-4 sm:p-5">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
          <div className="grid flex-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="label">Class</label>
              <select value={level} onChange={(event) => setLevel(event.target.value)} className={selectClass}>
                {CLASS_LEVELS.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Stream</label>
              <select value={stream} onChange={(event) => setStream(event.target.value)} className={selectClass}>
                {STREAMS.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Subject</label>
              <select value={subject} onChange={(event) => setSubject(event.target.value)} className={selectClass}>
                {(ENTRY_SUBJECTS_BY_LEVEL[level] || []).map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[10px]">
              <p className="font-bold uppercase tracking-wider text-slate-400">Class teacher</p>
              <p className="mt-0.5 font-semibold text-slate-700">{classTeacher}</p>
            </div>
            <button type="button" onClick={() => saveMarks(level, stream, subject)} className="btn-gold">
              <CloudUpload size={16} /> Save &amp; Sync Marks
            </button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-[10px] text-slate-500">
          <span className="flex items-center gap-1.5 font-semibold text-navy-800"><BookOpen size={12} /> {subject}</span>
          <span className="text-slate-300">·</span>
          <span>{level} {stream} · {classStudents.length} learners</span>
          <span className="text-slate-300">·</span>
          <span className="flex items-center gap-1 text-emerald-600"><CheckCircle2 size={11} /> Changes save instantly in this demo</span>
          <span className="ml-auto flex items-center gap-1"><Info size={11} /> CA /20 + Exam /80 = Total /100</span>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Class average" value={`${stats.average.toFixed(1)}%`} icon={TrendingUp} tone="navy" sub={`${subject} · ${level} ${stream}`} />
        <StatCard
          label="Highest score"
          value={`${stats.highest} / 100`}
          icon={GraduationCap}
          tone="gold"
          sub={stats.topStudent ? stats.topStudent.name : 'No marks yet'}
        />
        <StatCard label="Pass rate" value={`${stats.passRate}%`} icon={CheckCircle2} tone="green" sub="Learners scoring 40 and above" />
        <StatCard label="Marks on file" value={`${rows.length} / ${classStudents.length}`} icon={ClipboardList} tone="navy" sub="Teacher marks entry sheet" />
      </div>

      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-sm font-bold text-navy-900">Teacher marks-entry sheet</h2>
            <p className="mt-0.5 text-[10px] text-slate-500">{level} {stream} · {subject} · {term.label} {term.year}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-navy-50 px-2.5 py-1 text-[10px] font-bold text-navy-700">
              <Users size={11} /> {classStudents.length} learners
            </span>
            <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live totals
            </span>
          </div>
        </div>

        <div className="max-h-[560px] overflow-auto">
          <table className="w-full min-w-[880px] border-collapse">
            <thead className="sticky top-0 z-10">
              <tr>
                <th className="table-th w-10 text-center">#</th>
                <th className="table-th">Student</th>
                <th className="table-th text-center">CA /20</th>
                <th className="table-th text-center">Exam /80</th>
                <th className="table-th text-center">Total /100</th>
                <th className="table-th text-center">Grade</th>
                <th className="table-th">Descriptor</th>
                <th className="table-th text-right">Report card</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.student.id} className="transition hover:bg-slate-50/70">
                  <td className="table-td text-center text-[10px] text-slate-400">{index + 1}</td>
                  <td className="table-td">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={row.student.name} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-navy-900">{row.student.name}</p>
                        <p className="font-mono text-[9px] text-slate-400">{row.student.admissionNo}</p>
                      </div>
                    </div>
                  </td>
                  <td className="table-td text-center">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      value={row.ca}
                      onChange={(event) => handleScore(row.student, 'ca', event.target.value, 20)}
                      onFocus={(event) => event.target.select()}
                      className="h-8 w-16 rounded-lg border border-slate-200 bg-white px-1 text-center text-xs font-semibold text-slate-800 outline-none transition focus:border-navy-400 focus:ring-2 focus:ring-navy-100"
                    />
                  </td>
                  <td className="table-td text-center">
                    <input
                      type="number"
                      min="0"
                      max="80"
                      value={row.exam}
                      onChange={(event) => handleScore(row.student, 'exam', event.target.value, 80)}
                      onFocus={(event) => event.target.select()}
                      className="h-8 w-16 rounded-lg border border-slate-200 bg-white px-1 text-center text-xs font-semibold text-slate-800 outline-none transition focus:border-navy-400 focus:ring-2 focus:ring-navy-100"
                    />
                  </td>
                  <td className="table-td text-center">
                    <span className={`text-xs font-extrabold tabular-nums ${row.total >= 80 ? 'text-gold-700' : row.total >= 50 ? 'text-navy-900' : row.total >= 40 ? 'text-amber-600' : 'text-rose-600'}`}>
                      {row.total}
                    </span>
                  </td>
                  <td className="table-td text-center">
                    <Badge tone={row.grade.tone}>{row.grade.grade}</Badge>
                  </td>
                  <td className="table-td text-[11px] text-slate-600">{row.grade.descriptor}</td>
                  <td className="table-td text-right">
                    <button
                      type="button"
                      onClick={() => actions.openReport(row.student)}
                      className="btn-outline btn-sm"
                      title={perms.reports ? 'Preview the end-of-term report card' : 'Restricted for your role'}
                    >
                      {perms.reports ? <FileText size={13} /> : <Lock size={12} />} Report
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-4 py-3">
          <p className="text-[10px] text-slate-500">
            Grading: <span className="font-semibold text-slate-700">D1 80+ · D2 70–79 · C3 60–69 · C4 55–59 · C5 50–54 · C6 45–49 · P7 40–44 · P8 35–39 · F9 below 35</span>
          </p>
          <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600"><CheckCircle2 size={12} /> Scores auto-sync to report cards</span>
        </div>
      </div>

      <p className="flex items-center gap-1.5 px-1 text-[10px] text-slate-400">
        <Search size={11} /> Tip: click any score, type a new value and the total and grade recalculate instantly. Use “Report” to preview a learner’s formal report card.
      </p>
    </div>
  );
}
