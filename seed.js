import { CLASS_LEVELS, STREAMS, feeFor, hashString } from '../lib/utils.js';

export const SCHOOL = {
  name: 'Makindye Secondary School',
  shortName: 'Makindye SS',
  motto: 'Knowledge · Integrity · Service',
  location: 'Kampala, Uganda',
  address: 'P.O. Box 7152, Kampala · +256 414 200 715',
  email: 'info@makindyess.ac.ug',
  founded: 1968,
};

export const TERM = {
  label: 'Term III',
  year: 2026,
  academicYear: '2026',
  reportDate: '2 December 2026',
  nextTerm: 'Term I 2027 begins 1 February 2027',
  week: 'Week 7 of 10',
};

export const ROLES = {
  principal: {
    key: 'principal',
    label: 'Principal',
    name: 'Mrs. Kiyimba Naluwooza Christine',
    title: 'Principal · School Head',
    short: 'K. Naluwooza',
    summary: 'Full institutional access across admissions, finance, academics and human resources.',
    access: ['Admissions', 'Finance', 'Academics', 'Human Resources'],
  },
  bursar: {
    key: 'bursar',
    label: 'School Bursar',
    name: 'Mr. Robert Ssemakula',
    title: 'School Bursar · Finance Office',
    short: 'R. Ssemakula',
    summary: 'Finance and student records access. Fee capture and defaulters enabled; examinations and HR are restricted.',
    access: ['Fee capture', 'Defaulters', 'Student records', 'Reports'],
  },
  dos: {
    key: 'dos',
    label: 'Director of Studies',
    name: 'Mr. Joseph Kiggundu',
    title: 'Director of Studies · Academics',
    short: 'J. Kiggundu',
    summary: 'Academic oversight. Marks entry, report cards and the staff directory are enabled; fee capture is restricted.',
    access: ['Marks entry', 'Report cards', 'Staff directory', 'Student records'],
  },
  teacher: {
    key: 'teacher',
    label: 'Subject Teacher',
    name: 'Ms. Sarah Nansubuga',
    title: 'Senior Teacher · Mathematics',
    short: 'S. Nansubuga',
    summary: 'Classroom workspace. Marks entry, report cards and student profiles are enabled; finance and HR are restricted.',
    access: ['Marks entry', 'Report cards', 'Student profiles'],
  },
};

export const ROLE_ORDER = ['principal', 'bursar', 'dos', 'teacher'];

const allTrue = {
  dashboard: true, students: true, fees: true, exams: true, staff: true,
  admit: true, payment: true, defaulters: true, marks: true,
  reports: true, manageStaff: true, viewStaff: true,
};

export const ROLE_PERMISSIONS = {
  principal: allTrue,
  bursar: {
    dashboard: true, students: true, fees: true, exams: false, staff: false,
    admit: false, payment: true, defaulters: true, marks: false,
    reports: false, manageStaff: false, viewStaff: false,
  },
  dos: {
    dashboard: true, students: true, fees: false, exams: true, staff: true,
    admit: false, payment: false, defaulters: false, marks: true,
    reports: true, manageStaff: false, viewStaff: true,
  },
  teacher: {
    dashboard: true, students: true, fees: false, exams: true, staff: false,
    admit: false, payment: false, defaulters: false, marks: true,
    reports: true, manageStaff: false, viewStaff: false,
  },
};

export const PERMISSION_LABELS = {
  admit: 'admissions',
  payment: 'fee capture',
  defaulters: 'defaulters reports',
  marks: 'marks entry',
  reports: 'report cards',
  manageStaff: 'staff administration',
  staff: 'staff administration',
};

const MALE_NAMES = [
  'Brian', 'Joshua', 'Emmanuel', 'Samuel', 'Daniel', 'Isaac', 'Moses', 'Timothy', 'Elijah', 'Nathan',
  'Joel', 'Peter', 'Paul', 'Joseph', 'David', 'Andrew', 'Ronald', 'Ivan', 'Martin', 'Denis',
  'Allan', 'Collins', 'Herbert', 'Edgar', 'Gerald', 'Patrick', 'Simon', 'Steven', 'Tonny', 'Frank',
  'Innocent', 'Derrick', 'Arnold', 'Ashraf', 'Bashir', 'Cyrus', 'Elton', 'Fahad', 'Gabriel', 'Henry',
  'Ian', 'James', 'Kevin', 'Lawrence', 'Mark', 'Nicholas', 'Oscar', 'Raymond', 'Solomon', 'Trevor',
  'Vincent', 'William', 'Yusuf', 'Zachariah',
];

