import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const tutorialGoals = ['Caching', 'Application patterns', 'Messaging', 'Search and AI', 'Operations', 'Migrate'] as const;

export const categories = ['Announcements', 'Technical Deep Dive', 'How-to', 'Community Highlight', 'Events'] as const;

export const collections = {
  authors: defineCollection({
    // Keep the file name as the id so URLs match valkey.io (/authors/Shirkulk007/).
    loader: glob({ base: './src/content/authors', pattern: '*.md', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
    schema: z.object({
      name: z.string(),
      github: z.string().optional(),
      photo: z.string().optional(),
      tsc: z.object({ affiliation: z.string().optional(), position: z.string().optional() }).optional(),
    }),
  }),
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // Hands-on tutorials (proposal 04, phase B). Code lives in examples/tutorials/<slug>/
  // and is run against a real server by scripts/test-tutorials.mjs.
  tutorials: defineCollection({
    loader: glob({ base: './src/content/tutorials', pattern: '*.mdx' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      goal: z.enum(tutorialGoals),
      level: z.enum(['beginner', 'intermediate', 'advanced']),
      minutes: z.number().int().positive(),
      valkey: z.string(),
      languages: z.array(z.string()).default([]),
      prerequisites: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
      related: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    }),
  }),
  // Site pages imported from valkey-io.github.io (scripts/import-content.mjs --only site).
  pages: defineCollection({
    loader: glob({ base: './src/content/pages', pattern: '*.md' }),
    schema: z.object({
      title: z.string(),
      description: z.string().optional(),
      stateFile: z.string().optional(),
      fsBaseUrl: z.string().optional(),
      fsBaseFs: z.string().optional(),
    }),
  }),
  events: defineCollection({
    loader: glob({ base: './src/content/events', pattern: '*.md' }),
    schema: z.object({
      title: z.string(),
      date: z.coerce.date(),
      type: z.enum(['first-party', 'third-party', 'meetup-hackathon']).catch('third-party'),
      location: z.string().optional(),
      locationUrl: z.string().url().optional(),
      externalUrl: z.string().url().optional(),
      logo: z.string().optional(),
      // Conference page fields. `agenda` switches /events/<slug>/ to the conference layout.
      curated: z.boolean().optional(), // hand-written: the content importer keeps it
      subtitle: z.string().optional(),
      image: z.string().optional(),
      imageCredit: z.string().optional(),
      eventUrl: z.string().url().optional(),
      registerUrl: z.string().url().optional(),
      dateLabels: z.object({ zh: z.string(), en: z.string() }).optional(),
      venue: z.object({ zh: z.string(), en: z.string() }).optional(),
      timezone: z.string().optional(),
      agenda: z.array(z.object({
        time: z.string(),
        title: z.string(),
        titleZh: z.string().optional(),
        speakers: z.string().optional(),
        speakersZh: z.string().optional(),
        kind: z.enum(['session', 'break', 'social']).default('session'),
      })).optional(),
    }),
  }),
  community: defineCollection({
    loader: glob({ base: './src/content/community', pattern: '*.md' }),
    schema: z.object({
      title: z.string(),
      description: z.string().optional(),
      cards: z.array(z.object({
        icon: z.string().optional(),
        title: z.string(),
        description: z.string().optional(),
        links: z.array(z.object({ url: z.string(), text: z.string() })).default([]),
      })).default([]),
    }),
  }),
  participants: defineCollection({
    loader: glob({ base: './src/content/participants', pattern: '*.md' }),
    schema: z.object({ name: z.string(), link: z.string().url(), image: z.string().optional(), alt: z.string().optional() }),
  }),
  blog: defineCollection({
    // Keep the file name as the id: valkey.io (Zola slugify paths = "safe") keeps
    // case, dots and underscores, e.g. /blog/valkey-9.2-release/, /blog/ValkeyConf2026/.
    loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}', generateId: ({ entry }) => entry.replace(/(\/index)?\.mdx?$/, '') }),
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
