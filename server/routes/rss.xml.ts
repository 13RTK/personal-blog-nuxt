import { blogFeed, blogPosts } from '#shared/data/blog';
import { siteUrl } from '#shared/data/site';
import { renderRss } from '#shared/utils/rss';

export default defineEventHandler((event) => {
  assertMethod(event, 'GET', true);

  return renderRss(blogFeed, blogPosts, siteUrl);
});
