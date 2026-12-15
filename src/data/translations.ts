import type { PortfolioPage } from '../data/portfolioData';
import type { LanguageMode } from '../utils/portfolio';

export interface PortfolioCopy {
  nav: Record<PortfolioPage, string>;
  backToOverview: string;
  hero: {
    greetingLead: string;
    highlightPhrase: string;
    headlineTail: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: { label: string; detail: string }[];
  };
  projects: {
    kicker: string;
    heading: string;
    seeAll: string;
    searchPlaceholder: string;
    peekInside: string;
    emptyTitle: string;
    emptyHint: string;
    resetFilters: string;
  };
  skills: {
    kicker: string;
    heading: string;
    fullToolkit: string;
  };
  education: {
    kicker: string;
    heading: string;
    schoolStory: string;
    favoriteClasses: string;
    goodMemories: string;
  };
  contact: {
    availability: string;
    heading: string;
    intro: string;
    dropEmail: string;
    copy: string;
    copied: string;
    phone: string;
    basedIn: string;
    localTimeLabel: string;
    languagesLabel: string;
    viewCv: string;
    formName: string;
    formEmail: string;
    formTopic: string;
    formMessage: string;
    formMessagePlaceholder: string;
    requiredNote: string;
    sendButton: string;
    thankYouTitle: string;
    thankYouOutro: string;
    sendAnother: string;
  };
  footer: {
    tagline: string;
    top: string;
  };
}

