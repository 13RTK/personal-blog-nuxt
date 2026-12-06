import type { Component } from 'vue';
import MdiCloudOutline from '~icons/mdi/cloud-outline';
import MdiDevices from '~icons/mdi/devices';
import MdiMonitorDashboard from '~icons/mdi/monitor-dashboard';
import MdiPaletteSwatchOutline from '~icons/mdi/palette-swatch-outline';
import MdiServer from '~icons/mdi/server';

/**
 * Badge on the cover: difficulty for a course series, or the topic when the
 * video is a one-off (UI library tour, database, container, ...).
 */
export type CourseLevel =
  | 'Beginner'
  | 'Advanced'
  | 'Project'
  | 'UI'
  | 'Database'
  | 'Container'
  | 'Version Control'
  | 'Runtime'
  | 'Framework'
  | 'API'
  | 'BaaS';

export interface Course {
  title: string;
  description: string;
  link: string;
  cover: string;
  level: CourseLevel;
  year: number;
  tags: string[];
  /** Framework the course belongs to; used to split a track into sections. */
  framework?: string;
}

export interface CourseGroup {
  id: string;
  name: string;
  /** Icon component, imported from a local collection (never a runtime name). */
  icon: Component;
  accent: string;
  accentBg: string;
  hoverBorder: string;
  beamFrom: string;
  beamTo: string;
  courses: Course[];
}

/**
 * Free courses published on Bilibili, grouped by direction.
 * Within each group `courses` is ordered by learning sequence, not by date.
 * Covers live in `public/imgs/courses/` and are named after the course slug.
 */
