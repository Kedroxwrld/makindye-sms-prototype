import { useMemo } from 'react';
import { FileText, GraduationCap, Printer } from 'lucide-react';
import { SCHOOL, TERM } from '../../data/seed';
import {
  SUBJECTS_BY_LEVEL, divisionFor, getMark, gradeFor, gradeRemark, isALevel,
} from '../../lib/utils';
import { Modal } from '../ui';

const ordinal = (number) => {
  const remainder = number % 100;
  if (remainder >= 11 && remainder <= 13) return `${number}th`;
  if (number % 10 === 1) return `${number}st`;
  if (number % 10 === 2) return `${number}nd`;
  if (number % 10 === 3) return `${number}rd`;
  return `${number}th`;
};

const classTeacherRemark = (average) => {
  if (average >= 80) return 'An outstanding and disciplined term. Maintain this exceptional standard and continue to support peers in group work.';
  if (average >= 70) return 'A very strong performance across the assessed subjects. With sustained revision, an aggregate of Division 1 is well within reach.';
  if (average >= 60) return 'A good, steady term. There is clear progress in the sciences; targeted practice in weaker subjects will lift the overall grade.';
  if (average >= 45) return 'A fair term. The learner should attend remedial classes and complete all holiday assignments to improve the average.';
  return 'This term has been challenging. Close supervision at home, regular attendance and remedial support are strongly recommended.';
};

const principalRemark = (average) => {
  if (average >= 75) return 'Excellent results. The school commends this learner and looks forward to another strong term.';
  if (average >= 60) return 'Commendable performance. Keep working hard and remain focused during the holiday break.';
  if (average >= 45) return 'Satisfactory progress. Use the holiday package to revise thoroughly before the next term.';
  return 'Improvement is required. Parents and guardians are requested to meet the class teacher at the start of next term.';
};

