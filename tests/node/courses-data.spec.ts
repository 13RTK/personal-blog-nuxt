import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { courseGroups } from '~/data/courses';

const courses = courseGroups.flatMap((group) => group.courses);

describe('course catalog', () => {
  it('has unique group ids', () => {
    const ids = courseGroups.map((group) => group.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has unique course links', () => {
    const links = courses.map((course) => course.link);
    expect(new Set(links).size).toBe(links.length);
  });

  it('gives every course complete metadata', () => {
    for (const course of courses) {
      expect(course.title.trim()).not.toBe('');
      expect(course.description.trim()).not.toBe('');
      expect(course.link).toMatch(/^https:\/\//);
      expect(course.tags.length).toBeGreaterThan(0);
      expect(course.level.trim()).not.toBe('');
      expect(course.year).toBeGreaterThanOrEqual(2020);
      expect(course.year).toBeLessThanOrEqual(new Date().getFullYear() + 1);
    }
  });

  it('references an existing cover for every course', () => {
    const missing = courses
      .map((course) => course.cover)
      .filter((cover) => !existsSync(resolve('public', cover.slice(1))));

    expect(missing).toEqual([]);
  });
});
