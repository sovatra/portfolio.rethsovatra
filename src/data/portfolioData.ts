import { resolveAssetUrl } from '../utils/portfolio';

export type PortfolioPage = 'home' | 'projects' | 'skills' | 'education' | 'contact';

export type ProjectCategory = 'All' | 'Web & Code' | 'Systems & OS' | 'Design & Media';

export type SkillDomain = 'All' | 'Coding & Web' | 'Systems & Office' | 'Media & Content';

export interface ProjectItem {
  id: string;
  title: string;
  kicker: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  role: string;
  duration: string;
  summary: string;
  impactMetric: string;
  architectureNote: string;
  deliverables: string[];
  stack: string[];
  imageUrl: string;
  imageAlt: string;
  featuredSpan: 'wide' | 'standard';
  liveUrl: string;
  repoUrl: string;
}

export interface SkillItem {
  id: string;
  name: string;
  domain: Exclude<SkillDomain, 'All'>;
  yearsExperience: string;
  levelLabel: 'Everyday Go-To' | 'Hands-On' | 'Creative Tool';
  summary: string;
  tools: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  gpaOrHonors: string;
  thesisOrFocus: string;
  coursework: string[];
  highlights: string[];
}

export interface ProfileMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export const PROFILE = {
  name: 'Reth Sovatra',
  role: 'CS & Engineering Student',
  location: 'Phnom Penh, Cambodia',
  phone: '095566642',
  birthDate: '16 July 2001',
  languages: 'Khmer (Native) · English (Good)',
  availability: 'Open for internships, collabs & junior roles',
  email: 'sovatraa.reth@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sovatrareth',
  linkedinHandle: 'linkedin.com/in/sovatrareth',
  cvUrl: resolveAssetUrl('assets/aistudio/Reth_Sovatra_CV_e1c6644a.pdf'),
  heroKicker: 'RUPP CS Student · Web & Systems Builder · Content Creator',
  heroHeadline: 'Hey! I’m Sovatra — building fun, useful stuff on the web.',
  heroLead:
    'I’m a Computer Science and Engineering student at the Royal University of Phnom Penh with practical skills in coding, network setup, research, social media, and creative tools like Canva, Photoshop, and AI workflows.',
  heroImage: resolveAssetUrl('src/assets/images/sovatra_portrait_cutout.png'),
  heroImageAlt: 'Portrait cutout of Reth Sovatra wearing sunglasses and a black jacket',
};