export default function ReportCardModal({ open, onClose, student, overrides, allStudents, classTeacher, term = TERM }) {
  const report = useMemo(() => {
    if (!student) return null;
    const subjects = SUBJECTS_BY_LEVEL[student.level] || SUBJECTS_BY_LEVEL['S.1'];
    const aLevel = isALevel(student.level);
    const rows = subjects.map((subject) => {
      const mark = getMark(student, subject, overrides);
      const total = mark.ca + mark.exam;
      return { subject, ...mark, total, ...gradeFor(total, aLevel), remark: gradeRemark(total) };
    });
    const totalScore = rows.reduce((sum, row) => sum + row.total, 0);
    const average = totalScore / rows.length;
    const overall = gradeFor(Math.round(average), aLevel);
    const aggregate = aLevel ? null : rows.reduce((sum, row) => sum + row.points, 0);
    const division = aLevel ? null : divisionFor(aggregate);

    const classmates = allStudents.filter((item) => item.className === student.className);
    const averages = classmates.map((mate) => {
      const subjectList = SUBJECTS_BY_LEVEL[mate.level] || SUBJECTS_BY_LEVEL['S.1'];
      const sum = subjectList.reduce((acc, subject) => {
        const mark = getMark(mate, subject, overrides);
        return acc + mark.ca + mark.exam;
      }, 0);
      return sum / subjectList.length;
    });
    const rank = 1 + averages.filter((value) => value > average + 0.0001).length;

    return {
      subjects, rows, totalScore, maxScore: subjects.length * 100, average, overall, aggregate, division, rank,
      classSize: classmates.length, aLevel,
    };
  }, [student, overrides, allStudents]);

  if (!student || !report) return null;

  const attendanceDays = Math.round((student.attendance / 100) * 92);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="End-of-Term Report Card"
      subtitle={`${student.name} · ${student.className} · ${term.label} ${term.year}`}
      icon={FileText}
      size="report"
      printSheet
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-slate-500">Signed digitally by the class teacher and school head.</p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="btn-outline flex-1 sm:flex-none">Close</button>
            <button type="button" onClick={() => window.print()} className="btn-gold flex-1 sm:flex-none">
              <Printer size={16} /> Print Report Card
            </button>
          </div>
        </div>
      }
    >
      <div className="mx-auto max-w-[760px] bg-white print:max-w-none">
        <div className="border-2 border-navy-800 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-[68px] w-[68px] shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-navy-800 bg-gold-50">
                <GraduationCap size={27} className="text-navy-800" strokeWidth={2.2} />
                <span className="text-[7px] font-extrabold tracking-[0.16em] text-navy-800">EST. 1968</span>
              </div>
              <div>
                <p className="text-[17px] font-extrabold uppercase leading-tight tracking-[0.04em] text-navy-900 sm:text-xl">
                  {SCHOOL.name}
                </p>
                <p className="mt-0.5 text-[10px] italic text-slate-500">{SCHOOL.motto}</p>
                <p className="mt-1 text-[8px] font-medium uppercase tracking-[0.12em] text-slate-500">{SCHOOL.address}</p>
              </div>
            </div>
            <div className="hidden shrink-0 border-l border-slate-200 pl-4 text-right sm:block">
              <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-gold-700">End of Term Report</p>
              <p className="mt-1 text-xs font-extrabold text-navy-900">{term.label} · {term.year}</p>
              <p className="text-[9px] text-slate-500">{term.reportDate}</p>
            </div>
          </div>

          <div className="mt-4 border-y-2 border-navy-800 py-0.5">
            <div className="border-y border-gold-500 py-0.5" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-[10px] sm:grid-cols-4">
            <div className="col-span-2">
              <p className="font-bold uppercase tracking-wider text-slate-400">Student name</p>
              <p className="mt-0.5 text-sm font-extrabold text-navy-900">{student.name}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Admission No.</p>
              <p className="mt-0.5 font-mono text-[11px] font-semibold text-slate-800">{student.admissionNo}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Class / Stream</p>
              <p className="mt-0.5 font-semibold text-slate-800">{student.className}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Residence</p>
              <p className="mt-0.5 font-semibold text-slate-800">{student.residence} · {student.house}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Attendance</p>
              <p className="mt-0.5 font-semibold text-slate-800">{student.attendance}% ({attendanceDays}/92 days)</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Class position</p>
              <p className="mt-0.5 font-semibold text-slate-800">{ordinal(report.rank)} of {report.classSize}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Class teacher</p>
              <p className="mt-0.5 font-semibold text-slate-800">{classTeacher}</p>
            </div>
          </div>

          <table className="mt-5 w-full border-collapse text-[10px]">
            <thead>
              <tr className="bg-navy-800 text-white">
                <th className="border border-navy-700 px-2 py-2 text-left font-bold uppercase tracking-wider">Subject</th>
                <th className="border border-navy-700 px-2 py-2 text-center font-bold uppercase tracking-wider">CA /20</th>
                <th className="border border-navy-700 px-2 py-2 text-center font-bold uppercase tracking-wider">Exam /80</th>
                <th className="border border-navy-700 px-2 py-2 text-center font-bold uppercase tracking-wider">Total /100</th>
                <th className="border border-navy-700 px-2 py-2 text-center font-bold uppercase tracking-wider">Grade</th>
                <th className="border border-navy-700 px-2 py-2 text-left font-bold uppercase tracking-wider">Descriptor</th>
                <th className="border border-navy-700 px-2 py-2 text-left font-bold uppercase tracking-wider">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {report.rows.map((row, index) => (
                <tr key={row.subject} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <td className="border border-slate-200 px-2 py-1.5 font-semibold text-slate-800">{row.subject}</td>
                  <td className="border border-slate-200 px-2 py-1.5 text-center tabular-nums text-slate-600">{row.ca}</td>
                  <td className="border border-slate-200 px-2 py-1.5 text-center tabular-nums text-slate-600">{row.exam}</td>
                  <td className="border border-slate-200 px-2 py-1.5 text-center font-bold tabular-nums text-navy-900">{row.total}</td>
                  <td className={`border border-slate-200 px-2 py-1.5 text-center font-extrabold ${row.tone === 'red' ? 'text-rose-700' : row.tone === 'amber' ? 'text-amber-700' : row.tone === 'gold' ? 'text-gold-700' : 'text-emerald-700'}`}>
                    {row.grade}
                  </td>
                  <td className="border border-slate-200 px-2 py-1.5 text-slate-600">{row.descriptor}</td>
                  <td className="border border-slate-200 px-2 py-1.5 text-[9px] text-slate-500">{row.remark}</td>
                </tr>
              ))}
              <tr className="bg-gold-50 font-bold text-navy-900">
                <td className="border border-slate-300 px-2 py-2 uppercase tracking-wide">Overall</td>
                <td className="border border-slate-300 px-2 py-2 text-center tabular-nums">{report.rows.reduce((sum, row) => sum + row.ca, 0)}</td>
                <td className="border border-slate-300 px-2 py-2 text-center tabular-nums">{report.rows.reduce((sum, row) => sum + row.exam, 0)}</td>
                <td className="border border-slate-300 px-2 py-2 text-center tabular-nums">{report.totalScore} / {report.maxScore}</td>
                <td className="border border-slate-300 px-2 py-2 text-center text-xs">{report.overall.grade}</td>
                <td className="border border-slate-300 px-2 py-2" colSpan={2}>
                  Average {report.average.toFixed(1)}% · {report.overall.descriptor}
                  {report.aLevel ? ` · Mean grade ${report.overall.grade}` : ` · Aggregate ${report.aggregate} · ${report.division}`}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="mt-4 grid grid-cols-2 gap-2 text-center text-[10px] sm:grid-cols-4">
            <div className="rounded border border-slate-200 p-2">
              <p className="uppercase tracking-wide text-slate-400">Total score</p>
              <p className="mt-0.5 text-sm font-extrabold text-navy-900">{report.totalScore} / {report.maxScore}</p>
            </div>
            <div className="rounded border border-slate-200 p-2">
              <p className="uppercase tracking-wide text-slate-400">Average</p>
              <p className="mt-0.5 text-sm font-extrabold text-navy-900">{report.average.toFixed(1)}%</p>
            </div>
            <div className="rounded border border-slate-200 p-2">
              <p className="uppercase tracking-wide text-slate-400">Overall grade</p>
              <p className="mt-0.5 text-sm font-extrabold text-navy-900">{report.overall.grade} — {report.overall.descriptor}</p>
            </div>
            <div className="rounded border border-navy-200 bg-navy-50 p-2">
              <p className="uppercase tracking-wide text-navy-500">{report.aLevel ? 'Mean grade' : 'Aggregate / division'}</p>
              <p className="mt-0.5 text-sm font-extrabold text-navy-900">
                {report.aLevel ? `${report.overall.grade} (${report.overall.points} pts)` : `${report.aggregate} · ${report.division}`}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3 text-[10px]">
            <div className="rounded border border-slate-200 p-3">
              <p className="font-bold uppercase tracking-wider text-slate-400">Class teacher’s remark</p>
              <p className="mt-1 leading-relaxed text-slate-700">{classTeacherRemark(report.average)}</p>
            </div>
            <div className="rounded border border-slate-200 p-3">
              <p className="font-bold uppercase tracking-wider text-slate-400">Principal’s remark</p>
              <p className="mt-1 leading-relaxed text-slate-700">{principalRemark(report.average)}</p>
            </div>
          </div>

          <div className="mt-6 flex items-end justify-between gap-8">
            <div className="flex-1">
              <div className="h-7 border-b border-slate-400" />
              <p className="mt-1.5 text-[10px] font-bold text-slate-800">{classTeacher}</p>
              <p className="text-[9px] uppercase tracking-wider text-slate-400">Class Teacher · Signature</p>
            </div>
            <div className="flex-1">
              <div className="h-7 border-b border-slate-400" />
              <p className="mt-1.5 text-[10px] font-bold text-slate-800">Mrs. Kiyimba Naluwooza Christine</p>
              <p className="text-[9px] uppercase tracking-wider text-slate-400">Principal · Signature &amp; Stamp</p>
            </div>
          </div>

          <div className="mt-5 border-t border-slate-200 pt-2.5 text-center">
            <p className="text-[9px] font-semibold text-slate-600">{term.nextTerm}</p>
            <p className="mt-0.5 text-[8px] text-slate-400">Report generated by the Makindye SS Integrated SMS · Hybrid backup verified</p>
          </div>
        </div>
      </div>
    </Modal>
  );
}
