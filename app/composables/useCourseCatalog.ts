import MdiWidgetsOutline from '~icons/mdi/widgets-outline';
import { courseGroups, type Course } from '~/data/courses';
import {
  sectionAnchor,
  sectionFramework,
  sectionsOf,
  type CourseSection,
} from '~/lib/course-sections';

// Entry points offered by the "How to start" modal, in teaching order.
const startTrackIds = [
  'frontend',
  'backend',
  'cross-platform',
  'ui-libraries',
] as const;

const startTracks = startTrackIds.map((id) => {
  const group = courseGroups.find((item) => item.id === id);
  return {
    id,
    icon: group?.icon ?? MdiWidgetsOutline,
    accent: group?.accent ?? 'text-primary',
    accentBg: group?.accentBg ?? 'bg-primary/10',
    count: group?.courses.length ?? 0,
  };
});

/**
 * Localized labels and derived navigation data for the course catalog.
 * Everything here is read-only; UI state lives in `useCoursePage`.
 */
export function useCourseCatalog() {
  const { t, te } = useI18n();

  function courseText(course: Course, field: 'title' | 'description') {
    const slug = course.cover
      .split('/')
      .pop()
      ?.replace(/\.[^.]+$/, '');
    const key = `catalog.${slug}.${field}`;
    return te(key) ? t(key) : course[field];
  }

  function levelLabel(level: Course['level']) {
    return t(`courses.levels.${level.toLowerCase().replace(' ', '-')}`);
  }

  function tagLabel(tag: string) {
    const key =
      tag === 'General'
        ? 'courses.general'
        : `courses.tags.${tag.toLowerCase().replaceAll(' ', '-')}`;
    return te(key) ? t(key) : tag;
  }

  function sectionLabel(section: CourseSection) {
    const framework = sectionFramework(section);
    return framework === 'General' ? t('courses.general') : framework;
  }

  function topicsOf(id: string) {
    const group = courseGroups.find((item) => item.id === id);
    if (!group) return [];
    return sectionsOf(group)
      .filter((section) => section.frameworks.length > 0)
      .map((section) => ({
        id: sectionAnchor(group, section),
        label: sectionLabel(section) ?? t(`courses.groups.${group.id}`),
        count: section.courses.length,
      }));
  }

  const tocGroups = computed(() =>
    courseGroups.map((group) => ({
      id: group.id,
      label: t(`courses.groups.${group.id}`),
      icon: group.icon,
      color: group.beamFrom,
      count: group.courses.length,
      sections: sectionsOf(group)
        .filter((section) => section.frameworks.length > 0)
        .map((section) => ({
          id: sectionAnchor(group, section),
          label: sectionLabel(section) ?? t(`courses.groups.${group.id}`),
          count: section.courses.length,
        })),
    })),
  );

  return {
    startTracks,
    courseText,
    levelLabel,
    tagLabel,
    sectionLabel,
    topicsOf,
    tocGroups,
  };
}
