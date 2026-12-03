/**
 * All site copy and data arrays live here. Components never hardcode copy.
 */

export const site = {
  name: "Tuitx",
  url: "https://tuitx.com",
  title: "Tuitx — AI-powered quizzes & reports for Indian schools",
  description:
    "Create AI-powered quizzes in 10 seconds, run live classroom battles, and get deep per-student reports — built for Indian K-12 schools and coaching institutes.",
  email: "support@tuitx.com",
  salesEmail: "support@tuitx.com",
  phone: "+91 12345 67890",
  phoneHref: "tel:+911234567890",
  address: "Nashik, Maharashtra, India",
  tagline:
    "India's smartest AI-powered quiz & assessment platform for schools, coaching institutes and students. Trusted by 500+ institutions across India.",
  copyright: "© 2026 Tuitx. All rights reserved.",
};

export const salesMailto = `mailto:${site.salesEmail}?subject=${encodeURIComponent("Talk to sales — Tuitx")}`;

export const nav = {
  links: [
    { label: "Features", href: "/#features" },
    { label: "Reports", href: "/#reports" },
    { label: "AI", href: "/#ai" },
    { label: "Pricing", href: "/#pricing" },
    { label: "About", href: "/about" },
  ],
  languages: [
    { code: "EN", flag: "GB", label: "English" },
    { code: "HI", flag: "IN", label: "हिन्दी (Hindi)" },
    { code: "MR", flag: "IN", label: "मराठी (Marathi)" },
  ],
  login: { label: "Login", href: "/login" },
  cta: { label: "Get Started Free", href: "/signup" },
};

export const hero = {
  badge: "✦ Trusted by 500+ Schools & Coaching Institutes across India",
  titleLead: "The Smartest Way to",
  titleAccent: "Test & Teach",
  subline:
    "Create AI-powered quizzes in 10 seconds, run live classroom battles, and get deep per-student reports — built for Indian K-12 schools and coaching institutes.",
  primary: { label: "Start Free Trial →", href: "/#pricing" },
  secondary: { label: "▶ Watch Demo" },
  ticks: ["No credit card required", "Free 14-day trial", "Setup in 5 minutes"],
  /** Floating glass chips around the hero visual. */
  chips: [
    { icon: "✦", label: "Quiz ready in 8.4s" },
    { icon: "🌐", label: "हिन्दी · मराठी · தமிழ் +6" },
    { icon: "🏆", label: "+40 XP · 9-day streak" },
  ],
  demo: {
    title: "Tuitx product demo",
    caption: "See a full quiz created, played live and reported in under 3 minutes.",
    duration: "2:48",
  },
  quiz: {
    code: "ABC123",
    timerStart: 18,
    questionIndex: 4,
    questionTotal: 10,
    subject: "Science",
    points: 4,
    question: "Which gas is produced during photosynthesis?",
    options: [
      { key: "A", label: "Carbon Dioxide" },
      { key: "B", label: "Oxygen" },
      { key: "C", label: "Nitrogen" },
      { key: "D", label: "Hydrogen" },
    ],
    defaultSelected: "B",
    leaderboard: [
      { name: "Priya S.", score: 380 },
      { name: "Rahul M.", score: 340 },
      { name: "Sneha P.", score: 310 },
    ],
    livePill: "127 students live",
    badgeToast: "🏅 Sneha just earned a badge!",
  },
};

export const ticker = [
  "⚡ 127 live quiz sessions running now",
  "🧠 3,482 AI questions generated today",
  "🎯 1.2L answers graded this week",
  "🏆 9,120 badges earned this month",
  "🏫 500+ institutes onboarded",
  "🌐 Quizzes in 9 Indian languages",
];

export const stats = [
  { value: 500, prefix: "", suffix: "+", label: "Schools & Institutes" },
  { value: 50, prefix: "", suffix: "K+", label: "Active Students" },
  { value: 2, prefix: "", suffix: "L+", label: "Quizzes Created" },
  { value: 28, prefix: "+", suffix: "%", label: "Score Improvement" },
];

