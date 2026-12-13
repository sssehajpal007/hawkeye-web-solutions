import type { IncomingMessage, ServerResponse } from 'node:http';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_TO_EMAIL = 'hello@hawkeyewebsolutions.com';
const ENQUIRY_SUBJECT = 'New Website Enquiry – Hawkeye Web Solutions';
const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_RATE_LIMIT_ENTRIES = 1000;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactPayload {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  projectDetails: string;
  consentAccepted: boolean;
  websiteTrap: string;
}

export type ContactFieldErrors = Partial<
  Record<
    | 'fullName'
    | 'businessName'
    | 'email'
    | 'whatsapp'
    | 'projectDetails'
    | 'consentAccepted',
    string
  >
>;

export type ContactEnv = Record<string, string | undefined>;

export type NodeHttpRequest = IncomingMessage & {
  body?: unknown;
};

export interface HandleContactOptions {
  env?: ContactEnv;
  fetchFn?: typeof fetch;
  now?: () => number;
  disableRateLimit?: boolean;
}

const ipHits = new Map<string, number[]>();

export function resetContactRateLimiter(): void {
  ipHits.clear();
}

function normalizeHeaderSingleLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: NodeHttpRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim() !== '') {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim() !== '') {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(
  ip: string,
  nowMs: number
): { limited: boolean; retryAfterSec: number } {
  const cutoff = nowMs - RATE_LIMIT_WINDOW_MS;

  if (ipHits.size >= MAX_RATE_LIMIT_ENTRIES) {
    for (const [key, timestamps] of ipHits) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        ipHits.delete(key);
      } else {
        ipHits.set(key, fresh);
      }
    }
  }

  const recent = (ipHits.get(ip) ?? []).filter((t) => t > cutoff);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestRelevant = recent[0];
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldestRelevant + RATE_LIMIT_WINDOW_MS - nowMs) / 1000)
    );
    ipHits.set(ip, recent);
    return { limited: true, retryAfterSec };
  }

  recent.push(nowMs);
  ipHits.set(ip, recent);
  return { limited: false, retryAfterSec: 0 };
}

function sendJson(
  res: ServerResponse,
  statusCode: number,
  body: Record<string, unknown>,
  extraHeaders?: Record<string, string>
): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (extraHeaders) {
    for (const [name, value] of Object.entries(extraHeaders)) {
      res.setHeader(name, value);
    }
  }
  res.end(JSON.stringify(body));
}

async function readJsonBody(req: NodeHttpRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return JSON.parse(req.body);
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) {
    return {};
  }
  return JSON.parse(raw);
}

export function validateContactPayload(raw: unknown): {
  valid: boolean;
  isSpamTrap?: boolean;
  payload?: ContactPayload;
  fieldErrors: ContactFieldErrors;
  errorMessage?: string;
} {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      valid: false,
      fieldErrors: {},
      errorMessage: 'Invalid enquiry payload.',
    };
  }

  const data = raw as Record<string, unknown>;
  const websiteTrap =
    typeof data.websiteTrap === 'string' ? data.websiteTrap.trim() : '';

  if (websiteTrap !== '') {
    return {
      valid: false,
      isSpamTrap: true,
      fieldErrors: {},
      errorMessage: 'Unable to process this enquiry submission.',
    };
  }

  const fullName =
    typeof data.fullName === 'string'
      ? normalizeHeaderSingleLine(data.fullName)
      : '';
  const businessName =
    typeof data.businessName === 'string'
      ? normalizeHeaderSingleLine(data.businessName)
      : '';
  const email =
    typeof data.email === 'string' ? normalizeHeaderSingleLine(data.email) : '';
  const whatsapp =
    typeof data.whatsapp === 'string'
      ? normalizeHeaderSingleLine(data.whatsapp)
      : '';
  const projectDetails =
    typeof data.projectDetails === 'string' ? data.projectDetails.trim() : '';
  const consentAccepted = data.consentAccepted === true;

  const fieldErrors: ContactFieldErrors = {};

  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = 'Please enter your full name (2–120 characters).';
  }
  if (businessName.length < 2 || businessName.length > 160) {
    fieldErrors.businessName =
      'Please enter your business name (2–160 characters).';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  const digitsOnly = whatsapp.replace(/[^\d]/g, '');
  if (whatsapp.length > 30 || digitsOnly.length < 7 || digitsOnly.length > 15) {
    fieldErrors.whatsapp =
      'Please enter a valid WhatsApp number (with country code).';
  }
  if (projectDetails.length < 10 || projectDetails.length > 4000) {
    fieldErrors.projectDetails =
      'Please share a few details about your project (10–4000 characters).';
  }
  if (!consentAccepted) {
    fieldErrors.consentAccepted =
      'Please confirm that you agree before submitting.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      valid: false,
      fieldErrors,
      errorMessage: 'Please review the highlighted fields below.',
    };
  }

  return {
    valid: true,
    fieldErrors: {},
    payload: {
      fullName,
      businessName,
      email,
      whatsapp,
      projectDetails,
      consentAccepted,
      websiteTrap,
    },
  };
}

