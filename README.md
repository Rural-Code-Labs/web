<div align="center">

<img src="docs/preview.png" alt="Rural Code Labs — captura de la web" width="100%" />

<h1>Rural Code Labs — Web</h1>

<p><em>Desarrollo Digital y Laboratorio de Ideas</em></p>

<p><a href="https://ruralcodelabs.com"><strong>ruralcodelabs.com</strong></a></p>

<p>
  <img alt="Astro" src="https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" />
  <img alt="Cloud Run" src="https://img.shields.io/badge/Google_Cloud_Run-4285F4?logo=googlecloud&logoColor=white" />
</p>

</div>

---

## 📖 Sobre el proyecto

Web de presentación de **Rural Code Labs**, un proyecto de desarrollo digital y laboratorio
de ideas con raíces en el mundo rural. Es la base de la presencia online: sirve para
presentar el proyecto, mostrar los trabajos en marcha y **captar contactos**, con margen
para crecer (blog, servicio de hosting propio, etc.).

## ✨ Características

- 🌱 **5 secciones**: Inicio · Servicios · Proyectos · Acerca de · Contacto
- 🌗 **Modo claro / oscuro** con una "esquina de página doblada" animada (y respeto por la
  preferencia del sistema)
- 🌐 **Internacionalización (i18n)**: castellano activo e **inglés preparado** para activar
- ✉️ **Formulario de contacto** con [Resend](https://resend.com), más un **widget flotante**
  de contacto (tipo chat) en todas las páginas salvo Contacto
- ⚖️ **Cumplimiento RGPD**: políticas de privacidad y cookies, casilla de consentimiento no
  premarcada (validada también en servidor) y email ofuscado
- 🍪 **Sin cookies y sin banner**: cero analítica, cero píxeles y **tipografías
  autoalojadas** (no se carga nada desde servidores de Google)
- 🎨 Identidad de marca propia (probeta + espiga), paleta verde bosque / dorado trigo
- ⚡ **SSR** con `@astrojs/node` + **Dockerfile**, desplegada en **Google Cloud Run**

## 🛠️ Stack

| Área | Tecnología |
|------|-----------|
| Framework | [Astro 5](https://astro.build) (SSR, adaptador Node) |
| Estilos | [Tailwind CSS 4](https://tailwindcss.com) |
| Lenguaje | TypeScript |
| Tipografías | [@fontsource](https://fontsource.org) (Inter + Poppins, autoalojadas) |
| Correo | [Resend](https://resend.com) (envío) · [Forward Email](https://forwardemail.net) (recepción) |
| Despliegue | Docker → [Google Cloud Run](https://cloud.google.com/run) |

## 🚀 Puesta en marcha

Requisitos: **Node 20+** y npm.

```bash
# 1. Instalar dependencias
npm install

# 2. (Opcional) variables para el formulario de contacto
cp .env.example .env   # y rellena RESEND_API_KEY, CONTACT_FROM, CONTACT_TO

# 3. Servidor de desarrollo → http://localhost:4321
npm run dev
```

Otros comandos:

```bash
npm run build     # build SSR en dist/ (dist/server/entry.mjs + dist/client/)
npm run preview   # previsualiza el build
node ./dist/server/entry.mjs   # arranca la build como en el contenedor
```

## 📁 Estructura

```
src/
├── i18n/            # diccionarios (es/en) y helpers de traducción
├── data/            # site, audiences, services, projects y legal (por idioma)
├── layouts/         # Layout base (head, tema, header/footer)
├── components/      # Header, Footer, PageHeader, ContactWidget, Email, LegalContent
├── pages/           # las 5 páginas + las 2 legales + api/contacto.ts
└── styles/          # Tailwind + tokens de marca
```

## 🌐 Internacionalización

Todos los textos viven en `src/i18n/ui.ts` (`es` + `en`). Cada componente detecta el idioma
de la URL y traduce con el helper `t()`. Castellano se sirve en la raíz (`/`); el inglés
queda preparado bajo `/en/` (aún sin publicar). Detalles en
[`CLAUDE.md`](CLAUDE.md#internacionalización-i18n).

## ✉️ Formulario de contacto

El formulario (y el widget flotante) envían a la ruta `POST /api/contacto`, que valida los
datos, aplica un honeypot anti-spam y manda el correo con **Resend**. Necesita estas
variables de entorno (ver [`.env.example`](.env.example)):

| Variable | Descripción |
|----------|-------------|
| `RESEND_API_KEY` | Clave de la API de Resend |
| `CONTACT_FROM` | Remitente (dominio verificado en Resend) |
| `CONTACT_TO` | Destino de los mensajes |

## ⚖️ Legal y privacidad

La web publica **Política de privacidad** y **Política de cookies** (`src/data/legal.ts`,
por idioma). No instala ninguna cookie: el tema claro/oscuro se guarda en `localStorage` y
las tipografías se sirven desde el propio dominio, así que no hace falta banner.

El **Aviso legal** está escrito pero **sin publicar** hasta que el alta de la actividad sea
efectiva; por eso la web no expone NIF ni domicilio. Para reponerlo: recrear
`src/pages/aviso-legal.astro`, volver a añadir su entrada en `legalNavItems` (`src/data/site.ts`)
y completar el domicilio en `owner`. Detalles en [`CLAUDE.md`](CLAUDE.md).

## ☁️ Despliegue

La web corre como contenedor en **Google Cloud Run**, región **`europe-west1`** (Bélgica),
con el dominio `ruralcodelabs.com` mapeado desde **Google Cloud DNS**.

> ⚠️ Cloud Run **no permite mapear dominios** desde `europe-southwest1` (Madrid) ni
> `europe-west9` (París). De ahí la elección de `europe-west1`.

Guía paso a paso (DNS, correo, secretos y despliegue) en [`DEPLOY.md`](DEPLOY.md). Atajo:

```bash
./scripts/deploy.sh
```

## 📚 Documentación

[`CLAUDE.md`](CLAUDE.md) es el **documento vivo** del proyecto: objetivos, decisiones
técnicas, identidad visual y registro de cambios.

---

<div align="center">
  <sub>© 2026 Rural Code Labs · <em>Desarrollo Digital y Laboratorio de Ideas</em></sub>
</div>