export const howItWorks = {
  eyebrow: "SIMPLE PROCESS",
  title: "Up and running in minutes",
  steps: [
    {
      num: "01",
      title: "Set up in 5 minutes",
      body: "Sign up, create your institute, add classes, subjects, teachers and students.",
      icon: "school",
      tone: "brand",
    },
    {
      num: "02",
      title: "Create with AI",
      body: "Type a topic or upload a PDF. AI generates a complete quiz instantly.",
      icon: "sparkles",
      tone: "violet",
    },
    {
      num: "03",
      title: "Students attempt",
      body: "Share a link or go live. Students join on any device.",
      icon: "radio",
      tone: "green",
    },
    {
      num: "04",
      title: "Get actionable reports",
      body: "Instant reports. AI identifies weak areas. PDF for parents.",
      icon: "chart",
      tone: "gold",
    },
  ],
};

export const features = {
  eyebrow: "PLATFORM FEATURES",
  title: "Everything your institute needs",
  sub: "One platform for teachers, students, parents and admins — built specifically for Indian education.",
  link: { label: "View all features →", href: "/features" },
  items: [
    {
      id: "ai-quiz-generator",
      title: "AI Quiz Generator",
      tag: "AI Powered",
      body: "Generate complete quizzes from any topic in 10 seconds using GPT-4. Upload PDFs, Word docs or slides; AI extracts questions automatically.",
      icon: "sparkles",
      tone: "violet",
      category: "AI",
      details: [
        "Choose class, subject, difficulty and number of questions",
        "Answers and explanations generated with every question",
        "Edit, reorder or regenerate any question before publishing",
      ],
    },
    {
      id: "live-quiz-sessions",
      title: "Live Quiz Sessions",
      tag: "Real-time",
      body: "Run classroom quiz battles. Students join with a 6-character code or QR. Live leaderboard updates after every answer.",
      icon: "radio",
      tone: "green",
      category: "Engagement",
      details: [
        "Project the question screen on any classroom display",
        "Per-question timers and speed-based scoring",
        "Instant results the moment the session ends",
      ],
    },
    {
      id: "deep-reports",
      title: "Deep Reports",
      tag: "Our USP ★",
      body: "Per-student, per-subject, per-topic performance. AI-generated narrative insights. PDF report cards for parents.",
      icon: "chart",
      tone: "brand",
      category: "Platform",
      details: [
        "Score trends across every test and term",
        "Topic-level drilldown to find the exact weak concept",
        "One-click PDF report cards and WhatsApp sharing",
      ],
    },
    {
      id: "gamification",
      title: "Gamification",
      tag: "Engagement",
      body: "XP points, 10+ badges, Bronze→Platinum levels, streaks and leaderboards.",
      icon: "trophy",
      tone: "gold",
      category: "Engagement",
      details: [
        "XP for every attempt, bonus XP for streaks",
        "Class, school and subject leaderboards",
        "Bronze, Silver, Gold and Platinum levels",
      ],
    },
    {
      id: "indian-languages",
      title: "9 Indian Languages",
      tag: "Multilingual",
      body: "Hindi, Marathi, Tamil, Telugu, Kannada, Gujarati, Bengali, Punjabi + English.",
      icon: "languages",
      tone: "pink",
      category: "Platform",
      details: [
        "Generate quizzes directly in the language you teach in",
        "Students switch the interface language any time",
        "Reports and AI narratives in English or Hindi",
      ],
    },
    {
      id: "exam-security",
      title: "Exam Security",
      tag: "Secure",
      body: "Password protection, randomised questions, anti-cheat, tab-switch detection, attempt limits.",
      icon: "shield",
      tone: "slate",
      category: "Security",
      details: [
        "Shuffle questions and options for every student",
        "Tab-switch and focus-loss events flagged for review",
        "Scheduled windows, passwords and attempt limits",
      ],
    },
    {
      id: "multi-role-platform",
      title: "Multi-Role Platform",
      tag: "Enterprise",
      body: "Dedicated dashboards for School Admin, Teacher, Student and Parent.",
      icon: "users",
      tone: "blue",
      category: "Platform",
      details: [
        "Admins manage classes, teachers and subscriptions",
        "Teachers create, assign and review assessments",
        "Parents follow their child's progress in one place",
      ],
    },
    {
      id: "ai-report-narrator",
      title: "AI Report Narrator",
      tag: "AI Powered",
      body: "AI writes a personalised performance summary for every student after each assessment.",
      icon: "bot",
      tone: "violet",
      category: "AI",
      details: [
        "Explains strengths, weak topics and next steps",
        "Written in a warm, parent-friendly tone",
        "Available in English and Hindi",
      ],
    },
    {
      id: "question-bank",
      title: "Question Bank",
      tag: "Library",
      body: "16 question types. Shared bank per subject. MCQ, Match, Pin, Coding, Audio.",
      icon: "library",
      tone: "orange",
      category: "Platform",
      details: [
        "Reuse questions across classes and academic years",
        "Tag by chapter, difficulty and learning outcome",
        "Build ready-made quiz bundles from the shared bank",
      ],
    },
  ],
};

