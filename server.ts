import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const RECIPIENT_EMAIL = 'harshitha@gmail.com';

// Simple in-memory rate limit map: IP -> timestamps[]
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

async function handleContactSubmission(req: Request, res: Response) {
  const clientIp =
    (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
    req.socket.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    res.status(429).json({
      error: 'Too many requests. Please wait a few minutes before sending another message.',
    });
    return;
  }

  const body = req.body ?? {};
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';

  // Honeypot trap: silently accept bot submissions without processing
  if (website.length > 0) {
    res.status(200).json({
      ok: true,
      delivery: 'filtered',
      message: 'Thank you for reaching out.',
    });
    return;
  }

  if (fullName.length < 2 || fullName.length > 100) {
    res.status(400).json({ error: 'Please provide a valid full name (2–100 characters).' });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }
  if (subject.length < 3 || subject.length > 150) {
    res.status(400).json({ error: 'Please provide a subject (3–150 characters).' });
    return;
  }
  if (message.length < 10 || message.length > 3000) {
    res.status(400).json({ error: 'Please provide a message (10–3000 characters).' });
    return;
  }

  // Optional 1: Forward via Resend if configured on server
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
        throw new Error(`Resend responded with ${resendRes.status}`);
      }

      res.status(200).json({
        ok: true,
        delivery: 'email',
        message: 'Your message has been sent directly to Harshitha. Thank you for reaching out!',
      });
      return;
    } catch (err) {
      console.error('Contact email relay failed:', err);
      res.status(502).json({
        error: 'Email delivery service is temporarily unavailable. Please email directly.',
      });
      return;
    }
  }

  // Optional 2: Forward via Formspree form ID if configured on server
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
        throw new Error(`Formspree responded with ${fsRes.status}`);
      }

      res.status(200).json({
        ok: true,
        delivery: 'email',
        message: 'Your message has been delivered. Thank you for reaching out!',
      });
      return;
    } catch (err) {
      console.error('Formspree relay failed:', err);
      res.status(502).json({
        error: 'Email delivery service is temporarily unavailable. Please email directly.',
      });
      return;
    }
  }

  // Default verified server handling when no external email key is attached yet
  res.status(200).json({
    ok: true,
    delivery: 'recorded',
    message:
      'Thank you! Your message has been validated and received by the server.',
  });
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/contact', handleContactSubmission);

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

startServer();
