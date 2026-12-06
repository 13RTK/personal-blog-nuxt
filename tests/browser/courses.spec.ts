import { render } from '@nuxt/test-utils/browser';
import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import App from '~/app.vue';
import AppleBlurImage from '~/components/ui/apple-card/AppleBlurImage.vue';
import { courseGroups, type Course } from '~/data/courses';
import type enLocale from '../../i18n/locales/en.json';
import enMessages from '../../i18n/locales/en.json?raw';
import type zhLocale from '../../i18n/locales/zh.json';
import zhMessages from '../../i18n/locales/zh.json?raw';

// Read the original messages rather than the compiled i18n message ASTs.
const en = JSON.parse(enMessages) as typeof enLocale;
const zh = JSON.parse(zhMessages) as typeof zhLocale & {
  catalog: Record<string, { title?: string; description: string }>;
};
const localeMessages = { en, zh };
const courseRoutes = [
  { route: '/courses', locale: 'en' },
  { route: '/zh/courses', locale: 'zh' },
] as const;

const courses = courseGroups.flatMap((group) => group.courses);
const frontendTrack = courseGroups.find((group) => group.id === 'frontend')!;
const convex = courses.find(
  (course) => courseSlug(course) === 'convex-quick-start',
)!;
const vue = frontendTrack.courses.find(
  (course) => courseSlug(course) === 'vue-essentials',
)!;
const databaseTag = convex.tags.find(
  (tag) => tag.toLowerCase() === 'database',
)!;

const requiredChineseTitles = new Set([
  'convex-quick-start',
  'vue-essentials',
  'vue-typescript',
  'react-typescript',
  'nodejs-typescript',
]);

function courseSlug(course: Course) {
  return course.cover
    .split('/')
    .pop()!
    .replace(/\.[^.]+$/, '');
}

describe('course card translations', () => {
  it.each(courseRoutes)(
    'renders the complete catalog on $route',
    async ({ route, locale }) => {
      const screen = await render(App, { route });
      await expect
        .element(
          screen.getByRole('heading', {
            level: 1,
            name: localeMessages[locale].navigation.courses,
            exact: true,
          }),
        )
        .toBeVisible();

      const links = screen.container.querySelectorAll<HTMLAnchorElement>(
        'main li a[href*="bilibili.com/video/"]',
      );
      expect(links).toHaveLength(courses.length);
      const cardsByUrl = new Map(
        [...links].map((link) => [link.href, link.closest('li')]),
      );

      const missingTranslations = courses.flatMap((course) => {
        if (locale !== 'zh') return [];

        const slug = courseSlug(course);
        const translation = zh.catalog[slug];
        const problems: string[] = [];
        if (!/\p{Script=Han}/u.test(translation?.description ?? '')) {
          problems.push(`${slug} Chinese description`);
        }
        if (
          requiredChineseTitles.has(slug) &&
          !/\p{Script=Han}/u.test(translation?.title ?? '')
        ) {
          problems.push(`${slug} Chinese title`);
        }
        return problems;
      });
      expect(missingTranslations).toEqual([]);

      for (const course of courses) {
        const slug = courseSlug(course);
        const translation = locale === 'zh' ? zh.catalog[slug] : undefined;
        const card = cardsByUrl.get(new URL(course.link).href);
        const title = translation?.title ?? course.title;
        const description = translation?.description ?? course.description;
        expect(card, `${slug} rendered card`).toBeTruthy();
        expect(
          [...card!.querySelectorAll('h3')].map((heading) =>
            heading.textContent.trim(),
          ),
        ).toEqual([title, title]);
        expect(card!.querySelector('p')?.textContent.trim()).toBe(description);
        expect(card!.querySelector('img')?.alt).toBe(title);
      }
    },
  );

  it.each(courseRoutes)(
    'opens and closes localized Convex details on $route',
    async ({ route, locale }) => {
      const messages = localeMessages[locale].courses;
      const title =
        locale === 'zh' ? zh.catalog[courseSlug(convex)].title! : convex.title;
      const tag = locale === 'zh' ? zh.courses.tags.database : databaseTag;
      const screen = await render(App, { route });
      const showButton = screen.getByRole('button', {
        name: messages.showDetails.replace('{title}', () => title),
        exact: true,
      });
      await showButton.click();
      const hideButton = screen.getByRole('button', {
        name: messages.hideDetails.replace('{title}', () => title),
        exact: true,
      });
      await expect.element(hideButton).toBeVisible();

      const card = hideButton.element().closest('li')!;
      const watchLink = card.querySelector('a')!;
      const tags = [...card.querySelectorAll('span')].map((span) =>
        span.textContent.trim(),
      );
      expect(tags).toContain(tag);
      expect(card.querySelector('img')?.alt).toBe(title);
      await expect
        .element(watchLink)
        .toHaveAccessibleName(messages.watchOnBilibili);
      await expect.element(watchLink).toHaveAttribute('href', convex.link);
      await expect.element(watchLink).toHaveAttribute('target', '_blank');
      await expect
        .poll(() => getComputedStyle(watchLink).pointerEvents)
        .toBe('auto');

      await hideButton.click();
      await expect.element(showButton).toBeVisible();
      await expect
        .poll(() => getComputedStyle(watchLink).pointerEvents)
        .toBe('none');
    },
  );
});