export const featureFilters = ["All", "AI", "Engagement", "Security", "Platform"];

export const reports = {
  badge: "📊 Our #1 Differentiator",
  title: "Reports that actually improve students",
  sub: "Most platforms show raw scores. Tuitx shows why a student scored that way, what they need to focus on, and how they've improved. AI writes personalised narratives per student — in English or Hindi.",
  bullets: [
    { title: "Score Trend Analysis", body: "Track every student's progress across tests, terms and years.", icon: "trending", tone: "brand" },
    { title: "Subject & Topic Drilldown", body: "Pinpoint the exact chapter and concept behind every lost mark.", icon: "layers", tone: "violet" },
    { title: "Class Comparison Charts", body: "See how each student performs against the class average.", icon: "scale", tone: "blue" },
    { title: "AI Narrative Insights", body: "Plain-language summaries that explain the why behind each score.", icon: "bot", tone: "pink" },
    { title: "PDF Report Cards", body: "Parent-ready report cards generated in one click.", icon: "file", tone: "green" },
    { title: "Weak Area Alerts", body: "Get notified the moment a student starts slipping in a topic.", icon: "bell", tone: "orange" },
  ],
  cta: { label: "See Report Samples →", href: "/reports" },
  card: {
    name: "Priya Sharma",
    meta: "Class 10-A · My School · June 2026",
    initials: "PS",
    score: 78,
    delta: "↑ +12% this month",
    subjects: [
      { label: "Science", value: 82 },
      { label: "Maths", value: 74 },
      { label: "English", value: 88 },
      { label: "History", value: 61 },
    ],
    insight:
      "Priya has improved significantly in Science. Her Algebra performance remains below class average — specifically quadratic equations. Recommend 2 focused practice quizzes this week before the unit test.",
    shareText:
      "Priya Sharma's Tuitx report card (Class 10-A, June 2026): Overall 78% (↑ +12% this month). Science 82, Maths 74, English 88, History 61.",
  },
};

export const ai = {
  badge: "✦ Powered by GPT-4",
  title: "AI that works for teachers, not the other way around",
  sub: "From quiz creation to performance analysis — AI handles the repetitive work so teachers can focus on teaching.",
  cards: [
    { title: "Topic → Quiz in 10 sec", body: "Type any topic, pick class and difficulty, and get a ready-to-run quiz instantly.", icon: "wand", tone: "violet" },
    { title: "Document → Quiz", body: "Upload a PDF, Word file or slides and AI extracts accurate questions with answers.", icon: "upload", tone: "blue" },
    { title: "AI Report Narrator", body: "Personalised performance summaries for every student, in English or Hindi.", icon: "bot", tone: "pink" },
    { title: "Adaptive Difficulty", body: "Questions adjust to each student's level so every attempt stretches them.", icon: "gauge", tone: "orange" },
    { title: "Auto-Grading", body: "Answers graded instantly, with explanations students can learn from.", icon: "check", tone: "green" },
    { title: "Predictive Analytics", body: "Spot students at risk of falling behind before the unit test, not after.", icon: "target", tone: "brand" },
  ],
  cta: { label: "Explore AI Features →", href: "/features?filter=AI" },
};

