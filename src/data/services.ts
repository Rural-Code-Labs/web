// Servicios de Rural Code Labs. (Contenido editable.)
// Estructura por idioma: el icono es común; el texto va por idioma.
// La Home usa title/description/icon; la página de Servicios usa además `features`.
//
// TONO: voz de marca neutra ("Rural Code Labs"), nunca primera persona del singular,
// para que los textos sigan valiendo si en el futuro se suma alguien más. Nada de
// precios, tarifas, presupuestos ni promesas de plazos, resultados o mantenimiento
// indefinido (ver src/i18n/ui.ts).
import type { Lang } from "../i18n/ui";

export type ServiceIcon = "layout" | "app" | "consulting";

export const serviceIcons: Record<ServiceIcon, string> = {
  layout: "M3 4h18v16H3zM3 9h18M9 9v11",
  app: "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2",
  consulting:
    "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",
};

export interface Service {
  title: string;
  description: string;
  icon: ServiceIcon;
  /** Qué puede incluir el servicio (se muestra en la página de Servicios). */
  features: string[];
}

const services: Record<Lang, Service[]> = {
  es: [
    {
      title: "Diseño y Desarrollo Web",
      description:
        "Páginas corporativas, portales institucionales y ecosistemas web rápidos, accesibles y fáciles de gestionar.",
      icon: "layout",
      features: [
        "Tu primera web o la renovación de la que ya tienes.",
        "Rápida, accesible y adaptada a móvil desde el primer día.",
        "Fácil de gestionar: actualiza tus contenidos sin depender de nadie.",
        "Una base sólida y preparada para crecer contigo.",
      ],
    },
    {
      title: "Desarrollo de Aplicaciones",
      description:
        "Herramientas interactivas y apps diseñadas para conectar con tus usuarios.",
      icon: "app",
      features: [
        "Aplicaciones web y móviles hechas a medida, no plantillas genéricas.",
        "Gestión de comunidades, socios, inscripciones, reservas o catálogos.",
        "Digitalización de patrimonio cultural y herramientas para dinamizar tu entorno.",
        "El código es tuyo: sin ataduras ni cajas negras.",
      ],
    },
    {
      title: "Consultoría Tecnológica",
      description:
        "Asesoramiento desde el minuto uno para que tomes buenas decisiones técnicas.",
      icon: "consulting",
      features: [
        "Qué servidores y alojamiento encajan con tu proyecto.",
        "Cómo estructurar tus datos y tus bases de datos.",
        "Qué herramientas de código abierto pueden cubrir tus necesidades.",
        "Acompañamiento en cada decisión, sin tecnicismos innecesarios.",
      ],
    },
  ],
  en: [
    {
      title: "Web Design and Development",
      description:
        "Corporate sites, institutional portals and web ecosystems that are fast, accessible and easy to manage.",
      icon: "layout",
      features: [
        "Your first website, or a revamp of the one you have.",
        "Fast, accessible and mobile-friendly from day one.",
        "Easy to manage: update your content without depending on anyone.",
        "A solid foundation, ready to grow with you.",
      ],
    },
    {
      title: "App Development",
      description:
        "Interactive tools and apps designed to connect with your users.",
      icon: "app",
      features: [
        "Bespoke web and mobile apps, not generic templates.",
        "Managing communities, members, sign-ups, bookings or catalogues.",
        "Digitising cultural heritage and tools to energise your community.",
        "The code is yours: no lock-in, no black boxes.",
      ],
    },
    {
      title: "Technology Consulting",
      description:
        "Advice from minute one so you make sound technical decisions.",
      icon: "consulting",
      features: [
        "Which servers and hosting fit your project.",
        "How to structure your data and databases.",
        "Which open-source tools can cover your needs.",
        "Guidance at every decision, without unnecessary jargon.",
      ],
    },
  ],
};

export function getServices(lang: Lang): Service[] {
  return services[lang] ?? services.es;
}

