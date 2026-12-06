import { describe, expect, it } from 'vitest';
import { frameworkOf, levelColor, tagColor, tagStyle } from '~/lib/course-meta';

describe('tag colors', () => {
  it('uses the brand color of a known tag', () => {
    expect(tagColor('Vue')).toBe('#42b883');
    expect(tagColor('React')).toBe('#61dafb');
  });

  it('falls back to neutral grey for unknown tags', () => {
    expect(tagColor('Unknown')).toBe('#64748b');
  });

  it('derives the chip style from the tag color', () => {
    const style = tagStyle('Vue');

    expect(style.backgroundColor).toContain('#42b883');
    expect(style.borderColor).toContain('#42b883');
  });
});

describe('level colors', () => {
  it('maps known levels and falls back for unknown ones', () => {
    expect(levelColor('Beginner')).toBe('#10b981');
    expect(levelColor('Nope')).toBe('#64748b');
  });
});

describe('frameworkOf', () => {
  it('returns the framework logo metadata', () => {
    expect(frameworkOf('Vue')).toMatchObject({
      logo: '/imgs/vue.svg',
      color: '#42b883',
    });
    expect(frameworkOf('Next.js').invertDark).toBe(true);
  });

  it('returns an empty fallback', () => {
    expect(frameworkOf('Svelte')).toEqual({ logo: '', color: '#64748b' });
    expect(frameworkOf()).toEqual({ logo: '', color: '#64748b' });
  });
});
