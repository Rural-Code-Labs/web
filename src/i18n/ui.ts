// Diccionario de traducciones de la interfaz.
// Idioma activo: castellano (es). Inglés (en) preparado para activar.
// Añadir un idioma nuevo = añadir su clave aquí con las mismas claves de texto.
//
// TONO: se habla SIEMPRE como "Rural Code Labs" (voz de marca, neutra), nunca en
// primera persona del singular. Así los textos siguen valiendo si en el futuro se
// suma alguien más. Nunca "S.L.", "empresa", "equipo" ni "plantilla": Rural Code Labs
// no es una sociedad, y el hecho de que detrás haya una persona física (el titular)
// se indica de forma explícita en Acerca de y en las páginas legales.
// Las colaboraciones se presentan como ayuda sin coste "de momento", según
// disponibilidad y a valorar caso a caso: sin precios, tarifas ni planes.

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
      "Rural Code Labs — Desarrollo de apps y webs propias y ayuda a pequeños negocios rurales, asociaciones y organizaciones que necesitan presencia web.",

    // Navegación
    "nav.home": "Inicio",
    "nav.services": "Servicios",
    "nav.projects": "Proyectos",
    "nav.about": "Acerca de",
    "nav.contact": "Contacto",

    // Header
    "header.themeToggle": "Cambiar entre modo claro y oscuro",
    "header.openMenu": "Abrir menú",

    // Widget flotante de contacto
    "widget.open": "Escríbenos",
    "widget.close": "Cerrar",
    "widget.intro": "¿Tienes un proyecto en mente o una duda? Escríbenos y te respondemos pronto.",
    "widget.whatsapp": "Escríbenos por WhatsApp",
    "widget.or": "o",

    // Footer
    "footer.nav": "Navegación",
    "footer.contact": "Contacto",
    "footer.legal": "Legal",
    "footer.rights": "Todos los derechos reservados.",

    // Estados de proyecto
    "status.developing": "En desarrollo",
    "status.idea": "En idea",
    "status.active": "Activo",
    "status.done": "Proyecto realizado",

    // Home
    "home.hero.title1": "La tecnología al servicio",
    "home.hero.title2": "de tu propósito",
    "home.hero.text":
      "En Rural Code Labs creemos que tener una presencia digital profesional no debería ser un privilegio exclusivo de las grandes corporaciones. Por eso acercamos la tecnología a quienes aportan valor a su entorno, para ayudarles a crecer, conectar y digitalizarse sin barreras.",
    "home.hero.cta1": "Hablemos de tu proyecto",
    "home.hero.cta2": "Ver proyectos",
    "home.hero.imageAlt":
      "Ilustración de un pueblo con su plaza, mercado e iglesia, donde la tecnología conecta a la gente: una persona trabaja con un portátil mientras el internet llega por el aire.",
    "home.about.title": "Trato directo, no una agencia",
    "home.about.text":
      "Rural Code Labs desarrolla sus propios proyectos y echa una mano a quien está empezando. No es una agencia ni una sociedad: detrás hay una persona física como titular, hablas directamente con quien desarrolla tu proyecto y la parte técnica queda resuelta para que tú te centres en lo tuyo.",
    "home.about.link": "Conoce la filosofía →",
    "home.audiences.title": "A quién ayudamos",
    "home.audiences.subtitle":
      "Acompañamos a quienes están dando sus primeros pasos en lo digital.",
    "home.collab.title": "Cómo son las colaboraciones",
    "home.collab.text":
      "De momento esta ayuda es sin coste, según disponibilidad y valorando cada caso por separado. No hay tarifas ni planes: lo primero es hablar y ver si encaja y hasta dónde.",
    "home.services.title": "De la idea a la pantalla",
    "home.services.subtitle":
      "Soluciones a medida, adaptadas a la realidad de cada proyecto.",
    "home.services.all": "Ver todos los servicios →",
    "home.projects.title": "Proyectos",
    "home.projects.subtitle":
      "Proyectos propios y trabajos realizados para otros.",
    "home.projects.all": "Todos los proyectos →",
    "home.cta.title": "¿Tienes un proyecto en mente?",
    "home.cta.text":
      "Si estás lanzando una iniciativa que necesita un empujón digital, queremos escucharte. Cuéntanos tu idea y veamos cómo podemos darle vida juntos.",
    "home.cta.button": "Hablemos de tu proyecto",

    // Página Servicios
    "services.title": "Servicios",
    "services.subtitle":
      "De la idea a la pantalla: soluciones a medida adaptadas a la realidad de tu proyecto.",
    "services.imageAlt":
      "Ilustración de un taller rural con mesas de madera, portátiles y un monitor mostrando código y mapas, un rack de servidores con luces verdes y una ventana con vistas a campos de trigo al atardecer.",

    // Servicios · introducción / enfoque
    "services.intro.title": "Tu socio tecnológico",
    "services.intro.text":
      "Rural Code Labs acompaña a pequeños negocios —especialmente del entorno rural—, asociaciones y organizaciones que necesitan presencia web y están dando sus primeros pasos en lo digital. Nos encargamos de la parte técnica para que tú puedas centrarte en tu actividad, y hablas siempre directamente con quien desarrolla.",

    // Servicios · aviso sobre las colaboraciones
    "services.collab.title": "Cómo son las colaboraciones",
    "services.collab.text":
      "De momento estos proyectos se acompañan sin coste, según disponibilidad y valorando cada caso por separado. No hay tarifas, planes ni presupuestos: lo primero es hablar y ver si encaja y hasta dónde. Tampoco se prometen plazos ni mantenimiento indefinido; sabrás con claridad qué se puede asumir en cada momento.",

    // Servicios · qué incluye cada servicio
    "services.included": "Puede incluir",

    // Servicios · cómo trabajo
    "services.process.title": "Cómo trabajamos",
    "services.process.subtitle":
      "Un camino sencillo y transparente, de la idea al proyecto funcionando.",

    // Servicios · tecnologías
    "services.tech.title": "Tecnologías con las que trabajamos",
    "services.tech.subtitle":
      "Herramientas modernas y probadas, con preferencia por el código abierto, elegidas según lo que necesita cada proyecto.",

    // Servicios · por qué Rural Code Labs
    "services.why.title": "Por qué Rural Code Labs",
    "services.why.subtitle": "Lo que puedes esperar al trabajar con Rural Code Labs.",

    // Servicios · preguntas frecuentes
    "services.faq.title": "Preguntas frecuentes",
    "services.faq.subtitle": "Las dudas más habituales antes de empezar.",

    // Servicios · CTA final
    "services.finalCta.title": "¿Tienes un proyecto en mente?",
    "services.finalCta.text":
      "La primera conversación no compromete a nada: nos cuentas tu idea y te decimos con sinceridad si podemos ayudarte y cómo.",
    "services.finalCta.button": "Hablemos de tu proyecto",

    // Página Proyectos
    "projects.title": "Proyectos",
    "projects.subtitle":
      "Proyectos propios de Rural Code Labs y trabajos realizados para otros.",
    "projects.viewProject": "Ver proyecto →",
    "projects.own": "Proyecto propio",
    "projects.client": "Trabajo realizado",
    "projects.imageAlt":
      "Ilustración de un banco de laboratorio junto a una ventana con vistas a campos de trigo al atardecer: matraces y probetas de los que brotan espigas y plantas, un móvil y prototipos con circuitos, y bocetos de proyectos clavados en la pared.",

    // Página Acerca de
    "about.title": "Acerca de",
    "about.subtitle": "Qué es Rural Code Labs y por qué nace.",
    "about.imageAlt":
      "Ilustración de un escritorio rústico de madera junto a una ventana con vistas a campos de trigo al atardecer; sobre la mesa un portátil, plantas, una probeta con una espiga y estanterías con libros y matraces.",
    "about.p1":
      '<strong class="text-forest-500 dark:text-forest-50">Rural Code Labs</strong> es un proyecto de desarrollo digital nacido en el entorno rural. La idea es sencilla: poner los conocimientos técnicos al servicio de quien los necesita y no siempre puede permitírselos.',
    "about.p2":
      "Está pensado para asociaciones, pequeñas empresas del medio rural, iniciativas locales y proyectos que están empezando: gente que necesita una web o una herramienta a medida y no sabe por dónde empezar, o que no tiene a quién preguntar.",
    "about.p3":
      "No es una agencia ni una sociedad: detrás hay una persona con ganas de aplicar lo que sabe y de que sirva para algo. De momento las colaboraciones son sin coste, según disponibilidad y valorando cada caso: nos implicamos en la idea, resolvemos los retos técnicos y te dejamos herramientas para que puedas seguir por tu cuenta.",
    "about.cta.text": "¿Quieres saber más o colaborar?",
    "about.cta.link": "Escríbenos",

    // Página Contacto
    "contact.title": "Contacto",
    "contact.subtitle":
      "¿Estás lanzando una iniciativa que necesita un empujón digital? Queremos escucharte.",
    "contact.imageAlt":
      "Ilustración de dos personas conversando en una mesa de madera junto a una ventana con vistas a campos de trigo al atardecer, con un cuaderno, dos tazas de café y una espiga en un jarrón.",
    "contact.heading": "Hablemos de tu proyecto",
    "contact.intro":
      "Cuéntanos tu idea y veamos cómo darle vida. No hace falta que esté todo definido: precisamente para eso está el laboratorio de ideas.",
    "contact.emailLabel": "Email:",
    "contact.whatsappLabel": "WhatsApp:",
    "contact.form.name": "Nombre",
    "contact.form.email": "Email",
    "contact.form.message": "Mensaje",
    "contact.form.hpLabel": "No rellenar",
    "contact.form.submit": "Enviar mensaje",
    "contact.form.sending": "Enviando…",
    "contact.form.success": "¡Mensaje enviado! Te responderemos lo antes posible.",
    "contact.form.error":
      "No se pudo enviar. Inténtalo de nuevo o escríbenos por email.",
    // Protección de datos en el formulario (información básica, primera capa).
    "contact.form.privacyAccept": "He leído la",
    "contact.form.privacyLink": "Política de privacidad",
    "contact.form.privacyRequired":
      "Debes leer y marcar la Política de privacidad para poder enviar el mensaje.",
    "contact.form.basicInfoLabel": "Información básica sobre protección de datos:",
    "contact.form.basicInfo":
      "Responsable: Rafael García Álvarez, titular de Rural Code Labs. Finalidad: responder a tu consulta. Legitimación: tu consentimiento. Destinatarios: no se ceden datos a terceros salvo obligación legal. Derechos: acceso, rectificación, supresión y otros, escribiendo a",
    "contact.form.basicInfoMore": "Más información en la",

    // Página "Próximamente" (modo COMING_SOON)
    "soon.title": "Próximamente",
    "soon.text": "Estamos preparando la web.",

    // Páginas legales (comunes)
    // legal.notice.* queda a la espera: la página de Aviso legal se publicará cuando
    // el alta de la actividad sea efectiva (ver src/data/legal.ts).
    "legal.notice.title": "Aviso legal",
    "legal.privacy.title": "Política de privacidad",
    "legal.cookies.title": "Política de cookies",
    "legal.notice.subtitle": "Información general del titular de este sitio web.",
    "legal.privacy.subtitle":
      "Cómo se tratan tus datos personales cuando nos escribes.",
    "legal.cookies.subtitle": "Qué cookies usa esta web y para qué.",
    "legal.lastUpdated": "Última actualización:",
    "legal.updatedDate": "5 de noviembre de 2026",
  },

  en: {
    // Brand / global
    "site.slogan": "Digital Development and Idea Lab",
    "site.description":
      "Rural Code Labs — Building its own apps and websites, and helping small rural businesses, associations and organisations that need a web presence.",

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
    "widget.open": "Write to us",
    "widget.close": "Close",
    "widget.intro": "Got a project in mind or a question? Write to us and we'll reply soon.",
    "widget.whatsapp": "Message us on WhatsApp",
    "widget.or": "or",

    // Footer
    "footer.nav": "Navigation",
    "footer.contact": "Contact",
    "footer.legal": "Legal",
    "footer.rights": "All rights reserved.",

    // Project statuses
    "status.developing": "In development",
    "status.idea": "Concept",
    "status.active": "Active",
    "status.done": "Completed project",

    // Home
    "home.hero.title1": "Technology in service",
    "home.hero.title2": "of your purpose",
    "home.hero.text":
      "At Rural Code Labs we believe a professional digital presence shouldn't be a privilege reserved for big corporations. That's why we bring technology to those who add value to their community, helping them grow, connect and go digital without barriers.",
    "home.hero.cta1": "Let's talk about your project",
    "home.hero.cta2": "See projects",
    "home.hero.imageAlt":
      "Illustration of a village with its square, market and church, where technology connects people: someone works on a laptop while the internet arrives through the air.",
    "home.about.title": "Direct contact, not an agency",
    "home.about.text":
      "Rural Code Labs builds its own projects and lends a hand to those just starting out. It isn't an agency or a company: behind it there is an individual as its owner, you talk directly to whoever builds your project, and the technical side is taken care of so you can focus on yours.",
    "home.about.link": "Read about our approach →",
    "home.audiences.title": "Who we help",
    "home.audiences.subtitle":
      "We support those taking their first steps into the digital world.",
    "home.collab.title": "How these collaborations work",
    "home.collab.text":
      "For now this help is free of charge, subject to availability and assessed case by case. There are no rates or plans: the first step is to talk and see whether it's a fit, and how far it can go.",
    "home.services.title": "From idea to screen",
    "home.services.subtitle":
      "Tailored solutions, adapted to the reality of each project.",
    "home.services.all": "See all services →",
    "home.projects.title": "Projects",
    "home.projects.subtitle": "My own projects and work done for others.",
    "home.projects.all": "All projects →",
    "home.cta.title": "Got a project in mind?",
    "home.cta.text":
      "If you're launching an initiative that needs a digital push, we want to hear from you. Tell us your idea and let's see how we can bring it to life together.",
    "home.cta.button": "Let's talk about your project",

    // Services page
    "services.title": "Services",
    "services.subtitle":
      "From idea to screen: tailored solutions adapted to the reality of your project.",
    "services.imageAlt":
      "Illustration of a rural workshop with wooden desks, laptops and a monitor showing code and maps, a server rack with green lights and a window overlooking wheat fields at sunset.",

    // Services · intro / approach
    "services.intro.title": "Your technology partner",
    "services.intro.text":
      "Rural Code Labs supports small businesses —especially in rural areas—, associations and organisations that need a web presence and are taking their first steps into the digital world. We handle the technical side so you can focus on your activity, and you always talk directly to whoever builds it.",

    // Services · note about collaborations
    "services.collab.title": "How these collaborations work",
    "services.collab.text":
      "For now these projects are supported free of charge, subject to availability and assessed case by case. There are no rates, plans or quotes: the first step is to talk and see whether it's a fit, and how far it can go. Deadlines and open-ended maintenance aren't promised either; you'll know clearly what can be taken on at any given time.",

    // Services · what each service can include
    "services.included": "May include",

    // Services · how we work
    "services.process.title": "How we work",
    "services.process.subtitle":
      "A simple, transparent path from the idea to a working project.",

    // Services · technologies
    "services.tech.title": "Technologies we work with",
    "services.tech.subtitle":
      "Modern, proven tools, favouring open source, chosen according to what each project needs.",

    // Services · why Rural Code Labs
    "services.why.title": "Why Rural Code Labs",
    "services.why.subtitle": "What you can expect when working with Rural Code Labs.",

    // Services · FAQ
    "services.faq.title": "Frequently asked questions",
    "services.faq.subtitle": "The most common questions before starting.",

    // Services · final CTA
    "services.finalCta.title": "Got a project in mind?",
    "services.finalCta.text":
      "The first conversation commits you to nothing: tell us your idea and we'll be honest about whether we can help and how.",
    "services.finalCta.button": "Let's talk about your project",

    // Projects page
    "projects.title": "Projects",
    "projects.subtitle":
      "Rural Code Labs' own projects and work done for others.",
    "projects.viewProject": "View project →",
    "projects.own": "Own project",
    "projects.client": "Completed work",
    "projects.imageAlt":
      "Illustration of a lab bench by a window overlooking wheat fields at sunset: flasks and test tubes sprouting wheat ears and plants, a phone and circuit prototypes, and project sketches pinned on the wall.",

    // About page
    "about.title": "About",
    "about.subtitle": "What Rural Code Labs is, and why it exists.",
    "about.imageAlt":
      "Illustration of a rustic wooden desk by a window overlooking wheat fields at sunset; on the table a laptop, plants, a flask with an ear of wheat, and shelves with books and lab flasks.",
    "about.p1":
      '<strong class="text-forest-500 dark:text-forest-50">Rural Code Labs</strong> is a digital development project born in the countryside. The idea is simple: to put technical know-how at the service of those who need it and can\'t always afford it.',
    "about.p2":
      "It's meant for associations, small rural businesses, local initiatives and projects just getting started: people who need a website or a custom tool and don't know where to begin, or have no one to ask.",
    "about.p3":
      "It isn't an agency or a company: behind it there's a person keen to put what they know to good use. For now these collaborations are free of charge, subject to availability and assessed case by case: we get involved in the idea, solve the technical challenges and leave you tools to carry on by yourself.",
    "about.cta.text": "Want to know more or collaborate?",
    "about.cta.link": "Write to us",

    // Contact page
    "contact.title": "Contact",
    "contact.subtitle":
      "Launching an initiative that needs a digital push? We want to hear from you.",
    "contact.imageAlt":
      "Illustration of two people talking at a wooden table by a window overlooking wheat fields at sunset, with a notebook, two cups of coffee and an ear of wheat in a vase.",
    "contact.heading": "Let's talk about your project",
    "contact.intro":
      "Tell us your idea and let's see how to bring it to life. It doesn't have to be all figured out — that's exactly what the idea lab is for.",
    "contact.emailLabel": "Email:",
    "contact.whatsappLabel": "WhatsApp:",
    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.message": "Message",
    "contact.form.hpLabel": "Do not fill in",
    "contact.form.submit": "Send message",
    "contact.form.sending": "Sending…",
    "contact.form.success": "Message sent! We'll get back to you as soon as possible.",
    "contact.form.error": "Couldn't send it. Please try again or email us directly.",
    // Data protection notice on the form (basic information, first layer).
    "contact.form.privacyAccept": "I have read the",
    "contact.form.privacyLink": "Privacy Policy",
    "contact.form.privacyRequired":
      "You must read and tick the Privacy Policy before sending the message.",
    "contact.form.basicInfoLabel": "Basic information on data protection:",
    "contact.form.basicInfo":
      "Controller: Rafael García Álvarez, owner of Rural Code Labs. Purpose: to reply to your enquiry. Legal basis: your consent. Recipients: data is not shared with third parties except where legally required. Rights: access, rectification, erasure and others, by writing to",
    "contact.form.basicInfoMore": "More information in the",

    // "Coming soon" page (COMING_SOON mode)
    "soon.title": "Coming soon",
    "soon.text": "The site is on its way.",

    // Legal pages (shared)
    // legal.notice.* is on hold until the activity is formally registered.
    "legal.notice.title": "Legal notice",
    "legal.privacy.title": "Privacy Policy",
    "legal.cookies.title": "Cookie Policy",
    "legal.notice.subtitle": "General information about the owner of this website.",
    "legal.privacy.subtitle":
      "How your personal data is handled when you write to us.",
    "legal.cookies.subtitle": "Which cookies this website uses, and what for.",
    "legal.lastUpdated": "Last updated:",
    "legal.updatedDate": "5 November 2026",
  },
} as const;

export type UIKey = keyof (typeof ui)["es"];
