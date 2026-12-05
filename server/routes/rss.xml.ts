import { blogFeed, blogPosts } from '#shared/data/blog';

const siteUrl = 'https://hdalex.top';

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export default defineEventHandler((event) => {
  assertMethod(event, 'GET', true);

  const items = blogPosts.toSorted((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(blogFeed.title)}</title>
    <link>${siteUrl}/blogs</link>
    <description>${escapeXml(blogFeed.description)}</description>
    <language>${blogFeed.language}</language>
    <atom:link href="${siteUrl}${blogFeed.path}" rel="self" type="${blogFeed.type}" />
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
});
