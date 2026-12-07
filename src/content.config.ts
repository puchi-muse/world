import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    description: z.string(),
  }),
});

// Fixed pages (About / top profile). No frontmatter: the first
// "# " heading is the page's title and the rest is the body, the
// same shape the Code space edits, so these files can be written
// and revised there like any other note.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({}),
});

export const collections = { articles, pages };