const FEMALE_NAMES = [
  'Sarah', 'Esther', 'Grace', 'Mercy', 'Faith', 'Patience', 'Joan', 'Priscilla', 'Sharon', 'Brenda',
  'Sandra', 'Daphne', 'Irene', 'Ritah', 'Winnie', 'Gloria', 'Juliet', 'Maria', 'Naome', 'Rebecca',
  'Lydia', 'Ruth', 'Agnes', 'Prossy', 'Sylvia', 'Harriet', 'Christine', 'Florence', 'Barbara', 'Diana',
  'Immaculate', 'Kirabo', 'Nakato', 'Aisha', 'Zainab', 'Mariam', 'Sumaya', 'Justine', 'Monica', 'Rose',
  'Annet', 'Bridget', 'Carol', 'Dorothy', 'Edith', 'Fiona', 'Gertrude', 'Hope', 'Jackline', 'Lillian',
  'Milly', 'Noreen', 'Olivia', 'Phillipa',
];

const SURNAMES = [
  'Ssemakula', 'Nakiganda', 'Nsubuga', 'Kagimu', 'Ssentongo', 'Kirabo', 'Mukasa', 'Namusoke', 'Waiswa', 'Okello',
  'Otim', 'Achen', 'Kigongo', 'Lutalo', 'Nansubuga', 'Nalwoga', 'Kaggwa', 'Kiwanuka', 'Mwesigwa', 'Byaruhanga',
  'Tumusiime', 'Atuhaire', 'Ainembabazi', 'Ndagire', 'Nabukenya', 'Nakimuli', 'Balikuddembe', 'Ssebugwawo', 'Lwanga', 'Kizza',
  'Kamya', 'Mayanja', 'Ssali', 'Musoke', 'Ssebunya', 'Mubiru', 'Kalyango', 'Ntambi', 'Bwanika', 'Zziwa',
  'Mugisha', 'Namara', 'Tendo', 'Ntale', 'Nankya', 'Namuli', 'Nakanwagi', 'Kabuye', 'Etyang', 'Ochieng',
  'Odongo', 'Opio', 'Ampaire', 'Tumwebaze', 'Tuhaise', 'Isabirye', 'Wamala', 'Muyambi', 'Arinaitwe', 'Kansiime',
  'Nabwire', 'Kiwewa', 'Ssekitto', 'Lubega', 'Kasedde', 'Najjemba', 'Kyeyune', 'Mbabazi', 'Nabirye', 'Wandera',
];

