import { defineMiddleware } from "astro:middleware";

// Modo "próximamente": con COMING_SOON=true, cualquier ruta sirve la página de
// espera (src/pages/proximamente.astro) sin cambiar la URL. El resto de la web
// sigue intacta: para publicarla, basta con quitar la variable y redesplegar.
// Se lee de process.env porque en Cloud Run se inyecta en tiempo de ejecución.
const comingSoon = process.env.COMING_SOON === "true";

const HOLDING_PAGE = "/proximamente";

export const onRequest = defineMiddleware((context, next) => {
  if (!comingSoon) return next();

  const { pathname } = context.url;

  // Los recursos estáticos (/_astro/..., imágenes, favicon) se sirven tal cual:
  // si no, la propia página de espera se quedaría sin estilos ni logo.
  const isAsset = pathname.startsWith("/_") || /\.[a-z0-9]+$/i.test(pathname);
  if (isAsset || pathname === HOLDING_PAGE) return next();

  return context.rewrite(HOLDING_PAGE);
});
