import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { courseGroups } from '~/data/courses';
import variants from '~/data/image-variants.json';
import { srcsetFor } from '~/lib/images';

interface Variant {
  url: string;
  width: number;
}

const manifest = variants as Record<string, Variant[]>;
const covers = courseGroups.flatMap((group) =>
  group.courses.map((course) => course.cover),
);
const blogCovers = ['/imgs/blogs/vitest-browser-mode.webp'];

describe('image variants', () => {
  it('has a manifest entry for every cover', () => {
    for (const cover of [...covers, ...blogCovers]) {
      expect(manifest[cover]).toBeDefined();
    }
  });

  it('points every entry at an existing file', () => {
    const missing = Object.values(manifest)
      .flat()
      .map((variant) => variant.url)
      .filter((url) => !existsSync(resolve('public', url.slice(1))));

    expect(missing).toEqual([]);
  });

  it('orders entries by ascending width and ends with the original', () => {
    for (const [source, entries] of Object.entries(manifest)) {
      const widths = entries.map((entry) => entry.width);
      expect(widths).toEqual(widths.toSorted((a, b) => a - b));
      expect(entries.at(-1)?.url).toBe(source);
    }
  });

  it('builds a width descriptor srcset', () => {
    const srcset = srcsetFor('/imgs/courses/convex-quick-start.jpg');

    expect(srcset).toMatch(
      /\/imgs\/courses\/convex-quick-start-480\.webp 480w/,
    );
    expect(srcset).toMatch(
      /\/imgs\/courses\/convex-quick-start-960\.webp 960w/,
    );
    expect(srcset?.endsWith('1218w')).toBe(true);
  });

  it('returns undefined when there is nothing to choose from', () => {
    expect(srcsetFor('/imgs/courses/does-not-exist.jpg')).toBeUndefined();
  });
});
