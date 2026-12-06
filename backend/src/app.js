import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { validateContactPayload } from './validation.js';
import { createEnvMailer, ContactConfigError } from './contactService.js';

const normalizeOrigin = (value) => {
  const trimmed = String(value ?? '').trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  try {
    return new URL(trimmed).origin;
  } catch {
    return trimmed;
  }
};

export const parseAllowedOrigins = (rawOrigins) => {
  const defaultOrigins = [
    'https://bhavendra-kumar-portfolio.netlify.app',
    'http://localhost:5175',
    'http://127.0.0.1:5175',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
  ];

  if (!rawOrigins || typeof rawOrigins !== 'string') {
    return defaultOrigins;
  }

  const parsed = rawOrigins.split(',').map(normalizeOrigin).filter(Boolean);
  return Array.from(new Set([...defaultOrigins, ...parsed]));
};

export const createContactApp = ({
  mailer,
  allowedOrigins = parseAllowedOrigins(process.env.ALLOWED_ORIGINS),
  rateLimitOptions = {},
  trustProxy = process.env.TRUST_PROXY === 'true' || Boolean(process.env.RENDER),
} = {}) => {
  const app = express();
  app.disable('x-powered-by');
  if (trustProxy) {
    app.set('trust proxy', 1);
  }

  // Baseline security headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  // Restrict browser cross-origin access to allowed origins
  const originSet = new Set(allowedOrigins);
  const corsMiddleware = cors({
    origin(origin, callback) {
      // Allow same-origin / server-to-server requests that omit Origin
      if (!origin || originSet.has(origin)) {
        return callback(null, true);
      }
      const err = new Error('Origin not allowed by CORS policy.');
      err.status = 403;
      return callback(err);
    },
    methods: ['POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
    maxAge: 600,
  });

  app.get('/', (req, res) => {
    res.status(200).json({ ok: true, service: 'portfolio-contact-api' });
  });

  app.get('/api/health', (req, res) => {
    res.status(200).json({ ok: true });
  });

  const limiter = rateLimit({
    windowMs: rateLimitOptions.windowMs ?? 15 * 60 * 1000,
    max: rateLimitOptions.max ?? 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      ok: false,
      message: 'Too many requests. Please wait a few minutes and try again.',
    },
    ...rateLimitOptions,
  });

  app.options('/api/contact', corsMiddleware);

  app.post(
    '/api/contact',
    corsMiddleware,
    limiter,
    (req, res, next) => {
      if (!req.is('application/json')) {
        return res.status(415).json({
          ok: false,
          message: 'Content-Type must be application/json.',
        });
      }
      return next();
    },
    express.json({ limit: '8mb' }),
    async (req, res) => {
      const validation = validateContactPayload(req.body);
      if (!validation.ok) {
        return res.status(400).json({
          ok: false,
          message:
            validation.errors.form ||
            'Please fix the highlighted fields and try again.',
          errors: validation.errors,
        });
      }

      try {
        const activeMailer = mailer ?? createEnvMailer();
        await activeMailer.sendContactEmail(validation.data);

        return res.status(200).json({
          ok: true,
          message:
            "Your message has been sent successfully. I'll get back to you soon.",
        });
      } catch (err) {
        // Log operational error code only; never log personal data or credentials
        const errorCode =
          err instanceof ContactConfigError
            ? err.code
            : err?.code || err?.name || 'EMAIL_DELIVERY_FAILED';
        console.error(`[contact] ${errorCode}`);

        return res.status(502).json({
          ok: false,
          message: 'Unable to send your message right now. Please try again later.',
        });
      }
    }
  );

  // Restrict other HTTP methods on /api/contact explicitly
  app.all('/api/contact', (req, res) => {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(405).json({
      ok: false,
      message: 'Method not allowed.',
    });
  });

  // Centralized CORS & malformed JSON error handler
  app.use((err, req, res, _next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({
        ok: false,
        message: 'Invalid JSON request body.',
      });
    }

    if (err?.type === 'entity.too.large' || err?.status === 413) {
      return res.status(413).json({
        ok: false,
        message: 'Attached file exceeds the 5 MB limit.',
      });
    }

    if (err?.status === 403) {
      return res.status(403).json({
        ok: false,
        message: 'Request origin is not permitted.',
      });
    }

    console.error('[server] unhandled_error:', err?.code || err?.name || 'Error');
    return res.status(500).json({
      ok: false,
      message: 'Unable to send your message right now. Please try again later.',
    });
  });

  return app;
};
