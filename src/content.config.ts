import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { categories } from './lib/site';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(categories),
    status: z.string(),
    stack: z.array(z.string()).min(1),
    repository: z.url(),
    reference: z.object({ label: z.string(), url: z.url() }),
    order: z.number().int(),
    featured: z.boolean().default(false),
    icon: z.string().optional(),
    screenshot: z.object({ path: z.string(), alt: z.string(), width: z.number(), height: z.number(), source: z.url() }).optional(),
    diagram: z.array(z.string()).optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date().optional(),
    draft: z.boolean().default(true),
  }).refine((entry) => entry.draft || entry.date, { message: 'Published writing requires a date' }),
});

export const collections = { projects, writing };
