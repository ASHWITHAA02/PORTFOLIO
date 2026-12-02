export interface SkillItem {
  id: string;
  name: string;
  categoryId: string;
  usage: string;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'violet' | 'cyan' | 'lavender';
  featured?: boolean;
  skills: SkillItem[];
}

export interface AIToolCard {
  id: string;
  name: string;
  role: string;
  usage: string;
  brandKey: 'chatgpt' | 'claude' | 'gemini' | 'antigravity' | 'productivity';
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  contributions: string[];
  technologies: string[];
  accent: 'cyan' | 'violet' | 'emerald';
  visualType: 'titanic' | 'eduverse' | 'medicare';
  highlights: { label: string; value: string }[];
  workflowSteps: string[];
}

export interface InternshipItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  mode: string;
  bullets: string[];
  techTags: string[];
  domain: 'cloud' | 'data' | 'ai';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  accent: 'cyan' | 'violet' | 'lavender';
}

export const PROFILE = {
  firstName: 'ASHWITHAA',
  lastName: 'SATHISH KUMAR',
  fullName: 'Ashwithaa Sathish Kumar',
  headline: 'Turning Ideas Into Intelligent Digital Experiences.',
  supportingLine:
    'Computer Science Engineering Student | AI Enthusiast | Data Analytics Explorer | AI-Assisted Application Developer',
  heroIntro:
    "I'm passionate about exploring the intersection of Artificial Intelligence, Data, and Technology. I enjoy transforming ideas into practical digital experiences by combining analytical thinking, modern development tools, and AI-powered workflows.",
  availabilityBadge: 'Open to Internship & Full-Time Opportunities',
  photoPath: '/images/ashwithaa-profile.jpg',
  resumePath: '/Ashwithaa_Sathish_Kumar_Resume.pdf',
  resumeDownloadName: 'Ashwithaa_Sathish_Kumar_Resume.pdf',
  email: 'ashwithaa.0210@gmail.com',
  phone: '+91 9952230456',
  phoneHref: 'tel:+919952230456',
  location: 'Coimbatore, Tamil Nadu, India',
  linkedin: 'https://linkedin.com/in/ashwithaasathishkumar',
  github: 'https://github.com/ASHWITHAA02',
};

export const ABOUT_CONTENT = {
  heading: 'Beyond Code. Beyond Data.',
  paragraphs: [
    "I'm Ashwithaa Sathish Kumar, a final-year Computer Science and Engineering student at SNS College of Technology, Coimbatore, graduating in 2027.",
    'With a strong academic foundation and hands-on exposure through internships and independent projects, I enjoy exploring how technology can solve practical problems.',
    'My interests span Artificial Intelligence, Data Analytics, Python programming, and AI-assisted application development.',
    'I also enjoy using modern AI tools to accelerate development workflows, experiment with ideas, build web applications, and transform concepts into working digital products.',
    'I believe in continuous learning, experimentation, and using technology creatively.',
  ],
  stats: [
    { id: 'cgpa', numericValue: 8.95, decimals: 2, suffix: '/10', label: 'Academic CGPA', detail: 'Consistent performance in B.E. CSE' },
    { id: 'internships', numericValue: 5, decimals: 0, suffix: '', label: 'Internship Experiences', detail: 'Cloud, Data Science & AI domains' },
    { id: 'projects', numericValue: 3, decimals: 0, suffix: '', label: 'Resume-Featured Projects', detail: 'Analytics, EdTech & Healthcare concepts' },
    { id: 'grad', numericValue: 2027, decimals: 0, suffix: '', label: 'Graduation Year', detail: 'SNS College of Technology' },
  ],
};

