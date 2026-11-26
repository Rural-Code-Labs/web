#!/usr/bin/env bash
#
# Despliega la web de Rural Code Labs en Google Cloud Run desde el código fuente.
# Uso:
#   ./scripts/deploy.sh
#
# Variables que puedes sobrescribir por entorno (con sus valores por defecto):
#   PROJECT_ID   → proyecto de Google Cloud (obligatorio si no hay uno por defecto)
#   REGION       → región de Cloud Run (europe-west1 = Bélgica; es la que admite
#                  mapeo de dominios, Madrid y París NO lo permiten)
#   SERVICE      → nombre del servicio en Cloud Run
#   CONTACT_FROM → remitente de los correos (dominio verificado en Resend)
#   CONTACT_TO   → destino de los mensajes del formulario
#   SECRET_NAME  → nombre del secreto en Secret Manager con la API key de Resend
#
# Requisitos previos (ver DEPLOY.md):
#   - gcloud instalado y autenticado (`gcloud auth login`)
#   - APIs run.googleapis.com y secretmanager.googleapis.com habilitadas
#   - Secreto de Resend creado (`gcloud secrets create ...`)

set -euo pipefail

REGION="${REGION:-europe-west1}"
SERVICE="${SERVICE:-ruralcodelabs-web}"
CONTACT_FROM="${CONTACT_FROM:-Rural Code Labs <info@ruralcodelabs.com>}"
CONTACT_TO="${CONTACT_TO:-info@ruralcodelabs.com}"
SECRET_NAME="${SECRET_NAME:-resend-api-key}"

# Proyecto: usa PROJECT_ID si está definido; si no, el configurado en gcloud.
PROJECT_ID="${PROJECT_ID:-$(gcloud config get-value project 2>/dev/null || true)}"
if [[ -z "${PROJECT_ID}" || "${PROJECT_ID}" == "(unset)" ]]; then
  echo "❌ No hay proyecto de Google Cloud. Define PROJECT_ID o ejecuta:" >&2
  echo "     gcloud config set project TU_PROYECTO" >&2
  exit 1
fi

# Nos situamos en la raíz del repo (este script está en scripts/).
cd "$(dirname "$0")/.."

echo "🚀 Desplegando '${SERVICE}' en Cloud Run"
echo "   Proyecto : ${PROJECT_ID}"
echo "   Región   : ${REGION}"
echo "   From     : ${CONTACT_FROM}"
echo "   To       : ${CONTACT_TO}"
echo "   Secreto  : ${SECRET_NAME} (RESEND_API_KEY)"
echo ""

gcloud run deploy "${SERVICE}" \
  --project "${PROJECT_ID}" \
  --source . \
  --region "${REGION}" \
  --platform managed \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars "CONTACT_FROM=${CONTACT_FROM},CONTACT_TO=${CONTACT_TO}" \
  --set-secrets "RESEND_API_KEY=${SECRET_NAME}:latest"

echo ""
echo "✅ Despliegue completado."
echo "   URL del servicio:"
gcloud run services describe "${SERVICE}" \
  --project "${PROJECT_ID}" \
  --region "${REGION}" \
  --format='value(status.url)'