describe('mobile course navigation', () => {
  it('dismisses the category menu and returns to the title after a category jump', async () => {
    const screen = await render(App, { route: '/courses' });
    const menu = screen.getByRole('navigation', {
      name: en.courses.categories,
    });
    const trigger = menu.getByText(en.courses.categories, { exact: true });
    const backend = menu.getByRole('link', {
      name: en.courses.groups.backend,
      exact: true,
    });

    await trigger.click();
    await expect.element(backend).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect.element(backend).not.toBeInTheDocument();

    await trigger.click();
    await backend.click();
    await expect.element(backend).not.toBeInTheDocument();
    const backToTop = screen.getByRole('button', {
      name: en.courses.backToTop,
      exact: true,
    });
    await backToTop.click();
    await expect
      .element(
        screen.getByRole('heading', {
          name: en.navigation.courses,
          exact: true,
        }),
      )
      .toHaveFocus();
    await expect.poll(() => window.scrollY).toBe(0);
  });

  it('opens a topic from the learning guide and returns from the course list', async () => {
    const screen = await render(App, { route: '/courses' });
    const guide = screen.getByRole('button', {
      name: en.courses.howToStart,
      exact: true,
    });
    const dialog = page.getByRole('dialog');
    const frontend = dialog.getByRole('button', {
      name: `${en.courses.startTracks.frontend} ${frontendTrack.courses.length}`,
      exact: true,
    });

    await guide.click();
    await frontend.click();
    await dialog
      .getByRole('button', { name: en.courses.allTracks, exact: true })
      .click();
    await frontend.click();
    const vueCourseCount = frontendTrack.courses.filter(
      (course) => course.framework === vue.framework,
    ).length;
    await dialog
      .getByRole('button', {
        name: `${vue.framework} ${vueCourseCount}`,
        exact: true,
      })
      .click();
    await expect.element(dialog).not.toBeInTheDocument();

    const backToTop = screen.getByRole('button', {
      name: en.courses.backToTop,
      exact: true,
    });
    await backToTop.click();
    await expect.poll(() => window.scrollY).toBe(0);
  });
});

describe('course card interaction', () => {
  it('reveals localized details on desktop hover', async () => {
    await page.viewport(1280, 900);
    try {
      const screen = await render(App, { route: '/zh/courses' });
      const cover = screen.getByRole('img', {
        name: zh.catalog[courseSlug(vue)].title,
        exact: true,
      });
      const card = cover.element().closest('li')!;
      const watchLink = card.querySelector('a')!;
      expect(getComputedStyle(card.querySelector('button')!).display).toBe(
        'none',
      );

      await userEvent.hover(card);
      await expect
        .element(watchLink)
        .toHaveAccessibleName(zh.courses.watchOnBilibili);
      await expect
        .poll(() => getComputedStyle(watchLink).pointerEvents)
        .toBe('auto');

      await screen
        .getByRole('heading', { name: zh.navigation.courses, exact: true })
        .hover();
      await expect
        .poll(() => getComputedStyle(watchLink).pointerEvents)
        .toBe('none');
    } finally {
      await page.viewport(390, 844);
    }
  });

  it('clears the loading blur once the course cover loads', async () => {
    const screen = await render(AppleBlurImage, {
      props: {
        src: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==',
        alt: vue.title,
      },
    });
    const cover = screen.getByRole('img', {
      name: vue.title,
      exact: true,
    });
    await expect.element(cover).toHaveClass('blur-0');
    expect((cover.element() as HTMLImageElement).naturalWidth).toBeGreaterThan(
      0,
    );
  });
});
