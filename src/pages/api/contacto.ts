import type { APIRoute } from "astro";
import { Resend } from "resend";

export const prerender = false;

// Variables de entorno (ver .env.example). Se leen con process.env porque en Cloud Run
// se inyectan en tiempo de EJECUCIÓN; import.meta.env se sustituiría en el build.
//   RESEND_API_KEY → clave de la API de Resend.
//   CONTACT_FROM   → remitente verificado en Resend (dominio ruralcodelabs.com).
//   CONTACT_TO     → destino de los mensajes (tu Gmail / info@ruralcodelabs.com).
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_FROM =
  process.env.CONTACT_FROM ?? "Rural Code Labs <info@ruralcodelabs.com>";
const CONTACT_TO = process.env.CONTACT_TO ?? "info@ruralcodelabs.com";

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// Normaliza "Nombre <email@dom.com>" → "email@dom.com" para validar el remitente.
const extractEmail = (v: string) => {
  const match = v.match(/<([^>]+)>/);
  return (match ? match[1] : v).trim();
};

const escapeHtml = (v: string) =>
  v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const POST: APIRoute = async ({ request }) => {
  if (!RESEND_API_KEY) {
    console.error("Falta RESEND_API_KEY en el entorno.");
    return json({ ok: false, error: "config" }, 500);
  }

  // Acepta tanto envío de formulario clásico como JSON (fetch).
  let name = "";
  let email = "";
  let message = "";
  let honeypot = "";
  let privacy = false;
  try {
    const ct = request.headers.get("content-type") ?? "";
    if (ct.includes("application/json")) {
      const body = await request.json();
      name = String(body.name ?? "").trim();
      email = String(body.email ?? "").trim();
      message = String(body.message ?? "").trim();
      honeypot = String(body.website ?? "").trim();
      privacy = body.privacy === true || body.privacy === "on";
    } else {
      const form = await request.formData();
      name = String(form.get("name") ?? "").trim();
      email = String(form.get("email") ?? "").trim();
      message = String(form.get("message") ?? "").trim();
      honeypot = String(form.get("website") ?? "").trim();
      privacy = form.get("privacy") !== null;
    }
  } catch {
    return json({ ok: false, error: "invalid" }, 400);
  }

  // Honeypot anti-spam: campo oculto que un humano no rellena.
  if (honeypot !== "") {
    return json({ ok: true }); // fingimos éxito y descartamos en silencio
  }

  // Consentimiento informado (RGPD): sin él no se trata el mensaje.
  if (!privacy) {
    return json({ ok: false, error: "privacy" }, 400);
  }

  if (!name || !email || !message) {
    return json({ ok: false, error: "missing" }, 400);
  }
  if (name.length > 200 || email.length > 200) {
    return json({ ok: false, error: "too_long" }, 400);
  }
  if (!isEmail(email)) {
    return json({ ok: false, error: "email" }, 400);
  }
  if (message.length > 5000) {
    return json({ ok: false, error: "too_long" }, 400);
  }

  // El remitente debe ser una dirección verificada en Resend.
  if (!isEmail(extractEmail(CONTACT_FROM))) {
    console.error("CONTACT_FROM no tiene un formato de email válido:", CONTACT_FROM);
    return json({ ok: false, error: "config" }, 500);
  }

  const resend = new Resend(RESEND_API_KEY);

  try {
    const { error } = await resend.emails.send({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: email,
      subject: `Nuevo contacto web — ${name}`,
      text: `Nombre: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <h2>Nuevo mensaje desde ruralcodelabs.com</h2>
        <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    });

    if (error) {
      console.error("Error de Resend:", JSON.stringify(error, null, 2));
      return json({ ok: false, error: "send" }, 502);
    }

    return json({ ok: true });
  } catch (err) {
    console.error("Excepción al enviar con Resend:", err);
    return json({ ok: false, error: "send" }, 502);
  }
};
