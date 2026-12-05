export const blogFeed = {
  path: '/rss.xml',
  type: 'application/rss+xml',
  title: "Alex John's Blog",
  description: 'Articles on web development and testing by Alex John.',
  language: 'en',
} as const;

export const blogPosts = [
  {
    id: 'vitest',
    title: 'Why should you use vitest browser mode right now?',
    url: 'https://medium.com/@fswwdza/why-should-you-use-vitest-browser-mode-right-now-b89b96a8f954',
    guid: 'https://medium.com/p/b89b96a8f954',
    publishedAt: '2025-11-11T14:26:46Z',
    readingMinutes: 5,
    summary:
      'Run Vitest tests in a real browser and see how that simplifies testing with APIs like matchMedia and ResizeObserver.',
    tags: ['Vitest', 'React', 'jsdom', 'Vite', 'TypeScript'],
    cover: {
      src: '/imgs/blogs/vitest-browser-mode.webp',
      alt: 'Vitest 4.0',
      width: 1000,
      height: 502,
    },
  },
];
