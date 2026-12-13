import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { GitHubBrandIcon, LeetCodeIcon, LinkedInBrandIcon } from './TechIcons';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const { contact, socials } = PORTFOLIO_DATA;

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

  const isEmailJsConfigured = Boolean(
    emailJsServiceId && emailJsTemplateId && emailJsPublicKey
  );
  const isFormServiceConfigured = Boolean(formspreeEndpoint || isEmailJsConfigured);

  const mailtoHref = useMemo(() => {
    const subjectText = form.subject.trim() || 'Portfolio Inquiry';
    const bodyLines = [
      form.fullName.trim() ? `From: ${form.fullName.trim()}` : '',
      form.email.trim() ? `Reply-To: ${form.email.trim()}` : '',
      '',
      form.message.trim(),
    ]
      .filter((line, i, arr) => line !== '' || (i > 0 && arr[i - 1] !== ''))
      .join('\n');

    return `mailto:${socials.email.address}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyLines)}`;
  }, [form, socials.email.address]);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please enter a message.';
    } else if (form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!isFormServiceConfigured) {
      setStatus({
        type: 'fallback',
        message:
          'Direct web form delivery is not configured yet (no Formspree or EmailJS credentials in environment variables). Please use the Email Client button below to send your message directly.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending your message...' });

    try {
      if (formspreeEndpoint) {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.fullName.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error('Submission failed');
        }
      } else if (isEmailJsConfigured) {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailJsServiceId,
            template_id: emailJsTemplateId,
            user_id: emailJsPublicKey,
            template_params: {
              from_name: form.fullName.trim(),
              from_email: form.email.trim(),
              subject: form.subject.trim(),
              message: form.message.trim(),
            },
          }),
        });

        if (!res.ok) {
          throw new Error('EmailJS delivery failed');
        }
      }

      setStatus({
        type: 'success',
        message:
          'Message sent successfully! Thank you for reaching out — I will get back to you soon.',
      });
      setForm(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send via the form service right now. You can use the direct email option below instead.',
      });
    }
  };

  const contactItems = [
    {
      label: 'Email',
      value: socials.email.address,
      href: socials.email.mailto,
      icon: Mail,
      isExternal: false,
    },
    {
      label: 'GitHub',
      value: `github.com/${socials.github.username}`,
      href: socials.github.url,
      icon: GitHubBrandIcon,
      isExternal: true,
    },
    {
      label: 'LinkedIn',
      value: `linkedin.com/in/${socials.linkedin.username}`,
      href: socials.linkedin.url,
      icon: LinkedInBrandIcon,
      isExternal: true,
    },
    {
      label: 'LeetCode',
      value: `leetcode.com/u/${socials.leetcode.username}`,
      href: socials.leetcode.url,
      icon: LeetCodeIcon,
      isExternal: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={contact.eyebrow}
          headingLead={contact.headingLead}
          headingAccent={contact.headingAccent}
          subtitle={contact.description}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="glass-card flex items-center justify-between gap-3 rounded-2xl p-4 transition-all duration-200 hover:border-[#39F27A]/40"
                >
                  <a
                    href={item.href}
                    target={item.isExternal ? '_blank' : undefined}
                    rel={item.isExternal ? 'noopener noreferrer' : undefined}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: 'rgba(57, 242, 122, 0.12)',
                        color: 'var(--accent-neon)',
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p
                        className="text-xs font-medium uppercase"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-semibold hover:text-[#39F27A]">
                        {item.value}
                      </p>
                    </div>
                  </a>

                  {item.label === 'Email' && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email address"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors hover:border-[#39F27A] cursor-pointer"
                      style={{
                        borderColor: 'var(--border-card)',
                        backgroundColor: 'var(--bg-card)',
                        color: copied ? 'var(--accent-neon)' : 'var(--text-secondary)',
                      }}
                    >
                      {copied ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card-accent rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-xs font-semibold tracking-wide uppercase"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[#39F27A]"
                    style={{
                      borderColor: errors.fullName
                        ? '#f87171'
                        : 'var(--border-card)',
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-main)',
                    }}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-semibold tracking-wide uppercase"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[#39F27A]"
                    style={{
                      borderColor: errors.email
                        ? '#f87171'
                        : 'var(--border-card)',
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-main)',
                    }}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-xs font-semibold tracking-wide uppercase"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity, collaboration, or question"
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[#39F27A]"
                  style={{
                    borderColor: errors.subject
                      ? '#f87171'
                      : 'var(--border-card)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-main)',
                  }}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-semibold tracking-wide uppercase"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, role, or idea..."
                  className="w-full resize-y rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[#39F27A]"
                  style={{
                    borderColor: errors.message
                      ? '#f87171'
                      : 'var(--border-card)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-main)',
                  }}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              {/* Status Feedback */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border p-4 text-xs leading-relaxed"
                  style={{
                    borderColor:
                      status.type === 'success'
                        ? 'var(--accent-neon)'
                        : status.type === 'error'
                        ? 'rgba(248, 113, 113, 0.5)'
                        : 'var(--border-subtle)',
                    backgroundColor:
                      status.type === 'success'
                        ? 'rgba(57, 242, 122, 0.1)'
                        : status.type === 'error'
                        ? 'rgba(248, 113, 113, 0.1)'
                        : 'rgba(184, 240, 0, 0.08)',
                    color: 'var(--text-main)',
                  }}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-neon)' }}
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{
                        color:
                          status.type === 'error' ? '#f87171' : 'var(--accent-lime)',
                      }}
                    />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent-neon)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-medium transition-all duration-200 hover:border-[#39F27A]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-main)',
                  }}
                >
                  <Mail className="h-4 w-4" style={{ color: 'var(--accent-neon)' }} />
                  <span>Open in Email Client</span>
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
