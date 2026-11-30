# JSM Consultores — sitio web (Astro + Tailwind + Vercel)

## Correr en local (VS Code)

```bash
npm install
npm run dev      # http://localhost:4321
```

Extensión recomendada de VS Code: **Astro** (astro-build.astro-vscode).

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Textos, servicios, noticias, clientes, contacto | `src/data/site.ts` |
| Colores y tipografía | `src/styles/global.css` (bloque `@theme`) |
| Header, mega menú y footer | `src/layouts/Base.astro` |
| Home | `src/pages/index.astro` |
| Página de cada servicio (plantilla única) | `src/pages/servicios/[slug].astro` |
| Historia / Contacto | `src/pages/historia.astro`, `src/pages/contacto.astro` |
| API de indicadores (UF, dólar…) | `src/pages/api/indicadores.ts` |

## Pendientes antes de publicar

1. **Logo**: descarga `logo-jsm.svg` del WordPress (Medios) y déjalo en `public/img/logo-jsm.svg`.
   En `site.ts` pon `logo: '/img/logo-jsm.svg'` (y `logoBlanco` si tienes versión blanca para el footer).
2. **Logos de clientes**: cópialos a `public/img/clientes/` y agrega `logo: '/img/clientes/xxx.png'` a cada cliente.
3. **Redes sociales**: reemplaza las URLs genéricas en `site.redes`.
4. **Formulario**: crea un form gratis en https://formspree.io y pega el endpoint en `site.formEndpoint`.
5. **Colores**: tomados del tema actual (`#207C99` primario, `#073659` azul marino). Si Elementor usa otros, ajústalos en `global.css`.
6. **Versión en inglés**: pendiente (el sitio actual tiene /en).

## Publicar en Vercel

```bash
git init && git add . && git commit -m "Sitio JSM v1"
# crea un repo en GitHub y haz push
```

Luego en vercel.com → **Add New Project** → importa el repo → Deploy (detecta Astro solo).
O desde la terminal: `npm i -g vercel && vercel`.

**Dominio**: en Vercel → Settings → Domains → agrega `jsmconsultores.cl` y `www.jsmconsultores.cl`,
y actualiza los DNS (registro A `76.76.21.21` y CNAME `www` → `cname.vercel-dns.com`) donde esté el dominio (NIC Chile / proveedor).
Haz el cambio de DNS solo cuando el sitio nuevo esté aprobado: el WordPress sigue funcionando hasta ese momento.

## Notas

- Las URLs antiguas del WordPress (`/accounting-bookkeeping-2`, `/tax-advisory-compliance`, etc.) redirigen automáticamente a las nuevas (`astro.config.mjs`), así no se pierde SEO.
- Se corrigieron los links cruzados de Remuneraciones ↔ Tributaria del sitio actual.
- Indicadores: se consultan en mindicador.cl desde una función de Vercel, cacheada 1 hora.
- Noticias SII: se actualizan a mano en `site.ts` (se puede automatizar más adelante).
