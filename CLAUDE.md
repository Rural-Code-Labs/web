# Rural Code Labs — Web

> Documento vivo del proyecto. Aquí se va guardando todo lo que se decide sobre la web
> de Rural Code Labs: objetivos, decisiones, arquitectura, contenido y tareas pendientes.
> Última actualización: 2026-11-26

---

## 1. Resumen del proyecto

- **Qué es Rural Code Labs:** nombre comercial cuyo **titular es una persona física**
  (Rafael García Álvarez). **No es una sociedad.**
- **Tono de los textos:** se habla **siempre como "Rural Code Labs"** (voz de marca,
  neutra, en plural de marca), **nunca en primera persona del singular**. Así los textos
  siguen valiendo tal cual si en el futuro se suma alguien más al proyecto. Nunca "S.L.",
  "empresa", "equipo" ni "plantilla". El hecho de que detrás haya una persona física —y
  quién es— se indica de forma **explícita** en *Acerca de* y en las páginas legales, que
  es donde tiene efectos jurídicos.
- **Eslogan:** _Desarrollo Digital y Laboratorio de Ideas_
- **Rol de esta web:** es "la base" / punto de partida de la presencia online. Sirve para
  presentar Rural Code Labs, captar contactos y mostrar los proyectos en marcha, con
  posibilidad de crecer (blog, servicio de hosting propio para terceros, etc.).

## 2. Objetivos de la web

1. Presentar Rural Code Labs (quiénes somos / qué hacemos).
2. Captar contactos (leads) → formulario de contacto.
3. Mostrar proyectos empezados / portfolio.
4. (Futuro) Blog para divulgación.
5. (Futuro) Ofrecer un servicio de hosting propio para terceros.

## 3. Público objetivo

Proyectos con propósito que están dando sus primeros pasos en lo digital y para los que
los recursos técnicos suelen ser un obstáculo:

- **Asociaciones y ONGs** — visibilidad de su causa, gestión de comunidades, digitalización
  de patrimonio cultural.
- **Pequeños comercios y emprendedores** — su primera web profesional, sólida y escalable.
- **Iniciativas locales** — apps y herramientas para dinamizar el entorno rural, deportivo
  y social.

**Mensaje central:** "La tecnología al servicio de tu propósito". Una presencia digital
profesional no debería ser un privilegio de las grandes corporaciones. Rural Code Labs no es
una agencia tradicional sino un **socio tecnológico** que se implica en la idea, resuelve lo
técnico y da herramientas para que el cliente se centre en su misión.

**Servicios** ("De la idea a la pantalla"): Diseño y Desarrollo Web · Desarrollo de
Aplicaciones · Consultoría Tecnológica (servidores, bases de datos, código abierto según
presupuesto).

## 4. Contenido / Secciones

Propuesta inicial (por confirmar):

- **Inicio / Home** — presentación + eslogan + llamada a la acción.
- **Servicios** — qué ofrece Rural Code Labs.
- **Proyectos** — proyectos empezados / portfolio.
- **Sobre nosotros** — quiénes somos.
- **Contacto** — formulario para captar leads.
- **Blog** — (futuro).
- **Hosting** — (futuro) servicio de hosting para terceros.

## 5. Decisiones técnicas

- **Stack:** **Astro** (recomendado). Motivo: web centrada en contenido (presentación,
  proyectos, blog), cero JS por defecto → muy rápida y con buen SEO; islas interactivas
  para el formulario de contacto y demás. _(Pendiente de confirmar por el usuario.)_
  - El futuro **panel de hosting** iría como **app aparte** (p. ej. subdominio
    `panel.ruralcodelabs.com`), probablemente con Next.js u otra herramienta.
- **Hosting / despliegue:** **Google Cloud Run** (la web va como contenedor Docker).
  → Requiere Astro en modo **SSR** con `@astrojs/node` (adaptador standalone) + `Dockerfile`.
- **DNS:** **Google Cloud DNS** (dominio `ruralcodelabs.com`).
- **Dominio:** `ruralcodelabs.com` (ya registrado)
- **Correo de contacto:** `info@ruralcodelabs.com`
  - **Recepción:** **Forward Email** → redirige `info@ruralcodelabs.com` al Gmail personal.
  - **Envío (formulario):** **Resend** (API de correo transaccional), llamada desde la
    ruta de API de Astro (`/api/contacto`).
