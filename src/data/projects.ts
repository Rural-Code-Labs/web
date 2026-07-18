// Proyectos empezados / portfolio. (Contenido provisional, editable.)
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
      name: "Proyecto de ejemplo",
      tagline: "Un proyecto en marcha",
      description:
        "Aquí describiremos uno de los proyectos en los que trabaja Rural Code Labs. Sustituye este texto por el contenido real.",
      status: "status.developing",
      tags: ["Astro", "Web"],
    },
    {
      name: "Otra idea en el laboratorio",
      tagline: "De la idea al producto",
      description:
        "Espacio reservado para una idea que estamos incubando. Cuéntanos la tuya y la hacemos realidad.",
      status: "status.idea",
      tags: ["Prototipo"],
    },
  ],
  en: [
    {
      name: "Sample project",
      tagline: "A project in progress",
      description:
        "Here we'll describe one of the projects Rural Code Labs is working on. Replace this text with the real content.",
      status: "status.developing",
      tags: ["Astro", "Web"],
    },
    {
      name: "Another idea in the lab",
      tagline: "From idea to product",
      description:
        "Space reserved for an idea we're incubating. Tell us yours and we'll make it real.",
      status: "status.idea",
      tags: ["Prototype"],
    },
  ],
};

export function getProjects(lang: Lang): Project[] {
  return projects[lang] ?? projects.es;
}
