import { render } from '@nuxt/test-utils/browser';
import { expect, it } from 'vitest';
import { page } from 'vitest/browser';
import App from '~/app.vue';
import { courseGroups } from '~/data/courses';
import enMessages from '../../i18n/locales/en.json?raw';
import zhMessages from '../../i18n/locales/zh.json?raw';

const en = JSON.parse(enMessages);
const zh = JSON.parse(zhMessages);
const vueCourse = courseGroups
  .find((group) => group.id === 'frontend')!
  .courses.find((course) => course.framework === 'Vue')!;

it('shows a tooltip and accepts clicks outside the course logo', async () => {
  await page.viewport(1280, 900);
  try {
    const screen = await render(App, { route: '/' });
    const link = screen.getByRole('link', {
      name: vueCourse.framework,
      exact: true,
    });
    const anchor = link.element();
    const logo = anchor.querySelector('img')!;
    const tile = anchor.parentElement!;
    const position = {
      x: anchor.clientWidth * 0.65,
      y: anchor.clientHeight / 2,
    };

    await link.hover({ position });
    expect(logo.matches(':hover')).toBe(false);
    await expect
      .poll(() => getComputedStyle(tile, '::before').opacity)
      .toBe('1');
    expect(tile.dataset.tip).toBe(vueCourse.framework);

    let clickedOutsideLogo = false;
    anchor.addEventListener(
      'click',
      (event) => {
        event.preventDefault();
        clickedOutsideLogo =
          event.target instanceof Element && !event.target.closest('img');
      },
      { once: true },
    );

    await link.click({ position });
    expect(clickedOutsideLogo).toBe(true);
    await expect.element(link).toHaveAttribute('href', vueCourse.link);
    await expect.element(link).toHaveAttribute('target', '_blank');
  } finally {
    await page.viewport(390, 844);
  }
});

it.each([
  { home: '/', courses: '/courses', messages: en },
  { home: '/zh', courses: '/zh/courses', messages: zh },
])(
  'opens the localized course list from $home through the current page',
  async ({ home, courses, messages }) => {
    const screen = await render(App, { route: home });
    const moreCourses = screen.getByRole('link', {
      name: messages.home.moreCourses,
      exact: true,
    });

    await expect.element(moreCourses).toHaveAttribute('href', courses);
    await expect.element(moreCourses).not.toHaveAttribute('target');
    await moreCourses.click();

    await expect
      .element(
        screen.getByRole('heading', {
          name: messages.navigation.courses,
          level: 1,
          exact: true,
        }),
      )
      .toBeVisible();
  },
);
