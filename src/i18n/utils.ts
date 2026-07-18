import { ui, defaultLang, type Lang, type UIKey } from "./ui";

/** Detecta el idioma a partir del primer segmento de la URL (p. ej. /en/...). */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split("/");
  if (seg in ui) return seg as Lang;
  return defaultLang;
}

/** Devuelve una función t(clave) que traduce al idioma dado (con respaldo al por defecto). */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Prefija una ruta con el idioma cuando no es el por defecto (p. ej. /servicios → /en/servicios). */
export function localizePath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  const clean = path === "/" ? "" : path;
  return `/${lang}${clean}`;
}
