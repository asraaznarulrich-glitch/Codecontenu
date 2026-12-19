const rateBuckets = new Map();
const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

export function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export function sanitizeText(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 200;
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Best-effort per-instance protection. Use a shared store for strict global limits.
export function isRateLimited(request) {
  const forwarded = request.headers.get('x-nf-client-connection-ip')
    || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || 'unknown';
  const now = Date.now();
  const bucket = rateBuckets.get(forwarded);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(forwarded, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

export async function sendViaResend({ subject, replyTo, html, text }) {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const recipient = (process.env.CONTACT_EMAIL || '').trim();
  const from = (process.env.RESEND_FROM_EMAIL || '').trim();

  if (!apiKey || !recipient || !from) {
    return {
      ok: false,
      status: 503,
      fallbackMailto: true,
      error: 'Le service email doit être configuré avec RESEND_API_KEY, CONTACT_EMAIL et RESEND_FROM_EMAIL.',
    };
  }

  let response;
  try {
    response = await fetch('https://api.resend.com/emails', {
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
      signal: AbortSignal.timeout(15000),
    });
  } catch (error) {
    console.error('[resend-network-error]', error instanceof Error ? error.message : 'unknown');
    return {
      ok: false,
      status: 502,
      fallbackMailto: true,
      error: 'L’envoi email a échoué temporairement. Merci de réessayer.',
    };
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    console.error('[resend-error]', response.status, detail.slice(0, 250));
    return {
      ok: false,
      status: 502,
      fallbackMailto: true,
      error: 'L’envoi email a échoué temporairement. Merci de réessayer.',
    };
  }

  return { ok: true, status: 200 };
}

export function methodNotAllowed() {
  return jsonResponse({ error: 'Method not allowed.' }, 405);
}
