# Despliegue — Rural Code Labs Web

Guía paso a paso para publicar la web en **Google Cloud Run** (contenedor Docker) con el
dominio `ruralcodelabs.com`, correo de recepción vía **Forward Email** y envío del
formulario vía **Resend**.

> Resumen de la arquitectura: Astro 5 en modo SSR (adaptador Node) → imagen Docker →
> Cloud Run. El formulario de contacto (`/api/contacto`) envía correos con Resend.

---

## 0. Requisitos

- [`gcloud` CLI](https://cloud.google.com/sdk/docs/install) instalado y autenticado:
  ```bash
  gcloud auth login
  gcloud config set project TU_PROYECTO_ID
  ```
- Un proyecto de Google Cloud con **facturación activada** (Cloud Run tiene capa gratuita
  generosa, pero requiere billing habilitado).
- Acceso al DNS del dominio en **Google Cloud DNS**.

---

## 1. Correo entrante — Forward Email

Objetivo: que `info@ruralcodelabs.com` llegue a tu Gmail personal.

1. Crea una cuenta en [forwardemail.net](https://forwardemail.net) y añade el dominio
   `ruralcodelabs.com`.
2. Configura el alias `info@ruralcodelabs.com` → tu Gmail.
3. Añade en **Google Cloud DNS** los registros que te indique Forward Email
   (normalmente registros **MX** y un **TXT** de verificación).

---

## 2. Correo saliente — Resend

Objetivo: que el formulario pueda enviar correos.

1. Crea una cuenta en [resend.com](https://resend.com).
2. **Domains → Add Domain** → `ruralcodelabs.com`.
3. Añade en **Google Cloud DNS** los registros que muestre Resend (**SPF**, **DKIM** y,
   opcionalmente, **DMARC**). Espera a que aparezcan como *Verified*.
4. **API Keys → Create API Key**. Copia la clave (`re_...`); solo se muestra una vez.

> El remitente (`CONTACT_FROM`) debe ser una dirección de este dominio verificado,
> p. ej. `Rural Code Labs <web@ruralcodelabs.com>`.

---

## 3. Guardar la API key en Secret Manager

No metas la clave en el código ni en variables de entorno en claro. Guárdala como secreto:

```bash
# Habilita las APIs necesarias (una sola vez)
gcloud services enable run.googleapis.com secretmanager.googleapis.com

# Crea el secreto con la API key de Resend
printf 'TU_RESEND_API_KEY' | gcloud secrets create resend-api-key --data-file=-

# (Para actualizarla en el futuro)
# printf 'NUEVA_KEY' | gcloud secrets versions add resend-api-key --data-file=-
```

Da permiso a la cuenta de servicio de Cloud Run para leer el secreto (sustituye el número
de proyecto; lo ves con `gcloud projects describe TU_PROYECTO_ID --format='value(projectNumber)'`):

```bash
PROJECT_NUMBER=$(gcloud projects describe "$(gcloud config get-value project)" --format='value(projectNumber)')
gcloud secrets add-iam-policy-binding resend-api-key \
  --member="serviceAccount:${PROJECT_NUMBER}-compute@developer.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
```

---

## 4. Desplegar en Cloud Run

Con el script incluido (recomendado):

```bash
./scripts/deploy.sh
```

Puedes ajustar valores por entorno, por ejemplo:

```bash
REGION=europe-southwest1 \
CONTACT_FROM="Rural Code Labs <web@ruralcodelabs.com>" \
CONTACT_TO=info@ruralcodelabs.com \
./scripts/deploy.sh
```

O manualmente, el comando equivalente:

```bash
gcloud run deploy ruralcodelabs-web \
  --source . \
  --region europe-southwest1 \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars CONTACT_FROM="Rural Code Labs <web@ruralcodelabs.com>",CONTACT_TO=info@ruralcodelabs.com \
  --set-secrets RESEND_API_KEY=resend-api-key:latest
```

Al terminar, el comando imprime la URL del servicio
(`https://ruralcodelabs-web-xxxxx.a.run.app`). Ábrela y prueba el formulario.

> Cloud Run construye la imagen a partir del `Dockerfile` de la raíz. No necesitas
> construirla a mano; `--source .` usa Cloud Build automáticamente.

---

## 5. Conectar el dominio `ruralcodelabs.com`

```bash
gcloud run domain-mappings create \
  --service ruralcodelabs-web \
  --domain ruralcodelabs.com \
  --region europe-southwest1
```

El comando devuelve unos registros DNS (normalmente **A/AAAA** para el dominio raíz o un
**CNAME** para `www`). Añádelos en **Google Cloud DNS**. En unos minutos, Cloud Run emite
el certificado TLS automáticamente y la web queda en `https://ruralcodelabs.com`.

> Consejo: mapea también `www.ruralcodelabs.com` y decide una redirección (p. ej. `www` →
> raíz) según prefieras.

---

## 6. Probar en local (opcional)

```bash
cp .env.example .env      # y rellena RESEND_API_KEY, CONTACT_FROM, CONTACT_TO
npm install
npm run dev               # http://localhost:4321
```

Para probar la build tal cual corre en el contenedor:

```bash
npm run build
RESEND_API_KEY=... CONTACT_FROM="..." CONTACT_TO=... \
  PORT=8080 node ./dist/server/entry.mjs
```

---

## Variables de entorno

| Variable         | Descripción                                              | Ejemplo |
|------------------|----------------------------------------------------------|---------|
| `RESEND_API_KEY` | Clave de la API de Resend (vía Secret Manager)           | `re_...` |
| `CONTACT_FROM`   | Remitente (dominio verificado en Resend)                 | `Rural Code Labs <web@ruralcodelabs.com>` |
| `CONTACT_TO`     | Destino de los mensajes del formulario                   | `info@ruralcodelabs.com` |
| `PORT`           | Puerto de escucha (lo inyecta Cloud Run; local: 8080)    | `8080` |
| `HOST`           | Interfaz de escucha (en el contenedor: `0.0.0.0`)        | `0.0.0.0` |

---

## Actualizaciones posteriores

Cada vez que cambies el código, vuelve a desplegar con:

```bash
./scripts/deploy.sh
```

Cloud Run crea una nueva revisión y traslada el tráfico automáticamente.
