// Configuración central del sitio Rural Code Labs.
// Los textos traducibles viven en src/i18n/ui.ts; aquí solo lo que no se traduce.
import type { UIKey } from "../i18n/ui";

export const site = {
  name: "Rural Code Labs",
  email: "info@ruralcodelabs.com",
  url: "https://ruralcodelabs.com",
} as const;

// Enlaces de navegación: clave de traducción (label) + ruta base (en castellano).
// La ruta se localiza en cada componente con localizePath().
export const navItems: { key: UIKey; href: string }[] = [
  { key: "nav.home", href: "/" },
  { key: "nav.services", href: "/servicios" },
  { key: "nav.projects", href: "/proyectos" },
  { key: "nav.about", href: "/sobre-nosotros" },
  { key: "nav.contact", href: "/contacto" },
];
