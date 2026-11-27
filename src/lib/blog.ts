import { getCollection, type CollectionEntry } from 'astro:content';
import authorsData from '../data/legacy/authors.json';
import { categories } from '../content.config';

export type Post = CollectionEntry<'blog'>;
export { categories };

export const categorySlug = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

type Author = { id: string; name: string; github?: string; photo?: string };
const authors = authorsData as Record<string, Author>;
export const authorOf = (id: string): Author => authors[id] ?? { id, name: id };
export const authorHref = (id: string): string | undefined => (authors[id] && id !== 'mockup' ? `/authors/${id}/` : undefined);

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const readingMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
