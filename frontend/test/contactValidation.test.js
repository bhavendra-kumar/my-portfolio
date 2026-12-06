import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ATTACHMENT_LIMITS,
  GENERIC_FAILURE_MESSAGE,
  SUCCESS_MESSAGE,
  resolveContactEndpoint,
  submitContactRequest,
  validateContactAttachment,
  validateContactForm,
} from '../src/utils/contactValidation.js';

test('frontend validation rejects empty form', () => {
  const res = validateContactForm({
    firstName: '   ',
    lastName: '',
    email: '   ',
    message: '  ',
  });

  assert.equal(res.isValid, false);
  assert.ok(res.errors.firstName);
  assert.ok(res.errors.email);
  assert.ok(res.errors.message);
});

test('frontend validation trims fields, allows empty last name, rejects malformed email & short/overlong messages', () => {
  const shortRes = validateContactForm({
    firstName: '  Bhavendra  ',
    lastName: '  ',
    email: 'invalid@domain',
    message: '  123456789  ',
  });
  assert.equal(shortRes.isValid, false);
  assert.equal(shortRes.errors.lastName, undefined);
  assert.equal(shortRes.errors.email, 'Please enter a valid email address.');
  assert.equal(shortRes.errors.message, 'Message must be at least 10 characters.');

  const overMaxRes = validateContactForm({
    firstName: 'Bhavendra',
    email: 'test@example.com',
    message: 'a'.repeat(5001),
  });
  assert.equal(overMaxRes.isValid, false);
  assert.equal(
    overMaxRes.errors.message,
    'Message cannot exceed 5000 characters.'
  );

  const validRes = validateContactForm({
    firstName: '  Bhavendra  ',
    lastName: '',
    email: '  bhavendra@example.com  ',
    message: '  Hello, looking forward to discussing a project together.  ',
  });
  assert.equal(validRes.isValid, true);
  assert.equal(validRes.data.firstName, 'Bhavendra');
  assert.equal(validRes.data.lastName, '');
  assert.equal(validRes.data.email, 'bhavendra@example.com');
});

test('submitContactRequest handles confirmed success, network error, and provider failure without faking success', async () => {
  const okResult = await submitContactRequest({
    data: {
      firstName: 'Priya',
      lastName: 'Nair',
      email: 'priya@example.com',
      message: 'Valid inquiry about building an AI web app.',
      website: '',
    },
    fetchImpl: async () =>
      new Response(JSON.stringify({ ok: true, message: SUCCESS_MESSAGE }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
  });
  assert.equal(okResult.ok, true);
  assert.equal(okResult.message, SUCCESS_MESSAGE);

  const netErr = await submitContactRequest({
    data: {
      firstName: 'Priya',
      lastName: '',
      email: 'priya@example.com',
      message: 'Valid inquiry about building an AI web app.',
      website: '',
    },
    fetchImpl: async () => {
      throw new Error('Failed to fetch');
    },
  });
  assert.equal(netErr.ok, false);
  assert.equal(netErr.message, GENERIC_FAILURE_MESSAGE);

  const providerErr = await submitContactRequest({
    data: {
      firstName: 'Priya',
      lastName: '',
      email: 'priya@example.com',
      message: 'Valid inquiry about building an AI web app.',
      website: '',
    },
    fetchImpl: async () =>
      new Response(
        JSON.stringify({ ok: false, message: GENERIC_FAILURE_MESSAGE }),
        {
          status: 502,
          headers: { 'Content-Type': 'application/json' },
        }
      ),
  });
  assert.equal(providerErr.ok, false);
  assert.equal(providerErr.message, GENERIC_FAILURE_MESSAGE);
});

test('submitContactRequest formats Formspree payload cleanly when endpoint is set', async () => {
  let capturedUrl = '';
  let capturedBody = null;

  const res = await submitContactRequest({
    data: {
      firstName: 'Arjun',
      lastName: 'Rao',
      email: 'arjun@example.com',
      message: 'Interested in collaborating on a full-stack application.',
      website: '',
    },
    formspreeEndpoint: 'https://formspree.io/f/testformid',
    fetchImpl: async (url, init) => {
      capturedUrl = url;
      capturedBody = JSON.parse(init.body);
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    },
  });

  assert.equal(res.ok, true);
  assert.equal(capturedUrl, 'https://formspree.io/f/testformid');
  assert.equal(capturedBody._subject, 'New Portfolio Contact — Arjun Rao');
  assert.equal(capturedBody._replyto, 'arjun@example.com');
  assert.equal(capturedBody._gotcha, '');
});

test('validateContactAttachment permits optional empty or safe PDF and rejects unsafe or oversized files', () => {
  assert.equal(validateContactAttachment(null), '');
  assert.equal(
    validateContactAttachment({
      name: 'resume.pdf',
      type: 'application/pdf',
      size: 256000,
    }),
    ''
  );
  assert.ok(
    validateContactAttachment({
      name: 'malware.exe',
      type: 'application/octet-stream',
      size: 1024,
    })
  );
  assert.ok(
    validateContactAttachment({
      name: 'huge.pdf',
      type: 'application/pdf',
      size: ATTACHMENT_LIMITS.MAX_BYTES + 1,
    })
  );
});

test('submitContactRequest sends optional attachment when present and omits it cleanly when absent', async () => {
  let withoutAttachmentBody = null;
  await submitContactRequest({
    data: {
      firstName: 'Sam',
      lastName: '',
      email: 'sam@example.com',
      message: 'Valid inquiry without attachment included.',
      website: '',
    },
    fetchImpl: async (_url, init) => {
      withoutAttachmentBody = JSON.parse(init.body);
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    },
  });
  assert.equal(withoutAttachmentBody.attachment, undefined);

  let withAttachmentBody = null;
  await submitContactRequest({
    data: {
      firstName: 'Sam',
      lastName: '',
      email: 'sam@example.com',
      message: 'Valid inquiry with an attached PDF document.',
      website: '',
    },
    attachment: {
      filename: 'spec.pdf',
      mimeType: 'application/pdf',
      contentBase64: 'JVBERi0xLjQ=',
    },
    fetchImpl: async (_url, init) => {
      withAttachmentBody = JSON.parse(init.body);
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    },
  });
  assert.equal(withAttachmentBody.attachment.filename, 'spec.pdf');
});

test('resolveContactEndpoint normalizes Render root URL cleanly to /api/contact', () => {
  assert.deepEqual(
    resolveContactEndpoint({
      contactApiUrl: 'https://my-portfolio-hm6v.onrender.com/',
    }),
    {
      endpoint: 'https://my-portfolio-hm6v.onrender.com/api/contact',
      isFormspree: false,
    }
  );
  assert.deepEqual(
    resolveContactEndpoint({
      contactApiUrl: 'https://my-portfolio-hm6v.onrender.com/api/contact',
    }),
    {
      endpoint: 'https://my-portfolio-hm6v.onrender.com/api/contact',
      isFormspree: false,
    }
  );
});