- **WhatsApp:** número **694 27 36 53** (España, `+34`) como vía de contacto directo.
  Centralizado en `src/data/site.ts` (`whatsapp` sin signos para `wa.me`, `whatsappDisplay`
  legible y helper `whatsappUrl`). Aparece en la página de Contacto (junto al email) y como
  botón verde en el widget flotante. Textos i18n: `contact.whatsappLabel`, `widget.whatsapp`,
  `widget.or`.
- **Idiomas:** **castellano** (base, único publicado por ahora) con la web **preparada
  para inglés** (i18n). Ver sección _Internacionalización (i18n)_ más abajo.

### Nota: Astro vs Next.js

- **Astro** → mejor para webs de contenido (marketing/corporativa/blog): rápido, gran SEO,
  poco JS, blog nativo con Markdown. Menos indicado para apps con mucha lógica en cliente.
- **Next.js (React)** → framework de aplicación completo; ideal para funcionalidad dinámica
  (login, paneles, SaaS). Más potente pero más complejo para una web de presentación.
- **Decisión de partida:** Astro para la web base; Next.js (u otro) reservado para el
  futuro panel de hosting como proyecto separado.

## 6. Identidad visual

- **Logo:** probeta (matraz Erlenmeyer) verde con una espiga de trigo dorada saliendo por
  el cuello. Simboliza la unión de lo **rural** (espiga) y el **laboratorio/tecnología**
  (probeta). Archivos en `assets/`:
  - `logo_claro.png` → versión para fondos claros (probeta y texto en verde).
  - `logo_oscuro.png` → versión para fondos oscuros/verdes (probeta y texto en blanco).
  - `logo_simbolo_claro.png` → **solo el símbolo** (sin texto), verde/dorado, fondo
    transparente. Se usa en el header en modo claro.
  - `logo_simbolo_oscuro.png` → solo el símbolo, blanco/dorado, transparente. Header en
    modo oscuro. (Generados recortando los logos originales con PIL.)
  - En el header, junto al símbolo se escribe **"RURAL CODE LABS"** como texto en
    **Poppins** (misma tipografía geométrica del logo).
- **Paleta de colores** (extraída de los logos):

  | Rol | Nombre | HEX |
  |-----|--------|-----|
  | Principal | Verde bosque | `#0D4930` |
  | Acento | Dorado trigo | `#DBA82B` |
  | Base clara | Blanco | `#FFFFFF` |

  Escala de apoyo sugerida (por confirmar al maquetar):
  - Verde oscuro (hover/fondos): `#083220`
  - Verde claro (fondos suaves): `#E7EFEA`
  - Dorado oscuro (hover acento): `#B78A22`
  - Gris texto secundario: `#4A5A52`
- **Tipografía (provisional):** **Poppins** para títulos (geométrica, encaja con el logo)
  e **Inter** para el texto. **Autoalojadas** con `@fontsource` (importadas en
  `global.css`): NO se cargan desde los servidores de Google, para no hacer peticiones
  a terceros y poder prescindir del banner de cookies.
- **Tono / estilo:** natural + técnico. Limpio, moderno, con toque orgánico/rural.
- **Modo oscuro:** implementado. Sigue la preferencia del sistema por defecto y el usuario
  puede forzarlo con una **"esquina de página doblada"** (page-curl) fija en la esquina
  superior derecha: al pulsarla se levanta mostrando el tema contrario (con icono luna/sol)
  y cambia el tema; la elección se guarda en `localStorage`. Técnicamente: variante `dark`
  por clase (`@custom-variant dark` en `global.css`), clase `.dark` en `<html>` y script
  anti-parpadeo en el `<head>` del `Layout`. La esquina se implementa con `clip-path`
  (triángulo) en `Header.astro` — el recorte limita también el área clicable. Al pulsar,
  una animación de "pasar página" despliega el pliegue (escala del botón) y el tema cambia
  a mitad del gesto; respeta `prefers-reduced-motion`. En móvil el pliegue es algo más
  pequeño y la hamburguesa lleva `mr-12` para no quedar debajo de él. Las secciones verdes
  (hero, cabeceras, footer, CTA) se mantienen; las superficies claras (tarjetas, textos)
  tienen variantes `dark:`.

