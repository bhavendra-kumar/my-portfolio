import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Loader2,
  Mail,
  Paperclip,
  Send,
  Upload,
  X,
} from 'lucide-react';
import SpotlightTiltCard from './SpotlightTiltCard';
import Magnetic from './Magnetic';
import { gsap } from '../utils/animations';
import { profile, socialLinks } from '../constants/data';
import {
  ATTACHMENT_LIMITS,
  CONTACT_LIMITS,
  formatFileSize,
  readFileAsBase64,
  submitContactRequest,
  validateContactAttachment,
  validateContactField,
  validateContactForm,
} from '../utils/contactValidation';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  message: '',
  website: '',
  consent: true,
};

const Contact = () => {
  const sectionRef = useRef(null);
  const fieldRefs = useRef({});
  const fileInputRef = useRef(null);
  const submittingRef = useRef(false);

  const [formState, setFormState] = useState(INITIAL_FORM);
  const [attachedFile, setAttachedFile] = useState(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleFieldChange = (name, value) => {
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', text: '' });
    }

    if (touched[name] || fieldErrors[name]) {
      const nextErr = validateContactField(name, value);
      setFieldErrors((prev) => {
        if (!nextErr) {
          const { [name]: _removed, ...rest } = prev;
          return rest;
        }
        return { ...prev, [name]: nextErr };
      });
    }
  };

  const handleFieldBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateContactField(name, formState[name]);
    setFieldErrors((prev) => {
      if (!err) {
        const { [name]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [name]: err };
    });
  };

  const handleSelectFile = (file) => {
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', text: '' });
    }

    if (!file) return;

    const err = validateContactAttachment(file);
    if (err) {
      setAttachedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setFieldErrors((prev) => ({ ...prev, attachment: err }));
      return;
    }

    setAttachedFile(file);
    setFieldErrors((prev) => {
      const { attachment: _removed, ...rest } = prev;
      return rest;
    });
  };

  const handleRemoveFile = () => {
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setFieldErrors((prev) => {
      const { attachment: _removed, ...rest } = prev;
      return rest;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const validation = validateContactForm(formState);
    const attachmentError = attachedFile
      ? validateContactAttachment(attachedFile)
      : '';

    if (!validation.isValid || attachmentError) {
      const mergedErrors = {
        ...validation.errors,
        ...(attachmentError ? { attachment: attachmentError } : {}),
      };
      setFieldErrors(mergedErrors);
      setTouched({
        firstName: true,
        lastName: true,
        email: true,
        message: true,
      });
      setStatus({ type: 'idle', text: '' });

      const firstInvalidKey = [
        'firstName',
        'lastName',
        'email',
        'message',
        'attachment',
      ].find((key) => mergedErrors[key]);
      if (firstInvalidKey) {
        fieldRefs.current[firstInvalidKey]?.focus();
      }
      return;
    }

    submittingRef.current = true;
    setFieldErrors({});
    setStatus({ type: 'sending', text: '' });

    try {
      const useFormspree = Boolean(import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim());
      const attachmentPayload =
        attachedFile && !useFormspree ? await readFileAsBase64(attachedFile) : null;

      const result = await submitContactRequest({
        data: validation.data,
        attachment: attachmentPayload,
        attachmentFile: attachedFile,
        formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT,
        contactApiUrl: import.meta.env.VITE_CONTACT_API_URL,
      });

      if (result.ok) {
        setStatus({ type: 'success', text: result.message });
        setFormState(INITIAL_FORM);
        setAttachedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        setFieldErrors({});
        setTouched({});
      } else {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setStatus({ type: 'error', text: result.message });
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to read the attached file. Please try selecting it again.',
      });
    } finally {
      submittingRef.current = false;
    }
  };

  const getInputClassName = (hasError) =>
    `w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:bg-white/[0.05] transition-all duration-300 ${
      hasError
        ? 'border-rose-400/70 focus:border-rose-400 focus:shadow-[0_0_20px_rgba(251,113,133,0.12)]'
        : 'border-white/10 focus:border-white/50 focus:shadow-[0_0_24px_rgba(255,255,255,0.06)]'
    }`;

  const trimmedMessageLen = formState.message.trim().length;
  const isSending = status.type === 'sending';
  const overMax = trimmedMessageLen > CONTACT_LIMITS.MESSAGE_MAX;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden py-14 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 bg-transparent border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="section-aura pointer-events-none absolute -bottom-16 right-[-6%] w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative z-[2] max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Closing Statement, Terminal Card, Magnetic Contact CTAs & Animated Socials */}
        <div className="lg:col-span-5 space-y-8">
          <div className="contact-reveal space-y-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-zinc-300 uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              // THANKS FOR VISITING
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.08] tracking-tight">
              {profile.closingTitle}.
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {profile.closingMessage}
            </p>
            <p className="font-mono text-xs text-zinc-500">
              {profile.closingTagline}
            </p>
          </div>

          <SpotlightTiltCard
            enableTilt={false}
            className="contact-reveal rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/25 p-5 sm:p-6 font-mono text-xs transition-colors"
          >
            <div className="relative z-[2] space-y-2.5">
              <p className="text-zinc-500 mb-3">// bhavendra.profile</p>
              <p className="text-zinc-300">
                <span className="text-zinc-500">NAME:</span> &quot;{profile.legalName}&quot;
              </p>
              <p className="text-zinc-300 break-all sm:break-normal">
                <span className="text-zinc-500">EMAIL:</span> &quot;{profile.email}&quot;
              </p>
              <p className="text-zinc-300">
                <span className="text-zinc-500">BASE:</span> &quot;{profile.location}&quot;
              </p>
              <p className="text-zinc-300">
                <span className="text-zinc-500">STATUS:</span>{' '}
                <span className="text-emerald-400">&quot;{profile.status}&quot;</span>
              </p>

              <div className="pt-4 mt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-2.5">
                <Magnetic strength={0.22}>
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email Me
                  </motion.a>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 text-zinc-200 hover:bg-white/15 hover:border-white/25 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copied ? 'Copied' : 'Copy Email'}
                  </motion.button>
                </Magnetic>
              </div>
            </div>
          </SpotlightTiltCard>

          <div className="contact-reveal flex flex-wrap gap-2.5">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  whileHover={{ y: -3, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={social.url}
                  target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/35 hover:shadow-[0_0_20px_rgba(255,255,255,0.08)] transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {social.name}
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Right: Minimal Transmission Form with Real Validation, Optional File Attachment & Delivery */}
        <SpotlightTiltCard
          enableTilt={false}
          className="contact-reveal lg:col-span-7 rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors"
        >
          <form
            noValidate
            onSubmit={handleSubmit}
            className="relative z-[2] p-5 sm:p-10 space-y-5"
          >
            {/* Hidden spam honeypot field */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website">Company Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formState.website}
                onChange={(e) => handleFieldChange('website', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="group">
                <label
                  htmlFor="firstName"
                  className="block font-mono text-[11px] tracking-wider text-zinc-400 group-focus-within:text-white uppercase mb-2 transition-colors"
                >
                  First Name <span className="text-zinc-500">*</span>
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.firstName = el;
                  }}
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  required
                  aria-invalid={Boolean(fieldErrors.firstName)}
                  aria-describedby={
                    fieldErrors.firstName ? 'firstName-error' : undefined
                  }
                  value={formState.firstName}
                  onChange={(e) => handleFieldChange('firstName', e.target.value)}
                  onBlur={() => handleFieldBlur('firstName')}
                  placeholder="First Name"
                  className={getInputClassName(Boolean(fieldErrors.firstName))}
                />
                {fieldErrors.firstName && (
                  <p
                    id="firstName-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{fieldErrors.firstName}</span>
                  </p>
                )}
              </div>

              <div className="group">
                <label
                  htmlFor="lastName"
                  className="block font-mono text-[11px] tracking-wider text-zinc-400 group-focus-within:text-white uppercase mb-2 transition-colors"
                >
                  Last Name
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.lastName = el;
                  }}
                  id="lastName"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  aria-invalid={Boolean(fieldErrors.lastName)}
                  aria-describedby={
                    fieldErrors.lastName ? 'lastName-error' : undefined
                  }
                  value={formState.lastName}
                  onChange={(e) => handleFieldChange('lastName', e.target.value)}
                  onBlur={() => handleFieldBlur('lastName')}
                  placeholder="Last Name"
                  className={getInputClassName(Boolean(fieldErrors.lastName))}
                />
                {fieldErrors.lastName && (
                  <p
                    id="lastName-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{fieldErrors.lastName}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="group">
              <label
                htmlFor="email"
                className="block font-mono text-[11px] tracking-wider text-zinc-400 group-focus-within:text-white uppercase mb-2 transition-colors"
              >
                Email Address <span className="text-zinc-500">*</span>
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.email = el;
                }}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                value={formState.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                onBlur={() => handleFieldBlur('email')}
                placeholder="you@company.com"
                className={getInputClassName(Boolean(fieldErrors.email))}
              />
              {fieldErrors.email && (
                <p
                  id="email-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{fieldErrors.email}</span>
                </p>
              )}
            </div>

            <div className="group">
              <div className="flex items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="message"
                  className="block font-mono text-[11px] tracking-wider text-zinc-400 group-focus-within:text-white uppercase transition-colors"
                >
                  Message <span className="text-zinc-500">*</span>
                </label>
                <span
                  id="message-counter"
                  className={`font-mono text-[10px] tracking-wider transition-colors ${
                    overMax ? 'text-rose-400' : 'text-zinc-500'
                  }`}
                >
                  {trimmedMessageLen} / {CONTACT_LIMITS.MESSAGE_MAX}
                </span>
              </div>
              <textarea
                ref={(el) => {
                  fieldRefs.current.message = el;
                }}
                id="message"
                name="message"
                required
                rows={5}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={
                  fieldErrors.message
                    ? 'message-error message-counter'
                    : 'message-counter'
                }
                value={formState.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                onBlur={() => handleFieldBlur('message')}
                placeholder="Tell me about your project or opportunity..."
                className={`${getInputClassName(Boolean(fieldErrors.message))} resize-none`}
              />
              {fieldErrors.message && (
                <p
                  id="message-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{fieldErrors.message}</span>
                </p>
              )}
            </div>

            {/* Optional Relevant File Attachment */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="attachment"
                  className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase"
                >
                  Attach Relevant File{' '}
                  <span className="text-zinc-600">(Optional)</span>
                </label>
                <span className="font-mono text-[10px] tracking-wider text-zinc-500">
                  PDF, DOC, DOCX, TXT, PNG, JPG &middot; MAX 5MB
                </span>
              </div>

              <input
                ref={(el) => {
                  fileInputRef.current = el;
                  fieldRefs.current.attachment = el;
                }}
                id="attachment"
                name="attachment"
                type="file"
                accept={ATTACHMENT_LIMITS.ACCEPT_ATTR}
                aria-invalid={Boolean(fieldErrors.attachment)}
                aria-describedby={
                  fieldErrors.attachment ? 'attachment-error' : undefined
                }
                onChange={(e) => handleSelectFile(e.target.files?.[0] || null)}
                className="sr-only"
              />

              {attachedFile ? (
                <div
                  className={`rounded-xl bg-white/[0.04] border px-4 py-3 flex items-center justify-between gap-3 ${
                    fieldErrors.attachment
                      ? 'border-rose-400/70'
                      : 'border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Paperclip className="w-4 h-4 text-zinc-300 shrink-0" />
                    <span className="text-sm text-white truncate">
                      {attachedFile.name}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400 shrink-0">
                      ({formatFileSize(attachedFile.size)})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    aria-label="Remove attached file"
                    className="p-1.5 rounded-lg bg-white/[0.06] hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="attachment"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(true);
                  }}
                  onDragLeave={() => setIsDraggingFile(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(false);
                    const dropped = e.dataTransfer.files?.[0] || null;
                    handleSelectFile(dropped);
                  }}
                  className={`rounded-xl border border-dashed px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer transition-all duration-200 ${
                    isDraggingFile
                      ? 'bg-white/[0.07] border-white/50 text-white'
                      : fieldErrors.attachment
                        ? 'bg-white/[0.02] border-rose-400/70 text-zinc-300 hover:border-rose-400'
                        : 'bg-white/[0.02] border-white/15 text-zinc-400 hover:border-white/35 hover:text-zinc-200 hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 text-xs sm:text-sm min-w-0">
                    <Upload className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span className="truncate">
                      Click to attach or drag &amp; drop a file
                    </span>
                  </span>
                  <span className="font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 shrink-0">
                    Browse
                  </span>
                </label>
              )}

              {fieldErrors.attachment && (
                <p
                  id="attachment-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{fieldErrors.attachment}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <label className="inline-flex items-center gap-2.5 text-xs text-zinc-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formState.consent}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, consent: e.target.checked }))
                  }
                  className="rounded border-white/20 bg-transparent accent-white"
                />
                <span>I agree to share these details to receive a reply.</span>
              </label>

              <Magnetic strength={0.22} className="w-full sm:w-auto">
                <motion.button
                  type="submit"
                  whileHover={isSending ? undefined : { scale: 1.03 }}
                  whileTap={isSending ? undefined : { scale: 0.96 }}
                  disabled={isSending}
                  aria-busy={isSending}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs font-semibold tracking-wide hover:bg-zinc-200 disabled:opacity-65 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0 shadow-[0_0_24px_rgba(255,255,255,0.14)]"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </Magnetic>
            </div>

            <div aria-live="polite" className="min-h-[1.25rem]">
              {status.type === 'success' && (
                <p className="font-mono text-xs text-emerald-400 flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{status.text}</span>
                </p>
              )}
              {status.type === 'error' && (
                <p
                  role="alert"
                  className="font-mono text-xs text-rose-400 flex items-center gap-2"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{status.text}</span>
                </p>
              )}
            </div>
          </form>
        </SpotlightTiltCard>
      </div>
    </section>
  );
};

export default Contact;
