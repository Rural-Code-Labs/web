// A quién ayudamos: perfiles a los que se orienta Rural Code Labs (Home).
import type { Lang } from "../i18n/ui";

export type AudienceIcon = "heart" | "store" | "pin";

export const audienceIcons: Record<AudienceIcon, string> = {
  heart:
    "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z",
  store: "M3 9l1.5-5h15L21 9M3 9h18M4 9v11h16V9M9 20v-6h6v6",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
};

export interface Audience {
  title: string;
  description: string;
  icon: AudienceIcon;
}

const audiences: Record<Lang, Audience[]> = {
  es: [
    {
      title: "Asociaciones y ONGs",
      description:
        "Plataformas para dar visibilidad a tu causa, gestionar comunidades o digitalizar patrimonio cultural.",
      icon: "heart",
    },
    {
      title: "Pequeños comercios y emprendedores",
      description:
        "Tu primera página web profesional para abrirte al mundo digital con una base sólida y escalable.",
      icon: "store",
    },
    {
      title: "Iniciativas locales",
      description:
        "Aplicaciones y herramientas diseñadas para dinamizar el entorno rural, deportivo y social.",
      icon: "pin",
    },
  ],
  en: [
    {
      title: "Associations and NGOs",
      description:
        "Platforms to give your cause visibility, manage communities or digitise cultural heritage.",
      icon: "heart",
    },
    {
      title: "Small businesses and entrepreneurs",
      description:
        "Your first professional website to step into the digital world on a solid, scalable foundation.",
      icon: "store",
    },
    {
      title: "Local initiatives",
      description:
        "Apps and tools designed to energise rural, sports and social life in your community.",
      icon: "pin",
    },
  ],
};

export function getAudiences(lang: Lang): Audience[] {
  return audiences[lang] ?? audiences.es;
}