## 7. Estructura del repositorio

Proyecto **Astro 5 (SSR, adaptador Node) + Tailwind CSS 4**. Comandos:

- `npm run dev` → servidor local en `http://localhost:4321/`
- `npm run build` → genera la app SSR en `dist/` (`dist/server/entry.mjs` + `dist/client/`)
- `npm run preview` → previsualiza el build
- Arrancar la build (como en el contenedor): `node ./dist/server/entry.mjs`
  (lee `HOST`, `PORT` y las variables de Resend del entorno)

```
rural-code-labs-web/
├── CLAUDE.md                # este documento
├── DEPLOY.md                # guía de despliegue paso a paso (Cloud Run, DNS, correo)
├── astro.config.mjs         # config Astro (SSR + adaptador Node) + Tailwind (vite)
├── Dockerfile               # imagen para Google Cloud Run (build multi-etapa)
├── .dockerignore
├── .env.example             # plantilla de variables (Resend) — copiar a .env
├── scripts/
│   └── deploy.sh            # despliegue en Cloud Run (gcloud run deploy)
├── package.json
├── tsconfig.json
├── assets/                  # logos originales (fuente)
├── public/                  # ficheros servidos tal cual (logos, favicon)
│   ├── logo_claro.png       # logo completo (símbolo + texto) para fondos claros
│   ├── logo_oscuro.png      # logo completo para fondos oscuros
│   ├── logo_simbolo_claro.png   # solo símbolo (verde), transparente — header claro
│   ├── logo_simbolo_oscuro.png  # solo símbolo (blanco), transparente — header oscuro
│   └── hero-pueblo.png      # ilustración del hero (pueblo + tecnología)
└── src/
    ├── styles/global.css    # Tailwind + tokens de marca (@theme)
    ├── i18n/                # Internacionalización
    │   ├── ui.ts            # diccionario de textos (es + en) y idiomas
    │   └── utils.ts         # getLangFromUrl, useTranslations (t), localizePath
    ├── data/
    │   ├── site.ts          # nombre, email, url, navegación (clave+ruta)
    │   ├── audiences.ts     # "A quién ayudo" (getAudiences) — Home
    │   ├── legal.ts         # textos de aviso legal, privacidad y cookies (por idioma)
    │   ├── services.ts      # servicios (getServices) + proceso, diferenciadores,
    │   │                    #   FAQ y tecnologías para la página de Servicios
    │   └── projects.ts      # proyectos por idioma → getProjects(lang)
    ├── layouts/Layout.astro # layout base (head, header, footer)
    ├── components/
    │   ├── Header.astro     # cabecera + menú responsive + tema
    │   ├── Footer.astro      # incluye los enlaces legales y el email ofuscado
    │   ├── Email.astro       # email ofuscado (se monta en el cliente)
    │   ├── LegalContent.astro # cuerpo de las páginas legales
    │   ├── PageHeader.astro  # cabecera de páginas internas (fondo con imagen opcional)
    │   └── ContactWidget.astro # botón flotante + panel de contacto (tipo chat)
    └── pages/
        ├── index.astro          # Inicio (hero, servicios, proyectos, CTA)
        ├── servicios.astro
        ├── proyectos.astro
        ├── acerca-de.astro
        ├── contacto.astro       # formulario (envía por fetch a /api/contacto)
        ├── aviso-legal.astro
        ├── politica-privacidad.astro
        ├── politica-cookies.astro
        └── api/
            └── contacto.ts      # endpoint POST: valida y envía con Resend
```

**Tokens de color** en `src/styles/global.css` (usar como clases Tailwind):
`forest-*` (verde bosque, principal) y `wheat-*` (dorado trigo, acento).

**Internacionalización (i18n):** la web está preparada para varios idiomas aunque de
momento **solo se publica el castellano**.

- Config en `astro.config.mjs`: `i18n` con `defaultLocale: 'es'`, `locales: ['es','en']`
  y `prefixDefaultLocale: false` → castellano en la raíz (`/`), inglés bajo `/en/`.
- Todos los textos viven en `src/i18n/ui.ts` (objeto `ui` con `es` y `en`, mismas claves).
  Los datos (servicios/proyectos) están por idioma en sus ficheros (`getServices(lang)`,
  `getProjects(lang)`); el estado de proyecto se guarda como clave (`status.*`).
