// Textos legales: aviso legal, política de privacidad y política de cookies.
//
// Marco: LSSI-CE (art. 10), RGPD (UE 2016/679) y LOPDGDD (LO 3/2018).
// Rural Code Labs es el nombre comercial de una persona física, no una sociedad.
//
// Los datos [ENTRE CORCHETES] están pendientes de confirmar antes de publicar.
// Si algún día "Rural Code Labs" u "osinvitan" se registran como marca en la OEPM,
// puede añadirse aquí; mientras no conste registro, no se menciona.
import type { Lang } from "../i18n/ui";
import { owner, ownerAddress, emailHtml, site } from "./site";

export interface LegalSection {
  heading: string;
  /** Párrafos en HTML (se renderizan con set:html). */
  paragraphs?: string[];
  /** Lista de puntos en HTML. */
  list?: string[];
}

const aepd = '<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4">www.aepd.es</a>';

/* -------------------------------------------------------------------------
   Aviso legal (art. 10 LSSI)

   PENDIENTE DE PUBLICAR: la página /aviso-legal se retira hasta que el alta de
   la actividad sea efectiva. El texto se conserva aquí listo para republicarlo;
   antes hay que completar los datos [ENTRE CORCHETES] del domicilio en site.ts.
   Ver CLAUDE.md.
------------------------------------------------------------------------- */
const legalNotice: Record<Lang, LegalSection[]> = {
  es: [
    {
      heading: "1. Titular del sitio web",
      paragraphs: [
        `En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se informa de los datos identificativos del titular de este sitio web:`,
      ],
      list: [
        `<strong>Titular:</strong> ${owner.legalName}, que desarrolla su actividad bajo el nombre comercial «${owner.tradeName}».`,
        `<strong>NIF:</strong> ${owner.nif}`,
        `<strong>Domicilio:</strong> ${ownerAddress}`,
        `<strong>Correo electrónico:</strong> ${emailHtml}`,
        `<strong>Sitio web:</strong> ${site.url}`,
      ],
    },
    {
      heading: "2. Objeto de la web",
      paragraphs: [
        `Este sitio web tiene una finalidad informativa: dar a conocer los proyectos y la actividad de ${owner.tradeName} y permitir que cualquier persona interesada se ponga en contacto con su titular.`,
        `El sitio no comercializa productos ni servicios en línea, no dispone de pasarela de pago y no publica tarifas ni ofertas contractuales. Las colaboraciones que se describen son, de momento, una ayuda sin coste sujeta a disponibilidad y valorada caso a caso, sin que su mención en esta web constituya una oferta vinculante.`,
      ],
    },
    {
      heading: "3. Condiciones de uso",
      paragraphs: [
        `El acceso a este sitio web es libre y gratuito, y atribuye la condición de usuario a quien lo visita. El usuario se compromete a hacer un uso lícito y adecuado de la web, conforme a la legislación vigente, a la buena fe y al orden público.`,
        `Queda prohibido utilizar la web con fines ilícitos o lesivos, así como realizar cualquier acción que pueda dañar, inutilizar o sobrecargar el sitio o impedir su normal utilización.`,
      ],
    },
    {
      heading: "4. Propiedad intelectual e industrial",
      paragraphs: [
        `Los textos, el diseño, el logotipo, las ilustraciones y el código fuente de este sitio web son titularidad de ${owner.legalName}, salvo que se indique otra cosa, y están protegidos por la normativa de propiedad intelectual e industrial.`,
        `Las marcas, nombres comerciales, logotipos, imágenes y contenidos de terceros que puedan aparecer en la web —incluidos los de los proyectos realizados para otras personas u organizaciones— pertenecen a sus respectivos titulares y se muestran únicamente con fines informativos y con su autorización.`,
        `No se permite la reproducción, distribución, comunicación pública ni transformación de los contenidos propios sin autorización previa y por escrito del titular, salvo los usos permitidos legalmente.`,
      ],
    },
    {
      heading: "5. Enlaces a sitios de terceros",
      paragraphs: [
        `Este sitio puede incluir enlaces a páginas web de terceros. El titular no controla dichos sitios ni se responsabiliza de sus contenidos, de su disponibilidad ni de las prácticas de privacidad que apliquen. La inclusión de un enlace no implica relación, recomendación ni supervisión alguna.`,
      ],
    },
    {
      heading: "6. Exclusión de responsabilidad",
      paragraphs: [
        `El titular procura mantener la web en funcionamiento y su información actualizada, pero no garantiza la disponibilidad continua del servicio ni la ausencia de errores, interrupciones, demoras o fallos técnicos, ya sean propios o derivados de terceros (proveedores de alojamiento, red o servicios asociados).`,
        `El titular no se hace responsable de los daños que pudieran derivarse del uso de la información contenida en la web ni de la presencia de virus o de otros elementos lesivos introducidos por terceros.`,
      ],
    },
    {
      heading: "7. Protección de datos",
      paragraphs: [
        `El tratamiento de los datos personales facilitados a través del formulario de contacto o por correo electrónico se describe en la Política de privacidad de este sitio.`,
      ],
    },
    {
      heading: "8. Legislación aplicable",
      paragraphs: [
        `Este aviso legal se rige por la legislación española. Para la resolución de cualquier controversia derivada del acceso o uso de este sitio web serán competentes los juzgados y tribunales que correspondan conforme a la normativa aplicable.`,
      ],
    },
  ],
  en: [
    {
      heading: "1. Website owner",
      paragraphs: [
        `In accordance with article 10 of Spanish Law 34/2002 on information society services and electronic commerce (LSSI-CE), the identifying details of the owner of this website are as follows:`,
      ],
      list: [
        `<strong>Owner:</strong> ${owner.legalName}, trading under the business name “${owner.tradeName}”.`,
        `<strong>Tax ID (NIF):</strong> ${owner.nif}`,
        `<strong>Address:</strong> ${ownerAddress}`,
        `<strong>Email:</strong> ${emailHtml}`,
        `<strong>Website:</strong> ${site.url}`,
      ],
    },
    {
      heading: "2. Purpose of the website",
      paragraphs: [
        `This website is informative in nature: it presents the projects and activity of ${owner.tradeName} and allows anyone interested to get in touch with its owner.`,
        `The site does not sell products or services online, has no payment gateway and publishes no rates or contractual offers. The collaborations described are, for now, free help subject to availability and assessed case by case; their mention on this website does not constitute a binding offer.`,
      ],
    },
    {
      heading: "3. Terms of use",
      paragraphs: [
        `Access to this website is free of charge and grants the condition of user to whoever visits it. Users undertake to make lawful and appropriate use of the website, in accordance with applicable law, good faith and public order.`,
        `It is forbidden to use the website for unlawful or harmful purposes, or to carry out any action that may damage, disable or overload the site or prevent its normal use.`,
      ],
    },
    {
      heading: "4. Intellectual and industrial property",
      paragraphs: [
        `The texts, design, logo, illustrations and source code of this website belong to ${owner.legalName}, unless otherwise stated, and are protected by intellectual and industrial property law.`,
        `Third-party trade marks, business names, logos, images and content that may appear on the site —including those of projects carried out for other people or organisations— belong to their respective owners and are shown for information purposes only and with their authorisation.`,
        `Reproduction, distribution, public communication or transformation of the owner's content is not permitted without prior written authorisation, except for legally permitted uses.`,
      ],
    },
    {
      heading: "5. Links to third-party sites",
      paragraphs: [
        `This site may include links to third-party websites. The owner does not control those sites and is not responsible for their content, availability or privacy practices. Including a link does not imply any relationship, recommendation or supervision.`,
      ],
    },
    {
      heading: "6. Disclaimer",
      paragraphs: [
        `The owner endeavours to keep the website running and its information up to date, but does not guarantee continuous availability of the service or the absence of errors, interruptions, delays or technical failures, whether its own or arising from third parties (hosting, network or associated service providers).`,
        `The owner is not liable for damages arising from the use of the information on the website, or from viruses or other harmful elements introduced by third parties.`,
      ],
    },
    {
      heading: "7. Data protection",
      paragraphs: [
        `The processing of personal data provided through the contact form or by email is described in this site's Privacy Policy.`,
      ],
    },
    {
      heading: "8. Applicable law",
      paragraphs: [
        `This legal notice is governed by Spanish law. Any dispute arising from access to or use of this website shall be settled by the courts with jurisdiction under applicable law.`,
      ],
    },
  ],
};

