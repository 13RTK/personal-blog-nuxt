import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

type Messages = Record<string, unknown>;

const en = JSON.parse(
  readFileSync(resolve('i18n/locales/en.json'), 'utf8'),
) as Messages;
const zh = JSON.parse(
  readFileSync(resolve('i18n/locales/zh.json'), 'utf8'),
) as Messages;

function flatten(value: Messages, prefix = ''): Map<string, unknown> {
  const entries = new Map<string, unknown>();

  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === 'object' && !Array.isArray(child)) {
      for (const [nested, leaf] of flatten(child as Messages, path)) {
        entries.set(nested, leaf);
      }
    } else {
      entries.set(path, child);
    }
  }

  return entries;
}

const enKeys = flatten(en);
const zhKeys = flatten(zh);

describe('locale messages', () => {
  it('translates every English key', () => {
    const missing = [...enKeys.keys()].filter((key) => !zhKeys.has(key));
    expect(missing).toEqual([]);
  });

  it('has no empty message', () => {
    const empty = [...enKeys, ...zhKeys].filter(
      ([, value]) => typeof value !== 'string' || value.trim() === '',
    );
    expect(empty).toEqual([]);
  });

  it('only adds Chinese keys in the namespaces that need them', () => {
    const allowedPrefixes = ['catalog.', 'blogs.summaries.', 'courses.tags.'];
    const unexpected = [...zhKeys.keys()].filter(
      (key) =>
        !enKeys.has(key) &&
        !allowedPrefixes.some((prefix) => key.startsWith(prefix)),
    );
    expect(unexpected).toEqual([]);
  });

  it('translates every catalog entry into Chinese', () => {
    const catalog = zh.catalog as Record<
      string,
      { title?: string; description?: string }
    >;

    const untranslated = Object.entries(catalog)
      .filter(([, entry]) => {
        const fields = [entry.description, entry.title].filter(
          (field): field is string => typeof field === 'string',
        );
        return fields.some((field) => !/\p{Script=Han}/u.test(field));
      })
      .map(([slug]) => slug);

    expect(untranslated).toEqual([]);
  });
});
