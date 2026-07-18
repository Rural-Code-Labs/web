// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  site: 'https://ruralcodelabs.com',
  // Internacionalización: castellano por defecto (en la raíz), inglés preparado
  // bajo /en. De momento solo se publican las páginas en castellano.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  // SSR: la web corre como servidor Node dentro de un contenedor (Google Cloud Run).
  // Esto permite tener rutas de API (p. ej. /api/contacto) para el formulario.
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  vite: {
    plugins: [tailwindcss()],
  },
});
