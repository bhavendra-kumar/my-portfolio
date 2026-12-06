export const EMAIL_REGEX =
  /^[^\s@<>()[\]\\.,;:\s@"]+(\.[^\s@<>()[\]\\.,;:\s@"]+)*@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

export const LIMITS = {
  FIRST_NAME_MAX: 100,
  LAST_NAME_MAX: 100,
  EMAIL_MAX: 254,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 5000,
};

export const ATTACHMENT_LIMITS = {
  MAX_BYTES: 5 * 1024 * 1024, // 5 MB
  FILENAME_MAX: 120,
  ALLOWED_EXTENSIONS: [
    '.pdf',
    '.doc',
    '.docx',
    '.txt',
    '.png',
    '.jpg',
    '.jpeg',
    '.webp',
  ],
  ALLOWED_MIME_TYPES: new Set([
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'image/png',
    'image/jpeg',
    'image/webp',
  ]),
};

export const sanitizeSingleLine = (value) => {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\0/g, '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim();
};

export const sanitizeMessage = (value) => {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\0/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
};

export const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const sanitizeFilename = (rawName) => {
  if (typeof rawName !== 'string') return '';
  const baseName = rawName.split(/[\\/]/).pop() || '';
  const cleaned = baseName
    .replace(/\0/g, '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .replace(/[^a-zA-Z0-9._-]/g, '-');

  return cleaned.slice(0, ATTACHMENT_LIMITS.FILENAME_MAX);
};

export const validateAttachment = (rawAttachment) => {
  if (rawAttachment === undefined || rawAttachment === null) {
    return { ok: true, data: null };
  }

  if (typeof rawAttachment !== 'object' || Array.isArray(rawAttachment)) {
    return { ok: false, error: 'Invalid file attachment format.' };
  }

  const filename = sanitizeFilename(rawAttachment.filename);
  const dotIdx = filename.lastIndexOf('.');
  const ext = dotIdx >= 0 ? filename.slice(dotIdx).toLowerCase() : '';

  if (!filename || !ATTACHMENT_LIMITS.ALLOWED_EXTENSIONS.includes(ext)) {
    return {
      ok: false,
      error:
        'Unsupported file type. Allowed: PDF, DOC, DOCX, TXT, PNG, JPG, WEBP.',
    };
  }

  const mimeType =
    typeof rawAttachment.mimeType === 'string'
      ? rawAttachment.mimeType.trim().toLowerCase()
      : '';

  if (mimeType && !ATTACHMENT_LIMITS.ALLOWED_MIME_TYPES.has(mimeType)) {
    return {
      ok: false,
      error:
        'Unsupported file type. Allowed: PDF, DOC, DOCX, TXT, PNG, JPG, WEBP.',
    };
  }

  if (typeof rawAttachment.contentBase64 !== 'string') {
    return { ok: false, error: 'Invalid file attachment content.' };
  }

  const cleanBase64 = rawAttachment.contentBase64.replace(/\s+/g, '');
  if (!cleanBase64 || cleanBase64.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(cleanBase64)) {
    return { ok: false, error: 'Invalid file attachment encoding.' };
  }

  const decoded = Buffer.from(cleanBase64, 'base64');
  if (decoded.length === 0) {
    return { ok: false, error: 'Attached file cannot be empty.' };
  }
  if (decoded.length > ATTACHMENT_LIMITS.MAX_BYTES) {
    return { ok: false, error: 'Attached file must be 5 MB or smaller.' };
  }

  return {
    ok: true,
    data: {
      filename,
      contentBase64: cleanBase64,
      mimeType,
      sizeBytes: decoded.length,
    },
  };
};

export const validateContactPayload = (payload) => {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return {
      ok: false,
      isSpam: false,
      errors: { form: 'Invalid request payload.' },
      data: null,
    };
  }

  // Honeypot spam protection
  const honeypotRaw = payload.website ?? payload._gotcha ?? '';
  if (typeof honeypotRaw === 'string' && honeypotRaw.trim().length > 0) {
    return {
      ok: false,
      isSpam: true,
      errors: { form: 'Unable to process submission.' },
      data: null,
    };
  }

  const errors = {};

  // Reject explicit header-injection attempts in single-line fields before normalizing
  const hasHeaderControlChars = (val) =>
    typeof val === 'string' && /[\r\n\0]/.test(val);

  if (
    hasHeaderControlChars(payload.firstName) ||
    hasHeaderControlChars(payload.lastName) ||
    hasHeaderControlChars(payload.email)
  ) {
    return {
      ok: false,
      isSpam: true,
      errors: { form: 'Invalid characters in input fields.' },
      data: null,
    };
  }

  const firstName = sanitizeSingleLine(payload.firstName);
  const lastName = sanitizeSingleLine(payload.lastName);
  const email = sanitizeSingleLine(payload.email);
  const message = sanitizeMessage(payload.message);

  if (!firstName) {
    errors.firstName = 'Please enter your first name.';
  } else if (firstName.length > LIMITS.FIRST_NAME_MAX) {
    errors.firstName = `First name cannot exceed ${LIMITS.FIRST_NAME_MAX} characters.`;
  }

  if (lastName.length > LIMITS.LAST_NAME_MAX) {
    errors.lastName = `Last name cannot exceed ${LIMITS.LAST_NAME_MAX} characters.`;
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (email.length > LIMITS.EMAIL_MAX || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!message) {
    errors.message = 'Please enter a message.';
  } else if (message.length < LIMITS.MESSAGE_MIN) {
    errors.message = `Message must be at least ${LIMITS.MESSAGE_MIN} characters.`;
  } else if (message.length > LIMITS.MESSAGE_MAX) {
    errors.message = `Message cannot exceed ${LIMITS.MESSAGE_MAX} characters.`;
  }

  const attachmentCheck = validateAttachment(payload.attachment);
  if (!attachmentCheck.ok) {
    errors.attachment = attachmentCheck.error;
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      isSpam: false,
      errors,
      data: null,
    };
  }

  return {
    ok: true,
    isSpam: false,
    errors: {},
    data: {
      firstName,
      lastName,
      email,
      message,
      attachment: attachmentCheck.data,
    },
  };
};
