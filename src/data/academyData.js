export const HERO_METRICS = [
  { value: '1:18', label: 'Faculty-to-Student Ratio' },
  { value: '94%', label: 'Target Percentile Attainment' },
  { value: '14 Yrs', label: 'Academic Mentorship Legacy' },
  { value: '420+', label: 'Hours of Guided Practice' },
];

export const COHORT_SNAPSHOTS = [
  {
    id: 'jee',
    tabLabel: 'JEE Pinnacle',
    title: 'JEE Main & Advanced 2-Year Track',
    nextBatch: 'April 12 Cohort • 18 Seats Max',
    schedule: 'Tue / Thu / Sat • 4:00 PM – 7:15 PM',
    focus: 'First-principles problem solving in Mechanics, Calculus & Organic Mechanisms',
    outcomes: ['Weekly CBT Mock Audits', '1-on-1 Error Log Reviews', 'NCERT + Olympiad Bridge'],
  },
  {
    id: 'neet',
    tabLabel: 'NEET Scholar',
    title: 'NEET UG Integrated Medical Track',
    nextBatch: 'April 19 Cohort • 20 Seats Max',
    schedule: 'Mon / Wed / Fri • 3:45 PM – 7:00 PM',
    focus: 'Line-by-line NCERT mastery paired with rapid numerical accuracy in Physics & Chemistry',
    outcomes: ['Bi-weekly 720-Mark Simulators', 'Assertion-Reason Clinics', 'Diagram & Memory Labs'],
  },
  {
    id: 'foundation',
    tabLabel: 'Foundation 9–10',
    title: 'EarlySTEM & Olympiad Foundation',
    nextBatch: 'May 3 Cohort • 16 Seats Max',
    schedule: 'Sat & Sun • 9:30 AM – 1:00 PM',
    focus: 'Conceptual fluency in Mathematics & Sciences ahead of Board and Olympiad milestones',
    outcomes: ['Hands-on Concept Labs', 'IOQM & NSEJS Readiness', 'Board Excellence Track'],
  },
];

export const COURSE_CATEGORIES = [
  'All Programs',
  'Engineering (JEE)',
  'Medical (NEET)',
  'Foundation (9–10)',
  'Olympiad & SAT',
];

