import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every collection is laid out as src/content/<collection>/<language>/<slug>.md.
// A translation keeps the same file names, the same front matter keys and the same list lengths as English.
const qa = z.object({ q: z.string(), a: z.string() });
const files = (name: string) => glob({ pattern: '*/*.md', base: `./src/content/${name}` });

const features = defineCollection({
  loader: files('features'),
  schema: z.object({
    track: z.number(),
    short: z.string(),
    title: z.string(),
    seoTitle: z.string().optional(),
    kicker: z.string(),
    description: z.string(),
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
  loader: files('guides'),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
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
  loader: files('changelog'),
  schema: z.object({
    version: z.string(),
    date: z.coerce.date(),
    title: z.string(),
    summary: z.string(),
  }),
});

/** One-off pages: home, download, FAQ, about and so on. */
const pages = defineCollection({
  loader: files('pages'),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    kicker: z.string().default(''),
    answer: z.string().default(''),
    faqs: z.array(qa).default([]),
    updated: z.coerce.date(),
  }),
});

export const collections = { features, guides, changelog, pages };
