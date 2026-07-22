// Servicios que ofrece Rural Code Labs. (Contenido editable.)
// Estructura por idioma: el icono es común; el texto va por idioma.
// La Home usa title/description/icon; la página de Servicios usa además `features`.
import type { Lang } from "../i18n/ui";

export type ServiceIcon = "code" | "flask" | "server" | "layout";

export interface Service {
  title: string;
  description: string;
  icon: ServiceIcon;
  /** Qué incluye el servicio (se muestra en la página de Servicios). */
  features: string[];
}

const services: Record<Lang, Service[]> = {
  es: [
    {
      title: "Desarrollo a medida",
      description:
        "Diseñamos y construimos webs y aplicaciones adaptadas a lo que tu proyecto necesita, con tecnología moderna y mantenible.",
      icon: "code",
      features: [
        "Aplicaciones web y APIs hechas a medida, no plantillas genéricas.",
        "Código limpio y documentado que puedes mantener y hacer crecer.",
        "Integraciones con pasarelas de pago, CRMs y servicios externos.",
        "El código es tuyo: sin ataduras ni cajas negras.",
      ],
    },
    {
      title: "Laboratorio de ideas",
      description:
        "Convertimos ideas en prototipos y productos reales. Validamos, iteramos y damos forma a proyectos desde cero.",
      icon: "flask",
      features: [
        "De la idea a un prototipo funcional para validar antes de invertir de más.",
        "Producto mínimo viable (MVP) para salir al mercado pronto.",
        "Iteramos con feedback real de usuarios y datos.",
        "Acompañamiento técnico en las decisiones de producto.",
      ],
    },
    {
      title: "Hosting y despliegue",
      description:
        "Ponemos tu proyecto en línea y lo mantenemos funcionando, rápido y seguro. (Servicio de hosting propio próximamente.)",
      icon: "server",
      features: [
        "Despliegue en la nube con contenedores y publicación automatizada.",
        "Dominio, certificado SSL y correo configurados por nosotros.",
        "Monitorización, copias de seguridad y actualizaciones.",
        "Rendimiento y seguridad cuidados desde el primer día.",
      ],
    },
    {
      title: "Presencia digital",
      description:
        "Webs corporativas, landings y blogs optimizados para SEO y rendimiento, para que te encuentren y te recuerden.",
      icon: "layout",
      features: [
        "Webs corporativas, landings y blogs rápidos y optimizados para SEO.",
        "Diseño responsive y accesible, cuidado en cada detalle.",
        "Analítica y medición para saber qué funciona.",
        "Preparadas para varios idiomas cuando tu negocio lo necesita.",
      ],
    },
  ],
  en: [
    {
      title: "Custom development",
      description:
        "We design and build websites and apps tailored to what your project needs, with modern, maintainable technology.",
      icon: "code",
      features: [
        "Bespoke web apps and APIs, not generic templates.",
        "Clean, documented code you can maintain and grow.",
        "Integrations with payment gateways, CRMs and external services.",
        "The code is yours: no lock-in, no black boxes.",
      ],
    },
    {
      title: "Idea lab",
      description:
        "We turn ideas into real prototypes and products. We validate, iterate and shape projects from scratch.",
      icon: "flask",
      features: [
        "From idea to a working prototype to validate before overspending.",
        "A minimum viable product (MVP) to reach the market sooner.",
        "We iterate with real user feedback and data.",
        "Technical guidance on product decisions.",
      ],
    },
    {
      title: "Hosting and deployment",
      description:
        "We put your project online and keep it running, fast and secure. (Our own hosting service coming soon.)",
      icon: "server",
      features: [
        "Cloud deployment with containers and automated releases.",
        "Domain, SSL certificate and email set up by us.",
        "Monitoring, backups and updates.",
        "Performance and security looked after from day one.",
      ],
    },
    {
      title: "Digital presence",
      description:
        "Corporate sites, landing pages and blogs optimised for SEO and performance, so people find you and remember you.",
      icon: "layout",
      features: [
        "Corporate sites, landing pages and blogs, fast and SEO-optimised.",
        "Responsive, accessible design with care in every detail.",
        "Analytics and measurement to know what works.",
        "Ready for multiple languages when your business needs it.",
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
      title: "Escuchamos",
      description:
        "Entendemos tu idea, tus objetivos y a quién te diriges. Sin tecnicismos innecesarios.",
    },
    {
      title: "Propuesta y plan",
      description:
        "Definimos el alcance, los plazos y un presupuesto claro. Sabrás qué esperar en cada fase.",
    },
    {
      title: "Diseño y desarrollo",
      description:
        "Construimos por iteraciones y te enseñamos avances para ajustar sobre la marcha.",
    },
    {
      title: "Lanzamiento",
      description:
        "Publicamos tu proyecto con todo configurado, probado y listo para funcionar.",
    },
    {
      title: "Acompañamiento",
      description:
        "Seguimos a tu lado: mantenimiento, mejoras y soporte cercano cuando lo necesites.",
    },
  ],
  en: [
    {
      title: "We listen",
      description:
        "We understand your idea, your goals and who you're addressing. No unnecessary jargon.",
    },
    {
      title: "Proposal and plan",
      description:
        "We define the scope, timeline and a clear budget. You'll know what to expect at each stage.",
    },
    {
      title: "Design and development",
      description:
        "We build in iterations and show you progress so we can adjust as we go.",
    },
    {
      title: "Launch",
      description:
        "We publish your project with everything set up, tested and ready to run.",
    },
    {
      title: "Ongoing support",
      description:
        "We stay by your side: maintenance, improvements and close support whenever you need it.",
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
      title: "Trato cercano y directo",
      description:
        "Hablas siempre con quien desarrolla, sin intermediarios ni comerciales de por medio.",
    },
    {
      title: "Precio justo y transparente",
      description:
        "Presupuestos claros y cerrados, sin sorpresas ni costes ocultos.",
    },
    {
      title: "Tecnología honesta",
      description:
        "Elegimos la herramienta adecuada para cada caso, pensando en el largo plazo y no en modas.",
    },
    {
      title: "Sin distancias",
      description:
        "Nacemos del mundo rural y creemos que el buen desarrollo digital llega a cualquier parte.",
    },
  ],
  en: [
    {
      title: "Close, direct contact",
      description:
        "You always talk to whoever is building it, no middlemen or salespeople in between.",
    },
    {
      title: "Fair, transparent pricing",
      description:
        "Clear, fixed quotes with no surprises or hidden costs.",
    },
    {
      title: "Honest technology",
      description:
        "We pick the right tool for each case, thinking long term rather than chasing trends.",
    },
    {
      title: "No distances",
      description:
        "We're born from the countryside and believe good digital development reaches anywhere.",
    },
  ],
};

export function getDifferentiators(lang: Lang): Differentiator[] {
  return differentiators[lang] ?? differentiators.es;
}

/* -------------------------------------------------------------------------
   Preguntas frecuentes (orientadas a las dudas reales de contratación).
------------------------------------------------------------------------- */
export interface Faq {
  question: string;
  answer: string;
}

const faqs: Record<Lang, Faq[]> = {
  es: [
    {
      question: "¿Cuánto cuesta una web o una aplicación?",
      answer:
        "Depende del alcance de cada proyecto. Por eso empezamos con una conversación sin compromiso para entender lo que necesitas y darte un presupuesto claro y cerrado.",
    },
    {
      question: "¿Cuánto tardáis en entregarlo?",
      answer:
        "Una web de presentación suele estar lista en 2–4 semanas; un proyecto a medida o un MVP, entre 1 y 3 meses según su complejidad. Te damos un plazo concreto en la propuesta.",
    },
    {
      question: "¿Trabajáis con clientes de cualquier lugar?",
      answer:
        "Sí. Somos de entorno rural, pero trabajamos en remoto con clientes estén donde estén.",
    },
    {
      question: "¿Podré ampliar el proyecto más adelante?",
      answer:
        "Claro. Construimos pensando en que crezca contigo: el código es tuyo y queda documentado para poder evolucionarlo cuando lo necesites.",
    },
    {
      question: "¿Ofrecéis mantenimiento después del lanzamiento?",
      answer:
        "Sí. Ofrecemos planes de mantenimiento y soporte para que tu proyecto siga seguro, actualizado y funcionando sin sobresaltos.",
    },
    {
      question: "Solo tengo una idea sin definir, ¿me podéis ayudar?",
      answer:
        "Para eso está el laboratorio de ideas. Te ayudamos a darle forma, validarla y convertirla en algo real paso a paso.",
    },
  ],
  en: [
    {
      question: "How much does a website or app cost?",
      answer:
        "It depends on the scope of each project. That's why we start with a no-commitment chat to understand what you need and give you a clear, fixed quote.",
    },
    {
      question: "How long does it take?",
      answer:
        "A presentation website is usually ready in 2–4 weeks; a custom project or an MVP, between 1 and 3 months depending on complexity. We give you a concrete timeline in the proposal.",
    },
    {
      question: "Do you work with clients anywhere?",
      answer:
        "Yes. We're based in the countryside, but we work remotely with clients wherever they are.",
    },
    {
      question: "Can I expand the project later?",
      answer:
        "Of course. We build with growth in mind: the code is yours and stays documented so it can evolve whenever you need it.",
    },
    {
      question: "Do you offer maintenance after launch?",
      answer:
        "Yes. We offer maintenance and support plans so your project stays secure, up to date and running smoothly.",
    },
    {
      question: "I only have a rough idea — can you help?",
      answer:
        "That's exactly what the idea lab is for. We help you shape it, validate it and turn it into something real, step by step.",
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
  "Astro",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Docker",
  "Google Cloud",
];
