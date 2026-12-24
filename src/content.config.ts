import { glob } from 'astro/loaders';
import { z, defineCollection } from 'astro:content';

const httpsUrl = z
  .string()
  .url()
  .refine(
    (value) => {
      try {
        return new URL(value).protocol === 'https:';
      } catch {
        return false;
      }
    },
    { message: 'URL must use https://' }
  );

const proyectosCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(280),
    techStack: z.array(z.string().min(1).max(40)).min(1),
    liveUrl: httpsUrl,
    order: z.number().int().min(1).default(10),
  }),
});

export const collections = {
  proyectos: proyectosCollection,
};
