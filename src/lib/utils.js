export const cn = (...parts) => parts.filter(Boolean).join(' ');

const ugxFormatter = new Intl.NumberFormat('en-UG', { maximumFractionDigits: 0 });

export const formatUGX = (value) => `UGX ${ugxFormatter.format(Math.round(Number(value) || 0))}`;

export const formatNumber = (value) => ugxFormatter.format(Math.round(Number(value) || 0));

export const formatCompactUGX = (value) => {
  const n = Math.round(Number(value) || 0);
  if (Math.abs(n) >= 1_000_000_000) return `UGX ${(n / 1_000_000_000).toFixed(2)}B`;
  if (Math.abs(n) >= 1_000_000) return `UGX ${(n / 1_000_000).toFixed(1)}M`;
  if (Math.abs(n) >= 1_000) return `UGX ${Math.round(n / 1_000)}K`;
  return `UGX ${n}`;
};

export const compactNumber = (value) => {
  const n = Number(value) || 0;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return `${n}`;
};

export const initials = (name = '') =>
  name
    .replace(/^(Mr|Mrs|Ms|Dr|Sr|Sister)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

export const hashString = (value = '') => {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

export const CLASS_LEVELS = ['S.1', 'S.2', 'S.3', 'S.4', 'S.5', 'S.6'];
export const STREAMS = ['East', 'West', 'North'];

export const isALevel = (level) => level === 'S.5' || level === 'S.6';

export const SUBJECTS_BY_LEVEL = {
  'S.1': ['Mathematics', 'English', 'Biology', 'Chemistry', 'Physics', 'Geography', 'History', 'Literature'],
  'S.2': ['Mathematics', 'English', 'Biology', 'Chemistry', 'Physics', 'Geography', 'History', 'Literature'],
  'S.3': ['Mathematics', 'English', 'Biology', 'Chemistry', 'Physics', 'Geography', 'History', 'Literature'],
  'S.4': ['Mathematics', 'English', 'Biology', 'Chemistry', 'Physics', 'Geography', 'History', 'Literature'],
  'S.5': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Economics', 'Geography', 'Entrepreneurship', 'ICT'],
  'S.6': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Economics', 'Geography', 'Entrepreneurship', 'ICT'],
};

export const ENTRY_SUBJECTS_BY_LEVEL = {
  'S.1': SUBJECTS_BY_LEVEL['S.1'],
  'S.2': SUBJECTS_BY_LEVEL['S.2'],
  'S.3': SUBJECTS_BY_LEVEL['S.3'],
  'S.4': SUBJECTS_BY_LEVEL['S.4'],
  'S.5': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Economics', 'Geography'],
  'S.6': ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Economics', 'Geography'],
};

export const classKey = (student) => `${student.level} ${student.stream}`;

export const seededMark = (student, subject) => {
  const ability = 42 + (hashString(`${student.id}::ability`) % 50);
  const jitter = (hashString(`${student.id}::${subject}`) % 15) - 7;
  const raw = ability + jitter;
  const caJitter = (hashString(`${student.id}::${subject}::ca`) % 5) - 2;
  const examJitter = (hashString(`${student.id}::${subject}::ex`) % 11) - 5;
  return {
    ca: Math.max(2, Math.min(20, Math.round(raw * 0.2 + caJitter))),
    exam: Math.max(4, Math.min(80, Math.round(raw * 0.8 + examJitter))),
  };
};

export const getMark = (student, subject, overrides = {}) =>
  overrides[`${student.id}::${subject}`] || seededMark(student, subject);

export const GRADES_O = [
  { min: 80, grade: 'D1', descriptor: 'Distinction', tone: 'gold', points: 1 },
  { min: 70, grade: 'D2', descriptor: 'Distinction', tone: 'gold', points: 2 },
  { min: 60, grade: 'C3', descriptor: 'Credit', tone: 'green', points: 3 },
  { min: 55, grade: 'C4', descriptor: 'Credit', tone: 'green', points: 4 },
  { min: 50, grade: 'C5', descriptor: 'Credit', tone: 'sky', points: 5 },
  { min: 45, grade: 'C6', descriptor: 'Credit', tone: 'sky', points: 6 },
  { min: 40, grade: 'P7', descriptor: 'Pass', tone: 'amber', points: 7 },
  { min: 35, grade: 'P8', descriptor: 'Pass', tone: 'amber', points: 8 },
  { min: 0, grade: 'F9', descriptor: 'Fail', tone: 'red', points: 9 },
];

export const GRADES_A = [
  { min: 80, grade: 'A', descriptor: 'Excellent', tone: 'gold', points: 1 },
  { min: 70, grade: 'B', descriptor: 'Very good', tone: 'green', points: 2 },
  { min: 60, grade: 'C', descriptor: 'Good', tone: 'green', points: 3 },
  { min: 50, grade: 'D', descriptor: 'Satisfactory', tone: 'sky', points: 4 },
  { min: 40, grade: 'E', descriptor: 'Pass', tone: 'amber', points: 5 },
  { min: 35, grade: 'O', descriptor: 'Subsidiary pass', tone: 'amber', points: 6 },
  { min: 0, grade: 'F', descriptor: 'Fail', tone: 'red', points: 7 },
];

export const gradeFor = (total, aLevel = false) => {
  const table = aLevel ? GRADES_A : GRADES_O;
  const band = table.find((entry) => total >= entry.min) || table[table.length - 1];
  return band;
};

export const gradeRemark = (total) => {
  if (total >= 80) return 'Outstanding mastery';
  if (total >= 70) return 'Very good effort';
  if (total >= 60) return 'Good progress';
  if (total >= 50) return 'Fair, keep improving';
  if (total >= 40) return 'Needs more practice';
  return 'Requires close support';
};

export const divisionFor = (gradePoints) => {
  if (gradePoints <= 32) return 'Division 1';
  if (gradePoints <= 45) return 'Division 2';
  if (gradePoints <= 58) return 'Division 3';
  if (gradePoints <= 72) return 'Division 4';
  return 'Division U';
};

const ONES = [
  'Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

const threeDigitsToWords = (num) => {
  if (num === 0) return '';
  if (num < 20) return ONES[num];
  if (num < 100) {
    const tens = Math.floor(num / 10);
    const rest = num % 10;
    return `${TENS[tens]}${rest ? `-${ONES[rest]}` : ''}`;
  }
  const hundreds = Math.floor(num / 100);
  const rest = num % 100;
  return `${ONES[hundreds]} Hundred${rest ? ` and ${threeDigitsToWords(rest)}` : ''}`;
};

export const amountInWords = (value) => {
  let n = Math.round(Number(value) || 0);
  if (n === 0) return 'Zero Uganda Shillings Only';
  const groups = [];
  while (n > 0) {
    groups.push(n % 1000);
    n = Math.floor(n / 1000);
  }
  const suffixes = ['', 'Thousand', 'Million', 'Billion'];
  const words = groups
    .map((group, index) => (group ? `${threeDigitsToWords(group)}${suffixes[index] ? ` ${suffixes[index]}` : ''}` : ''))
    .filter(Boolean)
    .reverse()
    .join(' ');
  return `${words} Uganda Shillings Only`;
};

export const nextAdmissionNumber = (students) => {
  const highest = students.reduce((max, student) => {
    const numeric = Number(String(student.admissionNo).split('/').pop());
    return Number.isFinite(numeric) ? Math.max(max, numeric) : max;
  }, 0);
  return `MSS/2026/${String(highest + 1).padStart(3, '0')}`;
};

export const feeFor = (level, residence) => {
  const base = {
    'S.1': 850_000,
    'S.2': 880_000,
    'S.3': 920_000,
    'S.4': 960_000,
    'S.5': 1_150_000,
    'S.6': 1_200_000,
  }[level] || 850_000;
  return base + (residence === 'Boarding' ? 380_000 : 0);
};

export const todayLabel = () =>
  new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());

export const todayLong = () =>
  new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