/* -------------------------------------------------------------------------
   Política de privacidad (RGPD / LOPDGDD)
------------------------------------------------------------------------- */
const privacyPolicy: Record<Lang, LegalSection[]> = {
  es: [
    {
      heading: "1. Responsable del tratamiento",
      list: [
        `<strong>Responsable:</strong> ${owner.legalName} (${owner.tradeName})`,
        `<strong>Correo electrónico:</strong> ${emailHtml}`,
        `<strong>Sitio web:</strong> ${site.url}`,
      ],
    },
    {
      heading: "2. Qué datos se tratan",
      paragraphs: [
        `Únicamente los datos que facilitas voluntariamente al ponerte en contacto, ya sea a través del formulario de esta web o enviando un correo electrónico:`,
      ],
      list: [
        `<strong>Nombre</strong> (o la forma en que quieras identificarte).`,
        `<strong>Dirección de correo electrónico</strong>, para poder darte respuesta.`,
        `<strong>El contenido del mensaje</strong> y cualquier dato que decidas incluir en él.`,
      ],
    },
    {
      heading: "3. Con qué finalidad",
      paragraphs: [
        `Para atender tu consulta y darte respuesta y, si de esa conversación surge una colaboración, para gestionarla y mantener el contacto necesario mientras dure.`,
        `Tus datos no se utilizan para enviarte comunicaciones comerciales ni boletines. Si en el futuro se ofreciera un boletín, se solicitaría tu consentimiento por separado mediante una casilla específica y no obligatoria.`,
      ],
    },
    {
      heading: "4. Base legal",
      paragraphs: [
        `El tratamiento se basa en tu <strong>consentimiento</strong> (art. 6.1.a RGPD), que prestas al enviar el formulario marcando la casilla correspondiente o al escribir por correo, y, en su caso, en la <strong>aplicación de medidas precontractuales</strong> adoptadas a petición tuya (art. 6.1.b RGPD) cuando tu consulta vaya dirigida a valorar una posible colaboración.`,
        `Puedes retirar tu consentimiento en cualquier momento, sin que ello afecte a la licitud del tratamiento previo a su retirada.`,
      ],
    },
    {
      heading: "5. Cuánto tiempo se conservan tus datos",
      paragraphs: [
        `Los datos se conservan el tiempo necesario para atender tu consulta y, si da lugar a una colaboración, mientras esta dure. Después se conservan bloqueados durante los plazos legalmente exigibles para atender posibles responsabilidades y, transcurridos estos, se eliminan.`,
      ],
    },
    {
      heading: "6. Destinatarios y encargados del tratamiento",
      paragraphs: [
        `No se ceden tus datos a terceros, salvo obligación legal. Para que la web y el correo funcionen, intervienen los siguientes proveedores como encargados del tratamiento, con los que se mantiene el correspondiente contrato previsto en el art. 28 RGPD:`,
      ],
      list: [
        `<strong>Alojamiento web:</strong> Google Cloud Platform (Google Cloud EMEA Limited / Google LLC). La web se aloja en Google Cloud Run en la región <strong>europe-southwest1 (Madrid, España)</strong>, dentro del Espacio Económico Europeo.`,
        `<strong>Envío del correo del formulario:</strong> Resend. El envío se realiza desde servidores situados en la Unión Europea (región <code>eu-west-1</code>). Si el proveedor tratase datos fuera del Espacio Económico Europeo, la transferencia quedaría amparada por las garantías previstas en el RGPD.`,
        `<strong>Recepción del correo:</strong> Forward Email, que redirige los mensajes enviados a la dirección de contacto al buzón personal del responsable. Si el proveedor tratase datos fuera del Espacio Económico Europeo, la transferencia quedaría amparada por las garantías previstas en el RGPD.`,
      ],
    },
    {
      heading: "7. Tus derechos",
      paragraphs: [
        `Puedes ejercer los derechos de <strong>acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad</strong>, así como retirar tu consentimiento, escribiendo a ${emailHtml} e indicando el derecho que deseas ejercer. Puede solicitarse que acredites tu identidad.`,
        `Si consideras que el tratamiento no se ajusta a la normativa, tienes derecho a presentar una reclamación ante la <strong>Agencia Española de Protección de Datos</strong> (${aepd}).`,
      ],
    },
    {
      heading: "8. Decisiones automatizadas",
      paragraphs: [
        `No se toman decisiones automatizadas ni se elaboran perfiles con tus datos.`,
      ],
    },
    {
      heading: "9. Seguridad y cambios en esta política",
      paragraphs: [
        `Se aplican medidas técnicas y organizativas razonables para proteger tus datos, incluido el cifrado de las comunicaciones con esta web (HTTPS).`,
        `Esta política puede actualizarse si cambia la forma de tratar los datos o la normativa aplicable. La versión vigente es siempre la publicada en esta página.`,
      ],
    },
  ],
  en: [
    {
      heading: "1. Data controller",
      list: [
        `<strong>Controller:</strong> ${owner.legalName} (${owner.tradeName})`,
        `<strong>Email:</strong> ${emailHtml}`,
        `<strong>Website:</strong> ${site.url}`,
      ],
    },
    {
      heading: "2. What data is processed",
      paragraphs: [
        `Only the data you voluntarily provide when getting in touch, either through this website's contact form or by email:`,
      ],
      list: [
        `<strong>Name</strong> (or however you wish to identify yourself).`,
        `<strong>Email address</strong>, so that a reply can be sent to you.`,
        `<strong>The content of your message</strong> and any data you choose to include in it.`,
      ],
    },
    {
      heading: "3. Purpose",
      paragraphs: [
        `To handle your enquiry and reply to it and, if a collaboration arises from that conversation, to manage it and keep in touch as needed while it lasts.`,
        `Your data is not used to send you marketing communications or newsletters. If a newsletter were offered in the future, consent would be requested separately through a specific, non-mandatory checkbox.`,
      ],
    },
    {
      heading: "4. Legal basis",
      paragraphs: [
        `Processing is based on your <strong>consent</strong> (art. 6.1.a GDPR), given when you submit the form and tick the corresponding box or when you send an email, and, where applicable, on <strong>pre-contractual measures</strong> taken at your request (art. 6.1.b GDPR) when your enquiry is aimed at assessing a possible collaboration.`,
        `You may withdraw your consent at any time, without affecting the lawfulness of processing carried out before its withdrawal.`,
      ],
    },
    {
      heading: "5. How long your data is kept",
      paragraphs: [
        `Your data is kept for as long as necessary to deal with your enquiry and, if it leads to a collaboration, for as long as that lasts. Afterwards it is kept blocked for the legally required periods in order to address any liabilities, and is then deleted.`,
      ],
    },
    {
      heading: "6. Recipients and processors",
      paragraphs: [
        `Your data is not shared with third parties, except where legally required. For the website and email to work, the following providers act as processors, under the corresponding agreement required by art. 28 GDPR:`,
      ],
      list: [
        `<strong>Web hosting:</strong> Google Cloud Platform (Google Cloud EMEA Limited / Google LLC). The site runs on Google Cloud Run in the <strong>europe-southwest1 (Madrid, Spain)</strong> region, within the European Economic Area.`,
        `<strong>Sending the form's email:</strong> Resend. Messages are sent from servers located in the European Union (<code>eu-west-1</code> region). Should the provider process data outside the European Economic Area, the transfer would be covered by the safeguards provided for in the GDPR.`,
        `<strong>Receiving email:</strong> Forward Email, which forwards messages sent to the contact address to the controller's personal mailbox. Should the provider process data outside the European Economic Area, the transfer would be covered by the safeguards provided for in the GDPR.`,
      ],
    },
    {
      heading: "7. Your rights",
      paragraphs: [
        `You may exercise your rights of <strong>access, rectification, erasure, objection, restriction of processing and portability</strong>, and withdraw your consent, by writing to ${emailHtml} stating the right you wish to exercise. You may be asked to prove your identity.`,
        `If you believe the processing does not comply with the regulations, you have the right to lodge a complaint with the <strong>Spanish Data Protection Agency</strong> (${aepd}).`,
      ],
    },
    {
      heading: "8. Automated decisions",
      paragraphs: [
        `No automated decision-making or profiling is carried out with your data.`,
      ],
    },
    {
      heading: "9. Security and changes to this policy",
      paragraphs: [
        `Reasonable technical and organisational measures are applied to protect your data, including encryption of communications with this website (HTTPS).`,
        `This policy may be updated if the way data is processed or the applicable regulations change. The version in force is always the one published on this page.`,
      ],
    },
  ],
};