export const pricing = {
  eyebrow: "PRICING",
  title: "Simple, transparent pricing",
  sub: "Annual plans for schools and coaching institutes. No hidden fees. Cancel anytime.",
  popularLabel: "Most Popular",
  link: { label: "See detailed comparison →", href: "/pricing" },
  plans: [
    {
      id: "free",
      name: "FREE",
      annual: 0,
      forever: true,
      features: ["30 students", "MCQ & True/False", "5 quizzes/month", "Basic reports", "Email support"],
      cta: { label: "Get Started Free", href: "/signup?plan=free" },
    },
    {
      id: "plus",
      name: "PLUS",
      annual: 9999,
      popular: true,
      features: [
        "300 students",
        "11 question types",
        "Unlimited quizzes",
        "AI quiz generator",
        "Live quiz sessions",
        "Advanced analytics",
        "Priority support",
      ],
      cta: { label: "Start Free Trial", href: "/signup?plan=plus" },
    },
    {
      id: "pro",
      name: "PRO",
      annual: 29999,
      features: [
        "1,000 students",
        "All 16 question types",
        "AI report narratives",
        "Document-to-quiz",
        "Gamification",
        "Parent portal",
        "Dedicated support",
      ],
      cta: { label: "Start Free Trial", href: "/signup?plan=pro" },
    },
    {
      id: "enterprise",
      name: "ENTERPRISE",
      annual: 74999,
      features: [
        "Unlimited students",
        "Everything in Pro",
        "Custom branding",
        "API access",
        "On-site training",
        "SLA guarantee",
      ],
      cta: { label: "Contact Sales", href: salesMailto },
    },
  ],
};

/** Comparison matrix for /pricing. true = included, false = not included, string = value. */
export const comparison = [
  {
    group: "Usage",
    rows: [
      { label: "Students", values: ["30", "300", "1,000", "Unlimited"] },
      { label: "Quizzes per month", values: ["5", "Unlimited", "Unlimited", "Unlimited"] },
      { label: "Question types", values: ["2", "11", "16", "16"] },
      { label: "Quizzes in 9 Indian languages", values: [true, true, true, true] },
    ],
  },
  {
    group: "Assessments",
    rows: [
      { label: "MCQ & True/False", values: [true, true, true, true] },
      { label: "AI quiz generator", values: [false, true, true, true] },
      { label: "Document-to-quiz", values: [false, false, true, true] },
      { label: "Live quiz sessions", values: [false, true, true, true] },
      { label: "Exam security & anti-cheat", values: ["Basic", true, true, true] },
    ],
  },
  {
    group: "Reports & AI",
    rows: [
      { label: "Basic reports", values: [true, true, true, true] },
      { label: "Advanced analytics", values: [false, true, true, true] },
      { label: "AI report narratives", values: [false, false, true, true] },
      { label: "Parent portal", values: [false, false, true, true] },
    ],
  },
  {
    group: "Engagement",
    rows: [
      { label: "Gamification (XP, badges, levels)", values: [false, false, true, true] },
      { label: "Leaderboards", values: [false, true, true, true] },
    ],
  },
  {
    group: "Institute",
    rows: [
      { label: "Custom branding", values: [false, false, false, true] },
      { label: "API access", values: [false, false, false, true] },
      { label: "On-site training", values: [false, false, false, true] },
      { label: "SLA guarantee", values: [false, false, false, true] },
      { label: "Support", values: ["Email", "Priority", "Dedicated", "Dedicated + SLA"] },
    ],
  },
];

