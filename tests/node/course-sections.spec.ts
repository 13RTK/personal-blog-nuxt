import { describe, expect, it } from 'vitest';
import { courseGroups, type CourseGroup } from '~/data/courses';
import {
  familyOf,
  sectionAnchor,
  sectionFramework,
  sectionsOf,
} from '~/lib/course-sections';

function group(overrides: Partial<CourseGroup> = {}): CourseGroup {
  return {
    id: 'test',
    name: 'Test',
    icon: null as unknown as CourseGroup['icon'],
    accent: '',
    accentBg: '',
    hoverBorder: '',
    beamFrom: '#000',
    beamTo: '#fff',
    courses: [],
    ...overrides,
  };
}

function makeCourse(framework?: string) {
  return {
    title: framework ?? 'General',
    description: '',
    link: `https://example.com/${framework ?? 'general'}`,
    cover: '/imgs/courses/roadmap.jpg',
    level: 'Beginner' as const,
    year: 2026,
    tags: ['General'],
    framework,
  };
}

describe('familyOf', () => {
  it('treats Next.js as React', () => {
    expect(familyOf('Next.js')).toBe('React');
    expect(familyOf('React')).toBe('React');
  });

  it('passes other frameworks through and keeps undefined', () => {
    expect(familyOf('Vue')).toBe('Vue');
    expect(familyOf(undefined)).toBeUndefined();
  });
});

describe('sectionsOf', () => {
  it('keeps every course in its original order', () => {
    for (const item of courseGroups) {
      const flattened = sectionsOf(item).flatMap((section) => section.courses);
      expect(flattened.map((course) => course.link)).toEqual(
        item.courses.map((course) => course.link),
      );
    }
  });

  it('cuts a track into consecutive framework runs', () => {
    const sections = sectionsOf(
      group({
        courses: [
          makeCourse('Vue'),
          makeCourse('Vue'),
          makeCourse('React'),
          makeCourse('Next.js'),
          makeCourse(),
          makeCourse('Vue'),
        ],
      }),
    );

    expect(sections.map((section) => section.courses.length)).toEqual([
      2, 2, 1, 1,
    ]);
    expect(sections.map((section) => section.family)).toEqual([
      'Vue',
      'React',
      undefined,
      'Vue',
    ]);
    expect(sections[1]?.frameworks).toEqual(['React', 'Next.js']);
  });

  it('does not merge non-adjacent courses of the same framework', () => {
    const sections = sectionsOf(
      group({
        courses: [makeCourse('Vue'), makeCourse('React'), makeCourse('Vue')],
      }),
    );

    expect(sections).toHaveLength(3);
  });

  it('groups framework-less courses into one unnamed section', () => {
    const sections = sectionsOf(
      group({ courses: [makeCourse(), makeCourse()] }),
    );

    expect(sections).toHaveLength(1);
    expect(sections[0]?.family).toBeUndefined();
    expect(sections[0]?.frameworks).toEqual([]);
  });

  it('returns nothing for an empty group', () => {
    expect(sectionsOf(group())).toEqual([]);
  });
});

describe('sectionFramework', () => {
  it('prefers the family over the raw framework', () => {
    const [section] = sectionsOf(group({ courses: [makeCourse('Next.js')] }));
    expect(section?.frameworks).toEqual(['Next.js']);
    expect(section && sectionFramework(section)).toBe('React');
  });
});

describe('sectionAnchor', () => {
  it('is unique inside every real track', () => {
    for (const item of courseGroups) {
      const anchors = sectionsOf(item)
        .filter((section) => section.frameworks.length > 0)
        .map((section) => sectionAnchor(item, section));

      expect(new Set(anchors).size).toBe(anchors.length);
    }
  });

  it('slugifies the family and falls back to "all"', () => {
    const [next] = sectionsOf(group({ courses: [makeCourse('Next.js')] }));
    const [plain] = sectionsOf(group({ courses: [makeCourse()] }));

    expect(next && sectionAnchor(group({ id: 'frontend' }), next)).toBe(
      'frontend-react',
    );
    expect(plain && sectionAnchor(group({ id: 'backend' }), plain)).toBe(
      'backend-all',
    );
  });
});
