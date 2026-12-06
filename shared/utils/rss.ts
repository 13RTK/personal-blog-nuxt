export interface RssFeed {
  path: string;
  type: string;
  title: string;
  description: string;
  language: string;
}

export interface RssItem {
  title: string;
  url: string;
  guid: string;
  summary: string;
  publishedAt: string;
  tags: readonly string[];
}

export function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/** RSS 2.0 document, newest item first. */
export function renderRss(
  feed: RssFeed,
  posts: readonly RssItem[],
  siteUrl: string,
) {
  const items = posts.toSorted((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(feed.title)}</title>
    <link>${siteUrl}/blogs</link>
    <description>${escapeXml(feed.description)}</description>
    <language>${feed.language}</language>
    <atom:link href="${siteUrl}${feed.path}" rel="self" type="${feed.type}" />
${items
  .map(
    (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(post.url)}</link>
      <guid>${escapeXml(post.guid)}</guid>
      <description>${escapeXml(post.summary)}</description>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
${post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`).join('\n')}
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`;
}
