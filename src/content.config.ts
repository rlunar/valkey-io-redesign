import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const categories = ['Announcements', 'Technical Deep Dive', 'How-to', 'Community Highlight', 'Events'] as const;

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  blog: defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
      title: z.string(),
      description: z.string().default(''),
      date: z.coerce.date(),
      authors: z.array(z.string()).default([]),
      category: z.enum(categories),
      image: z.string().optional(),
      featured: z.boolean().default(false),
      languages: z.array(z.string()).optional(),
      source: z.string().optional(),
    }),
  }),
};
