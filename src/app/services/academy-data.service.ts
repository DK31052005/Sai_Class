import { Injectable } from '@angular/core';

export interface CourseItem {
  id: string;
  title: string;
  classLabel: string;
  standardValue: string;
  category: 'Foundation' | 'Boards' | 'Science';
  description: string;
  image: string;
  duration: string;
  schedule: string;
  batchLimit: number;
  boards: string[];
  highlights: string[];
  syllabus: string[];
}

export interface FeePlan {
  id: string;
  standard: string;
  standardValue: string;
  subjects: string;
  monthly: number;
  yearly: number;
  sessionsPerWeek: number;
}

export interface FacultyMember {
  id: string;
  name: string;
  qualification: string;
  subject: string;
  experienceYears: number;
  specialization: string;
  image: string;
  assignedBatches: number;
}

export interface QuizQuestion {
  id: string;
  subject: 'Maths' | 'Science' | 'English' | 'Physics';
  level: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GalleryItem {
  url: string;
  title: string;
  caption: string;
  tag: string;
}

@Injectable({
  providedIn: 'root'
})
export class AcademyDataService {
  readonly highlights = [
    {
      icon: 'fa-chalkboard-teacher',
      title: 'Expert Subject Mentors',
      description: 'Learn directly from Ph.D. and M.Sc. educators who simplify complex fundamentals.'
    },
    {
      icon: 'fa-users-line',
      title: '15–20 Student Batches',
      description: 'Focused small-group cohorts ensure every student asks doubts freely without hesitation.'
    },
    {
      icon: 'fa-chart-line',
      title: 'Weekly Test & Analytics',
      description: 'Sunday mock exams with topic-wise error feedback shared directly with parents.'
    },
    {
      icon: 'fa-book-open-reader',
      title: 'Curated Study Modules',
      description: 'Structured chapter notes, formula sheets, and 10-year board & entrance question banks.'
    }
  ];