/* -------------------------------------------------------------------------
   Cómo trabajamos: fases del proceso (página de Servicios).
------------------------------------------------------------------------- */
export interface ProcessStep {
  title: string;
  description: string;
}

const process: Record<Lang, ProcessStep[]> = {
  es: [
    {
      title: "Escucha",
      description:
        "Lo primero es entender tu proyecto, tu actividad y a quién te diriges. Sin tecnicismos innecesarios.",
    },
    {
      title: "Alcance",
      description:
        "Se acuerda qué tiene sentido hacer y hasta dónde llega la colaboración según la disponibilidad.",
    },
    {
      title: "Diseño y desarrollo",
      description:
        "El proyecto se construye por iteraciones, enseñando avances para ajustar sobre la marcha.",
    },
    {
      title: "Publicación",
      description:
        "El proyecto queda en línea con todo configurado, probado y listo para funcionar.",
    },
    {
      title: "Entrega",
      description:
        "Aprendes a gestionarlo y el código es tuyo, para que puedas seguir por tu cuenta.",
    },
  ],
  en: [
    {
      title: "Listening",
      description:
        "The first step is understanding your project, your activity and who you're addressing. No unnecessary jargon.",
    },
    {
      title: "Scope",
      description:
        "We settle what makes sense to build and how far the collaboration can go given availability.",
    },
    {
      title: "Design and development",
      description:
        "The project is built in iterations, showing progress so we can adjust as we go.",
    },
    {
      title: "Launch",
      description:
        "The project goes online with everything set up, tested and ready to run.",
    },
    {
      title: "Handover",
      description:
        "You learn how to manage it and the code is yours, so you can carry on by yourself.",
    },
  ],
};

export function getProcess(lang: Lang): ProcessStep[] {
  return process[lang] ?? process.es;
}

/* -------------------------------------------------------------------------
   Por qué Rural Code Labs: diferenciadores.
------------------------------------------------------------------------- */
export interface Differentiator {
  title: string;
  description: string;
}

const differentiators: Record<Lang, Differentiator[]> = {
  es: [
    {
      title: "Trato directo, sin intermediarios",
      description:
        "Rural Code Labs se implica en tu idea y hablas siempre directamente con quien la desarrolla.",
    },
    {
      title: "Tecnología sin barreras",
      description:
        "Una presencia digital profesional no debería ser un privilegio de las grandes corporaciones.",
    },
    {
      title: "Claridad por delante",
      description:
        "Sabrás con sinceridad qué se puede asumir y qué no, sin letra pequeña ni promesas vacías.",
    },
    {
      title: "Tú, con el control",
      description:
        "Los retos técnicos se resuelven aquí y tú te quedas con herramientas sencillas para el día a día.",
    },
  ],
  en: [
    {
      title: "Direct contact, no middlemen",
      description:
        "Rural Code Labs gets involved in your idea, and you always talk directly to whoever builds it.",
    },
    {
      title: "Technology without barriers",
      description:
        "A professional digital presence shouldn't be a privilege reserved for big corporations.",
    },
    {
      title: "Clarity up front",
      description:
        "You'll know honestly what can and can't be taken on, with no small print or empty promises.",
    },
    {
      title: "You stay in control",
      description:
        "The technical challenges are solved here and you keep simple tools for the day to day.",
    },
  ],
};

export function getDifferentiators(lang: Lang): Differentiator[] {
  return differentiators[lang] ?? differentiators.es;
}

/* -------------------------------------------------------------------------
   Preguntas frecuentes.
------------------------------------------------------------------------- */
export interface Faq {
  question: string;
  answer: string;
}

