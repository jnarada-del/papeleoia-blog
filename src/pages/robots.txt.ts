import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/posts';

export const GET: APIRoute = () =>
  new Response(
    ['User-agent: *', 'Allow: /', 'Disallow: /cdn-cgi/', '', `Sitemap: ${absoluteUrl('/sitemap-index.xml')}`, ''].join('\n'),
    {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    }
  );