- En cualquier `.astro`:
  ```astro
  import { getLangFromUrl, useTranslations, localizePath } from "../i18n/utils";
  const lang = getLangFromUrl(Astro.url);
  const t = useTranslations(lang);
  // t("nav.services"); localizePath("/servicios", lang)
  ```
- El `<html lang>` y `og:locale` se ponen según el idioma en `Layout.astro`. Los mensajes
  del formulario (JS de cliente) se pasan traducidos vía atributos `data-*`.

**Cómo activar el inglés (cuando toque):** crear las páginas bajo `src/pages/en/`
(p. ej. `src/pages/en/servicios.astro`) reutilizando los mismos componentes —al leer el
idioma de la URL, se traducen solos—. Ojo: al estar un nivel más profundo, los imports
pasan de `../` a `../../`. Añadir un enlace/selector de idioma en el header. (Ya probado
end-to-end: `/en/servicios` renderiza en inglés con rutas `/en/...`.)

**Formulario de contacto:** ya conectado. El navegador envía por `fetch` (JSON) a
`/api/contacto`, que valida los campos, aplica un honeypot anti-spam y envía el correo
con **Resend**. Requiere definir las variables de entorno (ver `.env.example`):
`RESEND_API_KEY`, `CONTACT_FROM` (remitente de dominio verificado en Resend) y
`CONTACT_TO` (destino). En local: copiar `.env.example` a `.env` y rellenar.

**Despliegue en Google Cloud Run (resumen — guía completa en `DEPLOY.md`):**

1. Verificar el dominio `ruralcodelabs.com` en **Resend** y añadir sus registros DNS
   (SPF/DKIM) en **Google Cloud DNS**.
2. Configurar **Forward Email** en el DNS (registros MX + TXT) para redirigir
   `info@ruralcodelabs.com` al Gmail personal.
3. Build y despliegue del contenedor (desde la raíz del repo):
   ```
   gcloud run deploy ruralcodelabs-web \
     --source . \
     --region europe-west1 \
     --allow-unauthenticated \
     --set-env-vars CONTACT_FROM="Rural Code Labs <info@ruralcodelabs.com>",CONTACT_TO=info@ruralcodelabs.com \
     --set-secrets RESEND_API_KEY=resend-api-key:latest
   ```
   (Guardar la API key de Resend en **Secret Manager** como `resend-api-key`.)
4. Mapear el dominio a Cloud Run (`gcloud run domain-mappings create`) y crear los
   registros que indique en **Google Cloud DNS**.

**Widget flotante de contacto:** `ContactWidget.astro` — botón flotante abajo a la
derecha (tipo chatbot) que abre un panel con el formulario. Se muestra en todas las
páginas **excepto en Contacto** (condición en `Layout.astro`). Reutiliza el mismo endpoint
`/api/contacto` y los mismos textos i18n del formulario; cierra con la X o con `Escape`.
Sobre el formulario incluye un **botón de WhatsApp** (verde, `#25D366`) que abre el chat
con el número del sitio, con un separador "o" antes del formulario de email.

**Pendiente técnico conocido:** el envío real de correo requiere la `RESEND_API_KEY`
y un remitente de dominio verificado en Resend (aún por dar de alta). Afecta tanto a la
página de Contacto como al widget flotante.

## 7 bis. Cumplimiento legal (España)

La web cumple LSSI-CE, RGPD/LOPDGDD y normativa de cookies:

- **Páginas legales publicadas** (enlazadas desde el pie en todas las páginas):
  `/politica-privacidad` y `/politica-cookies`. Su contenido vive en `src/data/legal.ts`
  (por idioma) y se pinta con `components/LegalContent.astro`.
- **Aviso legal: NO publicado de momento.** La actividad no está dada de alta todavía
  (alta prevista para abril), así que la web no expone NIF ni domicilio. El texto ya está
  escrito en `legal.ts` (`getLegalNotice`) y las claves `legal.notice.*` en `ui.ts`.
  **Para republicarlo:** recrear `src/pages/aviso-legal.astro`, volver a añadir su entrada
  en `legalNavItems` (`site.ts`) y completar el domicilio `[ENTRE CORCHETES]`.
