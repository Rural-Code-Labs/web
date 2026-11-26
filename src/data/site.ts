// Configuración central del sitio Rural Code Labs.
// Los textos traducibles viven en src/i18n/ui.ts; aquí solo lo que no se traduce.
import type { UIKey } from "../i18n/ui";

export const site = {
  name: "Rural Code Labs",
  email: "info@ruralcodelabs.com",
  url: "https://ruralcodelabs.com",
  // WhatsApp: número internacional sin signos (para el enlace wa.me) + versión legible.
  whatsapp: "34694273653",
  whatsappDisplay: "694 27 36 53",
} as const;

// El email se monta en el cliente desde estas dos piezas (ver Email.astro) para no
// dejarlo en texto plano en el HTML y dificultar su recolección por bots.
export const emailParts = {
  user: site.email.split("@")[0],
  domain: site.email.split("@")[1],
} as const;

/** Email ofuscado como HTML, para incrustarlo en los textos legales.
 *  El script que lo convierte en un enlace vive en Email.astro, presente en todas
 *  las páginas a través del pie. */
export const emailHtml = `<span class="rcl-email" data-user="${emailParts.user}" data-domain="${emailParts.domain}">${emailParts.user} (arroba) ${emailParts.domain}</span>`;

/* ---------------------------------------------------------------------------
   Titular del sitio (datos identificativos — art. 10 LSSI y RGPD).
   Rural Code Labs es el NOMBRE COMERCIAL de un desarrollador independiente
   (persona física). No es una sociedad mercantil.

   ATENCIÓN: este repositorio es PÚBLICO. El NIF y el domicilio NO deben
   guardarse aquí: se dejan como [PLACEHOLDER] y solo se rellenan al publicar el
   Aviso legal (abril), preferiblemente inyectándolos por variable de entorno.
--------------------------------------------------------------------------- */
export const owner = {
  legalName: "Rafael García Álvarez",
  tradeName: "Rural Code Labs",
  nif: "[NIF]",
  street: "[DOMICILIO]",
  locality: "[CÓDIGO POSTAL] [LOCALIDAD] ([PROVINCIA])",
  country: "España",
} as const;

/** Domicilio completo en una línea, para los textos legales. */
export const ownerAddress = `${owner.street}, ${owner.locality}, ${owner.country}`;

// URL para abrir un chat de WhatsApp con el número del sitio.
export const whatsappUrl = `https://wa.me/${site.whatsapp}`;

// Enlaces de navegación: clave de traducción (label) + ruta base (en castellano).
// La ruta se localiza en cada componente con localizePath().
export const navItems: { key: UIKey; href: string }[] = [
  { key: "nav.home", href: "/" },
  { key: "nav.services", href: "/servicios" },
  { key: "nav.projects", href: "/proyectos" },
  { key: "nav.about", href: "/acerca-de" },
  { key: "nav.contact", href: "/contacto" },
];

// Enlaces legales: aparecen en el pie de página de todas las páginas.
// El Aviso legal (art. 10 LSSI) se publicará cuando el alta de la actividad sea
// efectiva; su contenido ya está escrito en src/data/legal.ts (getLegalNotice).
export const legalNavItems: { key: UIKey; href: string }[] = [
  { key: "legal.privacy.title", href: "/politica-privacidad" },
  { key: "legal.cookies.title", href: "/politica-cookies" },
];
