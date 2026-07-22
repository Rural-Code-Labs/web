// Diccionario de traducciones de la interfaz.
// Idioma activo: castellano (es). Inglés (en) preparado para activar.
// Añadir un idioma nuevo = añadir su clave aquí con las mismas claves de texto.

export const languages = {
  es: "Español",
  en: "English",
} as const;

export const defaultLang: Lang = "es";
export type Lang = keyof typeof ui;

export const ui = {
  es: {
    // Marca / global
    "site.slogan": "Desarrollo Digital y Laboratorio de Ideas",
    "site.description":
      "Rural Code Labs — Desarrollo digital y laboratorio de ideas. Creamos software, damos vida a proyectos y hacemos crecer ideas desde el mundo rural.",

    // Navegación
    "nav.home": "Inicio",
    "nav.services": "Servicios",
    "nav.projects": "Proyectos",
    "nav.about": "Sobre nosotros",
    "nav.contact": "Contacto",

    // Header
    "header.themeToggle": "Cambiar entre modo claro y oscuro",
    "header.openMenu": "Abrir menú",

    // Widget flotante de contacto
    "widget.open": "Contacta con nosotros",
    "widget.close": "Cerrar",
    "widget.intro": "¿Tienes una idea o una pregunta? Escríbenos y te respondemos pronto.",
    "widget.whatsapp": "Escríbenos por WhatsApp",
    "widget.or": "o",

    // Footer
    "footer.nav": "Navegación",
    "footer.contact": "Contacto",
    "footer.rights": "Todos los derechos reservados.",

    // Estados de proyecto
    "status.developing": "En desarrollo",
    "status.idea": "En idea",
    "status.active": "Activo",

    // Home
    "home.hero.title1": "Desarrollo Digital y",
    "home.hero.title2": "Laboratorio de Ideas",
    "home.hero.text":
      "Creamos software, damos vida a proyectos y hacemos crecer ideas. Tecnología cercana que llega lejos.",
    "home.hero.cta1": "Cuéntanos tu idea",
    "home.hero.cta2": "Ver proyectos",
    "home.hero.imageAlt":
      "Ilustración de un pueblo con su plaza, mercado e iglesia, donde la tecnología conecta a la gente: una persona trabaja con un portátil mientras el internet llega por el aire.",
    "home.services.title": "Qué hacemos",
    "home.services.subtitle":
      "Del código a la cosecha: acompañamos tu proyecto en cada etapa.",
    "home.services.all": "Ver todos los servicios →",
    "home.projects.title": "Proyectos en marcha",
    "home.projects.subtitle":
      "Ideas que ya están tomando forma en el laboratorio.",
    "home.projects.all": "Todos los proyectos →",
    "home.cta.title": "¿Tienes una idea entre manos?",
    "home.cta.text":
      "En Rural Code Labs la convertimos en algo real. Escríbenos y empezamos.",
    "home.cta.button": "Hablemos",

    // Página Servicios
    "services.title": "Servicios",
    "services.subtitle":
      "Acompañamos tu proyecto desde la idea hasta que está en línea funcionando.",
    "services.imageAlt":
      "Ilustración de un taller rural con mesas de madera, portátiles y un monitor mostrando código y mapas, un rack de servidores con luces verdes y una ventana con vistas a campos de trigo al atardecer.",

    // Servicios · introducción / propuesta de valor
    "services.intro.title": "Tecnología a tu medida, sin complicaciones",
    "services.intro.text":
      "En Rural Code Labs acompañamos a autónomos, pymes y personas con una idea entre manos. Nos encargamos de la parte técnica —de la primera versión al mantenimiento— para que tú te centres en tu negocio. Hablas directamente con quien desarrolla, con un presupuesto claro y sin letra pequeña.",

    // Servicios · qué incluye cada servicio
    "services.included": "Incluye",

    // Servicios · cómo trabajamos
    "services.process.title": "Cómo trabajamos",
    "services.process.subtitle":
      "Un camino sencillo y transparente, de la idea al proyecto funcionando.",

    // Servicios · tecnologías
    "services.tech.title": "Tecnologías con las que trabajamos",
    "services.tech.subtitle":
      "Herramientas modernas y probadas, elegidas según lo que cada proyecto necesita.",

    // Servicios · por qué nosotros
    "services.why.title": "Por qué Rural Code Labs",
    "services.why.subtitle":
      "Lo que puedes esperar cuando trabajas con nosotros.",

    // Servicios · preguntas frecuentes
    "services.faq.title": "Preguntas frecuentes",
    "services.faq.subtitle":
      "Las dudas más habituales antes de empezar un proyecto.",

    // Servicios · CTA final
    "services.finalCta.title": "¿Hablamos de tu proyecto?",
    "services.finalCta.text":
      "Cuéntanos qué tienes en mente. La primera conversación es sin compromiso: te escuchamos y te decimos cómo podemos ayudarte.",
    "services.finalCta.button": "Cuéntanos tu idea",

    // Página Proyectos
    "projects.title": "Proyectos",
    "projects.subtitle":
      "Ideas que ya están tomando forma en el laboratorio. Iremos añadiendo aquí lo que vamos construyendo.",
    "projects.viewProject": "Ver proyecto →",
    "projects.imageAlt":
      "Ilustración de un banco de laboratorio junto a una ventana con vistas a campos de trigo al atardecer: matraces y probetas de los que brotan espigas y plantas, un móvil y prototipos con circuitos, y bocetos de proyectos clavados en la pared.",

    // Página Sobre nosotros
    "about.title": "Sobre nosotros",
    "about.subtitle": "Tecnología con raíces.",
    "about.imageAlt":
      "Ilustración de un escritorio rústico de madera junto a una ventana con vistas a campos de trigo al atardecer; sobre la mesa un portátil, plantas, una probeta con una espiga y estanterías con libros y matraces.",
    "about.p1":
      '<strong class="text-forest-500 dark:text-forest-50">Rural Code Labs</strong> nace de la idea de que el buen desarrollo digital no entiende de distancias. Somos un laboratorio donde las ideas se convierten en software, prototipos y proyectos reales.',
    "about.p2":
      "Nuestro símbolo lo dice todo: una probeta y una espiga. La ciencia y el campo, la tecnología y las raíces. Combinamos rigor técnico con cercanía para construir cosas útiles, cuidadas y que perduran.",
    "about.p3":
      "Esta web es solo el punto de partida. Aquí iremos mostrando en qué trabajamos, las ideas que incubamos y, más adelante, un blog y nuestro propio servicio de hosting.",
    "about.cta.text": "¿Quieres saber más o colaborar?",
    "about.cta.link": "Escríbenos",

    // Página Contacto
    "contact.title": "Contacto",
    "contact.subtitle":
      "¿Tienes una idea o un proyecto? Cuéntanoslo y te respondemos lo antes posible.",
    "contact.imageAlt":
      "Ilustración de dos personas conversando en una mesa de madera junto a una ventana con vistas a campos de trigo al atardecer, con un cuaderno, dos tazas de café y una espiga en un jarrón.",
    "contact.heading": "Hablemos",
    "contact.intro":
      "Escríbenos contándonos qué tienes en mente. No hace falta que esté todo definido: precisamente para eso está el laboratorio de ideas.",
    "contact.emailLabel": "Email:",
    "contact.whatsappLabel": "WhatsApp:",
    "contact.form.name": "Nombre",
    "contact.form.email": "Email",
    "contact.form.message": "Mensaje",
    "contact.form.hpLabel": "No rellenar",
    "contact.form.submit": "Enviar mensaje",
    "contact.form.sending": "Enviando…",
    "contact.form.success":
      "¡Mensaje enviado! Te responderemos lo antes posible.",
    "contact.form.error":
      "No se pudo enviar. Inténtalo de nuevo o escríbenos por email.",
  },

  en: {
    // Brand / global
    "site.slogan": "Digital Development and Idea Lab",
    "site.description":
      "Rural Code Labs — Digital development and idea lab. We build software, bring projects to life and help ideas grow from the countryside.",

    // Navigation
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",

    // Header
    "header.themeToggle": "Switch between light and dark mode",
    "header.openMenu": "Open menu",

    // Floating contact widget
    "widget.open": "Contact us",
    "widget.close": "Close",
    "widget.intro": "Got an idea or a question? Write to us and we'll reply soon.",
    "widget.whatsapp": "Message us on WhatsApp",
    "widget.or": "or",

    // Footer
    "footer.nav": "Navigation",
    "footer.contact": "Contact",
    "footer.rights": "All rights reserved.",

    // Project statuses
    "status.developing": "In development",
    "status.idea": "Concept",
    "status.active": "Active",

    // Home
    "home.hero.title1": "Digital Development and",
    "home.hero.title2": "Idea Lab",
    "home.hero.text":
      "We build software, bring projects to life and help ideas grow. Technology that stays close and reaches far.",
    "home.hero.cta1": "Tell us your idea",
    "home.hero.cta2": "See projects",
    "home.hero.imageAlt":
      "Illustration of a village with its square, market and church, where technology connects people: someone works on a laptop while the internet arrives through the air.",
    "home.services.title": "What we do",
    "home.services.subtitle":
      "From code to harvest: we support your project at every stage.",
    "home.services.all": "See all services →",
    "home.projects.title": "Projects in progress",
    "home.projects.subtitle": "Ideas already taking shape in the lab.",
    "home.projects.all": "All projects →",
    "home.cta.title": "Got an idea in mind?",
    "home.cta.text":
      "At Rural Code Labs we turn it into something real. Get in touch and we'll get started.",
    "home.cta.button": "Let's talk",

    // Services page
    "services.title": "Services",
    "services.subtitle":
      "We support your project from the idea all the way to running online.",
    "services.imageAlt":
      "Illustration of a rural workshop with wooden desks, laptops and a monitor showing code and maps, a server rack with green lights and a window overlooking wheat fields at sunset.",

    // Services · intro / value proposition
    "services.intro.title": "Technology tailored to you, without the hassle",
    "services.intro.text":
      "At Rural Code Labs we support freelancers, small businesses and people with an idea in mind. We take care of the technical side —from the first version to maintenance— so you can focus on your business. You talk directly to whoever builds it, with a clear quote and no small print.",

    // Services · what each service includes
    "services.included": "Includes",

    // Services · how we work
    "services.process.title": "How we work",
    "services.process.subtitle":
      "A simple, transparent path from the idea to a working project.",

    // Services · technologies
    "services.tech.title": "Technologies we work with",
    "services.tech.subtitle":
      "Modern, proven tools chosen according to what each project needs.",

    // Services · why us
    "services.why.title": "Why Rural Code Labs",
    "services.why.subtitle": "What you can expect when you work with us.",

    // Services · FAQ
    "services.faq.title": "Frequently asked questions",
    "services.faq.subtitle":
      "The most common questions before starting a project.",

    // Services · final CTA
    "services.finalCta.title": "Shall we talk about your project?",
    "services.finalCta.text":
      "Tell us what you have in mind. The first conversation is no-commitment: we listen and tell you how we can help.",
    "services.finalCta.button": "Tell us your idea",

    // Projects page
    "projects.title": "Projects",
    "projects.subtitle":
      "Ideas already taking shape in the lab. We'll keep adding what we build here.",
    "projects.viewProject": "View project →",
    "projects.imageAlt":
      "Illustration of a lab bench by a window overlooking wheat fields at sunset: flasks and test tubes sprouting wheat ears and plants, a phone and circuit prototypes, and project sketches pinned on the wall.",

    // About page
    "about.title": "About",
    "about.subtitle": "Technology with roots.",
    "about.imageAlt":
      "Illustration of a rustic wooden desk by a window overlooking wheat fields at sunset; on the table a laptop, plants, a flask with an ear of wheat, and shelves with books and lab flasks.",
    "about.p1":
      '<strong class="text-forest-500 dark:text-forest-50">Rural Code Labs</strong> was born from the idea that good digital development knows no distances. We are a lab where ideas become software, prototypes and real projects.',
    "about.p2":
      "Our symbol says it all: a flask and an ear of wheat. Science and the countryside, technology and roots. We combine technical rigour with a personal touch to build things that are useful, cared for and built to last.",
    "about.p3":
      "This website is just the starting point. Here we'll be showing what we work on, the ideas we're incubating and, later on, a blog and our own hosting service.",
    "about.cta.text": "Want to know more or collaborate?",
    "about.cta.link": "Write to us",

    // Contact page
    "contact.title": "Contact",
    "contact.subtitle":
      "Have an idea or a project? Tell us about it and we'll get back to you as soon as possible.",
    "contact.imageAlt":
      "Illustration of two people talking at a wooden table by a window overlooking wheat fields at sunset, with a notebook, two cups of coffee and an ear of wheat in a vase.",
    "contact.heading": "Let's talk",
    "contact.intro":
      "Write to us and tell us what you have in mind. It doesn't have to be all figured out — that's exactly what the idea lab is for.",
    "contact.emailLabel": "Email:",
    "contact.whatsappLabel": "WhatsApp:",
    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.message": "Message",
    "contact.form.hpLabel": "Do not fill in",
    "contact.form.submit": "Send message",
    "contact.form.sending": "Sending…",
    "contact.form.success": "Message sent! We'll get back to you as soon as possible.",
    "contact.form.error":
      "Couldn't send it. Please try again or email us directly.",
  },
} as const;

export type UIKey = keyof (typeof ui)["es"];
