import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const course = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/course" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    session: z.string(),
    badge: z.string(),
    badgeType: z.enum(['cyan', 'coral', 'green']),
    order: z.number()
  })
});

export const collections = { course };