  readonly courses: CourseItem[] = [
    {
      id: 'foundation-5-8',
      title: 'Foundation Excellence',
      classLabel: 'Class 5–8',
      standardValue: '8',
      category: 'Foundation',
      description: 'Strong conceptual grounding in Mathematics, Science, English, and Olympiad reasoning skills.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80',
      duration: '1 Academic Year',
      schedule: 'Mon–Fri • 4:30 PM – 6:15 PM',
      batchLimit: 18,
      boards: ['CBSE', 'ICSE', 'SSC'],
      highlights: ['Mental Maths drills', 'Hands-on Science demos', 'Olympiad & Scholarship prep'],
      syllabus: [
        'Number Systems, Ratio, Algebra & Visual Geometry',
        'Force, Light, Electricity, Cell Biology & Acids/Bases',
        'Applied Grammar, Comprehension & Creative Writing',
        'Logical Reasoning & Monthly Conceptual Assessments'
      ]
    },
    {
      id: 'math-9-10',
      title: 'Board Mastery: Mathematics',
      classLabel: 'Class 9–10',
      standardValue: '10',
      category: 'Boards',
      description: 'Comprehensive mastery of Algebra, Geometry, Trigonometry, and Statistics tailored for 95%+ Board scores.',
      image: 'https://images.unsplash.com/photo-1635372722656-389f87a941b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80',
      duration: '1 Year',
      schedule: 'Mon/Wed/Fri • 5:00 PM – 7:00 PM',
      batchLimit: 20,
      boards: ['CBSE', 'ICSE', 'SSC'],
      highlights: ['Theorem proof workshops', 'Step-marking answer clinics', '15 Full Board Prelim Papers'],
      syllabus: [
        'Quadratic Equations, Arithmetic Progressions & Polynomials',
        'Coordinate Geometry, Circles, Similar Triangles & Constructions',
        'Trigonometry Identities, Heights & Distances',
        'Mensuration, Surface Areas, Volumes & Probability'
      ]
    },
    {
      id: 'science-9-10',
      title: 'Integrated Science',
      classLabel: 'Class 9–10',
      standardValue: '10',
      category: 'Boards',
      description: 'In-depth Physics, Chemistry, and Biology with visual experiments, numerical drills, and diagram precision.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80',
      duration: '1 Year',
      schedule: 'Tue/Thu/Sat • 5:00 PM – 7:00 PM',
      batchLimit: 20,
      boards: ['CBSE', 'ICSE', 'SSC'],
      highlights: ['Numerical mastery sessions', 'Balanced equation bootcamps', 'Case-based MCQ practice'],
      syllabus: [
        'Laws of Motion, Gravitation, Optics & Current Electricity',
        'Chemical Reactions, Periodic Classification & Carbon Compounds',
        'Life Processes, Control & Coordination, Heredity & Evolution',
        'Practical Lab Viva & Assertion-Reasoning Drills'
      ]
    },
    {
      id: 'english-6-12',
      title: 'English & Communication',
      classLabel: 'Class 6–12',
      standardValue: '9',
      category: 'Foundation',
      description: 'Elevate grammar accuracy, literature analysis, structured essay writing, and confident spoken expression.',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80',
      duration: '6 Months / Full Year',
      schedule: 'Sat & Sun • 10:00 AM – 12:00 PM',
      batchLimit: 16,
      boards: ['CBSE', 'ICSE', 'HSC'],
      highlights: ['Personalized essay evaluation', 'Unseen passage speed tricks', 'Vocabulary & presentation labs'],
      syllabus: [
        'Advanced Tenses, Clauses, Transformation & Error Correction',
        'Formal Letters, Analytical Paragraphs, Report & Article Writing',
        'Prose & Poetry Critical Appreciation and Extract Answers',
        'Debate, Elocution & Reading Comprehension Mastery'
      ]
    },
    {
      id: 'math-11-12',
      title: 'Higher Mathematics & CET',
      classLabel: 'Class 11–12',
      standardValue: '12-science',
      category: 'Science',
      description: 'Deep problem-solving in Calculus, Vectors, Matrices, and Probability for HSC/CBSE Boards & MHT-CET.',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80',
      duration: '1 Year',
      schedule: 'Daily Morning • 7:30 AM – 9:00 AM',
      batchLimit: 18,
      boards: ['HSC', 'CBSE', 'MHT-CET'],
      highlights: ['Graphical intuition workshops', 'Speed shortcut techniques', 'Topic-wise CET mock tests'],
      syllabus: [
        'Limits, Continuity, Differentiation & Applications of Derivatives',
        'Indefinite & Definite Integrals and Differential Equations',
        'Matrices, Determinants, Vectors & 3D Geometry',
        'Linear Programming, Probability Distributions & Binomial Theorem'
      ]
    },
    {
      id: 'physics-11-12',
      title: 'Physics Concept & Numericals',
      classLabel: 'Class 11–12',
      standardValue: '12-science',
      category: 'Science',
      description: 'Master Mechanics, Electromagnetism, Optics, and Modern Physics with intuitive derivations and problem sets.',
      image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80',
      duration: '1 Year',
      schedule: 'Mon/Wed/Fri • 7:00 PM – 8:45 PM',
      batchLimit: 18,
      boards: ['HSC', 'CBSE', 'JEE/NEET Base'],
      highlights: ['Free-body diagram clinics', 'Derivation cheat-sheets', 'Weekly timed numerical tests'],
      syllabus: [
        'Rotational Dynamics, Gravitation & Fluid Mechanics',
        'Thermodynamics, Kinetic Theory & Oscillations/Waves',
        'Electrostatics, Current Electricity, Magnetism & EMI',
        'Wave Optics, Dual Nature, Semiconductors & AC Circuits'
      ]
    },
    {
      id: 'chemistry-11-12',
      title: 'Chemistry Simplified',
      classLabel: 'Class 11–12',
      standardValue: '12-science',
      category: 'Science',
      description: 'Visual reaction mechanisms, Physical Chemistry numericals, and Inorganic trends made effortless.',
      image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80',
      duration: '1 Year',
      schedule: 'Tue/Thu/Sat • 7:00 PM – 8:45 PM',
      batchLimit: 18,
      boards: ['HSC', 'CBSE', 'MHT-CET'],
      highlights: ['Named reaction mind-maps', 'Mole & Electrochemistry drills', 'NCERT line-by-line coverage'],
      syllabus: [
        'Solutions, Chemical Kinetics, Electrochemistry & Thermodynamics',
        'Coordination Compounds, d & f-Block Elements',
        'Halogen Derivatives, Alcohols, Aldehydes, Ketones & Amines',
        'Biomolecules, Polymers & Applied Analytical Chemistry'
      ]
    }
  ];

