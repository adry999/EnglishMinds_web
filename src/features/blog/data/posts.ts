import { getCollection, type CollectionEntry } from 'astro:content';
import { draftsVisible, siteEnv } from '@shared/seo/site-env';
import { sortNewestFirst } from '../model/sort-newest-first';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => draftsVisible(import.meta.env.DEV, siteEnv(import.meta.env.SITE_ENV)) || !data.draft);
  return sortNewestFirst(posts);
}