function buildEmailBodies(
  payload: ContactPayload,
  submittedAt: Date
): { html: string; text: string } {
  const formattedUtc = `${submittedAt.toISOString().replace('T', ' ').slice(0, 19)} UTC`;
  const formattedIst = submittedAt.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'medium',
    hour12: true,
  });
  const submittedLine = `${formattedIst} IST (${formattedUtc})`;

  const text = [
    ENQUIRY_SUBJECT,
    '='.repeat(ENQUIRY_SUBJECT.length),
    '',
    `Visitor Name: ${payload.fullName}`,
    `Business Name: ${payload.businessName}`,
    `Email Address: ${payload.email}`,
    `WhatsApp Number: ${payload.whatsapp}`,
    `Submission Date & Time: ${submittedLine}`,
    `Website Source: Hawkeye Web Solutions contact form`,
    '',
    'Project Description:',
    payload.projectDetails,
  ].join('\n');

  const safeName = escapeHtml(payload.fullName);
  const safeBusiness = escapeHtml(payload.businessName);
  const safeEmail = escapeHtml(payload.email);
  const safeWhatsapp = escapeHtml(payload.whatsapp);
  const safeProject = escapeHtml(payload.projectDetails).replace(/\r?\n/g, '<br />');
  const safeSubmitted = escapeHtml(submittedLine);

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#070b18;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#e2e8f0;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background-color:#0d1428;border:1px solid #1e293b;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;background:linear-gradient(135deg,#0f172a 0%,#172554 55%,#1e1b4b 100%);border-bottom:1px solid #1e293b;">
          <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#67e8f9;font-weight:700;">
            Hawkeye Web Solutions contact form
          </p>
          <h1 style="margin:0;font-size:20px;line-height:1.3;color:#ffffff;font-weight:700;">
            ${escapeHtml(ENQUIRY_SUBJECT)}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            <tr>
              <td style="padding:8px 0;width:165px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;vertical-align:top;">Visitor Name</td>
              <td style="padding:8px 0;font-size:14px;color:#ffffff;font-weight:600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;width:165px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;vertical-align:top;">Business Name</td>
              <td style="padding:8px 0;font-size:14px;color:#ffffff;font-weight:600;">${safeBusiness}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;width:165px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;vertical-align:top;">Email Address</td>
              <td style="padding:8px 0;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#67e8f9;text-decoration:none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:8px 0;width:165px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;vertical-align:top;">WhatsApp Number</td>
              <td style="padding:8px 0;font-size:14px;color:#e2e8f0;">${safeWhatsapp}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;width:165px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;vertical-align:top;">Submitted At</td>
              <td style="padding:8px 0;font-size:13px;color:#cbd5e1;">${safeSubmitted}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;width:165px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;vertical-align:top;">Website Source</td>
              <td style="padding:8px 0;font-size:13px;color:#cbd5e1;">Hawkeye Web Solutions contact form</td>
            </tr>
          </table>

          <div style="margin-top:20px;padding:16px 18px;background-color:#070c1a;border:1px solid #1e293b;border-radius:12px;">
            <p style="margin:0 0 8px 0;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#94a3b8;font-weight:600;">
              Project Description
            </p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#f1f5f9;">${safeProject}</p>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  return { html, text };
}

