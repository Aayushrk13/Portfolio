import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    details: z.string().optional(),
    stack: z.array(z.string()),
    role: z.string().optional(),
    period: z.string().optional(),
    order: z.number(),
    github: z.string().url().optional(),
    live: z.string().url().optional(),
    featured: z.boolean().default(true),
    highlights: z.array(z.string()).default([])
  })
});

export const collections = { projects };
