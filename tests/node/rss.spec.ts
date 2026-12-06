import { describe, expect, it } from 'vitest';
import { blogFeed, blogPosts } from '../../shared/data/blog';
import { escapeXml, renderRss, type RssItem } from '../../shared/utils/rss';

const siteUrl = 'https://hdalex.top';

function item(overrides: Partial<RssItem> = {}): RssItem {
  return {
    title: 'Post',
    url: 'https://example.com/post',
    guid: 'https://example.com/post',
    summary: 'Summary',
    publishedAt: '2026-01-01T00:00:00Z',
    tags: ['Vue'],
    ...overrides,
  };
}

describe('renderRss', () => {
  it('renders the real feed with one item per post', () => {
    const xml = renderRss(blogFeed, blogPosts, siteUrl);

    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain(`<title>${escapeXml(blogFeed.title)}</title>`);
    expect(xml).toContain(`<link>${siteUrl}/blogs</link>`);
    expect(xml).toContain(
      `<atom:link href="${siteUrl}${blogFeed.path}" rel="self" type="${blogFeed.type}" />`,
    );
    expect(xml.match(/<item>/g)).toHaveLength(blogPosts.length);
  });

  it('orders items newest first', () => {
    const xml = renderRss(
      blogFeed,
      [
        item({ title: 'Older', publishedAt: '2025-01-01T00:00:00Z' }),
        item({ title: 'Newer', publishedAt: '2026-01-01T00:00:00Z' }),
      ],
      siteUrl,
    );

    expect(xml.indexOf('<title>Newer</title>')).toBeLessThan(
      xml.indexOf('<title>Older</title>'),
    );
  });

  it('writes categories and a UTC pubDate', () => {
    const xml = renderRss(
      blogFeed,
      [item({ tags: ['Vue', 'Vitest'], publishedAt: '2026-01-02T03:04:05Z' })],
      siteUrl,
    );

    expect(xml).toContain('<category>Vue</category>');
    expect(xml).toContain('<category>Vitest</category>');
    expect(xml).toContain(
      `<pubDate>${new Date('2026-01-02T03:04:05Z').toUTCString()}</pubDate>`,
    );
  });

  it('escapes XML entities in every text field', () => {
    const raw = `A & B <C> "D" 'E'`;
    const xml = renderRss(
      blogFeed,
      [
        item({
          title: raw,
          url: `https://example.com/?a=1&b=2`,
          summary: raw,
          tags: [raw],
        }),
      ],
      siteUrl,
    );

    expect(xml).toContain('A &amp; B &lt;C&gt; &quot;D&quot; &apos;E&apos;');
    expect(xml).toContain('https://example.com/?a=1&amp;b=2');
    expect(xml).not.toContain('<C>');
  });
});
