// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://jsmconsultores.cl',
  adapter: vercel(),
  vite: { plugins: [tailwindcss()] },
  // Redirecciones desde las URLs antiguas de WordPress (mantiene SEO y links compartidos)
  redirects: {
    '/accounting-bookkeeping': '/historia',
    '/accounting-bookkeeping-2': '/servicios/gestion-contable',
    '/tax-advisory-compliance': '/servicios/remuneraciones-rrhh',
    '/payroll-human-capital': '/servicios/asesoria-tributaria',
    '/investment-financial-advisory': '/servicios/asesoria-financiera',
    '/legal-advisory-corporate-compliance': '/servicios/asesoria-legal',
    '/contactanos': '/contacto',
  },
});
