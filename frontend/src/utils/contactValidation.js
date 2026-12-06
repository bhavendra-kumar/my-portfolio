export const EMAIL_REGEX =
  /^[^\s@<>()[\]\\.,;:\s@"]+(\.[^\s@<>()[\]\\.,;:\s@"]+)*@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

export const CONTACT_LIMITS = {
  FIRST_NAME_MAX: 100,
  LAST_NAME_MAX: 100,
  EMAIL_MAX: 254,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 5000,
};

export const ATTACHMENT_LIMITS = {
  MAX_BYTES: 5 * 1024 * 1024, // 5 MB
  ACCEPT_ATTR: '.pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.webp',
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

export const SUCCESS_MESSAGE =
  "Your message has been sent successfully. I'll get back to you soon.";

export const GENERIC_FAILURE_MESSAGE =
  'Unable to send your message right now. Please try again later.';

export const formatFileSize = (bytes) => {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export const validateContactAttachment = (file) => {
  if (!file) return '';

  const name = String(file.name ?? '').trim();
  const dotIdx = name.lastIndexOf('.');
  const ext = dotIdx >= 0 ? name.slice(dotIdx).toLowerCase() : '';

  if (!ext || !ATTACHMENT_LIMITS.ALLOWED_EXTENSIONS.includes(ext)) {
    return 'Unsupported file type. Allowed: PDF, DOC, DOCX, TXT, PNG, JPG, WEBP.';
  }

  const mimeType = String(file.type ?? '').trim().toLowerCase();
  if (mimeType && !ATTACHMENT_LIMITS.ALLOWED_MIME_TYPES.has(mimeType)) {
    return 'Unsupported file type. Allowed: PDF, DOC, DOCX, TXT, PNG, JPG, WEBP.';
  }

  if (typeof file.size === 'number') {
    if (file.size <= 0) return 'Attached file cannot be empty.';
    if (file.size > ATTACHMENT_LIMITS.MAX_BYTES) {
      return 'Attached file must be 5 MB or smaller.';
    }
  }

  return '';
};

export const readFileAsBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      const contentBase64 = commaIdx >= 0 ? result.slice(commaIdx + 1) : result;
      if (!contentBase64) {
        reject(new Error('Could not read attached file.'));
        return;
      }
      resolve({
        filename: file.name,
        mimeType: file.type || '',
        sizeBytes: file.size,
        contentBase64,
      });
    };
    reader.onerror = () => reject(new Error('Could not read attached file.'));
    reader.readAsDataURL(file);
  });

export const normalizeContactFields = (values = {}) => ({
  firstName: String(values.firstName ?? '').trim(),
  lastName: String(values.lastName ?? '').trim(),
  email: String(values.email ?? '').trim(),
  message: String(values.message ?? '').trim(),
  website: String(values.website ?? '').trim(),
});

export const validateContactField = (name, rawValue) => {
  const value = String(rawValue ?? '').trim();

  if (name === 'firstName') {
    if (!value) return 'Please enter your first name.';
    if (value.length > CONTACT_LIMITS.FIRST_NAME_MAX) {
      return `First name cannot exceed ${CONTACT_LIMITS.FIRST_NAME_MAX} characters.`;
    }
    return '';
  }

  if (name === 'lastName') {
    if (value.length > CONTACT_LIMITS.LAST_NAME_MAX) {
      return `Last name cannot exceed ${CONTACT_LIMITS.LAST_NAME_MAX} characters.`;
    }
    return '';
  }

  if (name === 'email') {
    if (!value) return 'Please enter your email address.';
    if (
      value.length > CONTACT_LIMITS.EMAIL_MAX ||
      /[\r\n]/.test(value) ||
      !EMAIL_REGEX.test(value)
    ) {
      return 'Please enter a valid email address.';
    }
    return '';
  }

  if (name === 'message') {
    if (!value) return 'Please enter a message.';
    if (value.length < CONTACT_LIMITS.MESSAGE_MIN) {
      return `Message must be at least ${CONTACT_LIMITS.MESSAGE_MIN} characters.`;
    }
    if (value.length > CONTACT_LIMITS.MESSAGE_MAX) {
      return `Message cannot exceed ${CONTACT_LIMITS.MESSAGE_MAX} characters.`;
    }
    return '';
  }

  return '';
};

