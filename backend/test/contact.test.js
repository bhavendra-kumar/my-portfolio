import test from 'node:test';
import assert from 'node:assert/strict';
import nodemailer from 'nodemailer';
import { createContactApp, parseAllowedOrigins } from '../src/app.js';
import {
  createContactMailer,
  createEnvMailer,
  createResendMailer,
} from '../src/contactService.js';

const startTestServer = async (appOptions = {}) => {
  const app = createContactApp({
    allowedOrigins: ['http://127.0.0.1:5175'],
    rateLimitOptions: { windowMs: 60_000, max: 50 },
    ...appOptions,
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
};

const createStreamTestMailer = () => {
  const sentMessages = [];
  const transporter = nodemailer.createTransport({
    streamTransport: true,
    newline: 'unix',
    buffer: true,
  });

  const wrappedTransporter = {
    async sendMail(mailOptions) {
      const info = await transporter.sendMail(mailOptions);
      sentMessages.push({
        mailOptions,
        raw: info.message.toString('utf8'),
      });
      return { messageId: info.messageId, accepted: [mailOptions.to] };
    },
  };

  return {
    sentMessages,
    mailer: createContactMailer({
      transporter: wrappedTransporter,
      recipientEmail: 'bhavendrakumar007@gmail.com',
      senderEmail: 'Portfolio Contact <noreply@example.com>',
    }),
  };
};

test('rejects empty submission and returns field validation errors', async () => {
  const { mailer } = createStreamTestMailer();
  const { baseUrl, close } = await startTestServer({ mailer });

  try {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: '   ',
        lastName: '',
        email: '',
        message: '   ',
      }),
    });

    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.ok, false);
    assert.ok(body.errors.firstName);
    assert.ok(body.errors.email);
    assert.ok(body.errors.message);
  } finally {
    await close();
  }
});

test('rejects invalid email and short message under 10 trimmed chars', async () => {
  const { mailer } = createStreamTestMailer();
  const { baseUrl, close } = await startTestServer({ mailer });

  try {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Alex',
        email: 'not-an-email@invalid',
        message: '   short   ',
      }),
    });

    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.errors.email, 'Please enter a valid email address.');
    assert.equal(
      body.errors.message,
      'Message must be at least 10 characters.'
    );
  } finally {
    await close();
  }
});

test('allows optional empty last name and sends formatted safe email via Nodemailer', async () => {
  const { mailer, sentMessages } = createStreamTestMailer();
  const { baseUrl, close } = await startTestServer({ mailer });

  try {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'http://127.0.0.1:5175',
      },
      body: JSON.stringify({
        firstName: '  Priya  ',
        lastName: '   ',
        email: '  priya@example.com  ',
        message: '  Hello <script>alert(1)</script> I saw your portfolio!  ',
      }),
    });

    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.ok, true);
    assert.equal(
      body.message,
      "Your message has been sent successfully. I'll get back to you soon."
    );

    assert.equal(sentMessages.length, 1);
    const [{ mailOptions, raw }] = sentMessages;
    assert.equal(mailOptions.subject, 'New Portfolio Contact — Priya');
    assert.equal(mailOptions.to, 'bhavendrakumar007@gmail.com');
    assert.equal(mailOptions.replyTo.address, 'priya@example.com');
    assert.ok(!mailOptions.html.includes('<script>'));
    assert.ok(mailOptions.html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
    assert.ok(raw.includes('New Portfolio Contact'));
  } finally {
    await close();
  }
});

test('includes last name in subject and body when provided', async () => {
  const { mailer, sentMessages } = createStreamTestMailer();
  const { baseUrl, close } = await startTestServer({ mailer });

  try {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Rohan',
        lastName: 'Verma',
        email: 'rohan.verma@company.io',
        message: 'Interested in collaborating on an applied AI project.',
      }),
    });

    assert.equal(res.status, 200);
    assert.equal(sentMessages.length, 1);
    assert.equal(
      sentMessages[0].mailOptions.subject,
      'New Portfolio Contact — Rohan Verma'
    );
    assert.ok(sentMessages[0].mailOptions.text.includes('Last Name: Verma'));
  } finally {
    await close();
  }
});