const DISTRICTS = ['Kampala', 'Wakiso', 'Mukono', 'Jinja', 'Masaka', 'Entebbe', 'Mbarara', 'Gulu', 'Mbale', 'Fort Portal', 'Soroti', 'Arua'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const HOUSES = ['Nile', 'Rwenzori', 'Elgon', 'Bwindi'];

const DISCIPLINE_OPTIONS = [
  { issue: 'Late arrival at morning assembly', action: 'Verbal warning issued', severity: 'Minor' },
  { issue: 'Incomplete homework (repeat offence)', action: 'Guardian notified by phone', severity: 'Minor' },
  { issue: 'Missed boarders’ evening roll-call', action: 'Detention — one hour', severity: 'Minor' },
  { issue: 'Noise during evening prep session', action: 'Counselling session held', severity: 'Minor' },
  { issue: 'Damaged a classroom desk', action: 'Repair cost billed to guardian', severity: 'Major' },
  { issue: 'Unexcused absence from games period', action: 'Written warning on file', severity: 'Minor' },
];

const phoneFor = (seed) => {
  const networks = [
    '770', '772', '774', '775', '776', '777', '778', '779',
    '700', '701', '702', '703', '704', '705', '706', '707', '708', '709',
    '750', '751', '752', '753', '754', '755', '756', '757', '758', '759',
    '740', '741', '742', '743', '744', '745', '746', '747', '748', '749',
    '780', '781', '782', '783', '784', '785', '786', '787', '788', '789',
  ];
  const network = networks[hashString(`${seed}::network`) % networks.length];
  const digits = String(1_000_000 + (hashString(`${seed}::digits`) % 9_000_000));
  return `+256 ${network} ${digits.slice(0, 3)} ${digits.slice(3)}`;
};

const studentName = (index) => {
  const pool = index % 2 === 0 ? MALE_NAMES : FEMALE_NAMES;
  const first = pool[(index * 7 + 11) % pool.length];
  const last = SURNAMES[(index * 13 + 5) % SURNAMES.length];
  return { name: `${first} ${last}`, firstName: first, lastName: last, gender: index % 2 === 0 ? 'Male' : 'Female' };
};

const makeStudent = (index) => {
  const id = `STU-${String(index + 1).padStart(4, '0')}`;
  const { name, firstName, lastName, gender } = studentName(index);
  const classIndex = index % 18;
  const level = CLASS_LEVELS[Math.floor(classIndex / 3)];
  const stream = STREAMS[classIndex % 3];
  const residenceBucket = hashString(`${id}::residence`) % 100;
  const residence = residenceBucket < 58 ? 'Boarding' : 'Day';
  const fee = feeFor(level, residence);

  let balance = 0;
  const feeBucket = hashString(`${id}::fee`) % 100;
  if (feeBucket >= 56 && feeBucket < 85) {
    balance = Math.round((fee * (0.12 + ((hashString(`${id}::partial`) % 43) / 100))) / 10_000) * 10_000;
  } else if (feeBucket >= 85) {
    balance = Math.round((fee * (0.55 + ((hashString(`${id}::defaulter`) % 46) / 100))) / 10_000) * 10_000;
  }
  balance = Math.min(balance, fee);
  const paid = fee - balance;

  const levelNumber = Number(level.split('.')[1]);
  const birthYear = 2026 - (12 + levelNumber + (hashString(`${id}::year`) % 2));
  const dob = `${2 + (hashString(`${id}::dobday`) % 26)} ${MONTHS[hashString(`${id}::dobmonth`) % 12]} ${birthYear}`;

  const attRoll = hashString(`${id}::attendance`) % 100;
  const attendance = attRoll < 10
    ? 68 + (hashString(`${id}::attlow`) % 12)
    : 82 + (hashString(`${id}::atthigh`) % 17);

  const disciplineRoll = hashString(`${id}::discipline`) % 100;
  const incidentCount = disciplineRoll < 82 ? 0 : disciplineRoll < 95 ? 1 : 2;
  const discipline = Array.from({ length: incidentCount }).map((_, incidentIndex) => {
    const option = DISCIPLINE_OPTIONS[hashString(`${id}::incident${incidentIndex}`) % DISCIPLINE_OPTIONS.length];
    return {
      date: `${3 + (hashString(`${id}::dc${incidentIndex}`) % 24)} ${MONTHS[4 + (hashString(`${id}::dm${incidentIndex}`) % 6)]} 2026`,
      ...option,
    };
  });

  const guardianTitle = hashString(`${id}::gtitle`) % 3 === 0 ? 'Mrs.' : hashString(`${id}::gtitle`) % 3 === 1 ? 'Mr.' : 'Ms.';
  const guardianFirst = (hashString(`${id}::gname`) % 2 === 0 ? MALE_NAMES : FEMALE_NAMES)[
    hashString(`${id}::gfirst`) % (hashString(`${id}::gname`) % 2 === 0 ? MALE_NAMES.length : FEMALE_NAMES.length)
  ];
  const guardianRelation = gender === 'Male' ? 'Father / Guardian' : 'Mother / Guardian';
  const admissionMonth = MONTHS[hashString(`${id}::admittedmonth`) % 11];
  const admittedOn = `${2 + (hashString(`${id}::admittedday`) % 26)} ${admissionMonth} 2026`;

  const lastPayment = paid > 0
    ? `${4 + (hashString(`${id}::lastday`) % 24)} ${MONTHS[8 + (hashString(`${id}::lastmonth`) % 3)]} 2026`
    : null;

  return {
    id,
    admissionNo: `MSS/2026/${String(index + 1).padStart(3, '0')}`,
    name,
    firstName,
    lastName,
    gender,
    dob,
    district: DISTRICTS[hashString(`${id}::district`) % DISTRICTS.length],
    level,
    stream,
    className: `${level} ${stream}`,
    residence,
    house: HOUSES[hashString(`${id}::house`) % HOUSES.length],
    guardianName: `${guardianTitle} ${guardianFirst} ${lastName}`,
    guardianPhone: phoneFor(`${id}::guardian`),
    guardianRelation,
    fee,
    balance,
    paid,
    attendance,
    discipline,
    admittedOn,
    lastPayment,
  };
};

export const generateStudents = () => Array.from({ length: 1240 }, (_, index) => makeStudent(index));

const STAFF_SEED = [
  ['Joseph Kiggundu', 'Director of Studies', 'Teaching', 'Academics', 'Mathematics', 'S.4–S.6', 'In Class', 2_400_000, 'Paid'],
  ['Sarah Nansubuga', 'Senior Teacher — Mathematics', 'Teaching', 'Mathematics', 'Mathematics', 'S.2 East · S.3 West · S.4 North', 'In Class', 1_850_000, 'Paid'],
  ['Moses Okello', 'Head of Science', 'Teaching', 'Science', 'Physics', 'S.3 East · S.4 East · S.5 East', 'In Class', 1_900_000, 'Paid'],
  ['Esther Nakimuli', 'Head of Languages', 'Teaching', 'Languages', 'English, Literature', 'S.2 · S.3', 'On Duty', 1_750_000, 'Paid'],
  ['Emmanuel Ssentongo', 'Teacher', 'Teaching', 'Science', 'Biology', 'S.1 · S.4', 'In Class', 1_500_000, 'Paid'],
  ['Grace Namuli', 'Teacher', 'Teaching', 'Science', 'Chemistry', 'S.2 · S.5', 'On Duty', 1_550_000, 'Paid'],
  ['Brian Kaggwa', 'Teacher', 'Teaching', 'Humanities', 'Geography', 'S.1 · S.6', 'In Class', 1_450_000, 'Paid'],
  ['Patience Ainembabazi', 'Teacher', 'Teaching', 'Humanities', 'History', 'S.1–S.4', 'On Leave', 1_400_000, 'Pending'],
  ['Daniel Mwesigwa', 'Teacher', 'Teaching', 'Mathematics', 'Mathematics', 'S.1 · S.2', 'In Class', 1_480_000, 'Paid'],
  ['Ritah Nansubuga', 'Teacher', 'Teaching', 'Languages', 'English', 'S.1 North · S.4 West', 'On Duty', 1_420_000, 'Paid'],
  ['Samuel Otim', 'Teacher', 'Teaching', 'Science', 'Biology', 'S.3 · S.6', 'In Class', 1_500_000, 'Paid'],
  ['Joan Kirabo', 'Teacher', 'Teaching', 'Languages', 'Luganda', 'S.1–S.3', 'On Leave', 1_350_000, 'Pending'],
  ['Isaac Waiswa', 'Teacher', 'Teaching', 'ICT', 'ICT', 'S.2–S.6', 'On Duty', 1_600_000, 'Paid'],
  ['Priscilla Ndagire', 'Teacher', 'Teaching', 'Languages', 'Literature', 'S.3 · S.4', 'In Class', 1_380_000, 'Paid'],
  ['Allan Ssebunya', 'Teacher', 'Teaching', 'Humanities', 'Economics', 'S.5 · S.6', 'On Duty', 1_700_000, 'Paid'],
  ['Harriet Kamya', 'Teacher', 'Teaching', 'Business', 'Entrepreneurship', 'S.5 · S.6', 'In Class', 1_550_000, 'Paid'],
  ['Timothy Byaruhanga', 'Teacher', 'Teaching', 'Science', 'Chemistry', 'S.3 · S.6', 'On Duty', 1_500_000, 'Paid'],
  ['Denis Tumusiime', 'Teacher', 'Teaching', 'Humanities', 'Geography', 'S.2 · S.5', 'In Class', 1_460_000, 'Paid'],
  ['Kiyimba Naluwooza Christine', 'Principal', 'Non-Teaching', 'Administration', '—', '—', 'On Duty', 3_200_000, 'Paid'],
  ['Robert Ssemakula', 'School Bursar', 'Non-Teaching', 'Finance', '—', '—', 'On Duty', 2_100_000, 'Paid'],
  ['Agnes Nalwoga', 'Accounts Assistant', 'Non-Teaching', 'Finance', '—', '—', 'On Duty', 1_050_000, 'Pending'],
  ['Josephine Nakitende', 'School Secretary', 'Non-Teaching', 'Administration', '—', '—', 'On Duty', 950_000, 'Paid'],
  ['Patrick Lubega', 'Librarian', 'Non-Teaching', 'Library', '—', '—', 'On Leave', 820_000, 'Pending'],
  ['Sr. Maria Nakato', 'School Nurse', 'Non-Teaching', 'Health', '—', '—', 'On Duty', 900_000, 'Paid'],
  ['Hassan Ssekandi', 'ICT Technician', 'Non-Teaching', 'ICT', '—', '—', 'On Duty', 1_000_000, 'Pending'],
  ['Fred Kizito', 'Security Supervisor', 'Non-Teaching', 'Security', '—', '—', 'On Duty', 700_000, 'Paid'],
  ['Betty Nakamya', 'Head Cook', 'Non-Teaching', 'Catering', '—', '—', 'On Duty', 620_000, 'Paid'],
  ['Godfrey Muyambi', 'Groundskeeper', 'Non-Teaching', 'Estates', '—', '—', 'On Duty', 540_000, 'Paid'],
];

export const generateStaff = () =>
  STAFF_SEED.map(([name, role, category, department, subjects, classes, dutyStatus, salary, payrollStatus], index) => {
    const id = `MSS/STF/${String(index + 1).padStart(3, '0')}`;
    return {
      id,
      name,
      role,
      category,
      department,
      subjects,
      classes,
      phone: phoneFor(`${id}::staff`),
      dutyStatus,
      salary,
      payrollStatus,
      joinedOn: `${4 + (hashString(`${id}::joined`) % 24)} ${MONTHS[hashString(`${id}::joinedmonth`) % 8]} ${2016 + (hashString(`${id}::year`) % 9)}`,
      qualification: category === 'Teaching'
        ? (hashString(`${id}::qual`) % 2 === 0 ? 'B.Ed. (Hons)' : 'Dip. Ed. / B.A.')
        : 'Administrative training',
    };
  });

const classOrder = CLASS_LEVELS.flatMap((level) => STREAMS.map((stream) => `${level} ${stream}`));
const teachingStaff = generateStaff().filter((member) => member.category === 'Teaching');

export const CLASS_TEACHERS = Object.fromEntries(
  classOrder.map((key, index) => [key, teachingStaff[index % teachingStaff.length].name]),
);

export const seedActivities = () => [
  {
    id: 'ACT-1',
    type: 'payment',
    title: 'Fee payment received',
    detail: 'UGX 950,000 received from Patricia Nakamya · S.3 West',
    meta: 'Mobile Money · Receipt MSS/RCP/2026/4817',
    time: 'Today, 09:42',
  },
  {
    id: 'ACT-2',
    type: 'admission',
    title: 'New student admitted',
    detail: 'Brian Ssentongo joined S.1 East (Day)',
    meta: 'Admission MSS/2026/1218',
    time: 'Today, 08:15',
  },
  {
    id: 'ACT-3',
    type: 'academics',
    title: 'Marks submitted for review',
    detail: 'S.4 North — Chemistry · 68 learners',
    meta: 'Submitted by Mr. Timothy Byaruhanga',
    time: 'Yesterday, 16:20',
  },
  {
    id: 'ACT-4',
    type: 'staff',
    title: 'Duty roster updated',
    detail: 'Science department coverage confirmed for the week',
    meta: 'Updated by Director of Studies',
    time: 'Yesterday, 11:05',
  },
  {
    id: 'ACT-5',
    type: 'reminder',
    title: 'Fee reminder batch sent',
    detail: '42 guardians notified of outstanding balances',
    meta: 'SMS · 39 delivered · 3 queued',
    time: 'Mon, 15:30',
  },
  {
    id: 'ACT-6',
    type: 'system',
    title: 'Hybrid backup completed',
    detail: 'All records synced to the school cloud ledger',
    meta: '2,384 records · 0 conflicts',
    time: 'Mon, 06:00',
  },
];

export const createSeedData = () => ({
  students: generateStudents(),
  staff: generateStaff(),
  activities: seedActivities(),
  receiptCounter: 4817,
  enrollmentBase: 1240,
});
