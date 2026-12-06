import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, Send } from 'lucide-react';
import SpotlightTiltCard from './SpotlightTiltCard';
import Magnetic from './Magnetic';
import { gsap } from '../utils/animations';
import { profile, socialLinks } from '../constants/data';

const Contact = () => {
  const sectionRef = useRef(null);
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    consent: true,
  });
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
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullName = `${formState.firstName} ${formState.lastName}`.trim();
    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;
    const formspreeUrl = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    setStatus({ type: 'sending', text: 'Transmitting message...' });

    try {
      if (web3Key) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            name: fullName,
            email: formState.email,
            message: formState.message,
            subject: `Portfolio Inquiry from ${fullName}`,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Web3Forms submission failed.');
        }
        setStatus({
          type: 'success',
          text: 'Message delivered. I will respond shortly.',
        });
        setFormState({
          firstName: '',
          lastName: '',
          email: '',
          message: '',
          consent: true,
        });
        return;
      }

      if (formspreeUrl) {
        const res = await fetch(formspreeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: fullName,
            email: formState.email,
            message: formState.message,
          }),
        });
        if (!res.ok) {
          throw new Error('Formspree submission failed.');
        }
        setStatus({
          type: 'success',
          text: 'Message delivered. I will respond shortly.',
        });
        setFormState({
          firstName: '',
          lastName: '',
          email: '',
          message: '',
          consent: true,
        });
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${fullName || 'Visitor'}`);
      const body = encodeURIComponent(
        `Name: ${fullName}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'success',
        text: `Opened your mail app addressed to ${profile.email}.`,
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Could not send right now. Please email directly below.',
      });
    }
  };

  const inputClasses =
    'w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/50 focus:bg-white/[0.05] focus:shadow-[0_0_24px_rgba(255,255,255,0.06)] transition-all duration-300';

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-14 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 bg-[#050505] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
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
            className="contact-reveal rounded-3xl bg-[#0c0c0e] border border-white/10 hover:border-white/25 p-5 sm:p-6 font-mono text-xs transition-colors"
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
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0c0c0e] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/35 hover:shadow-[0_0_20px_rgba(255,255,255,0.08)] transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {social.name}
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Right: Minimal Transmission Form with Interactive Focus States */}
        <SpotlightTiltCard
          enableTilt={false}
          className="contact-reveal lg:col-span-7 rounded-3xl bg-[#0c0c0e] border border-white/10 hover:border-white/20 transition-colors"
        >
          <form
            onSubmit={handleSubmit}
            className="relative z-[2] p-5 sm:p-10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="group">
                <label
                  htmlFor="firstName"
                  className="block font-mono text-[11px] tracking-wider text-zinc-400 group-focus-within:text-white uppercase mb-2 transition-colors"
                >
                  First Name
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  value={formState.firstName}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, firstName: e.target.value }))
                  }
                  placeholder="First Name"
                  className={inputClasses}
                />
              </div>

              <div className="group">
                <label
                  htmlFor="lastName"
                  className="block font-mono text-[11px] tracking-wider text-zinc-400 group-focus-within:text-white uppercase mb-2 transition-colors"
                >
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  value={formState.lastName}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, lastName: e.target.value }))
                  }
                  placeholder="Last Name"
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="group">
              <label
                htmlFor="email"
                className="block font-mono text-[11px] tracking-wider text-zinc-400 group-focus-within:text-white uppercase mb-2 transition-colors"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="you@company.com"
                className={inputClasses}
              />
            </div>

            <div className="group">
              <label
                htmlFor="message"
                className="block font-mono text-[11px] tracking-wider text-zinc-400 group-focus-within:text-white uppercase mb-2 transition-colors"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Tell me about your project or opportunity..."
                className={`${inputClasses} resize-none`}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <label className="inline-flex items-center gap-2.5 text-xs text-zinc-400 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={formState.consent}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, consent: e.target.checked }))
                  }
                  className="rounded border-white/20 bg-transparent accent-white"
                />
                <span>Send via configured form endpoint or email draft.</span>
              </label>

              <Magnetic strength={0.22} className="w-full sm:w-auto">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  disabled={status.type === 'sending'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs font-semibold tracking-wide hover:bg-zinc-200 disabled:opacity-60 transition-colors cursor-pointer shrink-0 shadow-[0_0_24px_rgba(255,255,255,0.14)]"
                >
                  <Send className="w-3.5 h-3.5" />
                  {status.type === 'sending' ? 'Sending...' : 'Send Message'}
                </motion.button>
              </Magnetic>
            </div>

            {status.type !== 'idle' && (
              <p
                className={`font-mono text-xs pt-2 ${
                  status.type === 'error' ? 'text-rose-400' : 'text-emerald-400'
                }`}
              >
                {status.text}
              </p>
            )}
          </form>
        </SpotlightTiltCard>
      </div>
    </section>
  );
};

export default Contact;