test('blocks honeypot spam submissions and CRLF header injection without sending', async () => {
  const { mailer, sentMessages } = createStreamTestMailer();
  const { baseUrl, close } = await startTestServer({ mailer });

  try {
    const honeypotRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Bot',
        email: 'bot@example.com',
        message: 'Automated spam message content right here.',
        website: 'https://spam-link.example',
      }),
    });
    assert.equal(honeypotRes.status, 400);

    const crlfRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Attacker\r\nBcc:victim@example.com',
        email: 'attacker@example.com',
        message: 'Testing header injection prevention cleanly.',
      }),
    });
    assert.equal(crlfRes.status, 400);
    assert.equal(sentMessages.length, 0);
  } finally {
    await close();
  }
});

test('blocks disallowed origins and unsupported HTTP methods', async () => {
  const { mailer } = createStreamTestMailer();
  const { baseUrl, close } = await startTestServer({ mailer });

  try {
    const badOriginRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://untrusted-origin.example',
      },
      body: JSON.stringify({
        firstName: 'Test',
        email: 'test@example.com',
        message: 'Valid length test message content.',
      }),
    });
    assert.equal(badOriginRes.status, 403);

    const getRes = await fetch(`${baseUrl}/api/contact`, { method: 'GET' });
    assert.equal(getRes.status, 405);
  } finally {
    await close();
  }
});

test('returns 502 error message when email provider fails', async () => {
  const failingMailer = {
    async sendContactEmail() {
      const err = new Error('SMTP connection refused');
      err.code = 'ECONNREFUSED';
      throw err;
    },
  };
  const { baseUrl, close } = await startTestServer({ mailer: failingMailer });

  try {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Neha',
        email: 'neha@example.com',
        message: 'Testing how provider failures are reported safely.',
      }),
    });

    assert.equal(res.status, 502);
    const body = await res.json();
    assert.equal(body.ok, false);
    assert.equal(
      body.message,
      'Unable to send your message right now. Please try again later.'
    );
  } finally {
    await close();
  }
});

test('attaches optional file to Nodemailer MIME message cleanly', async () => {
  const { mailer, sentMessages } = createStreamTestMailer();
  const { baseUrl, close } = await startTestServer({ mailer });

  try {
    const pngBase64 = Buffer.from('fake-png-bytes').toString('base64');
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Dev',
        email: 'dev@example.com',
        message: 'Attaching a PNG screenshot along with my note.',
        attachment: {
          filename: 'screenshot.png',
          mimeType: 'image/png',
          contentBase64: pngBase64,
        },
      }),
    });

    assert.equal(res.status, 200);
    assert.equal(sentMessages.length, 1);
    const [{ mailOptions, raw }] = sentMessages;
    assert.equal(mailOptions.attachments.length, 1);
    assert.equal(mailOptions.attachments[0].filename, 'screenshot.png');
    assert.ok(raw.includes('screenshot.png'));
  } finally {
    await close();
  }
});

test('enforces rate limiting with 429 response', async () => {
  const { mailer } = createStreamTestMailer();
  const { baseUrl, close } = await startTestServer({
    mailer,
    rateLimitOptions: { windowMs: 60_000, max: 2 },
  });

  const payload = JSON.stringify({
    firstName: 'User',
    email: 'user@example.com',
    message: 'Rate limit verification test message payload.',
  });

  try {
    const r1 = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
    });
    const r2 = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
    });
    const r3 = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
    });

    assert.equal(r1.status, 200);
    assert.equal(r2.status, 200);
    assert.equal(r3.status, 429);
  } finally {
    await close();
  }
});

