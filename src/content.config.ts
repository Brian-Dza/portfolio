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

const localPreviewPath = z
  .string()
  .regex(/^\/previews\/[a-z0-9-]+\.(jpg|jpeg|png|webp|svg)$/i, {
    message: 'Preview image must be a local file inside /previews/',
  });

const proyectosCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(160),
    techStack: z.array(z.string().min(1).max(40)).min(1),
    liveUrl: httpsUrl,
    repoUrl: httpsUrl.optional(),
    previewImage: localPreviewPath.optional(),
    previewDomain: z.string().min(1).max(80).optional(),
    order: z.number().int().min(1).default(10),
  }),
});

export const collections = {
  proyectos: proyectosCollection,
};