/* -------------------------------------------------------------------------
   Política de cookies
------------------------------------------------------------------------- */
const cookiePolicy: Record<Lang, LegalSection[]> = {
  es: [
    {
      heading: "1. Qué es una cookie",
      paragraphs: [
        `Una cookie es un pequeño archivo de texto que un sitio web guarda en tu navegador cuando lo visitas. Sirve, por ejemplo, para recordar tus preferencias o para medir cómo se usa la web. Hay cookies <strong>técnicas o necesarias</strong>, imprescindibles para que el sitio funcione, y otras de <strong>análisis o publicidad</strong>, que requieren tu consentimiento previo.`,
      ],
    },
    {
      heading: "2. Qué cookies usa esta web",
      paragraphs: [
        `Esta web está diseñada para funcionar <strong>solo con cookies técnicas</strong>, por lo que no muestra un banner de consentimiento.`,
        `A día de hoy <strong>no instala ninguna cookie propia ni de terceros</strong>. Si en el futuro fuera necesaria alguna cookie técnica (por ejemplo, para proteger el formulario frente a envíos automatizados), se detallaría en esta página indicando su nombre, finalidad y duración.`,
      ],
    },
    {
      heading: "3. Almacenamiento local del tema claro/oscuro",
      paragraphs: [
        `Si eliges manualmente el modo claro u oscuro, esa preferencia se guarda en el <strong>almacenamiento local</strong> (<code>localStorage</code>) de tu navegador, bajo la clave <code>theme</code>. No es una cookie, no se envía a ningún servidor, no permite identificarte y se usa únicamente para recordar cómo quieres ver la web.`,
        `Puedes borrarla en cualquier momento desde las opciones de tu navegador para eliminar datos de sitios web.`,
      ],
    },
    {
      heading: "4. Sin análisis, publicidad ni redes sociales",
      list: [
        `No se utiliza Google Analytics ni ninguna otra herramienta de analítica con cookies.`,
        `No hay píxeles de seguimiento ni botones de redes sociales que carguen contenido de terceros.`,
        `Las tipografías se sirven desde el propio servidor, por lo que tu navegador no hace peticiones a servidores de Google al visitar la web.`,
        `No se incrustan vídeos de YouTube ni mapas de Google. Si en algún momento hicieran falta, se enlazarían o se cargarían solo tras un clic expreso (y YouTube, en modo <code>youtube-nocookie</code>).`,
      ],
    },
    {
      heading: "5. Si esto cambiara",
      paragraphs: [
        `Si en el futuro se incorporara analítica, se elegiría una solución sin cookies y respetuosa con la privacidad (como Plausible o Umami) y se indicaría en esta política.`,
        `Si llegara a instalarse alguna cookie no técnica, se mostraría previamente un banner con las opciones <strong>«Aceptar»</strong> y <strong>«Rechazar»</strong> igual de visibles y accesibles, y no se cargaría nada hasta obtener tu consentimiento.`,
      ],
    },
    {
      heading: "6. Cómo gestionar las cookies",
      paragraphs: [
        `Puedes configurar tu navegador para bloquear o eliminar cookies y datos de sitios web desde sus opciones de privacidad. Al no usar esta web cookies no necesarias, bloquearlas no afecta a su funcionamiento.`,
      ],
    },
  ],
  en: [
    {
      heading: "1. What a cookie is",
      paragraphs: [
        `A cookie is a small text file that a website stores in your browser when you visit it. It is used, for example, to remember your preferences or to measure how the site is used. There are <strong>technical or necessary</strong> cookies, essential for the site to work, and <strong>analytics or advertising</strong> cookies, which require your prior consent.`,
      ],
    },
    {
      heading: "2. Which cookies this website uses",
      paragraphs: [
        `This website is designed to work <strong>with technical cookies only</strong>, which is why it does not display a consent banner.`,
        `As of today it <strong>does not install any first- or third-party cookies</strong>. If a technical cookie became necessary in the future (for example, to protect the form against automated submissions), it would be detailed on this page with its name, purpose and duration.`,
      ],
    },
    {
      heading: "3. Local storage of the light/dark theme",
      paragraphs: [
        `If you manually choose light or dark mode, that preference is saved in your browser's <strong>local storage</strong> (<code>localStorage</code>) under the key <code>theme</code>. It is not a cookie, it is never sent to any server, it cannot identify you and it is used solely to remember how you want to view the site.`,
        `You can delete it at any time from your browser's options for clearing website data.`,
      ],
    },
    {
      heading: "4. No analytics, advertising or social networks",
      list: [
        `Google Analytics and any other cookie-based analytics tool are not used.`,
        `There are no tracking pixels or social network buttons loading third-party content.`,
        `Fonts are served from this site's own server, so your browser makes no requests to Google's servers when you visit.`,
        `No YouTube videos or Google Maps are embedded. If they were ever needed, they would be linked or loaded only after an explicit click (and YouTube in <code>youtube-nocookie</code> mode).`,
      ],
    },
    {
      heading: "5. If this changes",
      paragraphs: [
        `If analytics were added in the future, a cookieless, privacy-friendly solution (such as Plausible or Umami) would be chosen and stated in this policy.`,
        `If any non-technical cookie were ever installed, a banner would be shown beforehand with equally visible and accessible <strong>“Accept”</strong> and <strong>“Reject”</strong> options, and nothing would load until your consent was obtained.`,
      ],
    },
    {
      heading: "6. How to manage cookies",
      paragraphs: [
        `You can configure your browser to block or delete cookies and website data from its privacy settings. Since this website uses no non-essential cookies, blocking them does not affect how it works.`,
      ],
    },
  ],
};

export function getLegalNotice(lang: Lang): LegalSection[] {
  return legalNotice[lang] ?? legalNotice.es;
}

export function getPrivacyPolicy(lang: Lang): LegalSection[] {
  return privacyPolicy[lang] ?? privacyPolicy.es;
}

export function getCookiePolicy(lang: Lang): LegalSection[] {
  return cookiePolicy[lang] ?? cookiePolicy.es;
}
