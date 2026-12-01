import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every Markdown file in src/content/notes becomes a note page.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    topic: z.enum(['networking', 'security', 'opensource']),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    pdf: z.string().optional(), // path under /public, e.g. "/files/ACI.pdf"
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
