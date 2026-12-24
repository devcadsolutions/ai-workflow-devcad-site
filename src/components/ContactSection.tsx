import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check, Mail, RotateCcw } from 'lucide-react';
import {
  buildPrefillNote,
  validateInquiryInput,
  type InquiryValidationErrors,
} from '../utils/workflowLogic';
import { FORM_ENDPOINT, IS_STATIC_SITE } from '../utils/env';
import { BUSINESS, hasBooking } from '../content/business';
import { hrefFor } from '../utils/routes';

/** Static builds without a form backend fall back to an email draft. */
const USE_MAILTO = IS_STATIC_SITE && !FORM_ENDPOINT;

interface ContactSectionProps {
  contactEmail: string;
  prefilledUseCase: string;
  prefillNonce: number;
  embedded?: boolean;
  onInquiryStarted: () => void;
  onInquirySubmitted: (useCase: string) => void;
}

const USE_CASE_OPTIONS = [
  'Sales inquiry',
  'Dental intake & chair booking',
  'Support request',
  'Internal knowledge',
  'Invoice & PO matching',
  'Operations reporting',
  'Appointment & job dispatch',
  'Vendor & client onboarding',
  'Project coordination (Autodesk & AEC)',
  'Other workflow',
];

const PREMIUM_EASE = [0.4, 0, 0.2, 1] as const;

function createSubmissionToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sub-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ContactSection({
  contactEmail,
  prefilledUseCase,
  prefillNonce,
  embedded = false,
  onInquiryStarted,
  onInquirySubmitted,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [toolsUsed, setToolsUsed] = useState('');
  const [frequency, setFrequency] = useState('');
  const [useCase, setUseCase] = useState(prefilledUseCase || 'Sales inquiry');
  const [workflowDescription, setWorkflowDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [shakeKey, setShakeKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{
    referenceId: string;
    useCase: string;
  } | null>(null);

  const startedRef = useRef(false);
  const submissionTokenRef = useRef(createSubmissionToken());

  useEffect(() => {
    if (!prefilledUseCase) return;
    setUseCase(prefilledUseCase);
    const suggested = buildPrefillNote(prefilledUseCase);
    if (suggested && workflowDescription.trim().length === 0) {
      setWorkflowDescription(suggested);
    }
    setSubmittedRef(null);
  }, [prefilledUseCase, prefillNonce]);

  function markStarted() {
    if (!startedRef.current) {
      startedRef.current = true;
      onInquiryStarted();
    }
  }

  async function submitForm(e?: FormEvent) {
    if (e) e.preventDefault();
    if (submitting) return;

    setServerError(null);

    const validation = validateInquiryInput({
      name,
      email,
      company,
      toolsUsed,
      frequency,
      useCase,
      workflowDescription,
      website: honeypot,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setShakeKey((k) => k + 1);
      return;
    }

    setErrors({});
    if (USE_MAILTO) {
      const body = Object.entries(validation.sanitized)
        .map(([key, value]) => `${key}: ${value}`).join('\n\n');
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent('Workflow inquiry: ' + useCase)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setSubmitting(true);

    try {
      const response = await fetch(FORM_ENDPOINT || '/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...validation.sanitized,
          website: honeypot,
          submissionId: submissionTokenRef.current,
          _subject: `Workflow inquiry: ${validation.sanitized.useCase || useCase}`,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: InquiryValidationErrors;
      };

      // Formspree-style endpoints reply 200 with { ok: true } or no ok field.
      if (!response.ok || data.ok === false || (!FORM_ENDPOINT && !data.ok)) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          setShakeKey((k) => k + 1);
        }
        setServerError(
          data.error ||
            'Could not send your workflow details right now. Check your inputs and try again.'
        );
        return;
      }

      setSubmittedRef({
        referenceId: data.referenceId || submissionTokenRef.current.slice(0, 8).toUpperCase(),
        useCase: validation.sanitized.useCase || 'General workflow',
      });
      onInquirySubmitted(validation.sanitized.useCase || 'General workflow');
    } catch {
      setServerError(
        'Connection interrupted before your inquiry reached our server. Use retry below or email us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  function resetForAnother() {
    submissionTokenRef.current = createSubmissionToken();
    setSubmittedRef(null);
    setWorkflowDescription('');
    setErrors({});
    setServerError(null);
  }

  return (
    <section id="contact" className={embedded ? '' : 'py-10 md:py-16'}>
      <div className={embedded ? '' : 'mx-auto max-w-[740px] px-5 sm:px-8'}>
        <div className={embedded ? 'p-6 sm:p-10' : 'rounded-[12px] bg-[#fffffe] p-6 sm:p-10'}>
          <h2 className="text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#1c1a18]">
            What task takes your team too much time?
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.55] text-[#393430]">
            Tell us what happens today, what tools you use, and where work gets stuck.
            {USE_MAILTO && ' This opens a draft in your email app. Review it and press Send there; this website does not store your inquiry.'}
          </p>

          {submittedRef ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: PREMIUM_EASE }}
              role="status"
              aria-live="polite"
              className="mt-7 rounded-[10px] bg-[#f8f6f0] p-6"
            >
              <div className="flex items-center gap-2.5 text-[17px] font-semibold text-[#1c1a18]">
                <Check className="w-5 h-5 text-[#4d9b58]" aria-hidden="true" />
                <span>Workflow inquiry received</span>
              </div>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#393430]">
                Reference <span className="font-mono font-medium text-[#1c1a18] tabular-nums">{submittedRef.referenceId}</span> for{' '}
                <strong className="font-medium text-[#1c1a18]">{submittedRef.useCase}</strong>. We review every inquiry manually and reply with practical next steps.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={resetForAnother}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1c1a18] underline decoration-[#9b7955] underline-offset-4 hover:text-[#9b7955]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Send another workflow</span>
                </button>
                <a
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                    `Workflow pilot (${submittedRef.referenceId})`
                  )}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#393430] hover:text-[#1c1a18]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#9b7955]" aria-hidden="true" />
                  <span>Email {contactEmail}</span>
                </a>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={submitForm} noValidate className="mt-7 space-y-5">
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this blank</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="rounded-[10px] border border-[#d9534f]/45 bg-[#d9534f]/8 p-4 text-[14px] text-[#1c1a18] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <span>{serverError}</span>
                  <button
                    type="button"
                    onClick={() => submitForm()}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1c1a18] underline decoration-[#9b7955] underline-offset-4 shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Retry sending</span>
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div key={`name-${shakeKey}`} className={errors.name ? 'animate-field-error' : ''}>
                  <label htmlFor="inquiry-name" className="block text-[13px] font-medium text-[#1c1a18]">
                    Name <span className="text-[#9b7955]">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onFocus={markStarted}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                    placeholder="Your full name"
                    className={`mt-1.5 w-full h-[46px] px-3.5 rounded-[10px] bg-[#fffffe] border text-[15px] text-[#1c1a18] placeholder:text-[#b1b2b6] focus:outline-none transition-colors ${
                      errors.name
                        ? 'border-[#d9534f] focus:border-[#d9534f]'
                        : 'border-[#b1b2b6] focus:border-[#333333]'
                    }`}
                  />
                  {errors.name && (
                    <p id="inquiry-name-error" className="mt-1.5 text-[12px] text-[#b43b37]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div key={`email-${shakeKey}`} className={errors.email ? 'animate-field-error' : ''}>
                  <label htmlFor="inquiry-email" className="block text-[13px] font-medium text-[#1c1a18]">
                    Work email <span className="text-[#9b7955]">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onFocus={markStarted}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                    placeholder="you@company.com"
                    className={`mt-1.5 w-full h-[46px] px-3.5 rounded-[10px] bg-[#fffffe] border text-[15px] text-[#1c1a18] placeholder:text-[#b1b2b6] focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-[#d9534f] focus:border-[#d9534f]'
                        : 'border-[#b1b2b6] focus:border-[#333333]'
                    }`}
                  />
                  {errors.email && (
                    <p id="inquiry-email-error" className="mt-1.5 text-[12px] text-[#b43b37]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-use-case" className="block text-[13px] font-medium text-[#1c1a18]">
                  Workflow focus
                </label>
                <select
                  id="inquiry-use-case"
                  name="useCase"
                  value={useCase}
                  onFocus={markStarted}
                  onChange={(e) => setUseCase(e.target.value)}
                  className="mt-1.5 w-full h-[46px] px-3.5 rounded-[10px] bg-[#fffffe] border border-[#b1b2b6] text-[15px] text-[#1c1a18] focus:outline-none focus:border-[#333333]"
                >
                  {USE_CASE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div
                key={`desc-${shakeKey}`}
                className={errors.workflowDescription ? 'animate-field-error' : ''}
              >
                <label htmlFor="inquiry-description" className="block text-[13px] font-medium text-[#1c1a18]">
                  Workflow description <span className="text-[#9b7955]">*</span>
                </label>
                <textarea
                  id="inquiry-description"
                  name="workflowDescription"
                  required
                  rows={4}
                  value={workflowDescription}
                  onFocus={markStarted}
                  onChange={(e) => {
                    setWorkflowDescription(e.target.value);
                    if (errors.workflowDescription) {
                      setErrors((prev) => ({ ...prev, workflowDescription: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.workflowDescription)}
                  aria-describedby="inquiry-description-hint"
                  placeholder="Describe what triggers the task, who currently reviews it, and what slows your team down."
                  className={`mt-1.5 w-full p-3.5 rounded-[10px] bg-[#fffffe] border text-[15px] leading-[1.55] text-[#1c1a18] placeholder:text-[#b1b2b6] focus:outline-none transition-colors ${
                    errors.workflowDescription
                      ? 'border-[#d9534f] focus:border-[#d9534f]'
                      : 'border-[#b1b2b6] focus:border-[#333333]'
                  }`}
                />
                <p id="inquiry-description-hint" className="mt-1.5 text-[12px] text-[#393430]/75">
                  Please leave out passwords, customer records, and confidential documents.
                </p>
                {errors.workflowDescription && (
                  <p className="mt-1 text-[12px] text-[#b43b37]">
                    {errors.workflowDescription}
                  </p>
                )}
              </div>

              {/* Optional fields stay folded so the form looks as short as it is. */}
              <details className="group rounded-[10px] border border-[#e4e1da] px-4 py-3 open:pb-4">
                <summary className="cursor-pointer list-none text-[13px] font-medium text-[#1c1a18] marker:hidden">
                  <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">›</span>{' '}
                  Add company, tools and frequency <span className="text-[#393430]/60 font-normal">(optional, helps us scope faster)</span>
                </summary>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="inquiry-company" className="block text-[13px] font-medium text-[#1c1a18]">
                      Company <span className="text-[#393430]/60 font-normal">(optional)</span>
                    </label>
                    <input
                      id="inquiry-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={company}
                      onFocus={markStarted}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="mt-1.5 w-full h-[46px] px-3.5 rounded-[10px] bg-[#fffffe] border border-[#b1b2b6] text-[15px] text-[#1c1a18] placeholder:text-[#b1b2b6] focus:outline-none focus:border-[#333333]"
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiry-tools" className="block text-[13px] font-medium text-[#1c1a18]">
                      Tools used <span className="text-[#393430]/60 font-normal">(optional)</span>
                    </label>
                    <input
                      id="inquiry-tools"
                      name="toolsUsed"
                      type="text"
                      value={toolsUsed}
                      onFocus={markStarted}
                      onChange={(e) => setToolsUsed(e.target.value)}
                      placeholder="e.g., Gmail, Sheets, Open Dental"
                      className="mt-1.5 w-full h-[46px] px-3.5 rounded-[10px] bg-[#fffffe] border border-[#b1b2b6] text-[15px] text-[#1c1a18] placeholder:text-[#b1b2b6] focus:outline-none focus:border-[#333333]"
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiry-frequency" className="block text-[13px] font-medium text-[#1c1a18]">
                      Approximate frequency <span className="text-[#393430]/60 font-normal">(optional)</span>
                    </label>
                    <input
                      id="inquiry-frequency"
                      name="frequency"
                      type="text"
                      value={frequency}
                      onFocus={markStarted}
                      onChange={(e) => setFrequency(e.target.value)}
                      placeholder="e.g., 30 / week"
                      className="mt-1.5 w-full h-[46px] px-3.5 rounded-[10px] bg-[#fffffe] border border-[#b1b2b6] text-[15px] text-[#1c1a18] placeholder:text-[#b1b2b6] focus:outline-none focus:border-[#333333]"
                    />
                  </div>
                </div>
              </details>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center h-[51px] px-7 rounded-[10px] bg-[#333333] hover:bg-[#1c1a18] disabled:opacity-60 text-[#fffffe] text-[15px] font-medium whitespace-nowrap transition-all duration-150 hover:-translate-y-px active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b7955]"
                >
                  {USE_MAILTO ? 'Open email draft' : submitting ? 'Sending workflow details...' : 'Send workflow details'}
                </button>

                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center gap-1.5 text-[14px] text-[#393430] underline decoration-[#9b7955] underline-offset-4 hover:text-[#1c1a18]"
                >
                  <Mail className="w-4 h-4 text-[#9b7955]" aria-hidden="true" />
                  <span>Or email {contactEmail}</span>
                </a>
              </div>

              {hasBooking() && (
                <p className="text-[14px] text-[#393430]">
                  Prefer to talk it through?{' '}
                  <a
                    href={BUSINESS.bookingUrl}
                    target="_blank"
                    rel="noopener"
                    className="font-medium text-[#1c1a18] underline decoration-[#9b7955] underline-offset-4 hover:text-[#9b7955]"
                  >
                    Book a call
                  </a>
                  .
                </p>
              )}

              <p className="text-[12px] leading-[1.5] text-[#6b645d]">
                We use these details only to reply to your inquiry and prepare a pilot outline. See our{' '}
                <a
                  href={hrefFor('/privacy/')}
                  target="_blank"
                  rel="noopener"
                  className="underline underline-offset-2 hover:text-[#1c1a18]"
                >
                  privacy notice
                </a>
                {' '}for how we handle and keep them, and your rights under the Data Privacy Act.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