export const courseGroups: CourseGroup[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: MdiMonitorDashboard,
    accent: 'text-sky-600 dark:text-sky-400',
    accentBg: 'bg-sky-500/10',
    hoverBorder: 'hover:border-sky-400/60',
    beamFrom: '#0ea5e9',
    beamTo: '#818cf8',
    courses: [
      {
        title: 'Vue Concise',
        framework: 'Vue',
        description:
          'Reactivity, component communication and the Composition API: a solid Vue 3 foundation.',
        link: 'https://www.bilibili.com/video/BV1NNrvYQERH/',
        cover: '/imgs/courses/vue-essentials.jpg',
        level: 'Beginner',
        year: 2025,
        tags: ['Vue 3', 'Composition API'],
      },
      {
        title: 'Vue Advanced',
        framework: 'Vue',
        description:
          'Routing, state management, Tailwind and Supabase, building a shippable school admin system.',
        link: 'https://www.bilibili.com/video/BV1XS411c73U',
        cover: '/imgs/courses/vue-advanced.jpg',
        level: 'Advanced',
        year: 2024,
        tags: ['Vue Router', 'Pinia', 'Supabase'],
      },
      {
        title: 'Vue + TypeScript',
        framework: 'Vue',
        description:
          'Typing Vue: props, emits, composables and refactoring a real project with strict TypeScript.',
        link: 'https://www.bilibili.com/video/BV1WRcBeCEAU',
        cover: '/imgs/courses/vue-typescript.jpg',
        level: 'Advanced',
        year: 2025,
        tags: ['TypeScript', 'Vue 3'],
      },
      {
        title: 'Vitest + Vue Testing',
        framework: 'Vue',
        description:
          'Component testing with Vitest and Testing Library: mounting, assertions and a lean setup for Vue projects.',
        link: 'https://www.bilibili.com/video/BV1mNCqBdEHn',
        cover: '/imgs/courses/vue-vitest.jpg',
        level: 'Advanced',
        year: 2025,
        tags: ['Vitest', 'Testing Library'],
      },
      {
        title: 'React Concise',
        framework: 'React',
        description:
          '2026 remake: components, state, effects and data fetching with SWR, ending in a deployed weather app.',
        link: 'https://www.bilibili.com/video/BV1jPvDBxE1C/',
        cover: '/imgs/courses/react-essentials.jpg',
        level: 'Beginner',
        year: 2026,
        tags: ['React 19', 'Vite', 'SWR'],
      },
      {
        title: 'React Advanced',
        framework: 'React',
        description:
          'React Router, zustand / jotai and TanStack Query while building Aedium, a full content platform.',
        link: 'https://www.bilibili.com/video/BV1fS9KBDEoL',
        cover: '/imgs/courses/react-advanced.jpg',
        level: 'Advanced',
        year: 2026,
        tags: ['React Router', 'zustand', 'TanStack Query'],
      },
      {
        title: 'React + TypeScript',
        framework: 'React',
        description:
          'Typing React: DOM events, Zod validation, Redux Toolkit and migrating a real project.',
        link: 'https://www.bilibili.com/video/BV16EADeCEo3',
        cover: '/imgs/courses/react-typescript.jpg',
        level: 'Advanced',
        year: 2025,
        tags: ['TypeScript', 'Zod', 'Redux Toolkit'],
      },
      {
        title: 'Vitest + React Testing',
        framework: 'React',
        description:
          'Testing Library, component rendering and a lean test setup for real frontend projects.',
        link: 'https://www.bilibili.com/video/BV1DoCiBwEit/',
        cover: '/imgs/courses/vitest-react.jpg',
        level: 'Advanced',
        year: 2025,
        tags: ['Vitest', 'Testing Library'],
      },
      {
        title: 'Next.js Concise',
        framework: 'Next.js',
        description:
          'Server Components, streaming, Server Actions, Prisma and Better Auth in one full-stack build.',
        link: 'https://www.bilibili.com/video/BV1d77C6hEdy/',
        cover: '/imgs/courses/nextjs-essentials.jpg',
        level: 'Advanced',
        year: 2026,
        tags: ['Next.js', 'Prisma', 'Better Auth'],
      },
      {
        title: 'Angular Concise',
        framework: 'Angular',
        description:
          'Modern Angular: components and styles, template syntax, dependency injection and signals.',
        link: 'https://www.bilibili.com/video/BV1ZDpJzbELS/',
        cover: '/imgs/courses/angular-essentials.jpg',
        level: 'Beginner',
        year: 2025,
        tags: ['Angular', 'Signals'],
      },
    ],
  },
  {
    id: 'ui-libraries',
    name: 'UI Libraries',
    icon: MdiPaletteSwatchOutline,
    accent: 'text-rose-600 dark:text-rose-400',
    accentBg: 'bg-rose-500/10',
    hoverBorder: 'hover:border-rose-400/60',
    beamFrom: '#fb7185',
    beamTo: '#fbbf24',
    courses: [
      {
        title: 'Tailwind Elements',
        framework: 'General',
        description:
          'Still on Bootstrap? A quick tour of Tailwind Elements and its Tailwind-native components.',
        link: 'https://www.bilibili.com/video/BV1SH4y1X7Cq/',
        cover: '/imgs/courses/ui-tailwind-elements.jpg',
        level: 'UI',
        year: 2023,
        tags: ['General'],
      },
      {
        title: 'Shoelace',
        framework: 'General',
        description:
          'After Microsoft moved away from React, they picked this: a quick tour of Shoelace web components.',
        link: 'https://www.bilibili.com/video/BV1xw411N7hM/',
        cover: '/imgs/courses/ui-shoelace.jpg',
        level: 'UI',
        year: 2023,
        tags: ['General'],
      },
      {
        title: 'StyleX',
        framework: 'General',
        description:
          'The CSS library Facebook uses internally: atomic styles with a typed API.',
        link: 'https://www.bilibili.com/video/BV1RQ4y137Nt/',
        cover: '/imgs/courses/ui-stylex.jpg',
        level: 'UI',
        year: 2023,
        tags: ['General'],
      },
      {
        title: 'NutUI',
        framework: 'General',
        description: "JD's own mobile UI kit: a quick tour of NutUI for Vue.",
        link: 'https://www.bilibili.com/video/BV1op4y1o7cJ/',
        cover: '/imgs/courses/ui-nutui.jpg',
        level: 'UI',
        year: 2023,
        tags: ['General'],
      },
      {
        title: 'shadcn/ui',
        framework: 'General',
        description:
          'A UI library on your own terms: copy-paste components you actually own.',
        link: 'https://www.bilibili.com/video/BV1ye411v7Q2/',
        cover: '/imgs/courses/ui-shadcn-ui.jpg',
        level: 'UI',
        year: 2024,
        tags: ['General'],
      },
      {
        title: 'PrimeUI',
        framework: 'General',
        description:
          'One UI kit that fits every platform: a quick tour of PrimeUI.',
        link: 'https://www.bilibili.com/video/BV1Jp421f7kd/',
        cover: '/imgs/courses/ui-primeui.jpg',
        level: 'UI',
        year: 2024,
        tags: ['General'],
      },
      {
        title: 'Layui',
        framework: 'General',
        description: 'Reborn, with rough edges: a tour of the new Layui.',
        link: 'https://www.bilibili.com/video/BV12p421R764/',
        cover: '/imgs/courses/ui-layui.jpg',
        level: 'UI',
        year: 2024,
        tags: ['General'],
      },
      {
        title: 'Ionic',
        framework: 'General',
        description:
          'Cross-platform really can be this simple: a quick tour of Ionic.',
        link: 'https://www.bilibili.com/video/BV1ix4y1D7Db/',
        cover: '/imgs/courses/ui-ionic.jpg',
        level: 'UI',
        year: 2024,
        tags: ['General'],
      },
      {
        title: 'Flowbite',
        framework: 'General',
        description: 'More than a frontend kit: a quick tour of Flowbite.',
        link: 'https://www.bilibili.com/video/BV1Wm4bemE6H/',
        cover: '/imgs/courses/ui-flowbite.jpg',
        level: 'UI',
        year: 2024,
        tags: ['General'],
      },
      {
        title: 'Preline',
        framework: 'General',
        description:
          'A free ChatGPT-style frontend template: a quick tour of Preline.',
        link: 'https://www.bilibili.com/video/BV13ztDe4ExW/',
        cover: '/imgs/courses/ui-preline.jpg',
        level: 'UI',
        year: 2024,
        tags: ['General'],
      },
      {
        title: 'Tailwind CSS',
        framework: 'General',
        description: 'Tailwind CSS v3 vs v4: what changed and how to migrate.',
        link: 'https://www.bilibili.com/video/BV1sPFNe1Ecw/',
        cover: '/imgs/courses/ui-tailwind-css.jpg',
        level: 'UI',
        year: 2025,
        tags: ['General'],
      },
      {
        title: 'daisyUI',
        framework: 'General',
        description:
          'First look at daisyUI v5: class-name components on top of Tailwind.',
        link: 'https://www.bilibili.com/video/BV1fY9JY8E5x/',
        cover: '/imgs/courses/ui-daisyui.jpg',
        level: 'UI',
        year: 2025,
        tags: ['General'],
      },
      {
        title: 'Vant UI',
        framework: 'Vue',
        description:
          'A quick tour of Vant UI, the mobile component kit for Vue.',
        link: 'https://www.bilibili.com/video/BV13C4y1d7HH/',
        cover: '/imgs/courses/ui-vant-ui.jpg',
        level: 'UI',
        year: 2023,
        tags: ['Vue'],
      },
      {
        title: 'Equal UI',
        framework: 'Vue',
        description: 'A clean Vue 3 component library: a tour of Equal UI.',
        link: 'https://www.bilibili.com/video/BV1Gy4y1A7CM/',
        cover: '/imgs/courses/ui-equal-ui.jpg',
        level: 'UI',
        year: 2023,
        tags: ['Vue'],
      },
      {
        title: 'Varlet',
        framework: 'Vue',
        description:
          'Recommended by Evan Young: a quick tour of Varlet for Vue 3.',
        link: 'https://www.bilibili.com/video/BV1EK42187JC/',
        cover: '/imgs/courses/ui-varlet.jpg',
        level: 'UI',
        year: 2024,
        tags: ['Vue'],
      },
      {
        title: 'Quasar',
        framework: 'Vue',
        description: 'Recommended by the Vue team: a quick tour of Quasar.',
        link: 'https://www.bilibili.com/video/BV1im411f7gW/',
        cover: '/imgs/courses/ui-quasar.jpg',
        level: 'UI',
        year: 2024,
        tags: ['Vue'],
      },
      {
        title: 'Vuetify',
        framework: 'Vue',
        description: 'Still on Element UI? A quick tour of Vuetify.',
        link: 'https://www.bilibili.com/video/BV1eK421v7aL/',
        cover: '/imgs/courses/ui-vuetify.jpg',
        level: 'UI',
        year: 2024,
        tags: ['Vue'],
      },
      {
        title: 'Inspira UI',
        framework: 'Vue',
        description:
          'Gorgeous and elegant: a quick tour of Inspira UI for Vue.',
        link: 'https://www.bilibili.com/video/BV1vwAeenEFo/',
        cover: '/imgs/courses/ui-inspira-ui.jpg',
        level: 'UI',
        year: 2025,
        tags: ['Vue'],
      },
      {
        title: 'Elastic UI',
        framework: 'React',
        description:
          'A quick tour of Elastic UI, the design system behind Elasticsearch.',
        link: 'https://www.bilibili.com/video/BV12Q4y1n7ms/',
        cover: '/imgs/courses/ui-elastic-ui.jpg',
        level: 'UI',
        year: 2023,
        tags: ['React'],
      },
      {
        title: 'Mantine UI',
        framework: 'React',
        description: 'Buttery smooth: a quick tour of Mantine UI.',
        link: 'https://www.bilibili.com/video/BV1t94y1M7uU/',
        cover: '/imgs/courses/ui-mantine-ui.jpg',
        level: 'UI',
        year: 2024,
        tags: ['React'],
      },
      {
        title: 'Actify',
        framework: 'React',
        description: 'A Vuetify-style kit for React: a quick tour of Actify.',
        link: 'https://www.bilibili.com/video/BV1V5411i7yp/',
        cover: '/imgs/courses/ui-actify.jpg',
        level: 'UI',
        year: 2024,
        tags: ['React'],
      },
      {
        title: 'Mamba UI',
        framework: 'React',
        description: 'Unconstrained: a quick tour of Mamba UI.',
        link: 'https://www.bilibili.com/video/BV1HW4y1F7fF/',
        cover: '/imgs/courses/ui-mamba-ui.jpg',
        level: 'UI',
        year: 2024,
        tags: ['React'],
      },
      {
        title: 'Keep React',
        framework: 'React',
        description: 'One to watch: a quick tour of keep-react.',
        link: 'https://www.bilibili.com/video/BV1pe411Y7Aj/',
        cover: '/imgs/courses/ui-keep-react.jpg',
        level: 'UI',
        year: 2024,
        tags: ['React'],
      },
      {
        title: 'Semi Design',
        framework: 'React',
        description: 'Open sourced by Douyin: a quick tour of Semi Design.',
        link: 'https://www.bilibili.com/video/BV1av421k7jR/',
        cover: '/imgs/courses/ui-semi-design.jpg',
        level: 'UI',
        year: 2024,
        tags: ['React'],
      },
      {
        title: 'Material UI',
        framework: 'React',
        description:
          'The best React component library? A quick tour of Material UI.',
        link: 'https://www.bilibili.com/video/BV1Ci421Q72o/',
        cover: '/imgs/courses/ui-material-ui.jpg',
        level: 'UI',
        year: 2024,
        tags: ['React'],
      },
      {
        title: 'Magic UI',
        framework: 'React',
        description: 'First look at Magic UI: animated React components.',
        link: 'https://www.bilibili.com/video/BV1Q8w6eaEvE/',
        cover: '/imgs/courses/ui-magic-ui.jpg',
        level: 'UI',
        year: 2025,
        tags: ['React'],
      },
      {
        title: 'Chakra UI',
        framework: 'React',
        description: 'First look at Chakra UI v3.',
        link: 'https://www.bilibili.com/video/BV1bVFfeuEJg/',
        cover: '/imgs/courses/ui-chakra-ui.jpg',
        level: 'UI',
        year: 2025,
        tags: ['React'],
      },
      {
        title: 'HeroUI',
        framework: 'React',
        description:
          'Flexibility and speed in balance: a quick tour of HeroUI (formerly NextUI).',
        link: 'https://www.bilibili.com/video/BV1nMz7BEEyV/',
        cover: '/imgs/courses/ui-heroui.jpg',
        level: 'UI',
        year: 2026,
        tags: ['React'],
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: MdiServer,
    accent: 'text-emerald-600 dark:text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    hoverBorder: 'hover:border-emerald-400/60',
    beamFrom: '#10b981',
    beamTo: '#22d3ee',
    courses: [
      {
        title: 'Git Concise',
        description:
          'Commits, branches and GitHub Actions: version control that actually fits daily work.',
        link: 'https://www.bilibili.com/video/BV1Hkr7YYEh8/',
        cover: '/imgs/courses/git-essentials.jpg',
        level: 'Version Control',
        year: 2025,
        tags: ['Git', 'GitHub Actions'],
      },
      {
        title: 'Node.js Concise',
        description:
          'File I/O, HTTP servers, Express, databases and JWT: a backend service built step by step.',
        link: 'https://www.bilibili.com/video/BV1GCoBY7ES3',
        cover: '/imgs/courses/nodejs-essentials.jpg',
        level: 'Beginner',
        year: 2025,
        tags: ['Node.js', 'Express', 'JWT'],
      },
      {
        title: 'Node.js + TypeScript',
        description:
          'TS config, runners, Express and Drizzle: migrating an existing project to type safety.',
        link: 'https://www.bilibili.com/video/BV13HedzLEMR',
        cover: '/imgs/courses/nodejs-typescript.jpg',
        level: 'Advanced',
        year: 2025,
        tags: ['TypeScript', 'Drizzle'],
      },
      {
        title: 'NestJS Concise',
        description:
          'Modules, dependency injection, controllers and services: enterprise layering explained.',
        link: 'https://www.bilibili.com/video/BV1DbcMzbEkw/',
        cover: '/imgs/courses/nestjs-essentials.jpg',
        level: 'Advanced',
        year: 2026,
        tags: ['NestJS', 'DI', 'IoC'],
      },
      {
        title: 'PostgreSQL Quick Start',
        description:
          'Tables, indexes and queries: the fundamentals of a relational database.',
        link: 'https://www.bilibili.com/video/BV1MrKpzLE2t/',
        cover: '/imgs/courses/postgresql-quick-start.jpg',
        level: 'Database',
        year: 2025,
        tags: ['PostgreSQL', 'SQL'],
      },
      {
        title: 'Docker Concise',
        description:
          'Images, containers and compose: packaging a local service into a deployable artifact.',
        link: 'https://www.bilibili.com/video/BV1vxcweoEJS/',
        cover: '/imgs/courses/docker-essentials.jpg',
        level: 'Container',
        year: 2025,
        tags: ['Docker', 'Deployment'],
      },
    ],
  },
  {
    id: 'cross-platform',
    name: 'Cross-platform',
    icon: MdiDevices,
    accent: 'text-violet-600 dark:text-violet-400',
    accentBg: 'bg-violet-500/10',
    hoverBorder: 'hover:border-violet-400/60',
    beamFrom: '#8b5cf6',
    beamTo: '#ec4899',
    courses: [
      {
        title: 'React Native Concise',
        description:
          'Expo Router, NativeWind, Stack / Tabs and list rendering: one codebase on mobile.',
        link: 'https://www.bilibili.com/video/BV1Y38w6BEGY/',
        cover: '/imgs/courses/react-native-essentials.jpg',
        level: 'Advanced',
        year: 2026,
        tags: ['React Native', 'Expo', 'NativeWind'],
      },
      {
        title: 'Electron Concise',
        description:
          'Scaffold choices, framework integration, window management and custom title bars.',
        link: 'https://www.bilibili.com/video/BV1gMpE6FEG7/',
        cover: '/imgs/courses/electron-essentials.jpg',
        level: 'Advanced',
        year: 2026,
        tags: ['Electron', 'Desktop'],
      },
    ],
  },
  {
    id: 'saas-baas',
    name: 'SaaS / BaaS',
    icon: MdiCloudOutline,
    accent: 'text-amber-600 dark:text-amber-400',
    accentBg: 'bg-amber-500/10',
    hoverBorder: 'hover:border-amber-400/60',
    beamFrom: '#f59e0b',
    beamTo: '#f97316',
    courses: [
      {
        title: 'Supabase in Full',
        description:
          'A frontend is enough: database, auth, storage and realtime subscriptions in one setup.',
        link: 'https://www.bilibili.com/video/BV1LJ4m1K7SX/',
        cover: '/imgs/courses/supabase-in-full.jpg',
        level: 'BaaS',
        year: 2024,
        tags: ['Supabase', 'BaaS', 'Database'],
      },
      {
        title: 'Convex Quick Start',
        description:
          'A reactive backend you never deploy: schema, queries, mutations and live subscriptions.',
        link: 'https://www.bilibili.com/video/BV1oaGX65ED6/',
        cover: '/imgs/courses/convex-quick-start.jpg',
        level: 'BaaS',
        year: 2026,
        tags: ['Convex', 'BaaS', 'Database'],
      },
      {
        title: 'PostgREST Quick Start',
        description:
          'Turn PostgreSQL into a REST API and skip one backend layer.',
        link: 'https://www.bilibili.com/video/BV1vHxMzhEPD',
        cover: '/imgs/courses/postgrest-quick-start.jpg',
        level: 'API',
        year: 2025,
        tags: ['PostgREST', 'PostgreSQL', 'Database'],
      },
    ],
  },
];

export const roadmap = {
  title: 'Full-stack JS Roadmap',
  link: 'https://www.bilibili.com/video/BV1KXghzyEUM',
  cover: '/imgs/courses/roadmap.jpg',
  year: 2025,
};
