import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const unitLocaleSchema = z.object({
  badgeLabel: z.string().min(1),
  subtitle: z.string().min(1),
  summary: z.string().min(1),
  readinessNote: z.string().min(1),
});

const units = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/units' }),
  schema: z.object({
    order: z.number().int().positive(),
    unitName: z.string().min(1),
    stateClassification: z.enum(['CURRENT', 'TRANSITION', 'FUTURE']),
    isOperational: z.literal(false), // Hard guard: no unit is currently operational until canonical SOT changes
    evidenceRef: z.string().min(1),
    id: unitLocaleSchema,
    en: unitLocaleSchema,
  }),
});

export const collections = { units };
