import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageSquare,
  Paperclip,
  Phone,
  Send,
} from 'lucide-react';
import type { ContactFieldSpec } from '../../types/site';

export interface ContactFormCardProps {
  heading: string;
  copy: string;
  fields: readonly ContactFieldSpec[];
  submitLabel: string;
  whatsappLabel: string;
  whatsappHref: string;
  callLabel: string;
  phoneHref: string;
  email: string;
  formActionUrl?: string;
  initialMessage?: string;
}

type TextFieldName = 'fname' | 'company' | 'email' | 'mobile_num' | 'message_txt';

interface FieldErrors {
  fname?: string;
  company?: string;
  email?: string;
  mobile_num?: string;
  message_txt?: string;
  attachment?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactFormCard({
  heading,
  copy,
  fields,
  submitLabel,
  whatsappLabel,
  whatsappHref,
  callLabel,
  phoneHref,
  email,
  formActionUrl = '/contactform-request.php',
  initialMessage = '',
}: ContactFormCardProps) {
  const headingId = useId();
  const statusId = useId();
  const formRef = useRef<HTMLFormElement | null>(null);

  const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
  const isLocalHost = hostname === 'localhost' || hostname === '127.0.0.1';
  const envActionUrl = import.meta.env.VITE_FORM_ACTION_URL?.trim();
  const useNetlifyForms =
    !envActionUrl &&
    (import.meta.env.VITE_FORM_TRANSPORT === 'netlify' || hostname.endsWith('.netlify.app'));
  const resolvedActionUrl = useNetlifyForms ? '/' : envActionUrl || formActionUrl;

  const [values, setValues] = useState<Record<TextFieldName, string>>({
    fname: '',
    company: '',
    email: '',
    mobile_num: '',
    message_txt: initialMessage,
  });

  useEffect(() => {
    if (!initialMessage) return;
    setValues((prev) =>
      prev.message_txt ? prev : { ...prev, message_txt: initialMessage },
    );
  }, [initialMessage]);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'fallback' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validateSingle = (
    name: ContactFieldSpec['name'],
    value: string,
    file: File | null,
  ): string | undefined => {
    const spec = fields.find((f) => f.name === name);
    const trimmed = value.trim();

    if (name === 'attachment') {
      if (file && file.size > 10 * 1024 * 1024) {
        return 'Attachment exceeds 10 MB. Please attach a smaller CAD/PDF file.';
      }
      return undefined;
    }

    if (spec?.required && !trimmed) {
      return `Enter your ${spec.label.toLowerCase()}.`;
    }

    if (name === 'email' && trimmed && !EMAIL_RE.test(trimmed)) {
      return 'Enter a valid email address in the format name@company.com.';
    }

    if (name === 'mobile_num' && trimmed && trimmed.replace(/[^\d]/g, '').length < 7) {
      return 'Enter a valid phone or WhatsApp number with at least 7 digits.';
    }

    return undefined;
  };

  const handleFieldChange = (name: TextFieldName, nextValue: string) => {
    setValues((prev) => ({ ...prev, [name]: nextValue }));
    if (touched[name]) {
      const err = validateSingle(name, nextValue, selectedFile);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleFieldBlur = (name: TextFieldName) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateSingle(name, values[name], selectedFile);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
    setTouched((prev) => ({ ...prev, attachment: true }));
    const err = validateSingle('attachment', '', file);
    setErrors((prev) => ({ ...prev, attachment: err }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitState('idle');
    setStatusMessage('');

    const nextErrors: FieldErrors = {};
    const allTouched: Record<string, boolean> = {};

    for (const f of fields) {
      allTouched[f.name] = true;
      const val = f.name === 'attachment' ? '' : values[f.name];
      const err = validateSingle(f.name, val, selectedFile);
      if (err) {
        nextErrors[f.name] = err;
      }
    }

    setTouched((prev) => ({ ...prev, ...allTouched }));
    setErrors(nextErrors);

    const firstInvalidName = (Object.keys(nextErrors) as (keyof FieldErrors)[]).find(
      (k) => Boolean(nextErrors[k]),
    );
    if (firstInvalidName) {
      const target = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstInvalidName}"]`,
      );
      target?.focus();
      setStatusMessage('Please fix the highlighted fields before sending your enquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      if (useNetlifyForms) {
        formData.set('form-name', 'contact');
      }

      const res = await fetch(resolvedActionUrl, {
        method: 'POST',
        body: formData,
      });

      const contentType = res.headers.get('content-type') ?? '';
      if (useNetlifyForms && !isLocalHost) {
        if (res.ok) {
          setSubmitState('success');
          setStatusMessage(
            'Enquiry received. Our Pune engineering team will respond with a fixture or rig approach.',
          );
          setValues({ fname: '', company: '', email: '', mobile_num: '', message_txt: '' });
          setSelectedFile(null);
          setTouched({});
          setErrors({});
          formRef.current?.reset();
          return;
        }
        setSubmitState('error');
        setStatusMessage('Unable to send enquiry right now. Please try again or use WhatsApp.');
        return;
      }

      if (res.ok && contentType.includes('application/json')) {
        const json = (await res.json()) as { ok?: boolean; message?: string; error?: string };
        if (json.ok) {
          setSubmitState('success');
          setStatusMessage(
            json.message ||
              'Enquiry received. Our Pune engineering team will respond with a fixture or rig approach.',
          );
          setValues({ fname: '', company: '', email: '', mobile_num: '', message_txt: '' });
          setSelectedFile(null);
          setTouched({});
          setErrors({});
          formRef.current?.reset();
          return;
        }
        setSubmitState('error');
        setStatusMessage(json.error || 'Unable to send enquiry. Please try again or use WhatsApp.');
        return;
      }

      // Local dev/preview servers without a live backend fall back cleanly to mailto & WhatsApp.
      setSubmitState('fallback');
      setStatusMessage(
        'Your enquiry passed validation! On this preview host without a mail backend, send directly via email or WhatsApp below.',
      );
    } catch {
      setSubmitState('fallback');
      setStatusMessage(
        'Direct mail transport is offline in preview. Send your enquiry directly via email or WhatsApp below.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoBody = encodeURIComponent(
    `Name: ${values.fname}\nCompany: ${values.company}\nEmail: ${values.email}\nPhone: ${values.mobile_num}\nRequirement:\n${values.message_txt}`,
  );
  const mailtoFallbackHref = `mailto:${email}?subject=${encodeURIComponent(
    `Component Test Enquiry - ${values.company || values.fname || 'Mechanic Labs Website'}`,
  )}&body=${mailtoBody}`;

  return (
    <div className="min-w-0 rounded-2xl border border-border-strong bg-surface p-5 shadow-[var(--ml-shadow-card)] sm:p-8">
      <div className="space-y-2 border-b border-border pb-5">
        <h2 id={headingId} className="font-display text-2xl font-bold text-ink sm:text-3xl">
          {heading}
        </h2>
        <p className="text-sm leading-relaxed text-ink-muted sm:text-base">{copy}</p>
      </div>

      <form
        ref={formRef}
        name={useNetlifyForms ? 'contact' : undefined}
        method="POST"
        action={resolvedActionUrl}
        data-netlify={useNetlifyForms ? 'true' : undefined}
        netlify-honeypot={useNetlifyForms ? 'website' : undefined}
        encType="multipart/form-data"
        noValidate
        aria-labelledby={headingId}
        onSubmit={handleSubmit}
        className="mt-6 space-y-5"
      >
        {useNetlifyForms && <input type="hidden" name="form-name" value="contact" />}
        {/* Accessible honeypot field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${headingId}-website`}>Website</label>
          <input
            id={`${headingId}-website`}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {fields.map((field) => {
            const inputId = `${headingId}-${field.name}`;
            const errorId = `${inputId}-error`;
            const hintId = `${inputId}-hint`;
            const errorMsg = errors[field.name];
            const isInvalid = Boolean(errorMsg);
            const isFullWidth = field.type === 'textarea' || field.type === 'file';

            if (field.type === 'file') {
              return (
                <div key={field.name} className="min-w-0 sm:col-span-2 space-y-1.5">
                  <label htmlFor={inputId} className="block text-sm font-semibold text-ink">
                    {field.label}
                  </label>
                  <p id={hintId} className="text-xs text-ink-muted">
                    {field.placeholder} (PDF, STEP, IGES, DWG, DXF, ZIP, PNG/JPG up to 10 MB)
                  </p>
                  <label
                    htmlFor={inputId}
                    className="flex min-h-[52px] w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-border-strong bg-canvas px-4 py-3 text-sm text-ink transition-colors hover:border-accent"
                  >
                    <span className="inline-flex min-w-0 flex-1 items-center gap-2.5">
                      <Paperclip className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                      <span className="truncate font-medium">
                        {selectedFile ? selectedFile.name : 'Choose drawing, CAD or spec file'}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-md bg-surface-elevated px-2.5 py-1 text-xs font-semibold text-ink">
                      Browse
                    </span>
                  </label>
                  <input
                    id={inputId}
                    name={field.name}
                    type="file"
                    accept=".pdf,.step,.stp,.iges,.igs,.dwg,.dxf,.zip,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx,.csv,.txt"
                    onChange={handleFileChange}
                    aria-invalid={isInvalid}
                    aria-describedby={isInvalid ? `${hintId} ${errorId}` : hintId}
                    className="sr-only"
                  />
                  {isInvalid && (
                    <p
                      id={errorId}
                      className="flex items-center gap-1.5 text-xs font-medium text-[#e2230e]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </p>
                  )}
                </div>
              );
            }

            if (field.type === 'textarea') {
              const value = values.message_txt;
              return (
                <div key={field.name} className="min-w-0 sm:col-span-2 space-y-1.5">
                  <label htmlFor={inputId} className="block text-sm font-semibold text-ink">
                    {field.label}{' '}
                    {field.required && (
                      <span className="text-accent-text" aria-hidden="true">
                        *
                      </span>
                    )}
                  </label>
                  <textarea
                    id={inputId}
                    name="message_txt"
                    rows={4}
                    required={field.required}
                    value={value}
                    placeholder={field.placeholder}
                    onChange={(e) => handleFieldChange('message_txt', e.target.value)}
                    onBlur={() => handleFieldBlur('message_txt')}
                    aria-invalid={isInvalid}
                    aria-describedby={isInvalid ? errorId : undefined}
                    className={`w-full rounded-xl border bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                      isInvalid ? 'border-[#e2230e]' : 'border-border-strong'
                    }`}
                  />
                  {isInvalid && (
                    <p
                      id={errorId}
                      className="flex items-center gap-1.5 text-xs font-medium text-[#e2230e]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </p>
                  )}
                </div>
              );
            }

            const textKey = field.name as Exclude<TextFieldName, 'message_txt'>;
            const autoCompleteMap: Record<Exclude<TextFieldName, 'message_txt'>, string> = {
              fname: 'name',
              company: 'organization',
              email: 'email',
              mobile_num: 'tel',
            };
            const inputModeMap: Record<Exclude<TextFieldName, 'message_txt'>, React.HTMLAttributes<HTMLInputElement>['inputMode']> = {
              fname: 'text',
              company: 'text',
              email: 'email',
              mobile_num: 'tel',
            };

            return (
              <div
                key={field.name}
                className={`min-w-0 ${isFullWidth ? 'sm:col-span-2' : ''} space-y-1.5`}
              >
                <label htmlFor={inputId} className="block text-sm font-semibold text-ink">
                  {field.label}{' '}
                  {field.required && (
                    <span className="text-accent-text" aria-hidden="true">
                      *
                    </span>
                  )}
                </label>
                <input
                  id={inputId}
                  name={textKey}
                  type={field.type}
                  required={field.required}
                  value={values[textKey]}
                  placeholder={field.placeholder}
                  autoComplete={autoCompleteMap[textKey]}
                  inputMode={inputModeMap[textKey]}
                  autoCapitalize={textKey === 'email' ? 'none' : undefined}
                  spellCheck={textKey === 'email' ? false : undefined}
                  maxLength={textKey === 'mobile_num' ? 24 : 180}
                  onChange={(e) => handleFieldChange(textKey, e.target.value)}
                  onBlur={() => handleFieldBlur(textKey)}
                  aria-invalid={isInvalid}
                  aria-describedby={isInvalid ? errorId : undefined}
                  className={`min-h-[48px] w-full rounded-xl border bg-canvas px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                    isInvalid ? 'border-[#e2230e]' : 'border-border-strong'
                  }`}
                />
                {isInvalid && (
                  <p
                    id={errorId}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#e2230e]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Live status / feedback banner */}
        <div id={statusId} role="status" aria-live="polite" className="min-h-[1rem]">
          {statusMessage && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm ${
                submitState === 'success'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-ink'
                  : submitState === 'fallback'
                    ? 'border-accent/50 bg-accent/10 text-ink'
                    : 'border-[#e2230e]/50 bg-[#e2230e]/10 text-ink'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {submitState === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                )}
                <div className="space-y-2">
                  <p>{statusMessage}</p>
                  {submitState === 'fallback' && (
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={mailtoFallbackHref}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-bold text-accent-ink hover:bg-accent-hover"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open prefilled email</span>
                      </a>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-ink hover:border-accent"
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action buttons row */}
        <div className="grid grid-cols-1 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-accent-ink transition-colors hover:bg-accent-hover disabled:opacity-60 sm:w-auto"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{submitting ? 'Sending...' : submitLabel}</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-border-strong bg-canvas px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent-text sm:w-auto"
          >
            <MessageSquare className="h-4 w-4 text-accent-text" aria-hidden="true" />
            <span>{whatsappLabel}</span>
          </a>

          <a
            href={phoneHref}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-border-strong bg-canvas px-5 py-3 text-sm font-semibold text-ink tabular-nums transition-colors hover:border-accent hover:text-accent-text sm:w-auto"
          >
            <Phone className="h-4 w-4 text-accent-text" aria-hidden="true" />
            <span>{callLabel}</span>
          </a>
        </div>
      </form>
    </div>
  );
}

