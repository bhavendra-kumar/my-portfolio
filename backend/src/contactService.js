import nodemailer from 'nodemailer';
import { escapeHtml } from './validation.js';

export class ContactConfigError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ContactConfigError';
    this.code = 'CONTACT_NOT_CONFIGURED';
  }
}

const formatAttachmentSize = (bytes) => {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export const buildContactEmail = ({
  firstName,
  lastName,
  email,
  message,
  attachment = null,
  submittedAt = new Date().toISOString(),
  recipientEmail,
  senderEmail,
}) => {
  const fullName = lastName ? `${firstName} ${lastName}` : firstName;
  const subject = `New Portfolio Contact — ${fullName}`;
  const attachmentLabel = attachment
    ? `${attachment.filename} (${formatAttachmentSize(attachment.sizeBytes)})`
    : '';

  const textLines = [
    'New Portfolio Contact Submission',
    '--------------------------------',
    `First Name: ${firstName}`,
    ...(lastName ? [`Last Name: ${lastName}`] : []),
    `Sender Email: ${email}`,
    `Submitted At: ${submittedAt}`,
    ...(attachmentLabel ? [`Attachment: ${attachmentLabel}`] : []),
    '',
    'Message:',
    message,
  ];

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 640px; margin: 0 auto; background: #0c0c0e; color: #f4f4f5; padding: 28px; border-radius: 16px; border: 1px solid #27272a;">
      <p style="font-family: monospace; font-size: 11px; letter-spacing: 0.18em; color: #a1a1aa; text-transform: uppercase; margin: 0 0 8px;">// Portfolio Contact</p>
      <h2 style="font-size: 20px; font-weight: 700; color: #ffffff; margin: 0 0 20px;">${escapeHtml(subject)}</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa; width: 130px; vertical-align: top;">First Name</td>
          <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(firstName)}</td>
        </tr>
        ${
          lastName
            ? `<tr>
          <td style="padding: 8px 0; color: #a1a1aa; vertical-align: top;">Last Name</td>
          <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(lastName)}</td>
        </tr>`
            : ''
        }
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa; vertical-align: top;">Sender Email</td>
          <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(email)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa; vertical-align: top;">Submitted At</td>
          <td style="padding: 8px 0; color: #d4d4d8; font-family: monospace; font-size: 12px;">${escapeHtml(submittedAt)}</td>
        </tr>
        ${
          attachmentLabel
            ? `<tr>
          <td style="padding: 8px 0; color: #a1a1aa; vertical-align: top;">Attachment</td>
          <td style="padding: 8px 0; color: #ffffff; font-family: monospace; font-size: 12px;">${escapeHtml(attachmentLabel)}</td>
        </tr>`
            : ''
        }
      </table>
      <div style="padding: 16px; border-radius: 12px; background: #050505; border: 1px solid #27272a;">
        <p style="font-family: monospace; font-size: 11px; letter-spacing: 0.14em; color: #a1a1aa; text-transform: uppercase; margin: 0 0 8px;">Message</p>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #e4e4e7;">${escapeHtml(message).replace(/\n/g, '<br />')}</p>
      </div>
    </div>
  `.trim();

  return {
    from: senderEmail,
    to: recipientEmail,
    replyTo: {
      name: fullName,
      address: email,
    },
    subject,
    text: textLines.join('\n'),
    html,
    attachment,
  };
};

export const createResendMailer = ({
  apiKey,
  recipientEmail,
  senderEmail = 'Portfolio Contact <onboarding@resend.dev>',
  fetchImpl = globalThis.fetch,
}) => {
  if (!apiKey || !recipientEmail || !senderEmail) {
    throw new ContactConfigError(
      'Resend mailer requires apiKey, recipientEmail, and senderEmail.'
    );
  }

  return {
    provider: 'resend',
    async sendContactEmail(fields) {
      const mail = buildContactEmail({
        ...fields,
        submittedAt: new Date().toISOString(),
        recipientEmail,
        senderEmail,
      });

      const payload = {
        from: mail.from,
        to: [mail.to],
        reply_to: mail.replyTo.address,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        ...(mail.attachment
          ? {
              attachments: [
                {
                  filename: mail.attachment.filename,
                  content: mail.attachment.contentBase64,
                },
              ],
            }
          : {}),
      };

      const response = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.id) {
        const err = new Error('Resend email delivery failed.');
        err.code = `RESEND_HTTP_${response.status}`;
        throw err;
      }

      return {
        messageId: result.id,
        accepted: [mail.to],
      };
    },
  };
};

export const createContactMailer = ({
  transporter,
  recipientEmail,
  senderEmail,
}) => {
  if (!transporter || !recipientEmail || !senderEmail) {
    throw new ContactConfigError(
      'Mailer requires transporter, recipientEmail, and senderEmail.'
    );
  }

  return {
    provider: 'smtp',
    async sendContactEmail(fields) {
      const built = buildContactEmail({
        ...fields,
        submittedAt: new Date().toISOString(),
        recipientEmail,
        senderEmail,
      });

      const mailOptions = {
        from: built.from,
        to: built.to,
        replyTo: built.replyTo,
        subject: built.subject,
        text: built.text,
        html: built.html,
        ...(built.attachment
          ? {
              attachments: [
                {
                  filename: built.attachment.filename,
                  content: Buffer.from(built.attachment.contentBase64, 'base64'),
                  ...(built.attachment.mimeType
                    ? { contentType: built.attachment.mimeType }
                    : {}),
                },
              ],
            }
          : {}),
      };

      const info = await transporter.sendMail(mailOptions);
      return {
        messageId: info?.messageId || null,
        accepted: info?.accepted || [],
      };
    },
  };
};

export const createEnvMailer = (env = process.env) => {
  // Option 1: Native Resend HTTPS REST API
  const resendApiKey = env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const recipientEmail = (env.CONTACT_TO_EMAIL || '').trim();
    const senderEmail = (
      env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>'
    ).trim();

    if (!recipientEmail) {
      throw new ContactConfigError(
        'CONTACT_TO_EMAIL is required when using Resend.'
      );
    }

    return createResendMailer({
      apiKey: resendApiKey,
      recipientEmail,
      senderEmail,
    });
  }

  // Option 2: Nodemailer SMTP transport
  const host = env.SMTP_HOST?.trim();
  const user = env.SMTP_USER?.trim();
  const pass = env.SMTP_PASS?.trim();
  const recipientEmail = (env.CONTACT_TO_EMAIL || user || '').trim();
  const senderEmail = (env.CONTACT_FROM_EMAIL || user || '').trim();

  if (!host || !user || !pass || !recipientEmail || !senderEmail) {
    throw new ContactConfigError(
      'Contact email service environment variables are not configured.'
    );
  }

  const port = Number(env.SMTP_PORT || 465);
  const secure =
    env.SMTP_SECURE !== undefined ? env.SMTP_SECURE === 'true' : port === 465;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  return createContactMailer({ transporter, recipientEmail, senderEmail });
};