- **Titular:** Rafael García Álvarez, nombre comercial "Rural Code Labs". En la web
  publicada **solo aparece el nombre** (como responsable del tratamiento en la Política
  de privacidad).
- **El NIF y el domicilio NO están en el repositorio**, que es público
  (github.com/Rural-Code-Labs/web). En `site.ts` → `owner` figuran como `[NIF]` y
  `[DOMICILIO]`. Al publicar el Aviso legal habrá que inyectarlos por variable de entorno
  en Cloud Run, nunca commitearlos.
- **Formulario de contacto:** solo pide nombre, email y mensaje. Incluye la **información
  básica de protección de datos** (primera capa) junto al botón y una **casilla no
  premarcada y obligatoria** de la Política de privacidad. El consentimiento se valida
  también en el servidor (`/api/contacto` devuelve `error: "privacy"` si falta).
- **Cookies:** la web **no instala ninguna cookie**. Solo usa `localStorage` para el tema
  claro/oscuro (no es cookie, no sale del navegador). Sin Google Analytics ni píxeles.
  Las tipografías son autoalojadas. Por eso **no hay banner de cookies**.
  - Si algún día se añade analítica debe ser **sin cookies** (Plausible, Umami…) y
    reflejarse en la política. Si se añadiera cualquier cookie no técnica, haría falta un
    banner con "Aceptar" y "Rechazar" igual de visibles, sin cargar nada antes.
  - No incrustar YouTube, Google Maps ni redes sociales: enlace o "clic para cargar"
    (YouTube siempre en modo `youtube-nocookie`).
- **Email ofuscado:** `components/Email.astro` monta la dirección en el cliente, así que
  no viaja en texto plano en el HTML. Se usa en el pie, en Contacto y en los textos legales.
- **Enlaces externos:** todos con `rel="noopener"` (se usa `noopener noreferrer`).
- **Tono comercial:** no se publican precios, tarifas, presupuestos ni planes. Las
  colaboraciones se presentan como ayuda **sin coste "de momento"**, según disponibilidad
  y a valorar caso a caso, y no se prometen plazos, resultados ni mantenimiento indefinido.

**Pendiente antes de publicar:** completar los datos marcados `[ENTRE CORCHETES]` en
`src/data/site.ts` (resto del domicilio) y `src/data/legal.ts` (fecha de publicación,
mecanismo de transferencia internacional de Resend y país de Forward Email).

## 7 ter. Modo "próximamente"

La web publicada muestra de momento solo una **página de espera** (logo, nombre y
"Próximamente", sobre fondo blanco). El resto del sitio está intacto, solo oculto.

- Se activa con la variable de entorno **`COMING_SOON=true`** en Cloud Run.
- `src/middleware.ts` reescribe cualquier ruta a `src/pages/proximamente.astro`,
  sin cambiar la URL. Los recursos estáticos (`/_astro/...`, imágenes) se excluyen.
- La página lleva `noindex` para que los buscadores no la indexen.

**Para publicar la web completa:**

```
gcloud run services update ruralcodelabs-web \
  --region europe-west1 --project rural-code-labs \
  --remove-env-vars COMING_SOON
```

## 8. Tareas pendientes

- [x] Confirmar stack (Astro)
- [x] Confirmar secciones de la web
- [x] Logo y paleta de colores definidos
- [x] Crear esqueleto del proyecto Astro (con Tailwind y las 5 secciones)
- [x] Elegir tipografía (Poppins para títulos, Inter para texto — provisional)
- [x] Redactar contenido real (textos de servicios, proyectos, sobre mí)
- [x] Páginas legales (aviso legal, privacidad, cookies) + consentimiento en el formulario
- [ ] Completar los datos `[ENTRE CORCHETES]` de `site.ts` y `legal.ts` antes de publicar
- [x] Conectar el formulario de contacto a un servicio de envío (Resend + `/api/contacto`)
  - [ ] Dar de alta la cuenta de Resend, verificar dominio y poner `RESEND_API_KEY`
- [x] Concretar público objetivo (asociaciones/ONGs, pequeños comercios, iniciativas locales)
- [x] Elegir dominio (`ruralcodelabs.com`)
- [x] Elegir hosting/despliegue (Google Cloud Run, contenedor)
- [x] Definir correo: Forward Email (recepción) + Resend (envío)
- [x] Definir idiomas: castellano (base) + web preparada para inglés (i18n)
  - [ ] (Futuro) Activar inglés: crear páginas `src/pages/en/` + selector de idioma
