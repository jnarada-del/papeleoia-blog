# Despliegue

## Dominio principal: papeleoia.com (Cloudflare Pages)

| Ajuste | Valor |
|---|---|
| Comando de compilación | `npm run build` |
| Directorio de salida | `dist` |
| Variable `NODE_VERSION` | `22` (también en `.nvmrc`) |
| Variables de entorno | ninguna |

Sin `GITHUB_PAGES`, Astro usa `site: https://papeleoia.com` y `base: '/'`, así que todas las
rutas internas (`/posts/...`, `/categoria/...`) y las imágenes (`/images/...`) cuelgan de la raíz
del dominio. El `robots.txt`, el sitemap y las URL canónicas se generan con `https://papeleoia.com`.

En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, eligiendo este repositorio y
los ajustes de la tabla. Después, en *Custom domains*, añadir `papeleoia.com` y `www`.

## Vista previa: GitHub Pages

`https://jnarada-del.github.io/papeleoia-blog/` se publica desde la rama `gh-pages`
(compilación estática, Pages en modo "Deploy from a branch").

Para regenerarla:

```bash
GITHUB_PAGES=true npm run build      # base '/papeleoia-blog'
# copiar dist/ a la rama gh-pages y hacer push
```

`GITHUB_PAGES=true` es lo único que cambia la base: la compilación normal siempre queda en `/`.

### Workflow de Actions (opcional)

`.github/workflows/deploy.yml` despliega con `actions/upload-pages-artifact` + `deploy-pages`.
No está en el repositorio porque la GitHub App conectada no tiene el permiso `workflows` para
crear archivos en `.github/workflows/`. Cuando se añada con una cuenta con ese permiso, hay que
cambiar Pages a *Source: GitHub Actions* (`build_type: workflow`).