export const HERO_METRICS: ProfileMetric[] = [
  {
    id: 'degree',
    value: '2021–Now',
    label: 'RUPP CS & Engineering',
    detail: 'Bachelor’s degree in Phnom Penh',
  },
  {
    id: 'languages',
    value: '2',
    label: 'Languages Spoken',
    detail: 'Native Khmer · Good English',
  },
  {
    id: 'toolkit',
    value: '3 Tracks',
    label: 'Code, OS & Creative',
    detail: 'Web, Linux/Windows & Canva',
  },
  {
    id: 'workstyle',
    value: '100%',
    label: 'Team & Solo Ready',
    detail: 'Dependable, organized & adaptable',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'web-research-hub',
    title: 'Web & AI Research Companion',
    kicker: 'Web & Code · 2025',
    year: '2025',
    category: 'Web & Code',
    role: 'Web Developer & Researcher',
    duration: 'Semester Project',
    summary:
      'A clean, responsive web workspace built with HTML, CSS, and JavaScript to organize internet research notes, Python snippets, and AI tool prompts in one cozy place.',
    impactMetric: 'Organized 120+ bilingual study notes in Khmer & English',
    architectureNote:
      'Combined clean semantic HTML/CSS layouts with lightweight JavaScript filtering and Python data-cleanup scripts so looking up notes feels instant.',
    deliverables: ['Responsive Web Layout', 'Searchable Topic Cards', 'AI Prompt & Research Log'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'AI Tools'],
    imageUrl: resolveAssetUrl('src/assets/images/project_spatial_climate_1797151195988.jpg'),
    imageAlt: 'Clean dark dashboard workspace displayed on a wide desktop monitor',
    featuredSpan: 'wide',
    liveUrl: 'https://www.linkedin.com/in/sovatrareth',
    repoUrl: 'https://www.linkedin.com/in/sovatrareth',
  },
  {
    id: 'social-content-studio',
    title: 'Social Content & Visual Kit',
    kicker: 'Design & Media · 2025',
    year: '2025',
    category: 'Design & Media',
    role: 'Content Creator',
    duration: 'Ongoing',
    summary:
      'A playful pack of social media templates, event posters, and short-form video edits crafted with Canva, Photoshop, and Premiere Pro to help student pages stand out.',
    impactMetric: 'Consistent multi-platform visuals across posts, reels & decks',
    architectureNote:
      'Created reusable Canva brand templates paired with Photoshop photo touch-ups and snappy Premiere Pro cuts so publishing stays fast and organized.',
    deliverables: ['Canva Post Templates', 'Photoshop Graphic Edits', 'Premiere Pro Reels'],
    stack: ['Canva', 'PhotoShop', 'Premiere Pro', 'Social Media'],
    imageUrl: resolveAssetUrl('src/assets/images/project_vellum_editorial_1797151195756.jpg'),
    imageAlt: 'Overhead desk layout of graphic design grids, prints, and digital tablet',
    featuredSpan: 'standard',
    liveUrl: 'https://www.linkedin.com/in/sovatrareth',
    repoUrl: 'https://www.linkedin.com/in/sovatrareth',
  },
  {
    id: 'cpp-dotnet-toolkit',
    title: 'Student Utility & .NET Apps',
    kicker: 'Web & Code · 2024',
    year: '2024',
    category: 'Web & Code',
    role: 'CS Student Developer',
    duration: 'Coursework Lab',
    summary:
      'Practical desktop and console tools built with C++, .NET, and Python to automate everyday spreadsheet summaries, task tracking, and class exercises.',
    impactMetric: 'Streamlined weekly Excel & Word reporting workflows',
    architectureNote:
      'Used structured C++ algorithms alongside .NET forms and Python scripts to validate input records cleanly and export tidy summaries.',
    deliverables: ['C++ Core Logic', '.NET Desktop Utility', 'Excel Data Formatter'],
    stack: ['C++', '.NET', 'Python', 'Excel'],
    imageUrl: resolveAssetUrl('src/assets/images/project_klangwerk_audio_1797151195992.jpg'),
    imageAlt: 'Tactile hardware control unit with illuminated blue dials on a desk',
    featuredSpan: 'standard',
    liveUrl: 'https://www.linkedin.com/in/sovatrareth',
    repoUrl: 'https://www.linkedin.com/in/sovatrareth',
  },
  {
    id: 'os-network-lab',
    title: 'Multi-OS & Network Config Lab',
    kicker: 'Systems & OS · 2024',
    year: '2024',
    category: 'Systems & OS',
    role: 'Systems & Network Tinkerer',
    duration: 'Lab Setup',
    summary:
      'Hands-on lab configuring local networks, user permissions, and virtual environments across Windows, Windows Server, Ubuntu, and Fedora.',
    impactMetric: 'Tested 4 operating systems in a unified local testbed',
    architectureNote:
      'Set up reliable IP routing, shared folder permissions on Windows Server, and lightweight shell workflows on Ubuntu and Fedora Linux.',
    deliverables: ['Ubuntu & Fedora Setup', 'Windows Server Roles', 'Network Configuration Guide'],
    stack: ['Windows Server', 'Ubuntu', 'Fedora', 'Networking'],
    imageUrl: resolveAssetUrl('src/assets/images/project_meridian_transit_1797151195610.jpg'),
    imageAlt: 'Clean network diagram layout on a tablet beside a ruler and notebook',
    featuredSpan: 'wide',
    liveUrl: 'https://www.linkedin.com/in/sovatrareth',
    repoUrl: 'https://www.linkedin.com/in/sovatrareth',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'web-development',
    name: 'Web Development',
    domain: 'Coding & Web',
    yearsExperience: 'RUPP Labs',
    levelLabel: 'Everyday Go-To',
    summary: 'Building clean, friendly web pages and interactive interfaces from scratch with modern front-end basics.',
    tools: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'core-coding',
    name: 'Programming & Problem Solving',
    domain: 'Coding & Web',
    yearsExperience: 'CS Core',
    levelLabel: 'Everyday Go-To',
    summary: 'Writing tidy logic, console apps, and small automation scripts across university projects and personal experiments.',
    tools: ['C++', '.NET', 'Python'],
  },
  {
    id: 'os-networking',
    name: 'Operating Systems & Networks',
    domain: 'Systems & Office',
    yearsExperience: 'Multi-OS',
    levelLabel: 'Hands-On',
    summary: 'Comfortable installing, troubleshooting, and configuring local networks across both desktop and server setups.',
    tools: ['Windows', 'Windows Server', 'Ubuntu', 'Fedora', 'Networking'],
  },
  {
    id: 'creative-media',
    name: 'Graphic & Video Tools',
    domain: 'Media & Content',
    yearsExperience: 'Creative',
    levelLabel: 'Creative Tool',
    summary: 'Designing clean social graphics, posters, photo edits, and crisp video cuts that are easy to watch.',
    tools: ['Canva', 'PhotoShop', 'Premiere Pro'],
  },
  {
    id: 'social-content',
    name: 'Content & Social Management',
    domain: 'Media & Content',
    yearsExperience: 'Practical',
    levelLabel: 'Creative Tool',
    summary: 'Planning posts, writing clear captions, managing channels, and digging up helpful insights with AI & web research.',
    tools: ['Content Creation', 'Social Media', 'Internet Research', 'AI Tools'],
  },
  {
    id: 'office-productivity',
    name: 'Microsoft Office & Team Flow',
    domain: 'Systems & Office',
    yearsExperience: 'Organized',
    levelLabel: 'Everyday Go-To',
    summary: 'Keeping docs, spreadsheets, and slide decks neat and dependable whether flying solo or collaborating in a group.',
    tools: ['Word', 'Excel', 'PowerPoint'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'rupp-cse',
    degree: 'Bachelor’s Degree in Computer Science and Engineering',
    field: 'Royal University of Phnom Penh',
    institution: 'Royal University of Phnom Penh',
    location: 'Phnom Penh, Cambodia',
    period: '2021 — Present',
    gpaOrHonors: 'Undergraduate Program · Khmer & English',
    thesisOrFocus:
      'Studying computer science fundamentals, web development, programming in C++/.NET/Python, and multi-OS network configuration.',
    coursework: [
      'C++, .NET & Python Programming',
      'HTML, CSS & JavaScript Web Dev',
      'Windows Server, Ubuntu & Fedora OS',
      'Network Configuration & Research',
    ],
    highlights: [
      'Combined CS coursework with practical skills in content creation, social media, and AI tools',
      'Built strong habits around dependable, organized solo and team collaboration',
    ],
  },
  {
    id: 'jayavarman-7',
    degree: 'High School Degree (BacII Completion)',
    field: 'General Secondary Education',
    institution: 'Jayavarman 7 High School',
    location: 'Kandal, Cambodia',
    period: '2016 — 2021',
    gpaOrHonors: 'BacII National Diploma',
    thesisOrFocus:
      'Completed high school studies and earned the BacII diploma before entering Computer Science and Engineering at RUPP.',
    coursework: [
      'Mathematics & Logic',
      'Physics & Foundations',
      'Khmer Literature',
      'English Communication',
    ],
    highlights: [
      'Developed steady study discipline, curiosity for technology, and attention to detail',
      'Quick learner adapting across academic research and everyday digital tools',
    ],
  },
];

export const MORE_INFO = [
  {
    label: 'Work Style',
    detail: 'Dependable, organized, and detail-oriented',
  },
  {
    label: 'Collaboration',
    detail: 'Comfortable working independently or within a team',
  },
  {
    label: 'Adaptability',
    detail: 'Quick learner across research, content, and office tools',
  },
];

export const CONTACT_TOPICS = [
  'Internship / Junior Role',
  'Content & Social Media Help',
  'Web or Coding Collab',
  'Just Saying Hi!',
] as const;
