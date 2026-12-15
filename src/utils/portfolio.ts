import type {
  PortfolioPage,
  ProjectCategory,
  ProjectItem,
  SkillDomain,
  SkillItem,
} from '../data/portfolioData';

export type ThemeMode = 'light' | 'dark' | 'matcha' | 'sunset' | 'kampot' | 'mekong';
export type LanguageMode = 'en' | 'km';
export type ActiveSeason = 'christmas' | 'spring' | 'khmer_new_year' | 'monsoon' | 'water_festival';
export type ResolvedSeason = ActiveSeason | 'off';
export type SeasonMode = 'auto' | ResolvedSeason;

export interface SeasonOption {
  id: SeasonMode;
  label: string;
  shortLabel: string;
  hint: string;
}

export const SEASON_OPTIONS: readonly SeasonOption[] = [
  {
    id: 'auto',
    label: 'Auto Calendar',
    shortLabel: 'Auto',
    hint: 'Follows the current month',
  },
  {
    id: 'christmas',
    label: 'Christmas Snow',
    shortLabel: 'Christmas',
    hint: 'Dec · Tree lights & snow',
  },
  {
    id: 'spring',
    label: 'Spring Bloom',
    shortLabel: 'Spring',
    hint: 'Jan–Mar · Blossom petals',
  },
  {
    id: 'khmer_new_year',
    label: 'Khmer New Year',
    shortLabel: 'Khmer NY',
    hint: 'Apr · Jasmine & gold',
  },
  {
    id: 'monsoon',
    label: 'Rainy Season',
    shortLabel: 'Rainy',
    hint: 'May–Oct · Café rain',
  },
  {
    id: 'water_festival',
    label: 'Water Festival',
    shortLabel: 'Lanterns',
    hint: 'Nov · Glowing lanterns',
  },
  {
    id: 'off',
    label: 'Clean (Off)',
    shortLabel: 'Off',
    hint: 'No seasonal overlay',
  },
] as const;

export interface ThemeOption {
  id: ThemeMode;
  label: string;
  hint: string;
  previewBg: string;
  previewAccent: string;
  previewBorder: string;
}

export const THEME_OPTIONS: readonly ThemeOption[] = [
  {
    id: 'light',
    label: 'Sunlit Paper',
    hint: 'Warm cream & sunny yellow',
    previewBg: '#FAF9F5',
    previewAccent: '#FACC15',
    previewBorder: '#18181B',
  },
  {
    id: 'dark',
    label: 'Midnight Studio',
    hint: 'Deep slate & late-night code',
    previewBg: '#11131A',
    previewAccent: '#FACC15',
    previewBorder: '#71717A',
  },
  {
    id: 'matcha',
    label: 'Iced Matcha',
    hint: 'Chill sage & espresso ink',
    previewBg: '#EEF5EC',
    previewAccent: '#84CC16',
    previewBorder: '#23382C',
  },
  {
    id: 'sunset',
    label: 'Longbeach Sunset',
    hint: 'Coastal peach & ocean teal',
    previewBg: '#FFF3E6',
    previewAccent: '#FB923C',
    previewBorder: '#153E52',
  },
  {
    id: 'kampot',
    label: 'Kampot Terracotta',
    hint: 'Sandstone & warm laterite',
    previewBg: '#F7EFE4',
    previewAccent: '#EA8C55',
    previewBorder: '#3D2419',
  },
  {
    id: 'mekong',
    label: 'Mekong Dusk',
    hint: 'Riverside indigo & lantern gold',
    previewBg: '#13182B',
    previewAccent: '#F59E0B',
    previewBorder: '#6D77A3',
  },
] as const;

export interface ContactFormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export const VALID_PAGES: readonly PortfolioPage[] = [
  'home',
  'projects',
  'skills',
  'education',
  'contact',
];