export const COURSES = [
  {
    id: 'jee-pinnacle-2yr',
    title: 'Apex Pinnacle — JEE Main & Advanced (2-Year)',
    category: 'Engineering (JEE)',
    badge: 'Most Popular',
    gradeLevel: 'Class 11 & 12',
    duration: '24 Months',
    mode: 'Classroom & Hybrid',
    batchSize: 'Max 18 Students',
    feeNote: 'Up to 60% Merit Scholarship',
    summary:
      'A rigorous two-year program building deep analytical fluency across Physics, Chemistry, and Mathematics from fundamentals to Advanced-level synthesis.',
    highlights: [
      '650+ hours of Socratic classroom instruction',
      'Weekly computer-based diagnostic tests with error taxonomy',
      'Dedicated doubt-resolution pods 5 days a week',
    ],
    syllabus: [
      'Phase 1 (Months 1–8): Core Mechanics, Atomic Structure, Coordinate Geometry & Calculus Foundations',
      'Phase 2 (Months 9–16): Electrodynamics, Organic Reaction Pathways, 3D Vectors & Integral Calculus',
      'Phase 3 (Months 17–24): Full-syllabus Rank Booster Sprints, 30+ CBT Simulators & Viva Audits',
    ],
  },
  {
    id: 'jee-accelerator-1yr',
    title: 'Apex Surge — JEE Intensive (1-Year)',
    category: 'Engineering (JEE)',
    badge: 'High Pace',
    gradeLevel: 'Class 12 / Dropper',
    duration: '11 Months',
    mode: 'Classroom & Live Online',
    batchSize: 'Max 18 Students',
    feeNote: 'Diagnostic Entry Required',
    summary:
      'Focused rank-elevation cohort for Class 12 students and repeaters targeting top 1% percentiles through targeted gap closure and timed execution.',
    highlights: [
      'Personalized topic-weightage & time-per-question audits',
      'Daily 90-minute supervised problem-solving sprints',
      'Bi-weekly 1-on-1 faculty strategy check-ins',
    ],
    syllabus: [
      'Module A: High-Yield Mechanics, Rotational Dynamics, Thermodynamics & Chemical Equilibrium',
      'Module B: Modern Physics, Electrochemistry, Matrices, Probability & Differential Equations',
      'Module C: 25 Full-Length JEE Main & 15 JEE Advanced Paper Discussions',
    ],
  },
  {
    id: 'neet-scholar-2yr',
    title: 'Apex Vital — NEET UG Comprehensive (2-Year)',
    category: 'Medical (NEET)',
    badge: 'Flagship Medical',
    gradeLevel: 'Class 11 & 12',
    duration: '24 Months',
    mode: 'Classroom & Hybrid',
    batchSize: 'Max 20 Students',
    feeNote: 'Up to 50% Merit Scholarship',
    summary:
      'Precision preparation for aspiring medical scholars, combining deep NCERT Biology retention with high-speed Physics and Chemistry problem mastery.',
    highlights: [
      'Line-by-line NCERT Biology annotation & recall drills',
      'Physics numerical confidence workshops for medical aspirants',
      'OMR accuracy & negative-marking reduction clinics',
    ],
    syllabus: [
      'Year 1: Diversity of Living Organisms, Human Physiology, Kinematics & General Organic Chemistry',
      'Year 2: Genetics & Biotechnology, Ecology, Optics, Coordination Compounds & Full Mock Series',
      'Revision Arc: 40+ 720-Mark Simulators with Question-Level Difficulty Mapping',
    ],
  },
  {
    id: 'foundation-stem',
    title: 'Apex Horizon — STEM Foundation (Grades 9–10)',
    category: 'Foundation (9–10)',
    badge: 'Weekend + Weekday',
    gradeLevel: 'Class 9 & 10',
    duration: '12 Months',
    mode: 'Classroom & Live Online',
    batchSize: 'Max 16 Students',
    feeNote: 'No Prior Coaching Needed',
    summary:
      'Cultivates scientific curiosity, mathematical proof skills, and school board mastery without rote memorization or academic burnout.',
    highlights: [
      'Board exam excellence + early competitive thinking bridge',
      'Monthly conceptual lab demonstrations & logic puzzles',
      'Quarterly parent-mentor academic progress briefings',
    ],
    syllabus: [
      'Mathematics: Number Theory, Polynomials, Euclidean Geometry, Trigonometry & Combinatorics',
      'Science: Laws of Motion, Light, Chemical Reactions, Cell Biology & Heredity',
      'Aptitude: Logical Reasoning, Data Interpretation & Scientific Reading',
    ],
  },
  {
    id: 'olympiad-sat-track',
    title: 'Apex Global — Olympiad & Digital SAT Prep',
    category: 'Olympiad & SAT',
    badge: 'Small Seminar',
    gradeLevel: 'Class 9 to 12',
    duration: '16 Weeks',
    mode: 'Live Online & Hybrid',
    batchSize: 'Max 12 Students',
    feeNote: 'Flexible Cohort Timings',
    summary:
      'Targeted seminar for students aiming at IOQM, NSEJS, AMC, or 1520+ Digital SAT scores through adaptive test strategy and proof writing.',
    highlights: [
      'Adaptive Digital SAT module simulations & pacing analytics',
      'Olympiad proof-writing workshops with senior mentors',
      'Individualized reading, writing, and quantitative drills',
    ],
    syllabus: [
      'Weeks 1–5: Diagnostic Baseline, Algebra & Non-Routine Geometry / Rhetorical Synthesis',
      'Weeks 6–11: Combinatorics, Number Theory / Adaptive Module 2 Precision Drills',
      'Weeks 12–16: Full-Length Proctored Mocks & Final Score Calibration',
    ],
  },
];

export const METHODOLOGY_PILLARS = [
  {
    step: '01',
    title: 'Diagnostic Baseline Mapping',
    description:
      'Every student begins with a conceptual diagnostic—identifying foundational gaps, pacing habits, and learning style before Day 1.',
  },
  {
    step: '02',
    title: 'Small-Cohort Socratic Classes',
    description:
      'Capped at 16–20 learners per room so faculty know every student’s thought process, not just their test score.',
  },
  {
    step: '03',
    title: 'Structured Error-Log Audits',
    description:
      'Students maintain a guided mistake journal categorizing conceptual slips, misreads, and time traps after every mock test.',
  },
  {
    step: '04',
    title: 'Transparent Parent-Mentor Sync',
    description:
      'Monthly 1-on-1 progress briefings give families clear visibility into attendance, mastery trends, and upcoming milestones.',
  },
];

