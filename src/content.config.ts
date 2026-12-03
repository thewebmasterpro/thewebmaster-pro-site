import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Portfolio : une démo = un fichier Markdown dans src/content/demos/
const demos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/demos' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['Site vitrine', 'E-commerce', 'Application sur-mesure', 'SEO', 'SEA', 'Réseaux sociaux']),
    stack: z.array(z.string()).default([]),
    // Pièce d'échecs affichée sur la vignette : roi, dame, tour, fou, cavalier, pion
    piece: z.enum(['roi', 'dame', 'tour', 'fou', 'cavalier', 'pion']).default('cavalier'),
    cover: z.string().optional(), // chemin d'une image dans /public, ex. /demos/boutique.jpg
    demoUrl: z.string().url().optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { demos };
