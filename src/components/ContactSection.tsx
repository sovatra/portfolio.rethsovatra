import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { CONTACT_TOPICS, PROFILE } from '../data/portfolioData';
import type { PortfolioCopy } from '../data/translations';
import {
  formatPhnomPenhTime,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolio';

interface ContactSectionProps {
  mode: 'overview' | 'page';
  copy: PortfolioCopy['contact'];
}

interface SubmittedMessage extends ContactFormValues {
  submittedAt: string;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  topic: CONTACT_TOPICS[0],
  message: '',
};

export function ContactSection({ mode, copy }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedMessage | null>(null);
  const [copied, setCopied] = useState(false);
  const [phnomPenhTime, setPhnomPenhTime] = useState(() => formatPhnomPenhTime(new Date()));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPhnomPenhTime(formatPhnomPenhTime(new Date()));
    }, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitted({
      ...values,
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setValues(INITIAL_VALUES);
  };

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className={
        mode === 'page'
          ? 'py-10 md:py-14'
          : 'py-14 md:py-20 border-t-2 border-[var(--vibe-hairline)]'
      }
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels & Live Phnom Penh Time */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[var(--vibe-kicker)]">
              {copy.availability}
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-[var(--vibe-ink)]"
            >
              {copy.heading}
            </h2>
            <p className="mt-4 text-sm md:text-base leading-relaxed text-[var(--vibe-ink-muted)]">
              {copy.intro}
            </p>

            <div className="mt-8 space-y-4 border-t-2 border-[var(--vibe-hairline)] pt-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[var(--vibe-ink-subtle)]">{copy.dropEmail}</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block text-sm font-bold text-[var(--vibe-ink)] hover:text-[var(--vibe-kicker)] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] text-xs font-bold text-[var(--vibe-ink)] shadow-[2px_2px_0px_0px_var(--vibe-shadow)] hover:-translate-y-0.5 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--vibe-positive)]" aria-hidden="true" />
                      <span>{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <div className="text-xs text-[var(--vibe-ink-subtle)]">{copy.phone}</div>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="mt-0.5 block font-mono tabular-nums text-sm font-semibold text-[var(--vibe-ink)] hover:text-[var(--vibe-kicker)]"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <div>
                  <div className="text-xs text-[var(--vibe-ink-subtle)]">{copy.basedIn}</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--vibe-ink)]">
                    {PROFILE.location}
                  </div>
                  <div
                    data-testid="phnom-penh-time"
                    className="mt-0.5 font-mono tabular-nums text-xs text-[var(--vibe-kicker)]"
                  >
                    {copy.localTimeLabel}: {phnomPenhTime}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div>
                  <div className="text-xs text-[var(--vibe-ink-subtle)]">{copy.languagesLabel}</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--vibe-ink)]">
                    {PROFILE.languages}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-bold">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--vibe-ink-muted)] hover:text-[var(--vibe-kicker)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.cvUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--vibe-kicker)] hover:underline"
                  >
                    <span>{copy.viewCv}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-surface)] p-6 md:p-8 shadow-[6px_6px_0px_0px_var(--vibe-shadow)]">
              {submitted ? (
                <div role="status" className="space-y-5 py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-accent)] text-[var(--vibe-accent-ink)]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--vibe-ink)]">
                      {copy.thankYouTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--vibe-ink-muted)]">
                      {copy.thankYouOutro} {submitted.name}! Your note about{' '}
                      <span className="font-bold text-[var(--vibe-ink)]">
                        {submitted.topic}
                      </span>{' '}
                      landed safely at {submitted.submittedAt}. I’ll write back to{' '}
                      <span className="font-mono text-xs">{submitted.email}</span> soon.
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-[var(--vibe-hairline)] bg-[var(--vibe-bg)] p-4 text-xs leading-relaxed text-[var(--vibe-ink-muted)]">
                    “{submitted.message}”
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] rounded-xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-hover)] text-[var(--vibe-accent-ink)] text-xs font-bold transition-colors cursor-pointer"
                  >
                    {copy.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold text-[var(--vibe-ink)]"
                      >
                        {copy.formName}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Maya Lin"
                        className="mt-2 w-full rounded-2xl border-2 border-[var(--vibe-border-soft)] bg-[var(--vibe-bg)] px-4 py-3 text-sm text-[var(--vibe-ink)] placeholder:text-[var(--vibe-ink-subtle)] focus-visible:outline-none focus-visible:border-[var(--vibe-focus)]"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-red-600 dark:text-red-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-[var(--vibe-ink)]"
                      >
                        {copy.formEmail}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="maya@studio.fun"
                        className="mt-2 w-full rounded-2xl border-2 border-[var(--vibe-border-soft)] bg-[var(--vibe-bg)] px-4 py-3 text-sm text-[var(--vibe-ink)] placeholder:text-[var(--vibe-ink-subtle)] focus-visible:outline-none focus-visible:border-[var(--vibe-focus)]"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-red-600 dark:text-red-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-bold text-[var(--vibe-ink)]"
                    >
                      {copy.formTopic}
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={values.topic}
                      onChange={(e) => updateField('topic', e.target.value)}
                      aria-invalid={Boolean(errors.topic)}
                      aria-describedby={errors.topic ? 'contact-topic-error' : undefined}
                      className="mt-2 w-full rounded-2xl border-2 border-[var(--vibe-border-soft)] bg-[var(--vibe-bg)] px-4 py-3 text-sm text-[var(--vibe-ink)] focus-visible:outline-none focus-visible:border-[var(--vibe-focus)]"
                    >
                      {CONTACT_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                    {errors.topic && (
                      <p
                        id="contact-topic-error"
                        role="alert"
                        className="mt-1.5 text-xs font-semibold text-red-600 dark:text-red-400"
                      >
                        {errors.topic}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-[var(--vibe-ink)]"
                    >
                      {copy.formMessage}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder={copy.formMessagePlaceholder}
                      className="mt-2 w-full rounded-2xl border-2 border-[var(--vibe-border-soft)] bg-[var(--vibe-bg)] px-4 py-3 text-sm text-[var(--vibe-ink)] placeholder:text-[var(--vibe-ink-subtle)] focus-visible:outline-none focus-visible:border-[var(--vibe-focus)]"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-semibold text-red-600 dark:text-red-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[var(--vibe-ink-subtle)]">
                      {copy.requiredNote}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-2xl border-2 border-[var(--vibe-border)] bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-hover)] text-[var(--vibe-accent-ink)] text-sm font-bold shadow-[3px_3px_0px_0px_var(--vibe-shadow-accent)] hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vibe-focus)]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.sendButton}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
