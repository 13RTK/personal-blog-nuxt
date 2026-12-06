// Brand colors of the technologies named by course tags and levels. Kept out
// of the page so the mapping can be unit tested and reused by card components.

export interface FrameworkMeta {
  logo: string;
  color: string;
  invertDark?: boolean;
}

const tagBrandColors: Record<string, string> = {
  // Frontend
  General: '#64748b',
  React: '#61dafb',
  Vue: '#42b883',
  'Vue 3': '#42b883',
  'Composition API': '#42b883',
  'Vue Router': '#42b883',
  Pinia: '#ffd859',
  Supabase: '#3ecf8e',
  'React 19': '#61dafb',
  Vite: '#646cff',
  SWR: '#71717a',
  'React Router': '#ca4245',
  zustand: '#a16207',
  'TanStack Query': '#ff4154',
  TypeScript: '#3178c6',
  Zod: '#3068c6',
  'Redux Toolkit': '#764abc',
  'Next.js': '#71717a',
  Prisma: '#0c344b',
  'Better Auth': '#f97316',
  Angular: '#dd0031',
  Signals: '#dd0031',
  Vitest: '#729b1a',
  'Testing Library': '#e33332',
  'Tailwind Elements': '#38bdf8',
  Shoelace: '#4098e1',
  daisyUI: '#ffc63a',
  StyleX: '#f43f5e',
  NutUI: '#fa2c19',
  shadcn: '#71717a',
  // Backend
  Git: '#f03c2e',
  'GitHub Actions': '#2088ff',
  'Node.js': '#5fa04e',
  Express: '#71717a',
  JWT: '#d63aff',
  Drizzle: '#c5f74f',
  NestJS: '#e0234e',
  DI: '#e0234e',
  IoC: '#e0234e',
  PostgreSQL: '#4169e1',
  SQL: '#4169e1',
  Docker: '#2496ed',
  Deployment: '#64748b',
  // Cross-platform
  'React Native': '#61dafb',
  Expo: '#71717a',
  NativeWind: '#38bdf8',
  Electron: '#47848f',
  Desktop: '#64748b',
  // SaaS / BaaS
  BaaS: '#64748b',
  PostgREST: '#3f7fbf',
};

const levelColors: Record<string, string> = {
  Beginner: '#10b981',
  Advanced: '#f59e0b',
  Project: '#8b5cf6',
  UI: '#fb7185',
  Database: '#0ea5e9',
  Container: '#2563eb',
  'Version Control': '#f97316',
  Runtime: '#22c55e',
  Framework: '#ef4444',
  API: '#a855f7',
  BaaS: '#14b8a6',
};

const frameworkMeta: Record<string, FrameworkMeta> = {
  Vue: { logo: '/imgs/vue.svg', color: '#42b883' },
  React: { logo: '/imgs/react.svg', color: '#61dafb' },
  'Next.js': { logo: '/imgs/nextjs.svg', color: '#71717a', invertDark: true },
  Angular: { logo: '/imgs/angular.svg', color: '#dd0031' },
};

const fallbackFramework: FrameworkMeta = { logo: '', color: '#64748b' };

/** Monochrome logos fall back to a neutral grey that works in both themes. */
export function tagColor(tag: string) {
  return tagBrandColors[tag] ?? '#64748b';
}

export function tagStyle(tag: string) {
  const color = tagColor(tag);
  return {
    backgroundColor: `color-mix(in oklab, ${color} 14%, transparent)`,
    borderColor: `color-mix(in oklab, ${color} 34%, transparent)`,
  };
}

/** The level badge doubles as a topic badge, so every value gets its own hue. */
export function levelColor(level: string) {
  return levelColors[level] ?? '#64748b';
}

export function frameworkOf(name?: string) {
  return (name && frameworkMeta[name]) || fallbackFramework;
}
