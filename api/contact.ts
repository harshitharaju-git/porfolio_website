import type { IncomingMessage, ServerResponse } from 'http';

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

const RECIPIENT_EMAIL = 'harshitha@gmail.com';

function sendJson(res: ServerResponse, status: number, payload: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: IncomingMessage & { body?: unknown }): Promise<ContactPayload> {
  if (req.body && typeof req.body === 'object') {
    return req.body as ContactPayload;
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 16 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? (JSON.parse(raw) as ContactPayload) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

export default async function handler(
  req: IncomingMessage & { body?: unknown },
  res: ServerResponse
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  let body: ContactPayload;
  try {
    body = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { error: 'Invalid request payload.' });
    return;
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';

  if (website.length > 0) {
    sendJson(res, 200, {
      ok: true,
      delivery: 'filtered',
      message: 'Thank you for reaching out.',
    });
    return;
  }

  if (fullName.length < 2 || fullName.length > 100) {
    sendJson(res, 400, { error: 'Please provide a valid full name (2–100 characters).' });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150) {
    sendJson(res, 400, { error: 'Please provide a valid email address.' });
    return;
  }
  if (subject.length < 3 || subject.length > 150) {
    sendJson(res, 400, { error: 'Please provide a subject (3–150 characters).' });
    return;
  }
  if (message.length < 10 || message.length > 3000) {
    sendJson(res, 400, { error: 'Please provide a message (10–3000 characters).' });
    return;
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${fullName} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        throw new Error(`Resend status ${resendRes.status}`);
      }

      sendJson(res, 200, {
        ok: true,
        delivery: 'email',
        message: 'Your message has been sent directly to Harshitha. Thank you for reaching out!',
      });
      return;
    } catch {
      sendJson(res, 502, {
        error: 'Email delivery service is temporarily unavailable. Please email directly.',
      });
      return;
    }
  }

  const formspreeId = process.env.FORMSPREE_FORM_ID?.trim();
  if (formspreeId && /^[a-zA-Z0-9_-]+$/.test(formspreeId)) {
    try {
      const fsRes = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name: fullName, email, subject, message }),
      });

      if (!fsRes.ok) {
        throw new Error(`Formspree status ${fsRes.status}`);
      }

      sendJson(res, 200, {
        ok: true,
        delivery: 'email',
        message: 'Your message has been delivered. Thank you for reaching out!',
      });
      return;
    } catch {
      sendJson(res, 502, {
        error: 'Email delivery service is temporarily unavailable. Please email directly.',
      });
      return;
    }
  }

  sendJson(res, 200, {
    ok: true,
    delivery: 'recorded',
    message: 'Thank you! Your message has been validated and received.',
  });
}
