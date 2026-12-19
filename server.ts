import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chatHandler from './netlify/functions/chat.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Lightweight per-IP rate limiting (in-memory, zero cookies)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 200;
}

function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input.trim().slice(0, maxLen);
}

async function sendViaResend({
  subject,
  replyTo,
  html,
  text,
}: {
  subject: string;
  replyTo: string;
  html: string;
  text: string;
}): Promise<{ ok: boolean; status: number; error?: string; fallbackMailto?: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL || 'Codecontenu <onboarding@resend.dev>';

  if (!apiKey || !recipient) {
    return {
      ok: false,
      status: 503,
      fallbackMailto: true,
      error:
        'Le service d’envoi email n’est pas encore configuré (variables RESEND_API_KEY et CONTACT_EMAIL).',
    };
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [recipient],
      reply_to: replyTo,
      subject,
      html,
      text,
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    console.error('[email-error]', res.status, body.slice(0, 300));
    return {
      ok: false,
      status: 502,
      fallbackMailto: true,
      error: 'L’envoi a échoué temporairement. Merci de réessayer ou d’écrire par email.',
    };
  }

  return { ok: true, status: 200 };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.all('/api/chat', async (req: Request, res: Response) => {
    const protocol = req.protocol || 'http';
    const host = req.get('host') || `localhost:${PORT}`;
    const url = `${protocol}://${host}${req.originalUrl}`;
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (Array.isArray(value)) {
        headers.set(key, value.join(', '));
      } else if (typeof value === 'string') {
        headers.set(key, value);
      }
    }
    const webReq = new globalThis.Request(url, {
      method: req.method,
      headers,
      body:
        req.method === 'GET' || req.method === 'HEAD'
          ? undefined
          : JSON.stringify(req.body ?? {}),
    });
    const webRes = await chatHandler(webReq);
    res.status(webRes.status);
    webRes.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });
    res.send(await webRes.text());
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (isRateLimited(ip)) {
      res.status(429).json({
        error: 'Trop de messages envoyés récemment. Merci de patienter quelques minutes.',
      });
      return;
    }

    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 200);
    const subject = sanitizeText(req.body?.subject, 160) || 'Nouveau message depuis le portfolio';
    const message = sanitizeText(req.body?.message, 4000);
    const locale = req.body?.locale === 'en' ? 'en' : 'fr';

    if (!name || !email || !message) {
      res.status(400).json({
        error:
          locale === 'en'
            ? 'Please complete all required fields.'
            : 'Merci de remplir tous les champs obligatoires.',
      });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({
        error:
          locale === 'en'
            ? 'Please enter a valid email address.'
            : 'Merci d’indiquer une adresse email valide.',
      });
      return;
    }

    const text = `Nom: ${name}\nEmail: ${email}\nLangue: ${locale}\nSujet: ${subject}\n\n${message}`;
    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; color: #1B1917; line-height: 1.6;">
        <h2 style="margin: 0 0 12px;">Message — Codecontenu</h2>
        <p style="margin: 0 0 6px;"><strong>Nom :</strong> ${escapeHtml(name)}</p>
        <p style="margin: 0 0 6px;"><strong>Email :</strong> ${escapeHtml(email)}</p>
        <p style="margin: 0 0 6px;"><strong>Langue :</strong> ${escapeHtml(locale.toUpperCase())}</p>
        <p style="margin: 0 0 16px;"><strong>Sujet :</strong> ${escapeHtml(subject)}</p>
        <div style="padding: 16px; background: #F6F2EA; border: 1px solid #DDD5C7; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `;

    const result = await sendViaResend({
      subject: `[Contact] ${subject}`,
      replyTo: email,
      html,
      text,
    });

    if (!result.ok) {
      res.status(result.status).json({
        error:
          locale === 'en' && result.status === 503
            ? 'The email service is not configured yet (RESEND_API_KEY and CONTACT_EMAIL).'
            : result.error,
        fallbackMailto: result.fallbackMailto,
      });
      return;
    }

    res.status(200).json({ ok: true });
  });

  app.post('/api/brief', async (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (isRateLimited(ip)) {
      res.status(429).json({
        error: 'Trop de demandes envoyées récemment. Merci de patienter quelques minutes.',
      });
      return;
    }

    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 200);
    const projectType = sanitizeText(req.body?.projectType, 160) || 'Projet web';
    const budget = sanitizeText(req.body?.budget, 100) || 'Non précisé';
    const timeline = sanitizeText(req.body?.timeline, 100) || 'Flexible';
    const referenceUrl = sanitizeText(req.body?.referenceUrl, 300);
    const description = sanitizeText(req.body?.description, 5000);
    const locale = req.body?.locale === 'en' ? 'en' : 'fr';

    if (!name || !email || !description) {
      res.status(400).json({
        error:
          locale === 'en'
            ? 'Please complete all required fields.'
            : 'Merci de remplir tous les champs obligatoires.',
      });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({
        error:
          locale === 'en'
            ? 'Please enter a valid email address.'
            : 'Merci d’indiquer une adresse email valide.',
      });
      return;
    }

    const safeRef =
      referenceUrl && /^https?:\/\//i.test(referenceUrl) ? referenceUrl : '';

    const text = [
      `Nom: ${name}`,
      `Email: ${email}`,
      `Langue: ${locale}`,
      `Type de projet: ${projectType}`,
      `Budget: ${budget}`,
      `Délai: ${timeline}`,
      safeRef ? `Référence: ${safeRef}` : '',
      '',
      'Description:',
      description,
    ]
      .filter(Boolean)
      .join('\n');

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; color: #1B1917; line-height: 1.6;">
        <h2 style="margin: 0 0 12px;">Nouveau brief projet — Codecontenu</h2>
        <p style="margin: 0 0 6px;"><strong>Nom :</strong> ${escapeHtml(name)}</p>
        <p style="margin: 0 0 6px;"><strong>Email :</strong> ${escapeHtml(email)}</p>
        <p style="margin: 0 0 6px;"><strong>Langue :</strong> ${escapeHtml(locale.toUpperCase())}</p>
        <p style="margin: 0 0 6px;"><strong>Type de projet :</strong> ${escapeHtml(projectType)}</p>
        <p style="margin: 0 0 6px;"><strong>Budget :</strong> ${escapeHtml(budget)}</p>
        <p style="margin: 0 0 6px;"><strong>Délai :</strong> ${escapeHtml(timeline)}</p>
        ${safeRef ? `<p style="margin: 0 0 16px;"><strong>Référence :</strong> ${escapeHtml(safeRef)}</p>` : ''}
        <div style="padding: 16px; background: #F6F2EA; border: 1px solid #DDD5C7; white-space: pre-wrap;">${escapeHtml(description)}</div>
      </div>
    `;

    const result = await sendViaResend({
      subject: `[Brief] ${projectType} — ${name}`,
      replyTo: email,
      html,
      text,
    });

    if (!result.ok) {
      res.status(result.status).json({
        error:
          locale === 'en' && result.status === 503
            ? 'The email service is not configured yet (RESEND_API_KEY and CONTACT_EMAIL).'
            : result.error,
        fallbackMailto: result.fallbackMailto,
      });
      return;
    }

    res.status(200).json({ ok: true });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Codecontenu server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
