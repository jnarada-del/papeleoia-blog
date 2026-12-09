import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export interface CategoryInfo {
  name: string;
  slug: string;
  description: string;
}

export const SITE_CONFIG = {
  name: 'PapeleoIA',
  url: 'https://papeleoia.com',
  title: 'PapeleoIA — Inteligencia Artificial, Productividad y Automatización',
  description:
    'Guías prácticas, prompts, flujos de automatización y herramientas de inteligencia artificial para trabajar mejor y ahorrar tiempo cada día.',
  email: 'contacto@papeleoia.com',
  locale: 'es_ES',
  lang: 'es',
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
  return allPosts
    .filter(
      (post) =>
        post.id !== currentPost.id &&
        post.data.category.toLowerCase() === currentPost.data.category.toLowerCase()
    )
    .slice(0, limit);
}
