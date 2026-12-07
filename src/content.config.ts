import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/, 'Use só letras minúsculas, números e hífen'),
    titulo: z.string().max(70),
    descricao: z.string().max(170),
    h1: z.string(),
    nomeCurto: z.string(),
    intro: z.string().optional(),
    tipo: z.enum(['pagina', 'sobre']).default('pagina'),
    rascunho: z.boolean().default(false),
    mostrarDadosEmpresa: z.boolean().default(false),
    dataPublicacao: z.coerce.date(),
    dataAtualizacao: z.coerce.date(),
    cta: z.object({ texto: z.string(), link: z.string() }).optional(),
    faq: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).default([]),
  }),
});

export const collections = { paginas };