  readonly feeStructure: FeePlan[] = [
    { id: 'std-5', standard: '5th Standard', standardValue: '5', subjects: 'Maths, Science, English', monthly: 800, yearly: 8000, sessionsPerWeek: 5 },
    { id: 'std-6', standard: '6th Standard', standardValue: '6', subjects: 'Maths, Science, English', monthly: 900, yearly: 9000, sessionsPerWeek: 5 },
    { id: 'std-7', standard: '7th Standard', standardValue: '7', subjects: 'Maths, Science, English', monthly: 1000, yearly: 10000, sessionsPerWeek: 5 },
    { id: 'std-8', standard: '8th Standard', standardValue: '8', subjects: 'All Core + Foundation', monthly: 1200, yearly: 12000, sessionsPerWeek: 5 },
    { id: 'std-9', standard: '9th Standard', standardValue: '9', subjects: 'Maths, Science, English', monthly: 1500, yearly: 15000, sessionsPerWeek: 6 },
    { id: 'std-10', standard: '10th Standard (Board)', standardValue: '10', subjects: 'Maths, Science, English + Test Series', monthly: 1800, yearly: 18000, sessionsPerWeek: 6 },
    { id: 'std-11', standard: '11th Science', standardValue: '11-science', subjects: 'Physics, Chemistry, Maths', monthly: 2400, yearly: 24000, sessionsPerWeek: 6 },
    { id: 'std-12', standard: '12th Science (Board + CET)', standardValue: '12-science', subjects: 'PCM + Full Prelim Series', monthly: 2800, yearly: 28000, sessionsPerWeek: 6 }
  ];

  readonly faculty: FacultyMember[] = [
    {
      id: 'FAC-01',
      name: 'Dr. S. K. Gupta',
      qualification: 'Ph.D. in Physics, Pune University',
      subject: 'Physics',
      experienceYears: 14,
      specialization: 'Conceptual Mechanics & Electromagnetism',
      image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      assignedBatches: 4
    },
    {
      id: 'FAC-02',
      name: 'Mrs. Anjali Mehta',
      qualification: 'M.Sc. Mathematics, Gold Medalist',
      subject: 'Mathematics',
      experienceYears: 11,
      specialization: 'Board Geometry, Algebra & Calculus',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      assignedBatches: 5
    },
    {
      id: 'FAC-03',
      name: 'Mr. Rahul Roy',
      qualification: 'M.A. English Literature, B.Ed.',
      subject: 'English',
      experienceYears: 9,
      specialization: 'Academic Writing & Literature Analysis',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      assignedBatches: 3
    },
    {
      id: 'FAC-04',
      name: 'Ms. Priya Singh',
      qualification: 'M.Sc. Organic Chemistry',
      subject: 'Chemistry',
      experienceYears: 8,
      specialization: 'Organic Mechanisms & Physical Chemistry',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      assignedBatches: 4
    }
  ];

