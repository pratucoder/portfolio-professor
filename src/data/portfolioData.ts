export type OrbitMode = 'All' | 'Dial' | 'Pulse' | 'Orbits' | 'Sweep';

export type ThemeId = 'sage' | 'lapis' | 'amber' | 'plum' | 'dark';

export interface ThemePaletteMeta {
  id: ThemeId;
  label: string;
  swatch: string;
  surfacePreview: string;
  description: string;
}

export interface ProfileInfo {
  name: string;
  shortName: string;
  initials: string;
  designation: string;
  department: string;
  institution: string;
  institutionShort: string;
  location: string;
  cabin: string;
  cabinShort: string;
  email: string;
  eyebrow: string;
  headline: string;
  lead: string;
  portraitSrc: string;
  portraitAlt: string;
  badges: { left: string; right: string };
}

export interface HeroMetric {
  id: string;
  target: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

export interface AppointmentTab {
  id: 'role' | 'duties' | 'department';
  label: string;
  heading: string;
  description: string;
  details: { term: string; value: string }[];
}

export interface CourseItem {
  id: string;
  index: string;
  code: string;
  title: string;
  term: string;
  passRate: string;
  clarityIndex: number;
  highlight: string;
  description: string;
  topics: string[];
  chimeFreq: number;
}

export interface ArchivePhoto {
  id: string;
  title: string;
  meta: string;
  location: string;
  year: string;
  description: string;
  src: string;
  alt: string;
  featured?: boolean;
}

export interface HonorItem {
  id: string;
  index: string;
  category: string;
  year: string;
  title: string;
  metric: string;
  description: string;
  issuer: string;
  icon: 'award' | 'star' | 'book' | 'graduation';
  citation: { term: string; value: string }[];
}

export interface OfficeSlot {
  id: string;
  date: string;
  time: string;
  mode: string;
}

export interface FacultyProfile {
  id: string;
  defaultTheme: ThemeId;
  cardTintClass: string;
  specialty: string;
  experienceLabel: string;
  profile: ProfileInfo;
  metrics: HeroMetric[];
  marqueeItems: string[];
  sealSubtitle: string;
  appointmentTabs: AppointmentTab[];
  courses: CourseItem[];
  honors: HonorItem[];
  officeSlots: OfficeSlot[];
  mentoringTopics: string[];
}

export const ORBIT_MODES: OrbitMode[] = ['All', 'Dial', 'Pulse', 'Orbits', 'Sweep'];

export const THEME_PALETTES: ThemePaletteMeta[] = [
  {
    id: 'sage',
    label: 'Sage',
    swatch: '#1b6352',
    surfacePreview: '#eaf4ef',
    description: 'Forest emerald & soft sage mist',
  },
  {
    id: 'lapis',
    label: 'Lapis',
    swatch: '#1d4ed8',
    surfacePreview: '#e7effc',
    description: 'Royal lapis blue & cool slate wash',
  },
  {
    id: 'amber',
    label: 'Amber',
    swatch: '#9a4a12',
    surfacePreview: '#f7edde',
    description: 'Warm bronze & sunlit parchment',
  },
  {
    id: 'plum',
    label: 'Plum',
    swatch: '#73279c',
    surfacePreview: '#f1e8f6',
    description: 'Curatorial plum & soft lilac tint',
  },
  {
    id: 'dark',
    label: 'Dark',
    swatch: '#102e26',
    surfacePreview: '#0e1815',
    description: 'Midnight slate & mint emerald',
  },
];

export const FACULTY_PROFILES: FacultyProfile[] = [
  {
    id: 'meera-kulkarni',
    defaultTheme: 'sage',
    cardTintClass: 'bg-[#ebf5f0] dark:bg-[#13201c]',
    specialty: 'Algorithms & Relational Systems',
    experienceLabel: '12 Years Teaching',
    sealSubtitle: 'Associate Professor & Curriculum Lead',
    profile: {
      name: 'Prof. Meera Kulkarni',
      shortName: 'Meera Kulkarni',
      initials: 'MK',
      designation: 'Associate Professor',
      department: 'Computer & Data Engineering',
      institution: 'Dr. D. Y. Patil College of Engineering and Innovation',
      institutionShort: 'DYPCOEI · Varale',
      location: 'Varale, Talegaon Dabhade, Pune',
      cabin: 'Academic Block C · Cabin 314',
      cabinShort: 'Cabin C-314',
      email: 'm.kulkarni@dypcoei.edu.in',
      eyebrow: 'Associate Professor · Computer & Data Engineering',
      headline: 'Guided inquiry, structured systems, and enduring craft.',
      lead: 'Faculty educator at Dr. D. Y. Patil College of Engineering and Innovation, Varale, Pune, dedicated to foundational algorithms, relational systems, and patient mentorship that turns dense computer science into lasting fluency.',
      portraitSrc: '/src/assets/images/meera_editorial_portrait_1798401655383.jpg',
      portraitAlt:
        'Editorial portrait of Prof. Meera Kulkarni, Associate Professor of Computer and Data Engineering at Dr. D. Y. Patil College of Engineering and Innovation, Varale, Pune',
      badges: {
        left: 'DYPCOEI · Varale',
        right: 'SWAYAM Gold',
      },
    },
    metrics: [
      { id: 'years', target: 12, label: 'Years Teaching' },
      { id: 'courses', target: 4, label: 'Core Courses' },
      { id: 'honors', target: 16, suffix: '+', label: 'Faculty Honors' },
      { id: 'pass-rate', target: 97.8, decimals: 1, suffix: '%', label: 'Avg. Pass Rate' },
    ],
    marqueeItems: [
      'dypcoei · varale',
      'computer engineering',
      'data structures & algorithms',
      'swayam elite gold',
      'applied machine learning',
      '97.8% avg. pass rate',
    ],
    appointmentTabs: [
      {
        id: 'role',
        label: 'Current Role',
        heading: 'Associate Professor & Curriculum Coordinator',
        description:
          'Serving full-time at Dr. D. Y. Patil College of Engineering and Innovation, Varale—overseeing core undergraduate systems coursework, lab rigor, and cohort-level academic mentoring.',
        details: [
          { term: 'Institution', value: 'DYPCOEI, Varale, Pune' },
          { term: 'Designation', value: 'Associate Professor' },
          { term: 'Additional Charge', value: 'Second-Year Curriculum Lead' },
          { term: 'Faculty Cabin', value: 'Academic Block C · 314' },
        ],
      },
      {
        id: 'duties',
        label: 'Academic Duties',
        heading: 'Pedagogy Standards & Cohort Guidance',
        description:
          'Prioritizing chalkboard derivations, structured code walkthroughs, and transparent rubric feedback so every student builds reasoning stamina ahead of exams and interviews.',
        details: [
          { term: 'Teaching Focus', value: 'Algorithms & Data Systems' },
          { term: 'Mentoring Load', value: 'Faculty Advisor (55 Students/Yr)' },
          { term: 'Lab Assessment', value: 'Weekly Code-Review Clinics' },
          { term: 'Exam Prep', value: 'Past-Paper & Proof Workshops' },
        ],
      },
      {
        id: 'department',
        label: 'Department',
        heading: 'Computer & Data Engineering · DYPCOEI',
        description:
          'Anchored in a collaborative teaching department uniting discrete mathematics, software architecture, and practical machine intelligence across four undergraduate years.',
        details: [
          { term: 'Curriculum Track', value: 'SPPU Affiliated Engineering' },
          { term: 'Campus', value: 'Varale · Pune District' },
          { term: 'Cohort Pass Rate', value: '97.8% Across Core Labs' },
          { term: 'Student Feedback', value: '4.9 / 5.0 Teaching Rating' },
        ],
      },
    ],
    courses: [
      {
        id: 'cs-201',
        index: '01',
        code: 'CS-201',
        title: 'Data Structures & Algorithms',
        term: 'Third Semester · Core',
        passRate: '99.1%',
        clarityIndex: 97,
        highlight: '4 consecutive 99%+ pass batches',
        description:
          'Teaches trees, graphs, and dynamic programming through clean chalk invariants before writing a single line of code, eliminating guesswork under exam pressure.',
        topics: ['Balanced Trees & Heaps', 'Graph Traversal & Shortest Paths', 'Dynamic Programming'],
        chimeFreq: 523.25,
      },
      {
        id: 'cs-304',
        index: '02',
        code: 'CS-304',
        title: 'Database Management Systems',
        term: 'Fifth Semester · Core',
        passRate: '98.2%',
        clarityIndex: 95,
        highlight: '4.9 / 5.0 lab clarity score',
        description:
          'Walks students from relational algebra and schema normalization straight into indexing internals, transaction isolation, and real-world query plans.',
        topics: ['Normalization & Relational Design', 'B+ Trees & Query Plans', 'Transactions & ACID'],
        chimeFreq: 587.33,
      },
      {
        id: 'ai-312',
        index: '03',
        code: 'AI-312',
        title: 'Applied Machine Learning',
        term: 'Sixth Semester · Elective',
        passRate: '96.9%',
        clarityIndex: 94,
        highlight: 'Top 2% national course score',
        description:
          'Demystifies regression, regularization, and evaluation metrics with pencil-and-paper intuition first, followed by reproducible Python lab notebooks.',
        topics: ['Linear Models & Regularization', 'Ensemble Trees & Bias-Variance', 'Evaluation & Calibration'],
        chimeFreq: 659.25,
      },
      {
        id: 'it-208',
        index: '04',
        code: 'IT-208',
        title: 'Operating Systems',
        term: 'Fourth Semester · Core',
        passRate: '97.1%',
        clarityIndex: 96,
        highlight: '380+ capstone lab completions',
        description:
          'Turns process scheduling, deadlocks, and virtual memory paging into crisp timeline sketches and small systems simulations built from scratch.',
        topics: ['Scheduling & Concurrency', 'Deadlock Avoidance', 'Paging & File Systems'],
        chimeFreq: 783.99,
      },
    ],
    honors: [
      {
        id: 'best-mentor',
        index: '01',
        category: 'Teaching Excellence',
        year: '2025',
        title: 'Best Faculty Mentor Award',
        metric: '4.9 / 5.0 Rating',
        description:
          'Recognized across three consecutive graduating cohorts for patient advising, lucid blackboard teaching, and accessible weekly doubt clinics.',
        issuer: 'DYPCOEI Academic Senate',
        icon: 'award',
        citation: [
          { term: 'Awarded By', value: 'Dr. D. Y. Patil College of Engineering and Innovation' },
          { term: 'Anonymous Rating', value: '4.9 / 5.0 Student Feedback' },
          { term: 'Years Received', value: '2023, 2024 & 2025' },
          { term: 'Distinction', value: 'Senate Citation & Teaching Medal' },
        ],
      },
      {
        id: 'swayam-gold',
        index: '02',
        category: 'Faculty Certification',
        year: '2024',
        title: 'SWAYAM Elite + Gold',
        metric: 'Top 1% Nationwide',
        description:
          'Completed national faculty development tracks in algorithmic design and outcome-based computing education with Elite Gold distinction.',
        issuer: 'National Board · NPTEL',
        icon: 'star',
        citation: [
          { term: 'Issuing Body', value: 'SWAYAM · NPTEL National Faculty Track' },
          { term: 'Standing', value: 'Top 1% Nationwide Percentile' },
          { term: 'Focus Areas', value: 'Algorithm Design & Outcome-Based Pedagogy' },
          { term: 'Verification Year', value: '2024 National Cohort' },
        ],
      },
      {
        id: 'pedagogy-fellow',
        index: '03',
        category: 'Curriculum Grant',
        year: '2022',
        title: 'Pedagogy Innovation Fellow',
        metric: '12+ Lab Modules',
        description:
          'Selected to author open-access lab workbooks and visual debugging rubrics adopted across six undergraduate computing departments.',
        issuer: 'Regional Engineering Council',
        icon: 'book',
        citation: [
          { term: 'Awarding Council', value: 'Regional Engineering Council' },
          { term: 'Deliverables', value: '12+ Open-Access Lab Workbooks' },
          { term: 'Adoption Scope', value: 'Six Undergraduate Computing Departments' },
          { term: 'Fellowship Term', value: '2022 – 2023 Academic Cycle' },
        ],
      },
      {
        id: 'distinction-cohort',
        index: '04',
        category: 'Classroom Outcome',
        year: '2025',
        title: 'Distinction Cohort Citation',
        metric: '99.1% Pass Rate',
        description:
          'Commended for sustaining record first-attempt pass rates and over 58% distinction outcomes across four straight Data Structures batches.',
        issuer: 'Board of Studies, DYPCOEI',
        icon: 'graduation',
        citation: [
          { term: 'Commendation By', value: 'Board of Studies, DYPCOEI' },
          { term: 'Course Cited', value: 'CS-201 Data Structures & Algorithms' },
          { term: 'First-Attempt Pass', value: '99.1% Across Four Straight Batches' },
          { term: 'Distinction Share', value: '58%+ First Class with Distinction' },
        ],
      },
    ],
    officeSlots: [
      { id: 'mk-mon', date: 'Monday, Jan 04', time: '2:30 PM – 3:00 PM', mode: 'In-Person · Block C' },
      { id: 'mk-tue', date: 'Tuesday, Jan 05', time: '4:00 PM – 4:30 PM', mode: 'Online Video' },
      { id: 'mk-thu', date: 'Thursday, Jan 07', time: '11:00 AM – 11:30 AM', mode: 'In-Person · Block C' },
      { id: 'mk-fri', date: 'Friday, Jan 08', time: '3:30 PM – 4:00 PM', mode: 'Online Video' },
    ],
    mentoringTopics: [
      'Data Structures Doubt Session',
      'Database Schema & Lab Review',
      'Project or Research Advising',
      'Academic Recommendation Letter',
    ],
  },
  {
    id: 'rajeshwar-deshmukh',
    defaultTheme: 'lapis',
    cardTintClass: 'bg-[#ebf1fc] dark:bg-[#131b2b]',
    specialty: 'AI, Robotics & Research Labs',
    experienceLabel: '19 Years Teaching',
    sealSubtitle: 'Professor & Head of AI Research',
    profile: {
      name: 'Dr. Rajeshwar Deshmukh',
      shortName: 'Rajeshwar Deshmukh',
      initials: 'RD',
      designation: 'Professor & HOD',
      department: 'AI & Robotics Engineering',
      institution: 'Dr. D. Y. Patil College of Engineering and Innovation',
      institutionShort: 'DYPCOEI · Varale',
      location: 'Varale, Talegaon Dabhade, Pune',
      cabin: 'Research Wing B · Cabin 208',
      cabinShort: 'Cabin B-208',
      email: 'r.deshmukh@dypcoei.edu.in',
      eyebrow: 'Professor & HOD · AI & Robotics Engineering',
      headline: 'Research rigor, intelligent machines, and civic purpose.',
      lead: 'Leading the AI & Robotics department at Dr. D. Y. Patil College of Engineering and Innovation, mentoring student innovators from mathematical foundations through published IEEE prototypes and campus incubation.',
      portraitSrc: '/src/assets/images/rajeshwar_portrait_1798399999138.jpg',
      portraitAlt:
        'Portrait of Dr. Rajeshwar Deshmukh, Professor and Head of AI & Robotics Engineering at DYPCOEI Varale',
      badges: {
        left: 'HOD · AI & Robotics',
        right: 'IEEE Senior',
      },
    },
    metrics: [
      { id: 'years', target: 19, label: 'Years Teaching' },
      { id: 'papers', target: 42, suffix: '+', label: 'Indexed Papers' },
      { id: 'patents', target: 6, label: 'Granted Patents' },
      { id: 'pass-rate', target: 98.4, decimals: 1, suffix: '%', label: 'Lab Completion' },
    ],
    marqueeItems: [
      'ai & robotics lab',
      'computer vision',
      '42+ indexed publications',
      'ieee senior member',
      'autonomous control',
      'incubation mentorship',
    ],
    appointmentTabs: [
      {
        id: 'role',
        label: 'Current Role',
        heading: 'Professor & Head of AI & Robotics',
        description:
          'Directing undergraduate and postgraduate research initiatives at DYPCOEI, coordinating industry-sponsored labs, and chairing the annual campus robotics symposium.',
        details: [
          { term: 'Institution', value: 'DYPCOEI, Varale, Pune' },
          { term: 'Designation', value: 'Professor & Head of Department' },
          { term: 'Research Lab', value: 'Autonomous Perception & Control' },
          { term: 'Faculty Cabin', value: 'Research Wing B · 208' },
        ],
      },
      {
        id: 'duties',
        label: 'Academic Duties',
        heading: 'Capstone Supervision & Patent Filing',
        description:
          'Guiding final-year engineering teams through literature reviews, reproducible benchmarking, and intellectual property drafting in collaboration with the Incubation Centre.',
        details: [
          { term: 'PhD / Thesis Guide', value: '9 Doctoral & PG Scholars' },
          { term: 'Industry Grants', value: '₹48L Active Lab Funding' },
          { term: 'Journal Reviews', value: 'Associate Reviewer · IEEE Access' },
          { term: 'Student Clubs', value: 'Faculty Patron, Robotics Guild' },
        ],
      },
      {
        id: 'department',
        label: 'Department',
        heading: 'AI & Robotics Engineering · DYPCOEI',
        description:
          'Equipped with GPU compute clusters, ROS simulation benches, and embedded vision kits supporting hands-on interdisciplinary learning across cohorts.',
        details: [
          { term: 'Lab Seats', value: '120 Workstations & Edge Kits' },
          { term: 'Accreditation', value: 'Outcome-Based Engineering Track' },
          { term: 'Placement Readiness', value: '94% Core & R&D Roles' },
          { term: 'Faculty Team', value: '14 Specialists & Lab Mentors' },
        ],
      },
    ],
    courses: [
      {
        id: 'ai-401',
        index: '01',
        code: 'AI-401',
        title: 'Neural Networks & Deep Learning',
        term: 'Seventh Semester · Core',
        passRate: '98.5%',
        clarityIndex: 96,
        highlight: 'Top research publication cohort',
        description:
          'Builds backpropagation, convolutional architectures, and attention mechanisms directly from linear algebra before scaling to GPU lab deployments.',
        topics: ['Gradient Flow & Backprop', 'Vision & Transformer Models', 'Model Compression'],
        chimeFreq: 493.88,
      },
      {
        id: 'rb-302',
        index: '02',
        code: 'RB-302',
        title: 'Autonomous Robotics & ROS',
        term: 'Fifth Semester · Core',
        passRate: '97.9%',
        clarityIndex: 95,
        highlight: '3 national hackathon podiums',
        description:
          'Unites kinematics, sensor fusion, and path planning with simulated mobile robot navigation labs.',
        topics: ['Forward & Inverse Kinematics', 'SLAM & Sensor Fusion', 'ROS Navigation Stack'],
        chimeFreq: 554.37,
      },
      {
        id: 'cv-408',
        index: '03',
        code: 'CV-408',
        title: 'Computer Vision Systems',
        term: 'Eighth Semester · Elective',
        passRate: '98.8%',
        clarityIndex: 97,
        highlight: '4.8 / 5.0 project studio score',
        description:
          'Practical image formation, calibration, detection, and real-time edge inference for industrial inspection and smart agriculture.',
        topics: ['Camera Geometry & Calibration', 'Object Detection Pipelines', 'Edge Deployment'],
        chimeFreq: 659.25,
      },
      {
        id: 'rm-310',
        index: '04',
        code: 'RM-310',
        title: 'Research Methodology & Ethics',
        term: 'Sixth Semester · Seminar',
        passRate: '99.2%',
        clarityIndex: 98,
        highlight: '18 student papers accepted',
        description:
          'Equips engineers to frame falsifiable hypotheses, write concise IEEE papers, audit dataset bias, and file defensible patent claims.',
        topics: ['Hypothesis & Experimental Design', 'Scientific Writing', 'AI Safety & Ethics'],
        chimeFreq: 739.99,
      },
    ],
    honors: [
      {
        id: 'ieee-senior',
        index: '01',
        category: 'Global Recognition',
        year: '2024',
        title: 'IEEE Senior Member Elevation',
        metric: 'Top 10% Worldwide',
        description:
          'Elevated for sustained engineering leadership, peer-reviewed robotics research, and mentorship of student innovation teams.',
        issuer: 'IEEE International Board',
        icon: 'award',
        citation: [
          { term: 'Awarding Body', value: 'IEEE International Board' },
          { term: 'Category', value: 'Senior Member Elevation' },
          { term: 'Evaluation Metric', value: '10+ Years Significant Performance' },
          { term: 'Chapter', value: 'Pune Section · Robotics Society' },
        ],
      },
      {
        id: 'dst-grant',
        index: '02',
        category: 'Research Funding',
        year: '2025',
        title: 'Smart Campus Vision Grant',
        metric: '₹48L Lab Grant',
        description:
          'Principal investigator for an energy-aware edge vision testbed supporting assistive mobility and automated attendance research.',
        issuer: 'State Science & Tech Council',
        icon: 'star',
        citation: [
          { term: 'Funding Agency', value: 'State Science & Tech Council' },
          { term: 'Grant Amount', value: '₹48 Lakhs (3-Year Cycle)' },
          { term: 'Role', value: 'Principal Investigator' },
          { term: 'Outcome', value: '2 Utility Patents Filed' },
        ],
      },
      {
        id: 'patent-award',
        index: '03',
        category: 'Intellectual Property',
        year: '2023',
        title: 'Excellence in Applied Patents',
        metric: '6 Granted Patents',
        description:
          'Recognized for translating classroom prototypes into six granted patents spanning low-cost agricultural sensors and embedded sorting.',
        issuer: 'Innovation Council · DYPCOEI',
        icon: 'book',
        citation: [
          { term: 'Issued By', value: 'Institution Innovation Council' },
          { term: 'Portfolio Size', value: '6 Granted Indian & Design Patents' },
          { term: 'Student Co-Inventors', value: '22 Undergraduate Alumni' },
          { term: 'Incubation Support', value: 'Incubation Centre DYPCOEI' },
        ],
      },
      {
        id: 'hod-leadership',
        index: '04',
        category: 'Academic Leadership',
        year: '2025',
        title: 'Distinguished HOD Citation',
        metric: '94% Core Placement',
        description:
          'Commended for elevating departmental laboratory standards, open-source robotics curriculum, and graduate research placement outcomes.',
        issuer: 'DYPCOEI Governing Board',
        icon: 'graduation',
        citation: [
          { term: 'Awarded By', value: 'DYPCOEI Governing Board' },
          { term: 'Department', value: 'AI & Robotics Engineering' },
          { term: 'Student Outcome', value: '94% Core & R&D Placements' },
          { term: 'Tenure', value: '2021 – Present' },
        ],
      },
    ],
    officeSlots: [
      { id: 'rd-mon', date: 'Monday, Jan 04', time: '11:30 AM – 12:00 PM', mode: 'In-Person · Wing B' },
      { id: 'rd-wed', date: 'Wednesday, Jan 06', time: '3:00 PM – 3:30 PM', mode: 'Online Video' },
      { id: 'rd-thu', date: 'Thursday, Jan 07', time: '4:30 PM – 5:00 PM', mode: 'In-Person · AI Lab' },
      { id: 'rd-fri', date: 'Friday, Jan 08', time: '10:30 AM – 11:00 AM', mode: 'Online Video' },
    ],
    mentoringTopics: [
      'IEEE Paper & Research Review',
      'Final-Year Robotics Capstone',
      'Patent & Incubation Pitch Prep',
      'Graduate School Guidance',
    ],
  },
  {
    id: 'ananya-joshi',
    defaultTheme: 'amber',
    cardTintClass: 'bg-[#fbf2e4] dark:bg-[#211b12]',
    specialty: 'Cloud Systems & Cybersecurity',
    experienceLabel: '8 Years Teaching',
    sealSubtitle: 'Assistant Professor & Cloud Mentor',
    profile: {
      name: 'Prof. Ananya Joshi',
      shortName: 'Ananya Joshi',
      initials: 'AJ',
      designation: 'Assistant Professor',
      department: 'Cloud & Information Security',
      institution: 'Dr. D. Y. Patil College of Engineering and Innovation',
      institutionShort: 'DYPCOEI · Varale',
      location: 'Varale, Talegaon Dabhade, Pune',
      cabin: 'Academic Block A · Cabin 112',
      cabinShort: 'Cabin A-112',
      email: 'a.joshi@dypcoei.edu.in',
      eyebrow: 'Assistant Professor · Cloud & Information Security',
      headline: 'Resilient architecture, secure code, and calm curiosity.',
      lead: 'Teaching distributed cloud engineering and practical cybersecurity at DYPCOEI Varale, helping undergraduates design fault-tolerant deployments and cultivate security-first habits from their earliest labs.',
      portraitSrc: '/src/assets/images/ananya_portrait_1798400001937.jpg',
      portraitAlt:
        'Portrait of Prof. Ananya Joshi, Assistant Professor of Cloud and Information Security at DYPCOEI Varale',
      badges: {
        left: 'Cloud Lab Lead',
        right: 'AWS Educator',
      },
    },
    metrics: [
      { id: 'years', target: 8, label: 'Years Teaching' },
      { id: 'workshops', target: 28, suffix: '+', label: 'Hands-On Labs' },
      { id: 'certs', target: 110, suffix: '+', label: 'Certified Students' },
      { id: 'pass-rate', target: 98.1, decimals: 1, suffix: '%', label: 'Avg. Pass Rate' },
    ],
    marqueeItems: [
      'cloud architecture',
      'cybersecurity labs',
      'zero-trust design',
      'aws academy educator',
      'distributed systems',
      'devops workshops',
    ],
    appointmentTabs: [
      {
        id: 'role',
        label: 'Current Role',
        heading: 'Assistant Professor & Cloud Lab Coordinator',
        description:
          'Managing hands-on cloud sandbox environments, container orchestration labs, and student capture-the-flag security study groups at DYPCOEI Varale.',
        details: [
          { term: 'Institution', value: 'DYPCOEI, Varale, Pune' },
          { term: 'Designation', value: 'Assistant Professor' },
          { term: 'Coordinator Role', value: 'Cloud & DevSecOps Lab Lead' },
          { term: 'Faculty Cabin', value: 'Academic Block A · 112' },
        ],
      },
      {
        id: 'duties',
        label: 'Academic Duties',
        heading: 'Hands-On Security & Cloud Readiness',
        description:
          'Designing real deployment sandboxes where students harden Linux servers, inspect network packets, and ship automated CI/CD pipelines with clear rubrics.',
        details: [
          { term: 'Workshop Track', value: 'Monthly Cloud & CTF Clinics' },
          { term: 'Mentoring Load', value: '48 Undergraduate Mentees' },
          { term: 'Certification Prep', value: 'AWS & Linux Foundation Cohort' },
          { term: 'Open Source', value: 'Campus Git & CI/CD Mentor' },
        ],
      },
      {
        id: 'department',
        label: 'Department',
        heading: 'Cloud & Information Security · DYPCOEI',
        description:
          'Connecting core computer networking and operating systems with modern cloud infrastructure, observability, and ethical security testing.',
        details: [
          { term: 'Lab Environment', value: 'Isolated Sandbox Cluster' },
          { term: 'Student Community', value: 'CyberSec Study Circle (90+)' },
          { term: 'Pass Rate', value: '98.1% Across Core Labs' },
          { term: 'Feedback Score', value: '4.8 / 5.0 Practical Clarity' },
        ],
      },
    ],
    courses: [
      {
        id: 'cl-301',
        index: '01',
        code: 'CL-301',
        title: 'Cloud Computing Architecture',
        term: 'Fifth Semester · Core',
        passRate: '98.4%',
        clarityIndex: 96,
        highlight: '110+ cloud-certified students',
        description:
          'Covers virtualization, container orchestration, serverless trade-offs, and resilient multi-zone design with guided deployment labs.',
        topics: ['Containers & Orchestration', 'Autoscaling & Load Balancing', 'Cost & Reliability'],
        chimeFreq: 523.25,
      },
      {
        id: 'cs-309',
        index: '02',
        code: 'CS-309',
        title: 'Network & Web Security',
        term: 'Sixth Semester · Core',
        passRate: '97.8%',
        clarityIndex: 95,
        highlight: 'Hands-on defense CTF labs',
        description:
          'Teaches TLS handshakes, authentication flaws, input hardening, and threat modeling through safe local lab exercises.',
        topics: ['Cryptography & TLS', 'OWASP Threat Modeling', 'Zero-Trust Access'],
        chimeFreq: 587.33,
      },
      {
        id: 'cn-204',
        index: '03',
        code: 'CN-204',
        title: 'Computer Networks',
        term: 'Fourth Semester · Core',
        passRate: '98.0%',
        clarityIndex: 94,
        highlight: 'Packet-first visual intuition',
        description:
          'Traces every byte from Ethernet frames and IP subnetting through TCP congestion control using live packet captures.',
        topics: ['Subnetting & Routing', 'TCP Congestion Control', 'DNS & HTTP/3 Internals'],
        chimeFreq: 698.46,
      },
      {
        id: 'do-402',
        index: '04',
        code: 'DO-402',
        title: 'DevSecOps & CI/CD Pipelines',
        term: 'Seventh Semester · Elective',
        passRate: '98.3%',
        clarityIndex: 97,
        highlight: '100% live-deployed capstones',
        description:
          'Turns testing, secret scanning, container signing, and automated rollbacks into repeatable habits across team engineering projects.',
        topics: ['Automated Build Pipelines', 'Static & Secret Scanning', 'Observability & Rollbacks'],
        chimeFreq: 783.99,
      },
    ],
    honors: [
      {
        id: 'aws-educator',
        index: '01',
        category: 'Cloud Education',
        year: '2025',
        title: 'AWS Academy Educator Award',
        metric: '110+ Certified',
        description:
          'Honored for guiding over one hundred undergraduate students to foundational cloud architecture certifications through structured lab cohorts.',
        issuer: 'AWS Academy India',
        icon: 'award',
        citation: [
          { term: 'Awarded By', value: 'AWS Academy India Program' },
          { term: 'Student Impact', value: '110+ Verified Certifications' },
          { term: 'Program Track', value: 'Cloud Foundations & Architecting' },
          { term: 'Recognition Year', value: '2025 Annual Cohort' },
        ],
      },
      {
        id: 'cyber-mentor',
        index: '02',
        category: 'Security Community',
        year: '2024',
        title: 'Top Campus CTF Mentor',
        metric: '1st Regional Rank',
        description:
          'Coached the DYPCOEI CyberSec Study Circle to first place among twenty-four regional engineering colleges in defensive security challenges.',
        issuer: 'Pune Security Consortium',
        icon: 'star',
        citation: [
          { term: 'Organizing Body', value: 'Pune Security Consortium' },
          { term: 'Standing', value: '1st Place / 24 Colleges' },
          { term: 'Category', value: 'Defensive Forensics & Hardening' },
          { term: 'Team Size', value: '6 Undergraduate Finalists' },
        ],
      },
      {
        id: 'lab-workbook',
        index: '03',
        category: 'Teaching Craft',
        year: '2023',
        title: 'Open DevOps Lab Series',
        metric: '28 Lab Guides',
        description:
          'Authored twenty-eight step-by-step reproducible container and networking lab guides used freely across campus batches.',
        issuer: 'DYPCOEI Academic Board',
        icon: 'book',
        citation: [
          { term: 'Published By', value: 'DYPCOEI Academic Board' },
          { term: 'Library Size', value: '28 Step-by-Step Guides' },
          { term: 'Format', value: 'Open-Access Markdown & Sandbox Scripts' },
          { term: 'Active Courses', value: 'CL-301, CN-204 & DO-402' },
        ],
      },
      {
        id: 'rising-faculty',
        index: '04',
        category: 'Early Career',
        year: '2024',
        title: 'Rising Educator Commendation',
        metric: '4.8 / 5.0 Clarity',
        description:
          'Recognized for approachable advising, high first-attempt pass rates, and hands-on deployment mentorship for third-year teams.',
        issuer: 'Board of Studies, DYPCOEI',
        icon: 'graduation',
        citation: [
          { term: 'Awarded By', value: 'Board of Studies, DYPCOEI' },
          { term: 'Feedback Score', value: '4.8 / 5.0 Practical Clarity' },
          { term: 'Avg. Pass Rate', value: '98.1% Across Core Labs' },
          { term: 'Year', value: '2024 Academic Session' },
        ],
      },
    ],
    officeSlots: [
      { id: 'aj-tue', date: 'Tuesday, Jan 05', time: '1:30 PM – 2:00 PM', mode: 'In-Person · Block A' },
      { id: 'aj-wed', date: 'Wednesday, Jan 06', time: '4:30 PM – 5:00 PM', mode: 'Online Video' },
      { id: 'aj-thu', date: 'Thursday, Jan 07', time: '2:00 PM – 2:30 PM', mode: 'In-Person · Cloud Lab' },
      { id: 'aj-fri', date: 'Friday, Jan 08', time: '12:00 PM – 12:30 PM', mode: 'Online Video' },
    ],
    mentoringTopics: [
      'Cloud Deployment & CI/CD Review',
      'Cybersecurity & CTF Coaching',
      'AWS Certification Study Plan',
      'GitHub & Resume Portfolio Review',
    ],
  },
];

export const ARCHIVE_PHOTOS: ArchivePhoto[] = [
  {
    id: 'campus-courtyard',
    title: 'DYPCOEI Main Academic Courtyard',
    meta: 'Campus · Varale, Pune',
    location: 'Dr. D. Y. Patil College of Engineering and Innovation',
    year: '2026',
    description:
      'Morning light across the central courtyard linking our computing, AI research, and cloud systems wings — welcoming learners into calm, focused study spaces.',
    src: '/src/assets/images/institute_courtyard_1798399999598.jpg',
    alt: 'Modern engineering college courtyard at morning golden hour with glass academic blocks, trees, and a reflective walkway pool',
    featured: true,
  },
  {
    id: 'seminar-hall',
    title: 'Morning Theory Seminar Hall',
    meta: 'CS-201 · Algorithms',
    location: 'Block C Auditorium · DYPCOEI',
    year: '2026',
    description:
      'Quiet morning lecture environment where graph traversals, recurrence trees, and proof sketches are drawn cleanly across the wide glass board.',
    src: '/src/assets/images/studio_seminar_hall_1798393619564.jpg',
    alt: 'Sunlit university engineering seminar hall with pale oak seating and graph diagrams on a frosted glass board',
  },
  {
    id: 'chalkboard-trees',
    title: 'Chalkboard Invariants & Trees',
    meta: 'CS-201 · Proofs',
    location: 'Room C-204 · DYPCOEI',
    year: '2025',
    description:
      'Close-up study from an algorithm analysis session illustrating binary tree partitions, matrix transforms, and asymptotic curves.',
    src: '/src/assets/images/whiteboard_algorithms_session_1798393620990.jpg',
    alt: 'Matte slate chalkboard with neat white chalk diagrams of binary trees, matrices, and calculus curves',
  },
  {
    id: 'systems-lab',
    title: 'Systems & Graph Lab Bench',
    meta: 'CS-304 · DBMS Lab',
    location: 'Computing Lab 3 · DYPCOEI',
    year: '2025',
    description:
      'Faculty preparation desk featuring network topology visualizations, annotated reference texts, and handwritten lecture outlines.',
    src: '/src/assets/images/systems_computing_lab_1798393619832.jpg',
    alt: 'Minimalist computing lab desk by a window with a monitor showing a network graph diagram and open textbook',
  },
  {
    id: 'reference-stacks',
    title: 'Departmental Reference Stacks',
    meta: 'Archive · Reading Room',
    location: 'Central Engineering Library',
    year: '2026',
    description:
      'Curated shelf of foundational computing monographs, bound conference volumes, and student-accessible reading lists.',
    src: '/src/assets/images/archival_research_library_1798393620590.jpg',
    alt: 'Quiet engineering library aisle with pale ash shelving, muted green bound journals, and a brass desk lamp',
  },
];

/* Backward-compatible default exports pointing to the first demo profile */
export const PROFILE = FACULTY_PROFILES[0].profile;
export const HERO_METRICS = FACULTY_PROFILES[0].metrics;
export const MARQUEE_ITEMS = FACULTY_PROFILES[0].marqueeItems;
export const APPOINTMENT_TABS = FACULTY_PROFILES[0].appointmentTabs;
export const COURSES = FACULTY_PROFILES[0].courses;
export const HONORS = FACULTY_PROFILES[0].honors;
export const OFFICE_SLOTS = FACULTY_PROFILES[0].officeSlots;
export const MENTORING_TOPICS = FACULTY_PROFILES[0].mentoringTopics;