export const faqs = [
  {
    q: "Is the Free plan really free forever?",
    a: "Yes. The Free plan supports up to 30 students and 5 quizzes a month with no time limit and no credit card. Upgrade only when you need more.",
  },
  {
    q: "How does the 14-day free trial work?",
    a: "Start a trial of Plus or Pro and get full access for 14 days. No credit card is required. At the end of the trial you can pick a plan or continue on Free.",
  },
  {
    q: "What is the difference between monthly and annual billing?",
    a: "Annual billing is the best value. Monthly billing costs one-tenth of the annual price each month, so paying annually saves you the equivalent of two months.",
  },
  {
    q: "Can we change plans later?",
    a: "Yes. Upgrade at any time and your students, quizzes and reports carry over instantly. Downgrades take effect at the end of the current billing period.",
  },
  {
    q: "Is our students' data safe?",
    a: "Student data is encrypted in transit and at rest, access is controlled by role, and we never sell or share data with advertisers.",
  },
  {
    q: "Do you offer pricing for multiple branches?",
    a: "Yes. Enterprise plans cover multiple branches under one account with custom branding and on-site training. Contact sales for a quote.",
  },
];

export const testimonials = {
  eyebrow: "TESTIMONIALS",
  title: "Loved by educators across India",
  items: [
    {
      name: "Priya Sharma",
      role: "Principal, Sunrise Academy Nashik",
      quote:
        "Tuitx transformed our assessments. Live quiz sessions have student engagement at all-time high. AI reports save teachers 2 hours per week.",
      tone: "brand",
    },
    {
      name: "Rahul Mehta",
      role: "Maths Teacher, DPS Nashik",
      quote:
        "I create a full chapter test in under 2 minutes with AI. The question variety is excellent — far better than manual creation.",
      tone: "violet",
    },
    {
      name: "Sneha Patil",
      role: "Class 10 Student",
      quote: "Badges and XP make studying fun. I check my rank every day. My marks improved almost 30% in 3 months.",
      tone: "pink",
    },
    {
      name: "Amit Deshmukh",
      role: "Director, Excel Coaching Institute",
      quote:
        "Report system is unmatched. Parents love detailed PDF report cards. We have increased enrolment by 40% citing Tuitx.",
      tone: "green",
    },
  ],
};

export const finalCta = {
  title: "Start your free 14-day trial",
  sub: "No credit card required. Full access to all Pro features.",
  primary: { label: "Get started free →", href: "/signup" },
  secondary: { label: "Talk to sales", href: salesMailto },
  note: "Joining 500+ schools and coaching institutes across India",
};

export const footer = {
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/features" },
        { label: "AI Quiz Generator", href: "/features#ai-quiz-generator" },
        { label: "Reports & Analytics", href: "/reports" },
        { label: "Live Quiz", href: "/features#live-quiz-sessions" },
        { label: "Pricing", href: "/pricing" },
        { label: "Quiz Bundles", href: "/features#question-bank" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "For Schools", href: "/about#for-schools" },
        { label: "For Coaching Institutes", href: "/about#for-coaching-institutes" },
        { label: "For Teachers", href: "/about#for-teachers" },
        { label: "For Students", href: "/about#for-students" },
        { label: "For Parents", href: "/about#for-parents" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Blog", href: "/about#blog" },
        { label: "Careers", href: "/about#careers" },
        { label: "Press Kit", href: "/about#press-kit" },
        { label: "Contact Us", href: "/about#contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/legal#privacy" },
        { label: "Terms & Conditions", href: "/legal#terms" },
        { label: "Refund Policy", href: "/legal#refund" },
        { label: "Cookie Policy", href: "/legal#cookies" },
      ],
    },
  ],
};

export const featuresPage = {
  eyebrow: "ALL FEATURES",
  title: "Built for every classroom in India",
  sub: "Filter by what matters to you. Every feature works together — from the first quiz to the final report card.",
};

