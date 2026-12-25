import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
export const collections = { articles: defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({ title: z.string(), description: z.string(), category: z.string(), image: z.string().optional(), date: z.coerce.date(), updated: z.coerce.date(), faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]) })
})};