test('selects Resend provider from env and formats Resend REST API payload', async () => {
  const envMailer = createEnvMailer({
    RESEND_API_KEY: 're_test_key',
    CONTACT_TO_EMAIL: 'bhavendrakumar007@gmail.com',
  });
  assert.equal(envMailer.provider, 'resend');

  let capturedAuth = '';
  let capturedPayload = null;

  const mockResendMailer = createResendMailer({
    apiKey: 're_test_key',
    recipientEmail: 'bhavendrakumar007@gmail.com',
    senderEmail: 'Portfolio Contact <onboarding@resend.dev>',
    fetchImpl: async (_url, init) => {
      capturedAuth = init.headers.Authorization;
      capturedPayload = JSON.parse(init.body);
      return new Response(JSON.stringify({ id: 'email_123456' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    },
  });

  const { baseUrl, close } = await startTestServer({ mailer: mockResendMailer });
  try {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Nani',
        lastName: 'Babu',
        email: 'bhavindrakumaryarramalla@gmail.com',
        message: 'Hey, this is a test demo message',
      }),
    });

    assert.equal(res.status, 200);
    assert.equal(capturedAuth, 'Bearer re_test_key');
    assert.equal(
      capturedPayload.from,
      'Portfolio Contact <onboarding@resend.dev>'
    );
    assert.deepEqual(capturedPayload.to, ['bhavendrakumar007@gmail.com']);
    assert.equal(
      capturedPayload.reply_to,
      'bhavindrakumaryarramalla@gmail.com'
    );
    assert.equal(capturedPayload.subject, 'New Portfolio Contact — Nani Babu');
  } finally {
    await close();
  }
});

test('handles Resend API rejection with 502 without leaking key', async () => {
  const failingResend = createResendMailer({
    apiKey: 're_secret_should_not_leak',
    recipientEmail: 'bhavendrakumar007@gmail.com',
    fetchImpl: async () =>
      new Response(JSON.stringify({ message: 'Invalid API key' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }),
  });

  const { baseUrl, close } = await startTestServer({ mailer: failingResend });
  try {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Test',
        email: 'sender@example.com',
        message: 'Testing Resend error response handling cleanly.',
      }),
    });

    assert.equal(res.status, 502);
    const body = await res.json();
    assert.equal(body.ok, false);
    assert.equal(
      body.message,
      'Unable to send your message right now. Please try again later.'
    );
  } finally {
    await close();
  }
});

test('accepts optional safe PDF attachment via Resend and rejects unsafe extensions', async () => {
  let capturedResendBody = null;
  const mockResend = createResendMailer({
    apiKey: 're_test_key',
    recipientEmail: 'bhavendrakumar007@gmail.com',
    fetchImpl: async (_url, init) => {
      capturedResendBody = JSON.parse(init.body);
      return new Response(JSON.stringify({ id: 'email_attach_ok' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    },
  });

  const { baseUrl, close } = await startTestServer({ mailer: mockResend });
  try {
    const samplePdfB64 = Buffer.from('%PDF-1.4 sample content').toString('base64');

    const okRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Kavya',
        email: 'kavya@example.com',
        message: 'Sharing project brief PDF for your review.',
        attachment: {
          filename: '../my project<brief>.pdf',
          mimeType: 'application/pdf',
          contentBase64: samplePdfB64,
        },
      }),
    });

    assert.equal(okRes.status, 200);
    assert.equal(capturedResendBody.attachments.length, 1);
    assert.equal(capturedResendBody.attachments[0].filename, 'my-project-brief-.pdf');
    assert.equal(capturedResendBody.attachments[0].content, samplePdfB64);

    // Reject unsafe .html / .exe file types
    const unsafeRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Kavya',
        email: 'kavya@example.com',
        message: 'Attempting unsupported HTML file attachment.',
        attachment: {
          filename: 'payload.html',
          mimeType: 'text/html',
          contentBase64: Buffer.from('<script>alert(1)</script>').toString('base64'),
        },
      }),
    });
    assert.equal(unsafeRes.status, 400);
    const unsafeBody = await unsafeRes.json();
    assert.ok(unsafeBody.errors.attachment);
  } finally {
    await close();
  }
});

test('parseAllowedOrigins always retains production Netlify origin and normalizes paths', () => {
  const origins = parseAllowedOrigins(
    'http://localhost:5175, https://custom.example.com/some/path/'
  );
  assert.ok(origins.includes('https://bhavendra-kumar-portfolio.netlify.app'));
  assert.ok(origins.includes('http://localhost:5175'));
  assert.ok(origins.includes('https://custom.example.com'));
});
