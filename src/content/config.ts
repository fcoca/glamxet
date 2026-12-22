import { defineCollection, z } from 'astro:content';

const productes = defineCollection({
  type: 'data',
  schema: z.object({
    id: z.string(),
    nom: z.string(),
    slug: z.string(),
    categoria: z.enum(['elaborades', 'senzilles']),
    preu: z.number().positive(),
    descripcioCurta: z.string().max(200),
    descripcioLlarga: z.string().optional(),
    imatgePrincipal: z.string(),
    galeriaImatges: z.array(z.string()).optional(),
    destacat: z.boolean().default(false),
    ordre: z.number().default(0),
    etiquetes: z.array(z.string()).optional(),
    stock: z.number().int().nonnegative().default(99),
    packagingPersonalitzat: z.boolean().default(false),
  }),
});

export const collections = { productes };