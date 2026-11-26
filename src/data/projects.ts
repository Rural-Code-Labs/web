// Proyectos de Rural Code Labs: propios y trabajos realizados para otros.
// Estructura por idioma. El estado se guarda como clave de traducción (status.*).
//
// IMPORTANTE: de los proyectos hechos para terceros solo pueden publicarse textos e
// imágenes autorizados por sus titulares. No se mencionan importes ni condiciones.
import type { Lang } from "../i18n/ui";

export type ProjectStatusKey =
  | "status.developing"
  | "status.idea"
  | "status.active"
  | "status.done";

export interface Project {
  name: string;
  tagline: string;
  description: string;
  status: ProjectStatusKey;
  /** "own" = proyecto propio de Rural Code Labs · "client" = trabajo para un tercero. */
  kind: "own" | "client";
  tags: string[];
  url?: string;
  /** Captura de la web del proyecto (en /public). */
  image?: string;
  imageAlt?: string;
}

const projects: Record<Lang, Project[]> = {
  es: [
    {
      name: "osinvitan.com",
      tagline: "Organizador de bodas para los novios",
      description:
        "Proyecto propio de Rural Code Labs: una herramienta web para organizar una boda. Crea el sitio web del evento y genera invitaciones personales que se envían por WhatsApp o como código QR imprimible; cada invitado abre la suya desde el móvil, sin registrarse, y confirma su asistencia, sus acompañantes y sus necesidades alimentarias. Incluye rutas de autobús con plazas, ayuda con el alojamiento, plano de mesas, horario del día y control de gastos.",
      status: "status.developing",
      kind: "own",
      tags: ["Web", "WhatsApp", "QR"],
      url: "https://osinvitan.com",
      image: "/proyecto-osinvitan.jpg",
      imageAlt: "Captura de la página de inicio de osinvitan.com.",
    },
    {
      name: "Sorgiña Meiga",
      tagline: "Web de criadero de perros Lhasa Apso",
      description:
        "Proyecto realizado para el criadero de Lhasa Apso Sorgiña-Meiga: rediseño y reescritura completa de su web, modernizando un sitio de hace más de una década sobre un stack seguro y contenedorizado. Es una web bilingüe (español/inglés) con fichas de perros y pedigrís, camadas, galerías de fotos y vídeos y un panel de administración. Está publicada en producción.",
      status: "status.done",
      kind: "client",
      tags: ["Swift", "Vapor", "PostgreSQL", "Google Cloud"],
      url: "https://sorginameiga.com",
      image: "/proyecto-sorginameiga.jpg",
      imageAlt: "Captura de la página de inicio de sorginameiga.com.",
    },
  ],
  en: [
    {
      name: "osinvitan.com",
      tagline: "A wedding organiser for the couple",
      description:
        "An in-house Rural Code Labs project: a web tool for organising a wedding. It creates the event's website and generates personal invitations sent by WhatsApp or as a printable QR code; each guest opens their own on a phone, without signing up, and confirms attendance, companions and dietary needs. It includes bus routes with seat counts, accommodation help, a table plan, the day's schedule and expense tracking.",
      status: "status.developing",
      kind: "own",
      tags: ["Web", "WhatsApp", "QR"],
      url: "https://osinvitan.com",
      image: "/proyecto-osinvitan.jpg",
      imageAlt: "Screenshot of the osinvitan.com home page.",
    },
    {
      name: "Sorgiña Meiga",
      tagline: "Lhasa Apso dog kennel website",
      description:
        "A project completed for the Sorgiña-Meiga Lhasa Apso kennel: a full redesign and rewrite of their website, modernising a decade-old site onto a secure, containerised stack. It's a bilingual (Spanish/English) site with dog profiles and pedigrees, litters, photo and video galleries and an admin panel. It's live in production.",
      status: "status.done",
      kind: "client",
      tags: ["Swift", "Vapor", "PostgreSQL", "Google Cloud"],
      url: "https://sorginameiga.com",
      image: "/proyecto-sorginameiga.jpg",
      imageAlt: "Screenshot of the sorginameiga.com home page.",
    },
  ],
};

export function getProjects(lang: Lang): Project[] {
  return projects[lang] ?? projects.es;
}
