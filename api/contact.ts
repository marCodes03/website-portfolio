// Vercel runs this file as an ES module without bundling it, so the .js extension is required (CHG-0037).
import { buildCorsHeaders, checkRateLimit, jsonResponse } from './_lib/request-guard.js';

export const config = {
  runtime: 'nodejs',
};

const RESEND_URL = 'https://api.resend.com/emails';
// Resend's shared sender needs no domain, but it only delivers to the email of the Resend account.
// RECIPIENT must stay the same as that address (CHG-0038).
const SENDER = 'Portfolio Contact Form <onboarding@resend.dev>';
const RECIPIENT = 'amira.coder03@gmail.com';
const SEND_TIMEOUT_MS = 10_000;
const SEND_FAILED = 'Failed to send message. Please try again later.';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD_LENGTH = { name: 100, email: 254, subject: 150, message: 5000 };

function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function handler(req: Request): Promise<Response> {
  const corsHeaders = buildCorsHeaders();

  // Handle CORS preflight request
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  // Enforce POST method only
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405, corsHeaders);
  }

  const rateLimitResponse = await checkRateLimit(req, corsHeaders);
  if (rateLimitResponse) {
    return rateLimitResponse;
  }

  try {
    const body: { name?: unknown; email?: unknown; subject?: unknown; message?: unknown } | null =
      await req.json().catch(() => null);
    const { name, email, subject, message } = body ?? {};

    if (typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' || !isValidEmail(email) ||
        typeof message !== 'string' || !message.trim() ||
        typeof subject !== 'string' || !subject.trim()) {
      return jsonResponse({ error: 'Missing or invalid required fields (name, email, subject, message)' }, 400, corsHeaders);
    }

    if (name.length > MAX_FIELD_LENGTH.name || email.length > MAX_FIELD_LENGTH.email ||
        message.length > MAX_FIELD_LENGTH.message ||
        subject.length > MAX_FIELD_LENGTH.subject) {
      return jsonResponse({ error: 'One or more fields are too long' }, 400, corsHeaders);
    }

    const apiKey = process.env['RESEND_API_KEY'];
    if (!apiKey) {
      console.error('Missing RESEND_API_KEY environment variable');
      return jsonResponse({ error: 'Server configuration error' }, 500, corsHeaders);
    }

    const response = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'marcodes-portfolio-contact',
      },
      body: JSON.stringify({
        from: SENDER,
        to: [RECIPIENT],
        reply_to: email,
        // Strip CR/LF so user input can't inject extra mail headers.
        subject: `[Portfolio Contact] ${subject.replace(/[\r\n]+/g, ' ')}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });

    if (!response.ok) {
      // Log only the status and error name: Resend's message can repeat email addresses.
      const failure: { name?: unknown } | null = await response.json().catch(() => null);
      console.error('Resend rejected the contact email:', response.status, failure?.name ?? 'unknown error');
      return jsonResponse({ error: SEND_FAILED }, 500, corsHeaders);
    }

    return jsonResponse({ success: true }, 200, corsHeaders);

  } catch (error: unknown) {
    console.error('Contact Form Handler Error:', error instanceof Error ? error.name : 'unknown error');
    return jsonResponse({ error: SEND_FAILED }, 500, corsHeaders);
  }
}

// Vercel's Node.js runtime calls `fetch` with a web Request. A plain default function would get (req, res) instead.
export default { fetch: handler };
