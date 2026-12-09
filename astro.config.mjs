// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Dominio propio (papeleoia.com): build normal, base '/'.
// Vista previa en GitHub Pages: GITHUB_PAGES=true -> base '/papeleoia-blog/'.
// Para pasar al dominio propio basta con dejar de definir GITHUB_PAGES.
const useGithubPages = process.env.GITHUB_PAGES === 'true';

// https://astro.build/config
export default defineConfig({
  site: useGithubPages ? 'https://jnarada-del.github.io' : 'https://papeleoia.com',
  base: useGithubPages ? '/papeleoia-blog' : '/',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
