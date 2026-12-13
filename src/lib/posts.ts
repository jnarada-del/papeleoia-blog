import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export interface CategoryInfo {
  name: string;
  slug: string;
  description: string;
}

/**
 * Base publicada por Astro ('/' en papeleoia.com, '/papeleoia-blog/' en GitHub Pages).
 * BASE_PATH se guarda sin barra final para poder concatenar rutas internas.
 */
const RAW_BASE = (import.meta.env.BASE_URL ?? '/') as string;
export const BASE_PATH = RAW_BASE.replace(/\/+$/, '');

/** Prefija una ruta interna con la base del sitio: '/posts/x/' -> '/papeleoia-blog/posts/x/'. */
export function withBase(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

const RAW_SITE = ((import.meta.env.SITE as string | undefined) ?? 'https://papeleoia.com').replace(
  /\/+$/,
  ''
);

/** URL absoluta del sitio desplegado (site + base), sin barra final. */
export const SITE_URL = `${RAW_SITE}${BASE_PATH}`;

/** URL absoluta de una ruta interna, para canonical, Open Graph y JSON-LD. */
export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export const SITE_CONFIG = {
  name: 'PapeleoIA',
  url: SITE_URL,
  title: 'PapeleoIA — Inteligencia Artificial, Productividad y Automatización',
  description:
    'Guías prácticas, prompts, flujos de automatización y herramientas de inteligencia artificial para trabajar mejor y ahorrar tiempo cada día.',
  email: 'contacto@papeleoia.com',
  locale: 'es_ES',
  lang: 'es',
  author: {
    name: 'PapeleoIA Editorial',
    role: 'Equipo editorial',
    bio: 'Probamos fórmulas, flujos y prompts antes de publicarlos. Si una guía no se puede aplicar en 15 minutos, no sale.',
  },
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    name: 'IA y Prompts',
    slug: 'ia-y-prompts',
    description:
      'Ingeniería de prompts, técnicas avanzadas y casos de uso reales con ChatGPT, Claude y Gemini.',
  },
  {
    name: 'Excel y Automatización',
    slug: 'excel-y-automatizacion',
    description:
      'Fórmulas inteligentes, scripts, Make, Zapier y flujos sin código para eliminar tareas repetitivas.',
  },
  {
    name: 'Notion y Productividad',
    slug: 'notion-y-productividad',
    description:
      'Sistemas de organización, plantillas, gestión del conocimiento y métodos para enfocarte en lo importante.',
  },
  {
    name: 'Herramientas IA',
    slug: 'herramientas-ia',
    description:
      'Análisis honestos, comparativas y tutoriales paso a paso de las mejores aplicaciones de IA.',
  },
  {
    name: 'Pequeños negocios',
    slug: 'pequenos-negocios',
    description:
      'IA aplicada al día a día de un negocio pequeño: ventas, cobros, clientes y tareas que se repiten cada semana.',
  },
];

export function slugifyCategory(category: string): string {
  return category
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatDateEs(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function getRelatedPosts(
  currentPost: PostEntry,
  allPosts: PostEntry[],
  limit = 3
): PostEntry[] {
  const sameCategory = allPosts.filter(
    (post) =>
      post.id !== currentPost.id &&
      post.data.category.toLowerCase() === currentPost.data.category.toLowerCase()
  );
  const others = allPosts.filter(
    (post) => post.id !== currentPost.id && !sameCategory.some((p) => p.id === post.id)
  );
  return [...sameCategory, ...others].slice(0, limit);
}

/** Número de publicaciones por categoría, para las páginas de categoría y el inicio. */
export function countByCategory(posts: PostEntry[]): Record<string, number> {
  return posts.reduce<Record<string, number>>((acc, post) => {
    const slug = slugifyCategory(post.data.category);
    acc[slug] = (acc[slug] ?? 0) + 1;
    return acc;
  }, {});
}