  readonly testimonials = [
    {
      name: 'Aditi Rao',
      role: 'SSC Board Topper • 96.4%',
      quote: 'Sai Classes turned Maths from my biggest worry into my highest-scoring subject. The Sunday test analysis showed me exactly where I lost half-marks.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    },
    {
      name: 'Rahul Verma',
      role: 'Parent of Class 10 Student',
      quote: 'Because the batch never exceeds 20 students, teachers actually notice when a child is stuck. Monthly parent feedback gave us complete peace of mind.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    },
    {
      name: 'Sneha Gupta',
      role: 'Class 12 Science • 95.8%',
      quote: 'The Physics numerical clinics and Chemistry reaction charts saved me hours during board revision. Truly supportive mentors in Karvenagar!',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    }
  ];

  readonly toppers = [
    { name: 'Riya Sharma', class: 'Class 10 (CBSE)', percentage: '98.5%', badge: 'Maths 100/100', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { name: 'Arjun Das', class: 'Class 12 (Science)', percentage: '97.2%', badge: 'Physics 99/100', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { name: 'Kavya Singh', class: 'Class 12 (Maths)', percentage: '99.0%', badge: 'Center Topper', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { name: 'Ishaan Gupta', class: 'Class 10 (SSC)', percentage: '96.8%', badge: 'Science 98/100', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }
  ];

  readonly galleryItems: GalleryItem[] = [
    {
      url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80',
      title: 'Reference & Doubt Library',
      caption: 'Quiet reading space stocked with NCERT, reference guides, and solved prelim archives.',
      tag: 'Study Hub'
    },
    {
      url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80',
      title: 'Interactive Smart Classrooms',
      caption: 'Ergonomic seating capped at 20 students so every learner sits within clear sightlines.',
      tag: 'Karvenagar Campus'
    },
    {
      url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80',
      title: 'Science Demonstration Labs',
      caption: 'Visual chemistry and optics demonstrations that build intuition beyond textbook definitions.',
      tag: 'Practical Learning'
    },
    {
      url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80',
      title: 'Peer Doubt-Solving Clinics',
      caption: 'Guided small-group problem discussions after every weekly assessment.',
      tag: 'Mentorship'
    },
    {
      url: 'https://images.unsplash.com/photo-1593642532400-2682810df593?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80',
      title: 'Digital Test & Practice Desk',
      caption: 'Timed MHT-CET & Olympiad CBT practice sessions with instant score breakdowns.',
      tag: 'Test Readiness'
    },
    {
      url: 'https://images.unsplash.com/photo-1627556592933-ffe99c1cd9eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80',
      title: 'Annual Toppers Felicitation',
      caption: 'Celebrating board achievers and 100-percentile milestone scorers with families.',
      tag: 'Achievements'
    }
  ];

  readonly faqs = [
    {
      question: 'What is the maximum batch size at Sai Classes?',
      answer: 'Every batch is strictly capped at 15–20 students so teachers know each learner by name, track classwork daily, and solve doubts during class.'
    },
    {
      question: 'Which boards and standards do you cover?',
      answer: 'We teach CBSE, ICSE, and Maharashtra State Board (SSC/HSC) students from Class 5 to Class 12, including Science (PCM) and MHT-CET foundation.'
    },
    {
      question: 'Can we attend a free demo class before enrolling?',
      answer: 'Yes! Students can book 2 free trial classes in their preferred subject batch at our Kakde Plaza, Karvenagar center before committing.'
    },
    {
      question: 'How are parents updated on attendance and test marks?',
      answer: 'We conduct weekly chapter tests and send detailed attendance + performance progress updates every month, followed by 1-on-1 PTM reviews.'
    },
    {
      question: 'Do you offer sibling discounts or merit scholarships?',
      answer: 'Yes — students scoring 90%+ in their previous annual exam or enrolling with a sibling receive up to 15–20% fee concession on annual plans.'
    }
  ];

  readonly quizBank: QuizQuestion[] = [
    {
      id: 'q1',
      subject: 'Maths',
      level: 'Class 9–10',
      prompt: 'If the sum of the roots of the quadratic equation x² − 7x + 12 = 0 is S and their product is P, what is S + P?',
      options: ['5', '19', '12', '−5'],
      correctIndex: 1,
      explanation: 'For ax² + bx + c = 0, sum of roots = −b/a = 7 and product = c/a = 12. Therefore S + P = 7 + 12 = 19.'
    },
    {
      id: 'q2',
      subject: 'Science',
      level: 'Class 9–10',
      prompt: 'Which gas is evolved when dilute hydrochloric acid reacts with zinc granules?',
      options: ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Chlorine'],
      correctIndex: 2,
      explanation: 'Zn + 2HCl → ZnCl₂ + H₂↑. Metals above hydrogen in the reactivity series displace hydrogen gas.'
    },
    {
      id: 'q3',
      subject: 'Physics',
      level: 'Class 11–12',
      prompt: 'Two resistors of 6 Ω and 3 Ω are connected in parallel across a 6 V battery. What is the total current drawn?',
      options: ['0.67 A', '2 A', '3 A', '9 A'],
      correctIndex: 2,
      explanation: 'Equivalent resistance R_eq = (6 × 3) / (6 + 3) = 2 Ω. By Ohm’s law, I = V / R_eq = 6 V / 2 Ω = 3 A.'
    },
    {
      id: 'q4',
      subject: 'English',
      level: 'Class 6–12',
      prompt: 'Choose the grammatically accurate sentence:',
      options: [
        'Neither the teacher nor the students was late.',
        'Neither the teacher nor the students were late.',
        'Neither the teacher or the students were late.',
        'Neither the teacher nor the students is late.'
      ],
      correctIndex: 1,
      explanation: 'With "neither…nor", the verb agrees with the nearer subject ("the students", plural), so "were" is correct.'
    },
    {
      id: 'q5',
      subject: 'Maths',
      level: 'Class 11–12',
      prompt: 'What is the derivative of f(x) = 3x² + sin(x) with respect to x?',
      options: ['6x − cos(x)', '3x + cos(x)', '6x + cos(x)', '6x² + cos(x)'],
      correctIndex: 2,
      explanation: 'd/dx(3x²) = 6x and d/dx(sin x) = cos x, giving 6x + cos(x).'
    }
  ];
}
