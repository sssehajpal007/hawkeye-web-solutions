import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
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
  | { type: 'error'; message: string; whatsappUrl?: string };

const INITIAL_FORM: FormState = {
  fullName: '',
  businessName: '',
  email: '',
  whatsapp: '',
  projectDetails: '',
  consentAccepted: false,
  websiteTrap: '',
};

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

    if (status.type === 'submitting') {
      return;
    }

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

    const endpoint = siteConfig.contact.formEndpoint.trim() || '/api/contact';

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
          websiteTrap: form.websiteTrap,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: FormErrors;
      } | null;

      if (!res.ok || data?.ok !== true) {
        if (data?.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setErrors(data.fieldErrors);
        }
        setStatus({
          type: 'error',
          message:
            data?.error ??
            'We could not deliver your enquiry by email right now. Please try again or reach out directly via WhatsApp.',
          whatsappUrl: buildWhatsAppUrl(buildPrefilledMessage()),
        });
        return;
      }

      setForm(INITIAL_FORM);
      setErrors({});
      formLoadedAt.current = Date.now();
      setStatus({
        type: 'success',
        message:
          data.message ??
          'Thank you! Your enquiry has been sent to our team. We will review your project details and get back to you soon.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not submit the form right now. Your details have been kept above so you can retry or reach out directly via WhatsApp.',
        whatsappUrl: buildWhatsAppUrl(buildPrefilledMessage()),
      });
    }
  };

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
            'radial-gradient(ellipse 50% 55% at 18% 45%, rgba(99, 102, 241, 0.1), transparent 70%), radial-gradient(ellipse 55% 55% at 82% 40%, rgba(56, 189, 248, 0.12), transparent 72%)',
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-8">
        {/* LEFT COLUMN — EDITORIAL HEADING & INTRO */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <div className="max-w-xl lg:max-w-none">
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
                  className="flex cursor-pointer items-start gap-3.5 py-2 text-xs leading-relaxed text-slate-300 select-none sm:text-[13px]"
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
                      style={{
                        WebkitAppearance: 'none',
                        appearance: 'none',
                        boxSizing: 'border-box',
                        width: '20px',
                        height: '20px',
                        minWidth: '20px',
                        minHeight: '20px',
                        margin: 0,
                        padding: 0,
                        borderRadius: '5px',
                        borderWidth: '2px',
                        borderStyle: 'solid',
                        borderColor: form.consentAccepted
                          ? '#22d3ee'
                          : errors.consentAccepted
                            ? '#fb7185'
                            : 'rgba(56, 189, 248, 0.78)',
                        backgroundColor: form.consentAccepted
                          ? '#22d3ee'
                          : errors.consentAccepted
                            ? 'rgba(244, 63, 94, 0.14)'
                            : 'rgba(6, 12, 28, 0.85)',
                        boxShadow: form.consentAccepted
                          ? '0 0 12px rgba(34, 211, 238, 0.45)'
                          : 'inset 0 0 0 1px rgba(56, 189, 248, 0.12)',
                      }}
                      className="block shrink-0 cursor-pointer transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050b1d]"
                    />
                    {form.consentAccepted && (
                      <Check
                        aria-hidden="true"
                        className="pointer-events-none absolute h-3.5 w-3.5 stroke-[3] text-slate-950"
                      />
                    )}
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
                  className="space-y-3 rounded-2xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{status.message}</span>
                  </div>
                  {status.whatsappUrl && (
                    <div className="pl-6">
                      <a
                        href={status.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Send via WhatsApp instead
                      </a>
                    </div>
                  )}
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