export const COPY_BY_LANG: Record<LanguageMode, PortfolioCopy> = {
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact',
    },
    backToOverview: 'Back to Overview',
    hero: {
      greetingLead: 'សួស្តី! I’m Sovatra — building',
      highlightPhrase: 'fun, useful stuff',
      headlineTail: 'for the web.',
      lead: 'I’m a Computer Science and Engineering student at the Royal University of Phnom Penh with practical skills in coding, network setup, research, social media, and creative tools like Canva, Photoshop, and AI workflows.',
      primaryCta: 'Check Out My Work',
      secondaryCta: 'Say Hello',
      metrics: [
        { label: 'RUPP CS & Engineering', detail: 'Bachelor’s degree in Phnom Penh' },
        { label: 'Languages Spoken', detail: 'Native Khmer · Good English' },
        { label: 'Code, OS & Creative', detail: 'Web, Linux/Windows & Canva' },
        { label: 'Team & Solo Ready', detail: 'Dependable, organized & adaptable' },
      ],
    },
    projects: {
      kicker: 'Stuff I’ve Been Building · 2024 — 2025',
      heading: 'Latest Projects',
      seeAll: 'See All',
      searchPlaceholder: 'Find by name, stack, or vibe...',
      peekInside: 'Peek Inside',
      emptyTitle: 'Nothing matched that combo!',
      emptyHint: 'Clear the search box or hop back to All to see everything.',
      resetFilters: 'Reset Filters',
    },
    skills: {
      kicker: 'My Everyday Toolkit',
      heading: 'Skills & Tools I Use',
      fullToolkit: 'Full Toolkit',
    },
    education: {
      kicker: 'School Days & Late-Night Labs',
      heading: 'Where I Learned the Ropes',
      schoolStory: 'School Story',
      favoriteClasses: 'Favorite Classes',
      goodMemories: 'Good Memories',
    },
    contact: {
      availability: 'Open for internships, collabs & junior roles',
      heading: 'Wanna chat or build something cool?',
      intro:
        'Looking for an organized, curious teammate for an internship, coding project, or creative content role? Drop a note below—I always reply!',
      dropEmail: 'Drop an Email',
      copy: 'Copy',
      copied: 'Copied!',
      phone: 'Phone',
      basedIn: 'Based In',
      localTimeLabel: 'Local time',
      languagesLabel: 'Languages',
      viewCv: 'View CV (PDF)',
      formName: 'Your Name',
      formEmail: 'Email Address',
      formTopic: 'What are we chatting about?',
      formMessage: 'Tell me a bit more',
      formMessagePlaceholder: 'Share your idea, timeline, or favorite coffee spot...',
      requiredNote: 'All fields are required.',
      sendButton: 'Send Message',
      thankYouTitle: 'សូមអរគុណ! Message received!',
      thankYouOutro: 'High five,',
      sendAnother: 'Send Another Note',
    },
    footer: {
      tagline: 'Built in Phnom Penh · Ice Tea powered · © 2026',
      top: 'Back to Top',
    },
  },
  km: {
    nav: {
      home: 'ទំព័រដើម',
      projects: 'គម្រោង',
      skills: 'ជំនាញ',
      education: 'ការសិក្សា',
      contact: 'ទំនាក់ទំនង',
    },
    backToOverview: 'ត្រឡប់ទៅទំព័រដើម',
    hero: {
      greetingLead: 'សួស្តី! ខ្ញុំឈ្មោះ សុវត្ថិត្រា —',
      highlightPhrase: 'បង្កើតស្នាដៃវេបសប្បាយៗ និងមានប្រយោជន៍',
      headlineTail: 'សម្រាប់អ្នកប្រើប្រាស់។',
      lead: 'ខ្ញុំជានិស្សិតផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រ និងវិស្វកម្មនៅសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ ដែលមានជំនាញជាក់ស្តែងលើការសរសេរកូដ បណ្តាញកុំព្យូទ័រ ការស្រាវជ្រាវ បណ្តាញសង្គម Canva, Photoshop និង AI។',
      primaryCta: 'មើលស្នាដៃរបស់ខ្ញុំ',
      secondaryCta: 'ផ្ញើសារទាក់ទង',
      metrics: [
        { label: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ RUPP', detail: 'បរិញ្ញាបត្រ នៅភ្នំពេញ' },
        { label: 'ភាសាប្រើប្រាស់', detail: 'ខ្មែរ (ដើម) · អង់គ្លេស (ល្អ)' },
        { label: 'កូដ, ប្រព័ន្ធ និងច្នៃប្រឌិត', detail: 'វេប, Linux/Windows & Canva' },
        { label: 'ត្រៀមខ្លួនជាក្រុម និងឯករាជ្យ', detail: 'ម៉ត់ចត់ រៀបរយ និងឆាប់យល់' },
      ],
    },
    projects: {
      kicker: 'អ្វីដែលខ្ញុំបានបង្កើត · ២០២៤ — ២០២៥',
      heading: 'គម្រោងថ្មីៗ',
      seeAll: 'មើលទាំងអស់',
      searchPlaceholder: 'ស្វែងរកតាមឈ្មោះ ឬបច្ចេកវិទ្យា...',
      peekInside: 'មើលលម្អិត',
      emptyTitle: 'រកមិនឃើញគម្រោងត្រូវគ្នាទេ!',
      emptyHint: 'សាកល្បងលុបពាក្យស្វែងរក ឬចុច All ដើម្បីមើលទាំងអស់។',
      resetFilters: 'កំណត់ឡើងវិញ',
    },
    skills: {
      kicker: 'ឧបករណ៍ប្រចាំថ្ងៃ',
      heading: 'ជំនាញ និងឧបករណ៍',
      fullToolkit: 'មើលជំនាញទាំងអស់',
    },
    education: {
      kicker: 'ដំណើរការសិក្សា និងមន្ទីរពិសោធន៍',
      heading: 'ប្រវត្តិការសិក្សា',
      schoolStory: 'មើលលម្អិត',
      favoriteClasses: 'មុខវិជ្ជាសំខាន់ៗ',
      goodMemories: 'បទពិសោធន៍ល្អៗ',
    },
    contact: {
      availability: 'បើកចំហសម្រាប់កម្មសិក្សា និងកិច្ចសហការថ្មីៗ',
      heading: 'ចង់ជជែក ឬសហការបង្កើតអ្វីថ្មីទេ?',
      intro:
        'កំពុងស្វែងរកមិត្តរួមក្រុមដែលម៉ត់ចត់ និងស្រឡាញ់ការរៀនសូត្រថ្មីៗ សម្រាប់កម្មសិក្សា គម្រោងវេប ឬមាតិកាឌីជីថល? ផ្ញើសារមកខ្ញុំខាងក្រោមបាន!',
      dropEmail: 'អ៊ីមែល',
      copy: 'ចម្លង',
      copied: 'បានចម្លង!',
      phone: 'ទូរស័ព្ទ',
      basedIn: 'ទីតាំង',
      localTimeLabel: 'ម៉ោងក្នុងស្រុក',
      languagesLabel: 'ភាសា',
      viewCv: 'មើលប្រវត្តិរូប (PDF)',
      formName: 'ឈ្មោះរបស់អ្នក',
      formEmail: 'អាសយដ្ឋានអ៊ីមែល',
      formTopic: 'ប្រធានបទដែលចង់ជជែក',
      formMessage: 'សាររបស់អ្នក',
      formMessagePlaceholder: 'ចែករំលែកគំនិត ឬពេលវេលារបស់អ្នក...',
      requiredNote: 'សូមបំពេញគ្រប់ប្រអប់។',
      sendButton: 'ផ្ញើសារ',
      thankYouTitle: 'សូមអរគុណ! ទទួលបានសាររបស់អ្នកហើយ!',
      thankYouOutro: 'រីករាយណាស់',
      sendAnother: 'ផ្ញើសារម្តងទៀត',
    },
    footer: {
      tagline: 'បង្កើតនៅភ្នំពេញ · តែទិកកក powered · © 2026',
      top: 'ត្រឡប់ទៅលើ',
    },
  },
};
