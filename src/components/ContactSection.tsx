import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { buildWhatsAppUrl, siteConfig } from '@/config/siteConfig';
import { ROUTES } from '@/lib/navigation';
import { cn } from '@/lib/utils';

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  projectDetails: string;
  consentAccepted: boolean;
  websiteTrap: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; message: string }
  | { type: 'unconfigured'; whatsappUrl: string; mailtoUrl: string }
  | { type: 'error'; message: string };

const INITIAL_FORM: FormState = {
  fullName: '',
  businessName: '',
  email: '',
  whatsapp: '',
  projectDetails: '',
  consentAccepted: false,
  websiteTrap: '',
};

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.31h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.88 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.91 1.23 3.11.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

interface ContactSectionProps {
  standalone?: boolean;
}

export function ContactSection({ standalone = false }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });
  const formLoadedAt = useRef<number>(0);

  useEffect(() => {
    formLoadedAt.current = Date.now();
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.businessName.trim() || form.businessName.trim().length < 2) {
      next.businessName = 'Please enter your business name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digitsOnly = form.whatsapp.replace(/[^\d]/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      next.whatsapp = 'Please enter a valid WhatsApp number (with country code).';
    }
    if (!form.projectDetails.trim() || form.projectDetails.trim().length < 10) {
      next.projectDetails =
        'Please share a few details about your project (at least 10 characters).';
    }
    if (!form.consentAccepted) {
      next.consentAccepted = 'Please confirm that you agree before submitting.';
    }

    return next;
  };

  const handleChange = (field: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle' });
    }
  };

  const buildPrefilledMessage = () => {
    return [
      `Hi Hawkeye Web Solutions! I'd like to discuss a project.`,
      `Name: ${form.fullName.trim()}`,
      `Business: ${form.businessName.trim()}`,
      `Email: ${form.email.trim()}`,
      `WhatsApp: ${form.whatsapp.trim()}`,
      `Project Details: ${form.projectDetails.trim()}`,
    ].join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (form.websiteTrap.trim() !== '') {
      return;
    }
    if (Date.now() - formLoadedAt.current < 1500) {
      setStatus({
        type: 'error',
        message: 'Please take a moment to complete the form before submitting.',
      });
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields below.',
      });
      return;
    }

    const endpoint = siteConfig.contact.formEndpoint.trim();

    if (!endpoint) {
      const summary = buildPrefilledMessage();
      const whatsappUrl = buildWhatsAppUrl(summary);
      const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
        `Project Enquiry — ${form.businessName.trim()}`
      )}&body=${encodeURIComponent(summary)}`;

      setStatus({
        type: 'unconfigured',
        whatsappUrl,
        mailtoUrl,
      });
      return;
    }

    try {
      setStatus({ type: 'submitting' });
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          businessName: form.businessName.trim(),
          email: form.email.trim(),
          whatsapp: form.whatsapp.trim(),
          projectDetails: form.projectDetails.trim(),
          consentAccepted: form.consentAccepted,
        }),
      });

      if (!res.ok) {
        throw new Error(`Submission failed with status ${res.status}`);
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message:
          'Thank you! Your enquiry has been received. We will review your project details and get back to you soon.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not submit the form right now. Please reach out directly via WhatsApp or email.',
      });
    }
  };

  const defaultWhatsAppHref = buildWhatsAppUrl();

  const inputBaseClass =
    'mt-1.5 w-full rounded-xl border border-white/12 bg-[#050b1d]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:bg-[#08122b] focus:outline-none';

  return (
    <section
      id="contact"
      className={cn(
        'relative overflow-hidden',
        standalone
          ? 'bg-transparent pt-36 pb-16 sm:pt-42 sm:pb-20 lg:pt-44'
          : 'bg-[#070915]/45 py-16 sm:py-20'
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 50% 55% at 18% 65%, rgba(16, 185, 129, 0.08), transparent 70%), radial-gradient(ellipse 55% 55% at 82% 40%, rgba(56, 189, 248, 0.12), transparent 72%)',
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* LEFT COLUMN — EDITORIAL HEADING + PROMINENT WHATSAPP */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <div>
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
              <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
              Contact Us
            </div>

            <h1 className="font-display mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {siteConfig.contactSection.heading}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {siteConfig.contactSection.subheadline}
            </p>

            {/* Prominent WhatsApp CTA */}
            <div className="mt-8 rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 to-[#061124] p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                    Direct Conversation
                  </p>
                  <p className="font-display text-lg font-bold text-white">
                    Chat on WhatsApp
                  </p>
                </div>
              </div>

              <a
                href={defaultWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_14px_34px_-10px_rgba(16,185,129,0.65)] transition-[transform,background-color] duration-200 hover:bg-emerald-400 active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Whatsapp Us
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — SPOTLIGHT CONTACT FORM */}
        <div className="lg:col-span-7">
          <SpotlightCard
            spotlightColor="#38bdf8"
            intensity={0.12}
            borderGlow={0.65}
            spotlightSize={360}
            className="rounded-3xl border border-white/12 p-6 backdrop-blur-xl sm:p-8 lg:p-10"
            style={
              {
                '--spotlight-card-surface': 'rgba(10, 14, 28, 0.64)',
                '--spotlight-card-border': 'rgba(255, 255, 255, 0.1)',
              } as React.CSSProperties
            }
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot anti-spam trap */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="websiteTrap">Leave this field empty</label>
                <input
                  id="websiteTrap"
                  name="websiteTrap"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.websiteTrap}
                  onChange={(e) => handleChange('websiteTrap', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Full Name <span className="text-cyan-300">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    className={cn(
                      inputBaseClass,
                      errors.fullName && 'border-rose-400/70'
                    )}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-300">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="businessName"
                    className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Business Name <span className="text-cyan-300">*</span>
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    required
                    placeholder="Your company or brand"
                    value={form.businessName}
                    onChange={(e) =>
                      handleChange('businessName', e.target.value)
                    }
                    aria-invalid={Boolean(errors.businessName)}
                    className={cn(
                      inputBaseClass,
                      errors.businessName && 'border-rose-400/70'
                    )}
                  />
                  {errors.businessName && (
                    <p className="mt-1.5 text-xs text-rose-300">
                      {errors.businessName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Email Address <span className="text-cyan-300">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className={cn(
                      inputBaseClass,
                      errors.email && 'border-rose-400/70'
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="whatsapp"
                    className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    WhatsApp Number <span className="text-cyan-300">*</span>
                  </label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.whatsapp}
                    onChange={(e) => handleChange('whatsapp', e.target.value)}
                    aria-invalid={Boolean(errors.whatsapp)}
                    className={cn(
                      inputBaseClass,
                      errors.whatsapp && 'border-rose-400/70'
                    )}
                  />
                  {errors.whatsapp && (
                    <p className="mt-1.5 text-xs text-rose-300">
                      {errors.whatsapp}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="projectDetails"
                  className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                >
                  Tell Us About Your Project{' '}
                  <span className="text-cyan-300">*</span>
                </label>
                <textarea
                  id="projectDetails"
                  name="projectDetails"
                  rows={4}
                  required
                  placeholder="Share your goals, required pages, integrations (e.g., WhatsApp, AI chatbot, booking) or reference websites..."
                  value={form.projectDetails}
                  onChange={(e) =>
                    handleChange('projectDetails', e.target.value)
                  }
                  aria-invalid={Boolean(errors.projectDetails)}
                  className={cn(
                    inputBaseClass,
                    'resize-y',
                    errors.projectDetails && 'border-rose-400/70'
                  )}
                />
                {errors.projectDetails && (
                  <p className="mt-1.5 text-xs text-rose-300">
                    {errors.projectDetails}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="consentAccepted"
                  className="group flex cursor-pointer items-start gap-3 py-1 text-xs leading-relaxed text-slate-300 select-none sm:text-[13px]"
                >
                  <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center">
                    <input
                      id="consentAccepted"
                      name="consentAccepted"
                      type="checkbox"
                      required
                      checked={form.consentAccepted}
                      onChange={(e) =>
                        handleChange('consentAccepted', e.target.checked)
                      }
                      aria-invalid={Boolean(errors.consentAccepted)}
                      aria-describedby={
                        errors.consentAccepted
                          ? 'consentAccepted-error'
                          : undefined
                      }
                      className={cn(
                        'peer h-5 w-5 cursor-pointer appearance-none rounded-[5px] border-2 bg-[#050b1d] transition-all duration-200 hover:border-cyan-300/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050b1d] checked:border-cyan-400 checked:bg-cyan-400 checked:shadow-[0_0_12px_rgba(34,211,238,0.45)]',
                        errors.consentAccepted
                          ? 'border-rose-400 bg-rose-500/10'
                          : 'border-white/45'
                      )}
                    />
                    <Check
                      aria-hidden="true"
                      className="pointer-events-none absolute h-3.5 w-3.5 stroke-[3] text-slate-950 opacity-0 transition-opacity duration-150 peer-checked:opacity-100"
                    />
                  </span>
                  <span>
                    I confirm that I am 18 years of age or older, and I have
                    read and agree to the{' '}
                    <a
                      href={ROUTES.terms}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 transition-colors hover:text-cyan-200"
                    >
                      Terms &amp; Conditions
                    </a>{' '}
                    and{' '}
                    <a
                      href={ROUTES.privacy}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 transition-colors hover:text-cyan-200"
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
                {errors.consentAccepted && (
                  <p
                    id="consentAccepted-error"
                    role="alert"
                    className="mt-1.5 pl-8 text-xs text-rose-300"
                  >
                    {errors.consentAccepted}
                  </p>
                )}
              </div>

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div
                  role="status"
                  className="space-y-3 rounded-2xl border border-cyan-400/35 bg-cyan-400/10 p-4 text-sm text-cyan-100"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    <p>
                      Your enquiry details are validated and ready! Because a
                      form backend endpoint is not connected yet in{' '}
                      <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs text-cyan-200">
                        siteConfig.ts
                      </code>
                      , send your pre-filled enquiry directly via WhatsApp or
                      email below:
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pl-6">
                    <a
                      href={status.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={status.mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
                    >
                      <Mail className="h-4 w-4" />
                      Open in Email App
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <ShieldCheck
                    className="h-4 w-4 text-cyan-300/80"
                    aria-hidden="true"
                  />
                  Spam-protected enquiry form
                </span>

                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="hawkeye-btn-primary cursor-pointer rounded-xl px-6 py-3.5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.type === 'submitting' ? 'Sending...' : 'Send Enquiry'}
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
