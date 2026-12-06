import type { Course, CourseGroup } from '~/data/courses';

/**
 * A run of consecutive courses that share a framework family.
 *
 * Courses keep their learning order, so consecutive courses of the same
 * framework are cut into sections instead of being reordered. Everything
 * without a framework stays in one unnamed section.
 */
export interface CourseSection {
  /** Frameworks whose courses are in this section, in appearance order. */
  frameworks: string[];
  courses: Course[];
  /** Framework family used for grouping (Next.js belongs to React). */
  family?: string;
}

// Next.js is React with opinions, so both share one section.
const frameworkFamilies: Record<string, string> = {
  React: 'React',
  'Next.js': 'React',
};

export function familyOf(framework?: string) {
  return framework ? (frameworkFamilies[framework] ?? framework) : undefined;
}

export function sectionsOf(group: CourseGroup): CourseSection[] {
  const sections: CourseSection[] = [];

  for (const course of group.courses) {
    const family = familyOf(course.framework);
    const last = sections.at(-1);

    if (last && last.family === family) {
      last.courses.push(course);
      if (course.framework && !last.frameworks.includes(course.framework)) {
        last.frameworks.push(course.framework);
      }
    } else {
      sections.push({
        family,
        frameworks: course.framework ? [course.framework] : [],
        courses: [course],
      });
    }
  }

  return sections;
}

// A section is titled by its family, so Next.js courses still read as React.
export function sectionFramework(section: CourseSection) {
  return section.family ?? section.frameworks[0];
}

/** Anchor for the table of contents, one per framework section. */
export function sectionAnchor(group: CourseGroup, section: CourseSection) {
  const label = sectionFramework(section) ?? 'all';
  return `${group.id}-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}