- [ ] (Futuro) Blog
- [ ] (Futuro) Servicio de hosting para terceros (app aparte)

## 9. Registro de decisiones

| Fecha | Decisión | Motivo |
|-------|----------|--------|
| 2026-07-17 | Se crea el CLAUDE.md como documento vivo del proyecto | Tener un resumen central en castellano |
| 2026-07-17 | La web será "la base": presentación + captación de contactos + proyectos, con futuro blog y hosting | Definición del usuario |
| 2026-07-17 | Eslogan: "Desarrollo Digital y Laboratorio de Ideas" | Aportado por el usuario |
| 2026-07-17 | Stack confirmado: **Astro** | Web de contenido, mejor SEO/rendimiento; el panel de hosting iría aparte |
| 2026-07-17 | Secciones confirmadas: Inicio · Servicios · Proyectos · Sobre nosotros · Contacto (+ Blog y Hosting a futuro) | Aprobado por el usuario |
| 2026-07-17 | Paleta de marca: verde bosque `#0D4930` + dorado trigo `#DBA82B` + blanco | Extraída de los logos oficiales |
| 2026-07-17 | Sistema de estilos: **Tailwind CSS 4** | Elegido por el usuario |
| 2026-07-17 | Esqueleto Astro creado y funcionando (5 páginas, header/footer, paleta aplicada) | Base de la web lista para iterar contenido |
| 2026-07-17 | Tipografía provisional: Poppins (títulos) + Inter (texto) | Encajan con el logo; revisable |
| 2026-07-17 | Dominio: `ruralcodelabs.com` (registrado) · correo `info@ruralcodelabs.com` | Aportado por el usuario |
| 2026-07-17 | Despliegue: **Google Cloud Run** (contenedor) → Astro SSR con `@astrojs/node` + Dockerfile | Elegido por el usuario; el contenedor permite la ruta de API del formulario |
| 2026-07-17 | DNS en **Google Cloud DNS** | El dominio está gestionado ahí |
| 2026-07-17 | Correo: **Forward Email** (recepción → Gmail) + **Resend** (envío del formulario) | Elegido por el usuario |
| 2026-07-17 | Web pasada a **SSR** (`@astrojs/node` standalone) + `Dockerfile`; formulario conectado a `/api/contacto` con Resend | Necesario para el contenedor de Cloud Run y para que el formulario envíe |
| 2026-07-17 | Header: quitado el botón "Hablemos" (duplicaba "Contacto"); logo pasa a solo-símbolo + texto "RURAL CODE LABS" en Poppins | Petición del usuario; evita enlace duplicado y da más protagonismo al nombre |
| 2026-07-17 | **Modo oscuro** implementado: automático (sistema) + botón sol/luna con preferencia guardada | Elegido por el usuario |
| 2026-07-17 | Control del tema: **esquina de página doblada** (page-curl) con animación de "pasar página" al pulsar; hamburguesa separada en móvil | Petición del usuario |
| 2026-07-17 | Footer en oscuro: se **oscurece e integra** (`forest-950` + borde superior); logo del footer pasa a símbolo transparente + texto para no dejar recuadro | Elegido por el usuario; en claro sigue el footer verde de marca |
| 2026-07-17 | **i18n**: infraestructura completa (Astro `i18n`, diccionarios `es`/`en`, helpers `t`/`localizePath`); todos los textos extraídos | Web preparada para inglés; de momento solo se publica castellano. Elegido por el usuario |
| 2026-07-18 | Hero: imagen de fondo (ilustración pueblo) + capa oscura en degradado; quitada la etiqueta redundante del nombre; título del header más elegante (fina + espaciada) | Iteración de diseño con el usuario |
| 2026-07-18 | **Widget flotante de contacto** (tipo chat) en todas las páginas salvo Contacto | Petición del usuario |
| 2026-07-21 | **WhatsApp** como vía de contacto adicional (694 27 36 53): en la página de Contacto y en el widget flotante | Petición del usuario |
| 2026-07-22 | **`PageHeader` con imagen de fondo opcional** (props `image`/`imageAlt`, misma estética de degradado que el hero); aplicada a Servicios (`public/header-servicios.png`, sala de servidores) | Petición del usuario |
| 2026-07-22 | Imagen de fondo en la cabecera de **Proyectos** (`public/header-proyectos.png`, pared de galería con plazas de España) | Petición del usuario |
| 2026-07-22 | Imagen de fondo en la cabecera de **Sobre nosotros** (`public/header-sobre-nosotros.png`, escritorio rústico con trigal y probeta/espiga) | Petición del usuario; refuerza "Tecnología con raíces" |
| 2026-07-22 | Imagen de fondo en la cabecera de **Contacto** (`public/header-contacto.png`, dos personas conversando junto al trigal) | Petición del usuario; refuerza "Hablemos". Con esto las 4 páginas internas llevan imagen |
| 2026-07-22 | **Página de Servicios enriquecida** (opción "ampliar"): propuesta de valor, servicios con "qué incluye", "Cómo trabajamos", tecnologías, "Por qué nosotros", FAQ y CTA final. Datos en `services.ts` (`getProcess`/`getDifferentiators`/`getFaqs`/`technologies`); la Home sigue como resumen | Que Servicios aporte más que el resumen de la Home; contenido ajustado al mercado (pymes/autónomos/ideas) |
| 2026-09-18 | **Reorientación de todos los textos** al texto de la iniciativa: hero "La tecnología al servicio de tu propósito", nuevas secciones en Home ("Nacidos para ayudar e impulsar ideas" y "A quién ayudamos"), servicios reducidos a 3 (Web · Apps · Consultoría), Sobre nosotros, FAQ, diferenciadores y Contacto orientados a asociaciones/ONGs, pequeños comercios e iniciativas locales | Texto de posicionamiento aportado por el usuario |
| 2026-11-21 | **Adecuación legal (LSSI, RGPD/LOPDGDD y cookies)**: páginas de Aviso legal, Política de privacidad y Política de cookies; enlaces legales en el pie; casilla de consentimiento no premarcada + información básica en el formulario (validada también en servidor); tipografías autoalojadas con `@fontsource` en lugar de Google Fonts; email ofuscado | Requisito legal para publicar la web en España |
| 2026-11-21 | **Cambio de identidad en los textos**: Rural Code Labs pasa a presentarse como el nombre comercial de un desarrollador independiente (persona física), en primera persona del singular, sin precios ni ofertas comerciales; las colaboraciones son ayuda sin coste "de momento", según disponibilidad y a valorar caso a caso | Reflejar la realidad jurídica y evitar compromisos comerciales no deseados |
| 2026-11-21 | **Proyectos**: se añade osinvitan.com como proyecto propio y Sorgiña Meiga pasa a "proyecto realizado"; cada proyecto indica si es propio o trabajo para terceros | Petición del usuario |
| 2026-11-21 | **Tono neutro de marca** en todos los textos (se retira la primera persona del singular) para que no haya que reescribirlos si en el futuro se incorpora alguien más; se mantiene explícito en *Acerca de* y en las páginas legales que el titular es una persona física | Petición del usuario |
| 2026-11-21 | Se retira **Ommadawn** del portfolio (de momento) y se añaden **capturas** de osinvitan.com y sorginameiga.com en las tarjetas de Proyectos | Petición del usuario |
| 2026-11-26 | **Aviso legal retirado temporalmente** y Política de privacidad sin NIF ni domicilio (responsable = nombre + email). Motivo: la actividad no estará dada de alta hasta abril; el RGPD sí exige identificar al responsable por el formulario, pero no el NIF ni el domicilio, que son requisitos de la LSSI | Petición del usuario |
| 2026-11-26 | **NIF y domicilio fuera del repositorio.** Al ir a publicar en GitHub (repo público) se detectó que los commits locales los incluían; se reescribió la historia antes del push y quedan como `[NIF]`/`[DOMICILIO]`. Deben inyectarse por variable de entorno cuando se publique el Aviso legal | Evitar exponer datos personales en un repositorio público |
| 2026-11-26 | **Modo "próximamente"**: la web en producción muestra solo logo, nombre y "Próximamente" sobre fondo blanco, mediante `COMING_SOON=true` y un middleware. El sitio completo queda listo para publicarse quitando la variable | Petición del usuario |
