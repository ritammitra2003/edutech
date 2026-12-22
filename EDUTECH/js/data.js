// Default seed data — editable anytime from Admin Panel (stored in localStorage)
window.SEED_DATA = {
  brand: {
    name: 'StudyWallah',
    tagline: 'India\'s Most Affordable Live Learning Platform',
    email: 'support@studywallah.in',
    phone: '+91 98765 43210',
    address: 'Sector V, Salt Lake, Kolkata, West Bengal'
  },
  coupons: {
    PW10: { percent: 10, label: '10% Welcome Discount' },
    STUDY20: { percent: 20, label: '20% Scholarship Discount' },
    SAVE25: { percent: 25, label: '25% Festival Offer' }
  },
  teachers: [
    { id: 't1', name: 'Arjun Verma', role: 'Head of Physics', exp: '12+ Years', alma: 'IIT Delhi', rating: 4.9, students: '1.2M+', bio: 'Known for visual intuition and shortcut tricks for JEE Main & Advanced.', color: 'from-indigo-600 to-violet-700', subject: 'Physics' },
    { id: 't2', name: 'Dr. Kavita Nair', role: 'Senior Biology Mentor', exp: '10+ Years', alma: 'AIIMS Delhi', rating: 4.9, students: '950K+', bio: 'Makes NCERT Biology crystal clear with memory maps and clinical examples.', color: 'from-emerald-600 to-teal-700', subject: 'Biology' },
    { id: 't3', name: 'Rohan Banerjee', role: 'Mathematics Lead', exp: '9+ Years', alma: 'NIT Trichy', rating: 4.8, students: '780K+', bio: 'Calculus & Algebra specialist focused on speed and accuracy.', color: 'from-blue-600 to-indigo-700', subject: 'Mathematics' },
    { id: 't4', name: 'Sneha Kulkarni', role: 'Chemistry Educator', exp: '8+ Years', alma: 'IIT Bombay', rating: 4.8, students: '640K+', bio: 'Organic reaction mechanisms and Physical Chemistry numericals made easy.', color: 'from-fuchsia-600 to-pink-600', subject: 'Chemistry' },
    { id: 't5', name: 'Ananya Sen', role: 'UPSC GS Faculty', exp: '11+ Years', alma: 'JNU New Delhi', rating: 4.9, students: '420K+', bio: 'Polity, Modern History, and answer-writing mentorship for civil services.', color: 'from-slate-700 to-indigo-900', subject: 'General Studies' },
    { id: 't6', name: 'Prof. Siddharth Roy', role: 'GATE CS & DA Lead', exp: '14+ Years', alma: 'IISc Bengaluru', rating: 4.9, students: '310K+', bio: 'Algorithms, OS, DBMS, and Machine Learning for GATE aspirants.', color: 'from-violet-600 to-purple-800', subject: 'Computer Science' }
  ],
  courses: [
    {
      id: 'c1', title: 'Arjuna JEE 2027', category: 'IIT JEE', mode: 'Live', badge: 'BESTSELLER',
      price: 4200, mrp: 6999, teacherId: 't1', start: '10 Jan 2027', duration: '12 Months',
      rating: 4.9, students: 84200, color: 'from-indigo-600 to-violet-700',
      desc: 'Complete Class 11 + 12 Physics, Chemistry & Maths batch with live classes, DPPs, PDF notes, and All-India Test Series.',
      features: ['500+ Live HD Lectures', 'Daily Practice Problems (DPP)', '24×7 Doubt Engine Access', 'Full Mock Test Series'],
      lessons: [
        { id: 'l1', title: "Electrostatics: Gauss's Law", subject: 'Physics', duration: '45:00', slide: "Gauss's Law & Symmetry", sub: "Φ = ∮ E · dA = q_enclosed / ε₀" },
        { id: 'l2', title: "Chemical Bonding & VSEPR", subject: 'Chemistry', duration: '42:15', slide: "Hybridization Quick Chart", sub: "sp (180°) · sp² (120°) · sp³ (109.5°)" },
        { id: 'l3', title: "Definite Integration Tricks", subject: 'Maths', duration: '50:30', slide: "King's Property", sub: "∫[a→b] f(x)dx = ∫[a→b] f(a+b−x)dx" }
      ]
    },
    {
      id: 'c2', title: 'Lakshya NEET 2027', category: 'NEET', mode: 'Live', badge: 'LIVE',
      price: 4500, mrp: 7500, teacherId: 't2', start: '15 Jan 2027', duration: '12 Months',
      rating: 4.9, students: 112000, color: 'from-emerald-600 to-teal-700',
      desc: 'NCERT-line-by-line NEET UG mastery batch with Botany, Zoology, Physics & Chemistry taught by top mentors.',
      features: ['600+ Live & Recorded Classes', 'NCERT Highlighted PDFs', 'Weekly Part Tests', 'Previous 15-Year PYQs'],
      lessons: [
        { id: 'l4', title: "DNA Replication & Enzymes", subject: 'Biology', duration: '41:10', slide: "Semi-Conservative Model", sub: "Helicase → Primase → DNA Pol III → Ligase" },
        { id: 'l5', title: "Human Physiology: Heart", subject: 'Biology', duration: '47:00', slide: "Cardiac Cycle (0.8s)", sub: "Atrial Systole → Ventricular Systole → Joint Diastole" },
        { id: 'l6', title: "Thermodynamics One Shot", subject: 'Physics', duration: '54:20', slide: "First Law of Thermodynamics", sub: "ΔQ = ΔU + ΔW" }
      ]
    },
    {
      id: 'c3', title: 'Prayas JEE Dropper', category: 'IIT JEE', mode: 'Live', badge: 'NEW',
      price: 4999, mrp: 8499, teacherId: 't3', start: '20 Jan 2027', duration: '10 Months',
      rating: 4.8, students: 62500, color: 'from-blue-600 to-indigo-700',
      desc: 'Intensive fast-track program designed for Class 12 pass students targeting IIT JEE Main & Advanced.',
      features: ['Daily 3 Live Lectures', 'Dedicated Rank Booster Modules', '1-on-1 Strategy Sessions', '25 Full Syllabus Mocks'],
      lessons: [
        { id: 'l7', title: "Quadratic Equations & Roots", subject: 'Maths', duration: '48:00', slide: "Sum & Product of Roots", sub: "α + β = −b/a · αβ = c/a" },
        { id: 'l8', title: "Rotational Motion Mastery", subject: 'Physics', duration: '55:10', slide: "Torque & Angular Momentum", sub: "τ = r × F = Iα" }
      ]
    },
    {
      id: 'c4', title: 'Parishram Class 12 Boards', category: 'Class 11–12', mode: 'Recorded', badge: 'POPULAR',
      price: 1999, mrp: 3999, teacherId: 't4', start: 'Available Now', duration: '9 Months',
      rating: 4.7, students: 49300, color: 'from-fuchsia-600 to-pink-600',
      desc: 'Score 95%+ in Class 12 CBSE/State Board exams with concise notes, derivations, and sample paper solving.',
      features: ['Full Board Syllabus HD Videos', 'Chapter-wise Mind Maps', 'Solved Sample Papers', 'Pre-Board Revision Series'],
      lessons: [
        { id: 'l9', title: "Aldehydes & Ketones Reactions", subject: 'Chemistry', duration: '39:45', slide: "Aldol Condensation", sub: "β-hydroxy aldehyde → α,β-unsaturated aldehyde" },
        { id: 'l10', title: "Ray Optics Derivations", subject: 'Physics', duration: '44:00', slide: "Lens Maker's Formula", sub: "1/f = (n − 1)(1/R₁ − 1/R₂)" }
      ]
    },
    {
      id: 'c5', title: 'Udaan Class 10 Foundation', category: 'Class 9–10', mode: 'Live', badge: 'FREE',
      price: 0, mrp: 2499, teacherId: 't1', start: 'Available Now', duration: '10 Months',
      rating: 4.8, students: 130400, color: 'from-amber-500 to-orange-600',
      desc: 'Strong foundation in Science & Mathematics for Class 10 Boards, NTSE, and Olympiads — completely free.',
      features: ['100% Free Access', 'Concept Building Lectures', 'Board PYQ Discussions', 'Weekly Practice Quizzes'],
      lessons: [
        { id: 'l11', title: "Electricity & Ohm's Law", subject: 'Physics', duration: '35:20', slide: "Ohm's Law & Circuits", sub: "V = I × R · P = V × I" },
        { id: 'l12', title: "Quadratic Formula Basics", subject: 'Maths', duration: '32:10', slide: "Sridharacharya Formula", sub: "x = (−b ± √(b² − 4ac)) / 2a" }
      ]
    },
    {
      id: 'c6', title: 'Sankalp UPSC GS Prelims', category: 'UPSC', mode: 'Live', badge: 'NEW',
      price: 6999, mrp: 12000, teacherId: 't5', start: '1 Feb 2027', duration: '12 Months',
      rating: 4.9, students: 28100, color: 'from-slate-700 to-indigo-900',
      desc: 'Comprehensive General Studies Prelims + CSAT preparation with daily current affairs and answer writing.',
      features: ['Daily Current Affairs', 'Polity, History, Economy & Geo', 'CSAT Practice Workshops', 'Monthly Magazine PDF'],
      lessons: [
        { id: 'l13', title: "Indian Constitution: Fundamental Rights", subject: 'Polity', duration: '52:00', slide: "Articles 12–35 Overview", sub: "Equality · Freedom · Constitutional Remedies" }
      ]
    },
    {
      id: 'c7', title: 'GATE CS & DA Master', category: 'GATE', mode: 'Recorded', badge: 'BESTSELLER',
      price: 5499, mrp: 9999, teacherId: 't6', start: 'Available Now', duration: '12 Months',
      rating: 4.8, students: 19400, color: 'from-violet-600 to-purple-800',
      desc: 'Structured preparation for GATE Computer Science & Data Science with 1000+ solved PYQs and mock tests.',
      features: ['Algorithms, OS, DBMS, CN & ML', '1000+ Solved PYQs', 'Subject-wise Test Series', 'Doubt Support Forum'],
      lessons: [
        { id: 'l14', title: "Dynamic Programming Patterns", subject: 'CS', duration: '58:00', slide: "Optimal Substructure", sub: "Memoization vs Tabulation" }
      ]
    }
  ],
  students: [
    { id: 's1', name: 'Aarav Mehta', email: 'aarav@demo.in', phone: '9876543210', password: 'password123', goal: 'IIT JEE', enrolled: ['c1', 'c5'], joined: '2026-10-12' },
    { id: 's2', name: 'Priya Mondal', email: 'priya@demo.in', phone: '9123456780', password: 'password123', goal: 'NEET', enrolled: ['c2', 'c5'], joined: '2026-11-03' },
    { id: 's3', name: 'Rohan Das', email: 'rohan@demo.in', phone: '9988776655', password: 'password123', goal: 'Class 11–12', enrolled: ['c4'], joined: '2026-11-19' }
  ],
  assignments: [
    { id: 'a1', title: 'DPP 01: Gauss’s Law Numericals', courseId: 'c1', subject: 'Physics', due: '28 Dec 2026', points: 20 },
    { id: 'a2', title: 'NCERT Line-by-Line: DNA Replication', courseId: 'c2', subject: 'Biology', due: '30 Dec 2026', points: 25 },
    { id: 'a3', title: 'Board Practice: Ray Optics Derivations', courseId: 'c4', subject: 'Physics', due: '02 Jan 2027', points: 30 },
    { id: 'a4', title: 'Ohm’s Law Circuit Worksheet', courseId: 'c5', subject: 'Physics', due: '05 Jan 2027', points: 15 }
  ],
  quizBank: [
    { id: 'q1', subject: 'Physics', q: 'What is the SI unit of electric flux?', opts: ['N·m²/C', 'N/C', 'V/m', 'J/C'], ans: 0, exp: 'Electric flux Φ = E·A, where E is N/C and A is m², giving N·m²/C.' },
    { id: 'q2', subject: 'Physics', q: 'If distance between two charges doubles, Coulomb force becomes:', opts: ['Double', 'Half', 'One-fourth', 'Four times'], ans: 2, exp: 'By Coulomb’s Law, F ∝ 1/r². Doubling r makes F become 1/4.' },
    { id: 'q3', subject: 'Chemistry', q: 'Which molecule has tetrahedral geometry?', opts: ['CO₂', 'BF₃', 'CH₄', 'NH₃'], ans: 2, exp: 'CH₄ is sp³ hybridized with 4 bond pairs and 0 lone pairs.' },
    { id: 'q4', subject: 'Chemistry', q: 'pH of a neutral aqueous solution at 25°C is:', opts: ['0', '5', '7', '14'], ans: 2, exp: 'At 25°C, [H⁺] = 10⁻⁷ M, so pH = 7.' },
    { id: 'q5', subject: 'Maths', q: 'What is d/dx [sin(x)]?', opts: ['−cos(x)', 'cos(x)', 'tan(x)', '−sin(x)'], ans: 1, exp: 'The derivative of sin(x) is cos(x).' },
    { id: 'q6', subject: 'Maths', q: 'If A is 2×2 with det(A) = 5, then det(2A) =', opts: ['5', '10', '20', '25'], ans: 2, exp: 'det(kA) = kⁿ det(A) = 2² × 5 = 20.' },
    { id: 'q7', subject: 'Biology', q: 'Powerhouse of the cell is:', opts: ['Ribosome', 'Golgi Body', 'Mitochondria', 'Lysosome'], ans: 2, exp: 'Mitochondria synthesize ATP via cellular respiration.' },
    { id: 'q8', subject: 'Biology', q: 'Which enzyme joins Okazaki fragments?', opts: ['Helicase', 'DNA Ligase', 'Amylase', 'Pepsin'], ans: 1, exp: 'DNA Ligase seals gaps on the lagging strand.' }
  ],
  plans: [
    { id: 'free', name: 'Starter Free', price: 0, period: '/forever', desc: 'Try live classes, DPPs & mock tests.', features: ['Access to Free Batches', 'Weekly Free Mock Test', 'Sample PDF Notes', 'Basic Doubt Helper'], badge: '', color: 'border-slate-200 dark:border-slate-800' },
    { id: 'pro', name: 'Infinity Pro Pass', price: 4999, period: '/year', desc: 'Unlock every JEE/NEET/Board batch + test series.', features: ['All Live + Recorded Batches', 'All-India Test Series', 'Unlimited 24×7 Doubt Engine', '1-on-1 Mentorship Calls', 'Downloadable PDF Notes'], badge: 'MOST POPULAR', color: 'border-indigo-500 ring-2 ring-indigo-500/30' },
    { id: 'offline', name: 'Vidyapeeth Hybrid', price: 14999, period: '/year', desc: 'Online Infinity Pass + Offline Center Access.', features: ['Everything in Infinity Pro', 'Offline Classroom Access', 'Printed Study Modules', 'Personal Academic Coach'], badge: 'BEST VALUE', color: 'border-violet-500' }
  ]
};