export function parsePageFromHash(hash: string): PortfolioPage {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if ((VALID_PAGES as readonly string[]).includes(cleaned)) {
    return cleaned as PortfolioPage;
  }
  return 'home';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  const index = THEME_OPTIONS.findIndex((option) => option.id === current);
  const nextIndex = index === -1 ? 0 : (index + 1) % THEME_OPTIONS.length;
  return THEME_OPTIONS[nextIndex].id;
}

export function isValidThemeMode(value: string | null | undefined): value is ThemeMode {
  return THEME_OPTIONS.some((option) => option.id === value);
}

export function resolveInitialTheme(
  savedTheme: string | null | undefined,
  prefersDark: boolean
): ThemeMode {
  if (isValidThemeMode(savedTheme)) {
    return savedTheme;
  }
  return prefersDark ? 'dark' : 'light';
}

export function resolveInitialLanguage(savedLanguage: string | null | undefined): LanguageMode {
  return savedLanguage === 'km' ? 'km' : 'en';
}

export function getSeasonForDate(date: Date): ActiveSeason {
  const monthText = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Phnom_Penh',
    month: 'numeric',
  }).format(date);
  const month = Number(monthText);

  if (month === 12) return 'christmas';
  if (month >= 1 && month <= 3) return 'spring';
  if (month === 4) return 'khmer_new_year';
  if (month >= 5 && month <= 10) return 'monsoon';
  return 'water_festival';
}

export function isValidSeasonMode(value: string | null | undefined): value is SeasonMode {
  return SEASON_OPTIONS.some((option) => option.id === value);
}

export function resolveInitialSeason(savedSeason: string | null | undefined): SeasonMode {
  return isValidSeasonMode(savedSeason) ? savedSeason : 'auto';
}

export function resolveEffectiveSeason(
  mode: SeasonMode,
  date: Date = new Date()
): ResolvedSeason {
  if (mode === 'auto') {
    return getSeasonForDate(date);
  }
  return mode;
}

export function resolveAssetUrl(assetPath: string, baseUrl?: string): string {
  const envBase =
    typeof import.meta !== 'undefined' &&
    typeof (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL === 'string'
      ? (import.meta as { env?: { BASE_URL?: string } }).env!.BASE_URL!
      : '/';
  const rawBase = baseUrl ?? envBase;
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const cleanPath = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

export function formatPhnomPenhTime(date: Date): string {
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Phnom_Penh',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
  return `${formatted} ICT`;
}

export interface PortraitTilt {
  rotateX: number;
  rotateY: number;
  shiftX: number;
  shiftY: number;
}

export function calculatePortraitTilt(
  pointerX: number,
  pointerY: number,
  width: number,
  height: number,
  maxTiltDeg = 6
): PortraitTilt {
  if (width <= 0 || height <= 0) {
    return { rotateX: 0, rotateY: 0, shiftX: 0, shiftY: 0 };
  }
  const normX = Math.max(-1, Math.min(1, (pointerX / width) * 2 - 1));
  const normY = Math.max(-1, Math.min(1, (pointerY / height) * 2 - 1));
  return {
    rotateX: Number((-normY * maxTiltDeg).toFixed(2)),
    rotateY: Number((normX * maxTiltDeg).toFixed(2)),
    shiftX: Number((normX * 10).toFixed(2)),
    shiftY: Number((normY * 8).toFixed(2)),
  };
}

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectCategory,
  searchQuery = ''
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchable = [
      project.title,
      project.summary,
      project.role,
      project.category,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();
    return searchable.includes(normalizedQuery);
  });
}

export function filterSkills(
  skills: readonly SkillItem[],
  domain: SkillDomain
): SkillItem[] {
  if (domain === 'All') {
    return [...skills];
  }
  return skills.filter((skill) => skill.domain === domain);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedTopic = values.topic.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedTopic) {
    errors.topic = 'Please select an inquiry topic.';
  }

  if (trimmedMessage.length < 15) {
    errors.message = 'Please share a brief message (at least 15 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
