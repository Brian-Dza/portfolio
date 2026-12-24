# Portfolio — Brian Daniel Zetina Arias

Portafolio personal bilingüe (ES / EN) construido con **Astro** y **Tailwind CSS**.

## Comandos

| Comando | Descripción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo local (`localhost:4321`) |
| `npm run build` | Genera el sitio estático de producción en `./dist/` |
| `npm run preview` | Previsualiza el build de producción localmente |

## Estructura

- `src/components/PortfolioPage.astro` — Página principal con diseño landscape y soporte ES/EN.
- `src/components/Header.astro` — Navegación fija, selector de idioma y cambio de tema claro/oscuro.
- `src/components/Contact.astro` — Sección de contacto y formulario con validación segura.
- `src/content/proyectos/` — Proyectos en producción (archivos Markdown para ES y `-en.md` para EN).
- `vercel.json` — Cabeceras HTTP de seguridad (CSP, HSTS, X-Frame-Options, Referrer-Policy y Permissions-Policy).
