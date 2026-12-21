"use client";

import { useId, useState } from "react";
import { Mail, Copy, Check, AlertCircle } from "lucide-react";
import { getPersonalInfo } from "@/data/personal";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";

interface FormState {
  name: string;
  email: string;
  projectTypeIndex: number;
  message: string;
}

type FormErrors = Partial<Record<"name" | "email" | "message", boolean>>;

export function ContactForm() {
  const { locale } = useLocale();
  const info = getPersonalInfo(locale);
  const f = getSiteCopy(locale).sections.contact.form;

  const idPrefix = useId();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    projectTypeIndex: 0,
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  type StatusKey = Extract<keyof typeof f, `status${string}`>;
  const [status, setStatus] = useState<StatusKey | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const selectedProjectType =
    f.projectTypes[form.projectTypeIndex] ?? f.projectTypes[0]!;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = true;
    }
    if (form.message.trim().length < 15) {
      next.message = true;
    }
    return next;
  };

  const buildBriefText = () =>
    [
      `${f.briefFieldName}: ${form.name.trim()}`,
      `${f.briefFieldEmail}: ${form.email.trim()}`,
      `${f.briefFieldType}: ${selectedProjectType}`,
      "",
      form.message.trim(),
    ].join("\n");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("statusFixFields");
      return;
    }

    const subject = encodeURIComponent(
      `[Blue Canvas Design] ${selectedProjectType} — ${form.name.trim()}`
    );
    const body = encodeURIComponent(buildBriefText());
    const mailtoUrl = `mailto:${info.email}?subject=${subject}&body=${body}`;

    setStatus("statusOpeningMail");
    window.location.assign(mailtoUrl);
  };

  const handleCopyBrief = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("statusFixCopy");
      return;
    }
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopiedBrief(true);
      setStatus("statusCopiedPrefix");
      window.setTimeout(() => setCopiedBrief(false), 2600);
    } catch {
      setStatus("statusClipboardBlocked");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label={f.ariaLabel}
      className="space-y-5 border border-border bg-paper p-6 md:p-8"
    >
      <div className="space-y-1 border-b border-border pb-4">
        <p className="micro-label text-vermilion-ink">{f.eyebrow}</p>
        <p className="text-xs leading-relaxed text-muted-text">
          {f.transparencyNote}
        </p>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-name`}
          className="block font-mono-tech text-xs uppercase tracking-wider text-ink"
        >
          {f.nameLabel}{" "}
          <span aria-hidden="true" className="text-vermilion-ink">
            *
          </span>
        </label>
        <input
          id={`${idPrefix}-name`}
          name="name"
          type="text"
          autoComplete="name"
          required
          value={form.name}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, name: e.target.value }));
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
          placeholder={f.namePlaceholder}
          className="mt-2 min-h-12 w-full rounded-[2px] border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink"
        />
        {errors.name ? (
          <p
            id={`${idPrefix}-name-error`}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-vermilion-ink"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{f.nameError}</span>
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-email`}
          className="block font-mono-tech text-xs uppercase tracking-wider text-ink"
        >
          {f.emailLabel}{" "}
          <span aria-hidden="true" className="text-vermilion-ink">
            *
          </span>
        </label>
        <input
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, email: e.target.value }));
            if (errors.email)
              setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={
            errors.email ? `${idPrefix}-email-error` : undefined
          }
          placeholder={f.emailPlaceholder}
          className="mt-2 min-h-12 w-full rounded-[2px] border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink"
        />
        {errors.email ? (
          <p
            id={`${idPrefix}-email-error`}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-vermilion-ink"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{f.emailError}</span>
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-type`}
          className="block font-mono-tech text-xs uppercase tracking-wider text-ink"
        >
          {f.typeLabel}{" "}
          <span aria-hidden="true" className="text-vermilion-ink">
            *
          </span>
        </label>
        <select
          id={`${idPrefix}-type`}
          name="projectType"
          value={form.projectTypeIndex}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              projectTypeIndex: Number(e.target.value),
            }))
          }
          className="mt-2 min-h-12 w-full rounded-[2px] border border-border bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink"
        >
          {f.projectTypes.map((type, index) => (
            <option key={type} value={index}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block font-mono-tech text-xs uppercase tracking-wider text-ink"
        >
          {f.messageLabel}{" "}
          <span aria-hidden="true" className="text-vermilion-ink">
            *
          </span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message)
              setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? `${idPrefix}-message-error` : undefined
          }
          placeholder={f.messagePlaceholder}
          className="mt-2 w-full rounded-[2px] border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink"
        />
        {errors.message ? (
          <p
            id={`${idPrefix}-message-error`}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-vermilion-ink"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{f.messageError}</span>
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button
          type="submit"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[2px] bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-vermilion"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>{f.submitButton}</span>
        </button>

        <button
          type="button"
          onClick={handleCopyBrief}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-ink px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper-alt"
        >
          {copiedBrief ? (
            <>
              <Check className="h-4 w-4 text-vermilion-ink" aria-hidden="true" />
              <span>{f.briefCopiedButton}</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>{f.copyBriefButton}</span>
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" className="min-h-5">
        {status ? (
          <p className="font-mono-tech text-xs text-muted-text">
            {status === "statusCopiedPrefix"
              ? `${f[status]} ${info.email}.`
              : f[status]}
          </p>
        ) : null}
      </div>
    </form>
  );
}
