import { glob } from 'astro/loaders';
import { z, defineCollection } from 'astro:content';

const proyectosCollection = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/proyectos" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        // Exigimos un array de strings para las tecnologías (ej. ['Python', 'FastAPI', 'SQLite'])
        techStack: z.array(z.string()),
        // La URL del repo es opcional pero debe tener un formato válido si se incluye
        repoUrl: z.string().url().optional(),
        // Fecha de finalización o publicación
        date: z.date(),
    }),
});

export const collections = {
    'proyectos': proyectosCollection,
};
