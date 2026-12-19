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
      error: 'Trop de demandes envoyées récemment. Merci de patienter quelques minutes.',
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
  const projectType = sanitizeText(body?.projectType, 160) || 'Projet web';
  const budget = sanitizeText(body?.budget, 100) || 'Non précisé';
  const timeline = sanitizeText(body?.timeline, 100) || 'Flexible';
  const referenceUrl = sanitizeText(body?.referenceUrl, 300);
  const description = sanitizeText(body?.description, 5000);
  const locale = body?.locale === 'en' ? 'en' : 'fr';

  if (!name || !email || !description) {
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

  const safeReference = referenceUrl && /^https?:\/\//i.test(referenceUrl)
    ? referenceUrl
    : '';

  const text = [
    `Nom: ${name}`,
    `Email: ${email}`,
    `Langue: ${locale}`,
    `Type de projet: ${projectType}`,
    `Budget: ${budget}`,
    `Délai: ${timeline}`,
    safeReference ? `Référence: ${safeReference}` : '',
    '',
    'Description:',
    description,
  ].filter(Boolean).join('\n');

  const html = `
    <div style="font-family:Arial,sans-serif;color:#1B1917;line-height:1.6">
      <h2>Nouveau brief projet — Codecontenu</h2>
      <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
      <p><strong>Email :</strong> ${escapeHtml(email)}</p>
      <p><strong>Langue :</strong> ${escapeHtml(locale.toUpperCase())}</p>
      <p><strong>Type de projet :</strong> ${escapeHtml(projectType)}</p>
      <p><strong>Budget :</strong> ${escapeHtml(budget)}</p>
      <p><strong>Délai :</strong> ${escapeHtml(timeline)}</p>
      ${safeReference ? `<p><strong>Référence :</strong> ${escapeHtml(safeReference)}</p>` : ''}
      <div style="padding:16px;background:#F6F2EA;border:1px solid #DDD5C7;white-space:pre-wrap">${escapeHtml(description)}</div>
    </div>
  `;

  const result = await sendViaResend({
    subject: `[Brief] ${projectType} — ${name}`,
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
