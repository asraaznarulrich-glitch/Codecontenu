import {
  escapeHtml,
  isRateLimited,
  isValidEmail,
  jsonResponse,
  methodNotAllowed,
  sanitizeText,
  sendViaResend,
} from '../lib/email.mjs';

export default async function handler(request) {
  if (request.method !== 'POST') return methodNotAllowed();

  if (isRateLimited(request)) {
    return jsonResponse({
      error: 'Trop de messages envoyés récemment. Merci de patienter quelques minutes.',
    }, 429);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Requête invalide.' }, 400);
  }

  const name = sanitizeText(body?.name, 120);
  const email = sanitizeText(body?.email, 200);
  const subject = sanitizeText(body?.subject, 160) || 'Nouveau message depuis le portfolio';
  const message = sanitizeText(body?.message, 4000);
  const locale = body?.locale === 'en' ? 'en' : 'fr';

  if (!name || !email || !message) {
    return jsonResponse({
      error: locale === 'en'
        ? 'Please complete all required fields.'
        : 'Merci de remplir tous les champs obligatoires.',
    }, 400);
  }

  if (!isValidEmail(email)) {
    return jsonResponse({
      error: locale === 'en'
        ? 'Please enter a valid email address.'
        : 'Merci d’indiquer une adresse email valide.',
    }, 400);
  }

  const text = `Nom: ${name}\nEmail: ${email}\nLangue: ${locale}\nSujet: ${subject}\n\n${message}`;
  const html = `
    <div style="font-family:Arial,sans-serif;color:#1B1917;line-height:1.6">
      <h2>Message — Codecontenu</h2>
      <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
      <p><strong>Email :</strong> ${escapeHtml(email)}</p>
      <p><strong>Langue :</strong> ${escapeHtml(locale.toUpperCase())}</p>
      <p><strong>Sujet :</strong> ${escapeHtml(subject)}</p>
      <div style="padding:16px;background:#F6F2EA;border:1px solid #DDD5C7;white-space:pre-wrap">${escapeHtml(message)}</div>
    </div>
  `;

  const result = await sendViaResend({
    subject: `[Contact] ${subject}`,
    replyTo: email,
    html,
    text,
  });

  if (!result.ok) {
    return jsonResponse({
      error: locale === 'en' && result.status === 503
        ? 'The email service is not configured yet.'
        : result.error,
      fallbackMailto: result.fallbackMailto,
    }, result.status);
  }

  return jsonResponse({ ok: true });
}