export const reportsPage = {
  eyebrow: "REPORT SAMPLES",
  title: "Insight at every level",
  sub: "Switch between a student, a class and a whole school to see how Tuitx turns answers into action.",
  tabs: [
    {
      id: "student",
      label: "Student",
      heading: "Priya Sharma · Class 10-A",
      meta: "Unit tests · June 2026",
      headline: { value: "78%", label: "Overall score", delta: "↑ +12% this month" },
      bars: [
        { label: "Science", value: 82 },
        { label: "Maths", value: 74 },
        { label: "English", value: 88 },
        { label: "History", value: 61 },
      ],
      kpis: [
        { label: "Quizzes attempted", value: "14" },
        { label: "Current streak", value: "9 days" },
        { label: "Class rank", value: "#4 of 42" },
      ],
      insight:
        "Priya has improved significantly in Science. Her Algebra performance remains below class average — specifically quadratic equations. Recommend 2 focused practice quizzes this week before the unit test.",
    },
    {
      id: "class",
      label: "Class",
      heading: "Class 10-A · 42 students",
      meta: "Term 1 · Mathematics",
      headline: { value: "71%", label: "Class average", delta: "↑ +6% vs last term" },
      bars: [
        { label: "Algebra", value: 58 },
        { label: "Geometry", value: 76 },
        { label: "Statistics", value: 81 },
        { label: "Trigonometry", value: 67 },
      ],
      kpis: [
        { label: "Participation", value: "96%" },
        { label: "Students at risk", value: "5" },
        { label: "Top performer", value: "Rahul M." },
      ],
      insight:
        "Class 10-A is strongest in Statistics. Algebra is the weakest unit, with 11 students below 50% on quadratic equations. A 15-minute live quiz revision before the unit test is recommended.",
    },
    {
      id: "school",
      label: "School",
      heading: "Sunrise Academy · Grades 6–10",
      meta: "Academic year 2026–27",
      headline: { value: "74%", label: "School average", delta: "↑ +9% year on year" },
      bars: [
        { label: "Grade 6", value: 79 },
        { label: "Grade 7", value: 72 },
        { label: "Grade 8", value: 69 },
        { label: "Grade 9", value: 73 },
        { label: "Grade 10", value: 77 },
      ],
      kpis: [
        { label: "Assessments run", value: "1,240" },
        { label: "Teacher hours saved", value: "380+" },
        { label: "Parent report cards", value: "6,900" },
      ],
      insight:
        "Grade 8 shows the largest dip, driven by Science and Algebra. Teachers who ran weekly live quizzes saw 14% higher averages. Consider scheduling a weekly live quiz for every Grade 8 section.",
    },
  ],
};