export const EDUCATION_INFO = {
  degree: 'B.E. Computer Science and Engineering',
  institution: 'SNS College of Technology, Coimbatore',
  graduation: '2027',
  cgpa: '8.95/10',
  focusAreas: ['Data Structures & Algorithms', 'Database Management & SQL', 'Data Analytics Foundations', 'AI & Machine Learning Basics'],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-powered-dev',
    title: 'AI-Powered Development',
    subtitle: 'Using AI tools as a practical partner to build, debug, and prototype faster',
    accent: 'violet',
    featured: true,
    skills: [
      {
        id: 'ai-web-dev',
        name: 'AI-Assisted Web Application Development',
        categoryId: 'ai-powered-dev',
        usage: 'Building responsive frontend interfaces and interactive web applications by pairing human design direction with AI-assisted implementation.',
      },
      {
        id: 'ai-workflows',
        name: 'AI-Powered Coding Workflows',
        categoryId: 'ai-powered-dev',
        usage: 'Structuring tasks, scaffolding clean components, and iterating rapidly from concept to working code.',
      },
      {
        id: 'prompt-refinement',
        name: 'Prompt Engineering & Refinement',
        categoryId: 'ai-powered-dev',
        usage: 'Writing clear, structured prompts and refining constraints to get accurate code, analytical logic, and UI layouts.',
      },
      {
        id: 'ai-debugging',
        name: 'AI-Assisted Debugging',
        categoryId: 'ai-powered-dev',
        usage: 'Diagnosing syntax, layout, and logic errors quickly by analyzing tracebacks and validating edge cases.',
      },
      {
        id: 'app-prototyping',
        name: 'Application Prototyping',
        categoryId: 'ai-powered-dev',
        usage: 'Converting raw product concepts into clickable, functional digital prototypes for experimentation and learning.',
      },
      {
        id: 'ai-research',
        name: 'AI-Powered Research & Productivity',
        categoryId: 'ai-powered-dev',
        usage: 'Synthesizing technical documentation, exploring unfamiliar libraries, and accelerating daily study and build cycles.',
      },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for analytical scripting and structured data querying',
    accent: 'cyan',
    skills: [
      {
        id: 'python',
        name: 'Python',
        categoryId: 'programming',
        usage: 'Used for data cleaning, exploratory data analysis with Pandas and NumPy, and building introductory classification models.',
      },
      {
        id: 'sql',
        name: 'SQL',
        categoryId: 'programming',
        usage: 'Used for querying relational datasets, filtering records, joining tables, and preparing structured data for analysis.',
      },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    subtitle: 'Transforming raw datasets into structured insights and clear visuals',
    accent: 'cyan',
    skills: [
      {
        id: 'data-cleaning',
        name: 'Data Cleaning',
        categoryId: 'data-analytics',
        usage: 'Handling missing values, standardizing formats, and encoding categorical features before analysis or modeling.',
      },
      {
        id: 'eda',
        name: 'Exploratory Data Analysis',
        categoryId: 'data-analytics',
        usage: 'Inspecting distributions, correlations, and feature relationships to surface meaningful predictors in datasets.',
      },
      {
        id: 'ms-excel',
        name: 'MS Excel',
        categoryId: 'data-analytics',
        usage: 'Organizing tabular datasets and applying structured formulas for fast business and academic reporting.',
      },
      {
        id: 'pivot-tables',
        name: 'Pivot Tables',
        categoryId: 'data-analytics',
        usage: 'Summarizing multi-column records dynamically to spot category trends and aggregate patterns in Excel.',
      },
      {
        id: 'vlookup',
        name: 'VLOOKUP',
        categoryId: 'data-analytics',
        usage: 'Cross-referencing and merging related spreadsheet tables accurately using lookup keys.',
      },
      {
        id: 'data-viz',
        name: 'Data Visualization',
        categoryId: 'data-analytics',
        usage: 'Creating clear charts and visual summaries to communicate patterns discovered during analysis.',
      },
      {
        id: 'power-bi',
        name: 'Power BI (Basics)',
        categoryId: 'data-analytics',
        usage: 'Exploring interactive dashboard creation and visual reporting fundamentals from structured tables.',
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Foundational modeling and evaluation techniques applied in coursework & projects',
    accent: 'violet',
    skills: [
      {
        id: 'aiml-fundamentals',
        name: 'AI/ML Fundamentals',
        categoryId: 'ai-ml',
        usage: 'Understanding supervised workflows, feature preparation, and how analytical models support decision-making.',
      },
      {
        id: 'classification-models',
        name: 'Classification Models',
        categoryId: 'ai-ml',
        usage: 'Implementing introductory classifiers such as Logistic Regression and Decision Trees on labeled datasets.',
      },
      {
        id: 'predictive-analysis',
        name: 'Predictive Analysis',
        categoryId: 'ai-ml',
        usage: 'Identifying influential input variables to estimate outcome probabilities on historical datasets.',
      },
      {
        id: 'model-evaluation',
        name: 'Model Evaluation',
        categoryId: 'ai-ml',
        usage: 'Comparing classification model outputs using accuracy scores and confusion matrix metrics.',
      },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Development & Other Tools',
    subtitle: 'Version control, foundational cloud exposure, and UI wireframing',
    accent: 'lavender',
    skills: [
      {
        id: 'git',
        name: 'Git',
        categoryId: 'dev-tools',
        usage: 'Tracking code revisions, managing branches, and maintaining clean commit history during builds.',
      },
      {
        id: 'github',
        name: 'GitHub',
        categoryId: 'dev-tools',
        usage: 'Hosting repositories, organizing project codebases, and collaborating cleanly across iterations.',
      },
      {
        id: 'aws-basics',
        name: 'AWS (Basics)',
        categoryId: 'dev-tools',
        usage: 'Foundational familiarity with cloud storage and basic cloud resource concepts gained during internship exposure.',
      },
      {
        id: 'figma-basics',
        name: 'Figma (UI/UX Basics)',
        categoryId: 'dev-tools',
        usage: 'Drafting clean interface layouts, wireframes, and visual hierarchy before translating ideas to code.',
      },
    ],
  },
];

export const AI_TOOLS_PLATFORMS: AIToolCard[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    role: 'Ideation & Code Assistance',
    usage: 'Used for brainstorming application logic, drafting Python/web snippets, and exploring technical concepts.',
    brandKey: 'chatgpt',
  },
  {
    id: 'claude',
    name: 'Claude',
    role: 'Structured Reasoning & Review',
    usage: 'Used for refining component structure, clarifying complex explanations, and polishing clean code workflows.',
    brandKey: 'claude',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    role: 'Multimodal Research & Prototyping',
    usage: 'Used for synthesizing study material, testing analytical approaches, and accelerating web experimentation.',
    brandKey: 'gemini',
  },
  {
    id: 'antigravity',
    name: 'Google Antigravity',
    role: 'Agentic App Development',
    usage: 'Used to orchestrate end-to-end application builds, iterate on UI experiences, and ship functional prototypes.',
    brandKey: 'antigravity',
  },
  {
    id: 'ai-ecosystem',
    name: 'AI Productivity Ecosystem',
    role: 'Continuous Workflow Tools',
    usage: 'Exploring modern AI-powered utilities for documentation, troubleshooting errors, and streamlining daily workflows.',
    brandKey: 'productivity',
  },
];

export const AI_CREATIVITY_DATA = {
  heading: 'Building Beyond Traditional Development.',
  description:
    'I explore modern AI-powered applications to turn ideas into digital solutions. From planning application architecture to building interfaces, generating code, debugging, and improving workflows, I use AI tools to accelerate experimentation and development.',
  pipeline: [
    {
      id: 'idea',
      step: '01',
      title: 'IDEA',
      summary: 'Define a practical problem, user need, or dataset question worth solving.',
    },
    {
      id: 'ai-assistance',
      step: '02',
      title: 'AI ASSISTANCE',
      summary: 'Explore architecture options, structure prompts, and clarify edge cases collaboratively.',
    },
    {
      id: 'development',
      step: '03',
      title: 'DEVELOPMENT',
      summary: 'Translate plans into clean Python scripts, analytical logic, or interactive web UI.',
    },
    {
      id: 'testing',
      step: '04',
      title: 'TESTING',
      summary: 'Debug errors, verify model or UI behavior, and refine usability across viewports.',
    },
    {
      id: 'digital-product',
      step: '05',
      title: 'DIGITAL PRODUCT',
      summary: 'Deliver a functional, clear, and user-focused digital experience.',
    },
  ],
  capabilities: [
    {
      id: 'cap-web',
      title: 'AI-Assisted Web Development',
      detail: 'Turning layout concepts into interactive React and modern web interfaces with guided code generation.',
    },
    {
      id: 'cap-prompt',
      title: 'Prompt-Based Application Building',
      detail: 'Iteratively shaping specifications and component behavior through clear, context-rich prompting.',
    },
    {
      id: 'cap-research',
      title: 'AI-Powered Research',
      detail: 'Breaking down unfamiliar APIs, data workflows, and technical documentation efficiently.',
    },
    {
      id: 'cap-automation',
      title: 'Workflow Automation Exploration',
      detail: 'Experimenting with ways to simplify repetitive data prep, formatting, and routine tasks.',
    },
    {
      id: 'cap-proto',
      title: 'Rapid Prototyping',
      detail: 'Moving quickly from an initial concept sketch to an interactive screen you can test and refine.',
    },
    {
      id: 'cap-debug',
      title: 'AI-Assisted Debugging',
      detail: 'Tracing bugs, inspecting console errors, and tightening edge-case handling systematically.',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'titanic-survival-prediction',
    number: '01',
    name: 'Titanic Survival Prediction',
    category: 'Data Analytics | Machine Learning',
    description:
      'A machine learning project focused on analyzing passenger data and predicting survival probabilities using classification algorithms.',
    contributions: [
      'Cleaned and preprocessed the Titanic dataset containing 891 records.',
      'Handled missing values and encoded categorical features.',
      'Performed exploratory data analysis.',
      'Identified survival predictors such as age, gender, and passenger class.',
      'Implemented Logistic Regression and Decision Tree models.',
      'Evaluated performance using accuracy and confusion matrix metrics.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Machine Learning'],
    accent: 'cyan',
    visualType: 'titanic',
    highlights: [
      { label: 'Dataset Size', value: '891 Records' },
      { label: 'Models Compared', value: 'Logistic Regression & Decision Tree' },
      { label: 'Key Predictors', value: 'Age, Gender, Passenger Class' },
      { label: 'Evaluation', value: 'Accuracy & Confusion Matrix' },
    ],
    workflowSteps: [
      'Ingest 891-record Titanic dataset',
      'Impute missing values & encode categories',
      'Run EDA on age, gender & class',
      'Train Logistic Regression & Decision Tree',
      'Compare accuracy & confusion matrices',
    ],
  },
  {
    id: 'eduverse-lms',
    number: '02',
    name: 'Eduverse – AI-Based Learning Management System',
    category: 'AI | Education Technology',
    description:
      'An intelligent learning platform designed to personalize educational experiences through learner performance analysis and adaptive recommendations.',
    contributions: [
      'Designed a personalized learning system.',
      'Analyzed learner performance data.',
      'Implemented AI/ML-informed and rule-based recommendation logic.',
      'Adapted learning paths based on learner performance.',
      'Focused on improving engagement through data-driven personalization.',
    ],
    technologies: ['AI/ML-Informed Logic', 'Rule-Based Engine', 'Performance Analytics', 'Adaptive Learning'],
    accent: 'violet',
    visualType: 'eduverse',
    highlights: [
      { label: 'Domain', value: 'Education Technology' },
      { label: 'Core Engine', value: 'AI/ML-Informed + Rule-Based' },
      { label: 'Adaptation', value: 'Dynamic Learning Paths' },
      { label: 'Focus', value: 'Data-Driven Engagement' },
    ],
    workflowSteps: [
      'Capture learner performance signals',
      'Analyze topic strengths & gaps',
      'Apply rule-based & ML-informed logic',
      'Adapt recommended learning sequence',
    ],
  },
  {
    id: 'medicare-with-ai',
    number: '03',
    name: 'Medicare with AI',
    category: 'AI | Healthcare Technology',
    description:
      'A data-backed medicine reminder system designed to support timely medication adherence through automated reminders.',
    contributions: [
      'Built a medicine reminder concept.',
      'Used scheduled intake data to trigger automated reminders.',
      'Applied analytical and problem-solving logic.',
      'Focused on improving medication adherence through automated alerts.',
    ],
    technologies: ['Scheduled Intake Data', 'Automated Alerts', 'Analytical Logic', 'Healthcare Tech'],
    accent: 'emerald',
    visualType: 'medicare',
    highlights: [
      { label: 'Domain', value: 'Healthcare Technology' },
      { label: 'Trigger Source', value: 'Scheduled Intake Data' },
      { label: 'Mechanism', value: 'Automated Reminder Alerts' },
      { label: 'Goal', value: 'Timely Medication Adherence' },
    ],
    workflowSteps: [
      'Structure scheduled intake timings',
      'Evaluate dosage window logic',
      'Trigger automated reminder alerts',
      'Support consistent patient adherence',
    ],
  },
];

// Strictly chronological order as requested (Aug 2024 -> Jul 2026)
export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'techsnapie',
    organization: 'TechSnapie Solutions',
    role: 'AWS Cloud Intern',
    duration: 'August 2024',
    mode: 'Cloud Fundamentals',
    bullets: [
      'Gained exposure to AWS cloud services.',
      'Explored cloud-based data handling.',
      'Assisted with basic cloud resource deployment and management.',
    ],
    techTags: ['AWS (Basics)', 'Cloud Storage', 'Resource Deployment'],
    domain: 'cloud',
  },
  {
    id: 'codsoft',
    organization: 'CodSoft',
    role: 'Data Science Intern',
    duration: 'June 2025 – July 2025',
    mode: 'Virtual Internship',
    bullets: [
      'Worked with real-world datasets.',
      'Applied Python for cleaning and visualization.',
      'Explored predictive modelling.',
      'Learned data pipelines and analytical workflows.',
    ],
    techTags: ['Python', 'Data Cleaning', 'Visualization', 'Predictive Modeling'],
    domain: 'data',
  },
  {
    id: 'codtech-ds',
    organization: 'Codtech IT Solutions',
    role: 'Data Science Intern',
    duration: 'June 2025 – July 2025',
    mode: '4-Week Virtual Internship',
    bullets: [
      'Completed a four-week virtual internship.',
      'Worked on analytical tasks and datasets.',
      'Applied data cleaning, EDA, and basic modelling techniques.',
    ],
    techTags: ['Python', 'EDA', 'Data Cleaning', 'Modeling Basics'],
    domain: 'data',
  },
  {
    id: 'codtech-ai',
    organization: 'Codtech IT Solutions',
    role: 'Artificial Intelligence Intern',
    duration: 'March 2026 – April 2026',
    mode: '4-Week Virtual Internship',
    bullets: [
      'Applied AI/ML fundamentals to assigned tasks.',
      'Explored AI-based problem-solving approaches.',
    ],
    techTags: ['AI/ML Fundamentals', 'Problem Solving', 'Data-Driven AI'],
    domain: 'ai',
  },
  {
    id: 'navodita',
    organization: 'Navodita Infotech',
    role: 'Artificial Intelligence Intern',
    duration: 'June 2026 – July 2026',
    mode: '4-Week Virtual Internship',
    bullets: [
      'Worked on AI-focused tasks and mini-projects.',
      'Explored AI applications and technology-driven problem solving.',
    ],
    techTags: ['AI Applications', 'Mini-Projects', 'Analytics Use Cases'],
    domain: 'ai',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'deloitte',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia (Forage)',
    date: '2026',
    category: 'Data Analytics',
    accent: 'cyan',
  },
  {
    id: 'oracle-ai',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle Cloud Infrastructure',
    date: 'March 2026',
    category: 'AI Foundations',
    accent: 'violet',
  },
  {
    id: 'databricks',
    title: 'Databricks Fundamentals Accreditation',
    issuer: 'Databricks',
    date: 'August 2025',
    category: 'Data & Cloud',
    accent: 'cyan',
  },
  {
    id: 'nptel-python',
    title: 'Python for Data Science (Elite)',
    issuer: 'NPTEL — IIT Madras',
    date: 'July–August 2025',
    category: 'Python & Data Science',
    accent: 'violet',
  },
  {
    id: 'nptel-spm',
    title: 'Software Project Management',
    issuer: 'NPTEL — IIT Kharagpur',
    date: 'July–October 2025',
    category: 'Software Engineering',
    accent: 'lavender',
  },
  {
    id: 'nptel-privacy',
    title: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL — IIIT Hyderabad',
    date: 'January–April 2025',
    category: 'Security & Privacy',
    accent: 'lavender',
  },
  {
    id: 'prepinsta-git',
    title: 'Git Certification',
    issuer: 'PrepInsta Technologies',
    date: 'September 2024',
    category: 'Version Control',
    accent: 'cyan',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
