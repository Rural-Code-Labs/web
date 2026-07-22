// Proyectos empezados / portfolio.
// Estructura por idioma. El estado se guarda como clave de traducción (status.*).
import type { Lang } from "../i18n/ui";

export type ProjectStatusKey =
  | "status.developing"
  | "status.idea"
  | "status.active";

export interface Project {
  name: string;
  tagline: string;
  description: string;
  status: ProjectStatusKey;
  tags: string[];
  url?: string;
}

const projects: Record<Lang, Project[]> = {
  es: [
    {
      name: "Sorgiña Meiga",
      tagline: "Web de criadero de perros Lhasa Apso",
      description:
        "Rediseño y reescritura completa de la web del criadero de Lhasa Apso Sorgiña-Meiga (criadores desde 1994). Modernizamos un sitio de hace más de una década en un stack seguro y contenedorizado: web bilingüe (español/inglés) con fichas de perros y pedigrís, camadas, galerías multimedia (fotos y vídeos) y un panel de administración con estadísticas de visitas. Publicada en producción sobre Google Cloud.",
      status: "status.active",
      tags: ["Swift", "Vapor", "PostgreSQL", "Google Cloud"],
      url: "https://sorginameiga.com",
    },
    {
      name: "Ommadawn",
      tagline: "App sobre la obra de Mike Oldfield",
      description:
        "Aplicación móvil (primero iOS y, más adelante, Android) que cataloga toda la obra de Mike Oldfield: discografía, conciertos, libros y más. La construimos sobre una API propia en FastAPI, cuidando el diseño para que crezca sin sobresaltos. En desarrollo en el laboratorio.",
      status: "status.developing",
      tags: ["iOS", "FastAPI", "Python", "PostgreSQL"],
    },
  ],
  en: [
    {
      name: "Sorgiña Meiga",
      tagline: "Lhasa Apso dog kennel website",
      description:
        "Full redesign and rewrite of the website for the Sorgiña-Meiga Lhasa Apso kennel (breeders since 1994). We modernised a decade-old site into a secure, containerised stack: a bilingual (Spanish/English) site with dog profiles and pedigrees, litters, multimedia galleries (photos and videos) and an admin panel with visit analytics. Live in production on Google Cloud.",
      status: "status.active",
      tags: ["Swift", "Vapor", "PostgreSQL", "Google Cloud"],
      url: "https://sorginameiga.com",
    },
    {
      name: "Ommadawn",
      tagline: "An app about Mike Oldfield's work",
      description:
        "A mobile app (iOS first, Android later) that catalogues Mike Oldfield's entire body of work: discography, concerts, books and more. We're building it on our own FastAPI backend, with a design made to grow smoothly. In development in the lab.",
      status: "status.developing",
      tags: ["iOS", "FastAPI", "Python", "PostgreSQL"],
    },
  ],
};

export function getProjects(lang: Lang): Project[] {
  return projects[lang] ?? projects.es;
}
