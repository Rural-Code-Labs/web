// Servicios que ofrece Rural Code Labs. (Contenido provisional, editable.)
// Estructura por idioma: el icono es común; el texto va por idioma.
import type { Lang } from "../i18n/ui";

export type ServiceIcon = "code" | "flask" | "server" | "layout";

export interface Service {
  title: string;
  description: string;
  icon: ServiceIcon;
}

const services: Record<Lang, Service[]> = {
  es: [
    {
      title: "Desarrollo a medida",
      description:
        "Diseñamos y construimos webs y aplicaciones adaptadas a lo que tu proyecto necesita, con tecnología moderna y mantenible.",
      icon: "code",
    },
    {
      title: "Laboratorio de ideas",
      description:
        "Convertimos ideas en prototipos y productos reales. Validamos, iteramos y damos forma a proyectos desde cero.",
      icon: "flask",
    },
    {
      title: "Hosting y despliegue",
      description:
        "Ponemos tu proyecto en línea y lo mantenemos funcionando, rápido y seguro. (Servicio de hosting propio próximamente.)",
      icon: "server",
    },
    {
      title: "Presencia digital",
      description:
        "Webs corporativas, landings y blogs optimizados para SEO y rendimiento, para que te encuentren y te recuerden.",
      icon: "layout",
    },
  ],
  en: [
    {
      title: "Custom development",
      description:
        "We design and build websites and apps tailored to what your project needs, with modern, maintainable technology.",
      icon: "code",
    },
    {
      title: "Idea lab",
      description:
        "We turn ideas into real prototypes and products. We validate, iterate and shape projects from scratch.",
      icon: "flask",
    },
    {
      title: "Hosting and deployment",
      description:
        "We put your project online and keep it running, fast and secure. (Our own hosting service coming soon.)",
      icon: "server",
    },
    {
      title: "Digital presence",
      description:
        "Corporate sites, landing pages and blogs optimised for SEO and performance, so people find you and remember you.",
      icon: "layout",
    },
  ],
};

export function getServices(lang: Lang): Service[] {
  return services[lang] ?? services.es;
}