const faqs: Record<Lang, Faq[]> = {
  es: [
    {
      question: "Somos una asociación con pocos recursos, ¿podéis ayudarnos?",
      answer:
        "Para eso nació Rural Code Labs. Cuéntanos tu proyecto y lo valoramos: cada caso es distinto y te diremos con sinceridad si podemos ayudarte y hasta dónde.",
    },
    {
      question: "¿Tiene algún coste?",
      answer:
        "De momento no. Esta ayuda es sin coste, según disponibilidad y valorando cada caso por separado. No hay tarifas ni planes, y si algún día esto cambiara se hablaría antes con total claridad.",
    },
    {
      question: "Nunca he tenido web, ¿por dónde empiezo?",
      answer:
        "Contándonos tu proyecto. Te orientamos desde el principio: qué necesitas de verdad, qué dominio y alojamiento elegir y cómo arrancar con una base sólida que pueda crecer.",
    },
    {
      question: "¿Podré actualizar los contenidos por mi cuenta?",
      answer:
        "Esa es la idea. Las webs se dejan fáciles de gestionar y aprendes a usarlas, para que en el día a día no dependas de nadie.",
    },
    {
      question: "¿En cuánto tiempo estaría listo?",
      answer:
        "No se prometen plazos: depende del proyecto y de la disponibilidad que haya en cada momento. Lo que sí hacemos es decirte desde el principio cómo lo vemos e irte contando cómo avanza.",
    },
    {
      question: "¿Y después de publicarlo?",
      answer:
        "El código se te entrega y aprendes a manejarlo, para que el proyecto sea tuyo. Más adelante podemos echar una mano según la disponibilidad, pero no es un mantenimiento garantizado.",
    },
    {
      question: "Solo tengo una idea sin definir, ¿podéis ayudarme?",
      answer:
        "Para eso está el laboratorio de ideas. Te ayudamos a darle forma y a convertirla en algo real paso a paso.",
    },
  ],
  en: [
    {
      question: "We're an association with limited resources — can you help?",
      answer:
        "That's exactly why Rural Code Labs exists. Tell us about your project and we'll look at it together: every case is different and we'll be honest about whether we can help and how far.",
    },
    {
      question: "Is there a cost?",
      answer:
        "Not for now. This help is free of charge, subject to availability and assessed case by case. There are no rates or plans, and if that ever changed it would be discussed beforehand, completely openly.",
    },
    {
      question: "I've never had a website — where do I start?",
      answer:
        "By telling us about your project. We'll guide you from the start: what you really need, which domain and hosting to choose, and how to begin on a solid foundation that can grow.",
    },
    {
      question: "Will I be able to update the content myself?",
      answer:
        "That's the idea. Websites are left easy to manage and you learn how to use them, so you don't depend on anyone day to day.",
    },
    {
      question: "How long would it take?",
      answer:
        "Deadlines aren't promised: it depends on the project and on the availability at the time. What we do is tell you up front how we see it and keep you posted on progress.",
    },
    {
      question: "And after it goes live?",
      answer:
        "The code is handed over and you learn how to run it, so the project is yours. We can lend a hand later on depending on availability, but it isn't guaranteed maintenance.",
    },
    {
      question: "I only have a rough idea — can you help?",
      answer:
        "That's exactly what the idea lab is for. We'll help you shape it and turn it into something real, step by step.",
    },
  ],
};

export function getFaqs(lang: Lang): Faq[] {
  return faqs[lang] ?? faqs.es;
}

/* -------------------------------------------------------------------------
   Tecnologías con las que trabajamos (comunes a todos los idiomas).
------------------------------------------------------------------------- */
export const technologies = [
  // Lenguajes
  "TypeScript",
  "JavaScript",
  "Python",
  "Swift",
  // Front-end
  "Astro",
  "React",
  "Next.js",
  "Tailwind CSS",
  // Back-end y APIs
  "Node.js",
  "FastAPI",
  "Vapor",
  "APIs REST",
  // Datos
  "PostgreSQL",
  "SQLite",
  // Infraestructura y herramientas
  "Docker",
  "Linux",
  "Git",
  "GitHub Actions",
  "Google Cloud",
];