export const about = {
  eyebrow: "ABOUT TUITX",
  title: "Making every assessment count",
  mission:
    "Our mission is to give every teacher in India the insight of a personal tutor. Tuitx turns everyday quizzes into clear, actionable understanding of each student — so teachers spend less time on paperwork and more time teaching.",
  values: [
    { title: "Built for Bharat", body: "Designed around Indian boards, classrooms and languages from day one.", icon: "heart", tone: "pink" },
    { title: "Teachers first", body: "Every feature must save a teacher time or it does not ship.", icon: "lightbulb", tone: "gold" },
    { title: "Insight over scores", body: "A number is a start. We explain the why and the what next.", icon: "target", tone: "brand" },
  ],
  teamTitle: "The team behind Tuitx",
  team: [
    { name: "Aarav Kulkarni", role: "Co-founder & CEO" },
    { name: "Meera Joshi", role: "Co-founder & Head of Product" },
    { name: "Vikram Rao", role: "Head of Engineering" },
    { name: "Ananya Iyer", role: "Lead Designer" },
    { name: "Rohan Desai", role: "AI & Data Lead" },
    { name: "Kavya Nair", role: "Customer Success" },
  ],
  solutionsTitle: "Who Tuitx is for",
  solutions: [
    { id: "for-schools", title: "For Schools", body: "Run every assessment, from weekly quizzes to term exams, with school-wide reports for leadership.", icon: "school", tone: "brand" },
    { id: "for-coaching-institutes", title: "For Coaching Institutes", body: "Daily practice tests, live battles and batch-wise rank lists that keep students coming back.", icon: "building", tone: "violet" },
    { id: "for-teachers", title: "For Teachers", body: "Create a chapter test in two minutes and get the analysis written for you.", icon: "teacher", tone: "green" },
    { id: "for-students", title: "For Students", body: "Fun, game-like practice with XP, badges and a clear view of what to study next.", icon: "student", tone: "gold" },
    { id: "for-parents", title: "For Parents", body: "Simple report cards and progress updates, shareable on WhatsApp.", icon: "parent", tone: "pink" },
  ],
  companyTitle: "Company",
  company: [
    { id: "blog", title: "Blog", body: "Teaching tips, product updates and assessment research from the Tuitx team, shared by email.", action: { label: "Subscribe by email", href: `mailto:${site.email}?subject=${encodeURIComponent("Subscribe to the Tuitx blog")}` }, icon: "pen" },
    { id: "careers", title: "Careers", body: "We are hiring engineers, designers and education specialists in Nashik and remote across India.", action: { label: "Send your profile", href: `mailto:${site.email}?subject=${encodeURIComponent("Careers at Tuitx")}` }, icon: "briefcase" },
    { id: "press-kit", title: "Press Kit", body: "Logos, product screenshots and company facts for journalists and partners.", action: { label: "Request the press kit", href: `mailto:${site.email}?subject=${encodeURIComponent("Tuitx press kit request")}` }, icon: "newspaper" },
    { id: "contact", title: "Contact Us", body: `Email ${site.email} or call ${site.phone}. Our office is in ${site.address}.`, action: { label: "Email us", href: `mailto:${site.email}` }, icon: "mail" },
  ],
};

export const legal = {
  title: "Legal",
  updated: "Last updated: 1 December 2026",
  sections: [
    {
      id: "privacy",
      title: "Privacy Policy",
      paragraphs: [
        "Tuitx collects only the information needed to run assessments: account details for admins and teachers, and student names, classes and responses entered by the institute.",
        "Data is encrypted in transit and at rest, is used only to provide the service, and is never sold or shared with advertisers. Institutes can export or delete their data at any time by writing to support@tuitx.com.",
      ],
    },
    {
      id: "terms",
      title: "Terms & Conditions",
      paragraphs: [
        "By using Tuitx you agree to use the platform for lawful educational purposes and to keep account credentials secure. Institutes are responsible for the content of quizzes they publish.",
        "Subscriptions renew at the end of each billing period unless cancelled. We may update these terms and will notify account owners by email before changes take effect.",
      ],
    },
    {
      id: "refund",
      title: "Refund Policy",
      paragraphs: [
        "Every paid plan starts with a 14-day free trial so you can evaluate Tuitx before paying.",
        "If you cancel within 7 days of your first payment, we will refund the full amount. After that, cancellation stops the next renewal and you keep access until the end of the paid period.",
      ],
    },
    {
      id: "cookies",
      title: "Cookie Policy",
      paragraphs: [
        "We use essential cookies to keep you signed in and remember preferences such as theme and language.",
        "We do not use third-party advertising cookies. You can clear cookies in your browser at any time; some features may require you to sign in again.",
      ],
    },
  ],
};

export const auth = {
  login: {
    title: "Welcome back",
    sub: "Log in to your Tuitx account",
    submit: "Log in",
    switchText: "New to Tuitx?",
    switchLabel: "Create an account",
    switchHref: "/signup",
  },
  signup: {
    title: "Create your account",
    sub: "Start your free 14-day trial. No credit card required.",
    submit: "Create account",
    switchText: "Already have an account?",
    switchLabel: "Log in",
    switchHref: "/login",
  },
  google: "Continue with Google",
  divider: "or",
  remember: "Remember me",
};

export const notFound = {
  code: "404",
  title: "This page skipped class",
  body: "The page you are looking for doesn't exist or has moved.",
  cta: { label: "Back to home", href: "/" },
};