export async function handleContactRequest(
  req: NodeHttpRequest,
  res: ServerResponse,
  options: HandleContactOptions = {}
): Promise<void> {
  const env = options.env ?? process.env;
  const fetchFn = options.fetchFn ?? fetch;
  const nowFn = options.now ?? Date.now;

  if (req.method !== 'POST') {
    sendJson(
      res,
      405,
      { ok: false, error: 'Method not allowed. Use POST.' },
      { Allow: 'POST' }
    );
    return;
  }

  if (!options.disableRateLimit) {
    const clientIp = getClientIp(req);
    const rate = checkRateLimit(clientIp, nowFn());
    if (rate.limited) {
      sendJson(
        res,
        429,
        {
          ok: false,
          error:
            'Too many enquiries sent recently. Please wait a few minutes or message us directly on WhatsApp.',
        },
        { 'Retry-After': String(rate.retryAfterSec) }
      );
      return;
    }
  }

  let rawBody: unknown;
  try {
    rawBody = await readJsonBody(req);
  } catch (err) {
    const isTooLarge =
      err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE';
    sendJson(res, isTooLarge ? 413 : 400, {
      ok: false,
      error: isTooLarge
        ? 'Your enquiry payload is too large.'
        : 'Invalid JSON request body.',
    });
    return;
  }

  const validation = validateContactPayload(rawBody);
  if (!validation.valid || !validation.payload) {
    sendJson(res, 400, {
      ok: false,
      error:
        validation.errorMessage ?? 'Please review the highlighted fields below.',
      fieldErrors: validation.fieldErrors,
    });
    return;
  }

  const resendApiKey = (env.RESEND_API_KEY ?? '').trim();
  const contactFromEmail = (env.CONTACT_FROM_EMAIL ?? '').trim();
  const contactToEmail =
    (env.CONTACT_TO_EMAIL ?? DEFAULT_TO_EMAIL).trim() || DEFAULT_TO_EMAIL;

  if (!resendApiKey || !contactFromEmail) {
    sendJson(res, 503, {
      ok: false,
      error:
        'Automatic email delivery is not configured yet on the server. Please reach out directly via WhatsApp or email while setup is completed.',
    });
    return;
  }

  const payload = validation.payload;
  const { html, text } = buildEmailBodies(payload, new Date(nowFn()));

  try {
    const resendRes = await fetchFn(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: contactFromEmail,
        to: [contactToEmail],
        reply_to: payload.email,
        subject: ENQUIRY_SUBJECT,
        html,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    const resendBody = (await resendRes
      .json()
      .catch(() => null)) as { id?: string; message?: string } | null;

    if (!resendRes.ok || !resendBody?.id) {
      console.error(
        `[api/contact] Resend rejected request (status ${resendRes.status})`
      );
      sendJson(res, 502, {
        ok: false,
        error:
          'We could not deliver your enquiry by email right now. Please try again or reach out directly via WhatsApp.',
      });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      id: resendBody.id,
      message:
        'Thank you! Your enquiry has been sent to our team. We will review your project details and get back to you soon.',
    });
  } catch (err) {
    console.error(
      '[api/contact] Email delivery error:',
      err instanceof Error ? err.message : 'Unknown error'
    );
    sendJson(res, 502, {
      ok: false,
      error:
        'We could not reach our email delivery service right now. Please try again or reach out directly via WhatsApp.',
    });
  }
}

export default async function handler(
  req: NodeHttpRequest,
  res: ServerResponse
): Promise<void> {
  await handleContactRequest(req, res);
}