export const validateContactForm = (values) => {
  const normalized = normalizeContactFields(values);
  const errors = {};

  ['firstName', 'lastName', 'email', 'message'].forEach((field) => {
    const err = validateContactField(field, normalized[field]);
    if (err) errors[field] = err;
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: normalized,
  };
};

export const resolveContactEndpoint = ({
  formspreeEndpoint = '',
  contactApiUrl = '',
} = {}) => {
  const formspree = String(formspreeEndpoint ?? '').trim();
  if (formspree) return { endpoint: formspree, isFormspree: true };

  const customApi = String(contactApiUrl ?? '').trim().replace(/\/+$/, '');
  if (!customApi) return { endpoint: '/api/contact', isFormspree: false };

  if (customApi.endsWith('/api/contact') || customApi.endsWith('/contact')) {
    return { endpoint: customApi, isFormspree: false };
  }

  return { endpoint: `${customApi}/api/contact`, isFormspree: false };
};

export const submitContactRequest = async ({
  data,
  attachment = null,
  attachmentFile = null,
  formspreeEndpoint = '',
  contactApiUrl = '',
  fetchImpl = globalThis.fetch,
  timeoutMs = 45000,
}) => {
  const { endpoint, isFormspree: useFormspree } = resolveContactEndpoint({
    formspreeEndpoint,
    contactApiUrl,
  });

  const fullName = data.lastName
    ? `${data.firstName} ${data.lastName}`
    : data.firstName;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    let requestInit;

    if (useFormspree && attachmentFile) {
      const formData = new FormData();
      formData.append('firstName', data.firstName);
      if (data.lastName) formData.append('lastName', data.lastName);
      formData.append('email', data.email);
      formData.append('message', data.message);
      formData.append('_replyto', data.email);
      formData.append('_subject', `New Portfolio Contact — ${fullName}`);
      formData.append('_gotcha', data.website);
      formData.append('submittedAt', new Date().toISOString());
      formData.append('attachment', attachmentFile);

      requestInit = {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
        signal: controller.signal,
      };
    } else {
      const bodyPayload = useFormspree
        ? {
            firstName: data.firstName,
            ...(data.lastName ? { lastName: data.lastName } : {}),
            email: data.email,
            message: data.message,
            _replyto: data.email,
            _subject: `New Portfolio Contact — ${fullName}`,
            _gotcha: data.website,
            submittedAt: new Date().toISOString(),
          }
        : {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            message: data.message,
            website: data.website,
            ...(attachment ? { attachment } : {}),
          };

      requestInit = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(bodyPayload),
        signal: controller.signal,
      };
    }

    const response = await fetchImpl(endpoint, requestInit);

    const contentType = response.headers.get('content-type') || '';
    const json = contentType.includes('application/json')
      ? await response.json().catch(() => null)
      : null;

    if (!response.ok || json?.ok === false) {
      if (response.status === 400 && json?.errors) {
        return {
          ok: false,
          fieldErrors: json.errors,
          message: json.message || 'Please review the highlighted fields.',
        };
      }

      if (response.status === 413) {
        return {
          ok: false,
          fieldErrors: {
            attachment: 'Attached file exceeds the 5 MB limit.',
          },
          message: 'Unable to send your message right now. Please try again later.',
        };
      }

      if (response.status === 429) {
        return {
          ok: false,
          fieldErrors: null,
          message:
            json?.message ||
            'Too many requests. Please wait a few minutes and try again.',
        };
      }

      return {
        ok: false,
        fieldErrors: null,
        message: GENERIC_FAILURE_MESSAGE,
      };
    }

    if (!json || json.ok !== true) {
      return {
        ok: false,
        fieldErrors: null,
        message: GENERIC_FAILURE_MESSAGE,
      };
    }

    return {
      ok: true,
      fieldErrors: null,
      message: SUCCESS_MESSAGE,
    };
  } catch {
    return {
      ok: false,
      fieldErrors: null,
      message: GENERIC_FAILURE_MESSAGE,
    };
  } finally {
    clearTimeout(timeoutId);
  }
};
