import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const qa = z.object({ q: z.string(), a: z.string() });

const features = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/features' }),
  schema: z.object({
    track: z.number(),
    short: z.string(),
    title: z.string(),
    seoTitle: z.string().max(51).optional(),
    kicker: z.string(),
    description: z.string().min(120).max(160),
    answer: z.string(),
    accent: z.string(),
    art: z.enum(['rings', 'bars', 'lines', 'grid', 'dots', 'leaf', 'orbit', 'waves', 'stack', 'spark']),
    facts: z.array(z.object({ label: z.string(), value: z.string() })),
    points: z.array(z.string()),
    faqs: z.array(qa),
    published: z.coerce.date(),
    updated: z.coerce.date(),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(51).optional(),
    description: z.string().max(160),
    answer: z.string(),
    time: z.string(),
    minutes: z.number(),
    needs: z.array(z.string()),
    steps: z.array(z.object({ name: z.string(), text: z.string() })),
    faqs: z.array(qa).default([]),
    related: z.array(z.string()).default([]),
    published: z.coerce.date(),
    updated: z.coerce.date(),
  }),
});

const changelog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/changelog' }),
  schema: z.object({
    version: z.string(),
    date: z.coerce.date(),
    title: z.string(),
    summary: z.string(),
  }),
});

export const collections = { features, guides, changelog };