export const FACULTY = [
  {
    id: 'dr-mehta',
    initials: 'AM',
    name: 'Dr. Arvind Mehta',
    role: 'Dean of Academics & Senior Physics Mentor',
    credentials: 'Ph.D. Physics, IIT Delhi • 16 Years Teaching',
    specialty: 'Electrodynamics & Mechanics',
    accent: 'navy',
    bio: 'Former research fellow who believes physics is learned by building physical intuition first and writing equations second.',
  },
  {
    id: 'prof-nair',
    initials: 'SN',
    name: 'Prof. Shalini Nair',
    role: 'Head of Mathematics',
    credentials: 'M.Sc. Mathematics, CMI • 13 Years Teaching',
    specialty: 'Calculus & Olympiad Combinatorics',
    accent: 'amber',
    bio: 'Known for turning intimidating calculus and algebra problems into visual, step-by-step reasoning frameworks.',
  },
  {
    id: 'dr-kulkarni',
    initials: 'RK',
    name: 'Dr. Rohan Kulkarni',
    role: 'Lead Chemistry Faculty',
    credentials: 'Ph.D. Organic Chemistry, ICT Mumbai • 12 Years Teaching',
    specialty: 'Organic Mechanisms & Physical Chem',
    accent: 'sage',
    bio: 'Replaces rote memorization of reactions with electron-flow logic so students can predict unfamiliar mechanisms.',
  },
  {
    id: 'dr-iyer',
    initials: 'PI',
    name: 'Dr. Priya Iyer',
    role: 'Director of Biology & NEET Mentorship',
    credentials: 'M.Sc., Ph.D. Life Sciences • 14 Years Teaching',
    specialty: 'Human Physiology & Genetics',
    accent: 'navy',
    bio: 'Specializes in high-retention visual concept maps and NCERT assertion-reason mastery for medical aspirants.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Aarav Deshmukh',
    achievement: '99.6 Percentile • JEE Main (Fictional Sample)',
    program: 'Apex Pinnacle 2-Year',
    quote:
      'Before joining Apex, I used to solve hundreds of problems blindly. The weekly error-log audits showed me I was losing 40% of my marks to rushed sign errors and misread constraints. Fixing that changed everything.',
    initials: 'AD',
  },
  {
    id: 't2',
    name: 'Nandini Rao',
    achievement: '685 / 720 • NEET UG Mock & Final (Fictional Sample)',
    program: 'Apex Vital 2-Year',
    quote:
      'Because our batch had only 18 students, Dr. Iyer noticed immediately when I struggled with Genetics pedigrees. Two extra afternoon clinic sessions cleared a concept I had feared for months.',
    initials: 'NR',
  },
  {
    id: 't3',
    name: 'Kabir Malhotra',
    achievement: '1540 / 1600 • Digital SAT & IOQM Qualifier (Fictional Sample)',
    program: 'Apex Horizon + Global',
    quote:
      'The atmosphere here is calm and deeply focused. Nobody rushes through derivations just to finish a slide deck. Every question is welcomed, and the mentors genuinely care about how you think.',
    initials: 'KM',
  },
  {
    id: 't4',
    name: 'Meera & Vikram Joshi',
    achievement: 'Parents of Class 10 Foundation Scholar (Fictional Sample)',
    program: 'Apex Horizon Foundation',
    quote:
      'What stood out to us was the monthly parent-mentor briefing. Instead of vague assurances, we received concrete feedback on our daughter’s study habits, confidence, and conceptual growth.',
    initials: 'MJ',
  },
];

export const CONTACT_INFO = {
  addressLine1: '4th Floor, Vidya Bhavan Arcade, 18th Cross',
  addressLine2: 'Malleshwaram West, Bengaluru 560055 (Fictional Address)',
  phone: '+91 80 4123 8900',
  email: 'admissions@apexlearning-demo.edu',
  hours: 'Mon – Sat: 8:30 AM – 7:30 PM • Sun: 9:30 AM – 2:00 PM',
};
