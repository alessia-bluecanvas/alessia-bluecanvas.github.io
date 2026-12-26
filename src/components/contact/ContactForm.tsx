"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Mail, Copy, Check, AlertCircle, Loader2 } from "lucide-react";
import { getPersonalInfo } from "@/data/personal";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";

interface FormState {
  name: string;
  email: string;
  projectTypeIndex: number;
  message: string;
  website: string; // Honeypot field (hidden from real users)
}

type FormErrors = Partial<Record<"name" | "email" | "message", boolean>>;

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      language?: string;
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const CONTACT_API_URL = (process.env.NEXT_PUBLIC_CONTACT_API_URL ?? "").trim();
const TURNSTILE_SITE_KEY = (
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""
).trim();

const TURNSTILE_SCRIPT_ID = "cf-turnstile-script";

function currentTimeMs(): number {
  return Date.now();
}

export function ContactForm() {
  const { locale } = useLocale();
  const info = getPersonalInfo(locale);
  const f = getSiteCopy(locale).sections.contact.form;

  const hasApi = CONTACT_API_URL.length > 0;
  const hasTurnstile = hasApi && TURNSTILE_SITE_KEY.length > 0;

  const idPrefix = useId();
  const mountedAtRef = useRef<number>(0);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    projectTypeIndex: 0,
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  type StatusKey = Extract<keyof typeof f, `status${string}`>;
  const [status, setStatus] = useState<StatusKey | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  useEffect(() => {
    mountedAtRef.current = currentTimeMs();
  }, []);

  useEffect(() => {
    if (!hasTurnstile) return;
    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !turnstileContainerRef.current || !window.turnstile) {
        return;
      }
      if (turnstileWidgetIdRef.current) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
      turnstileWidgetIdRef.current = window.turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "light",
          language: locale,
          callback: (token) => setTurnstileToken(token),
          "expired-callback": () => setTurnstileToken(""),
          "error-callback": () => setTurnstileToken(""),
        }
      );
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      let script = document.getElementById(
        TURNSTILE_SCRIPT_ID
      ) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = TURNSTILE_SCRIPT_ID;
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", renderWidget);
      return () => {
        cancelled = true;
        script?.removeEventListener("load", renderWidget);
        if (turnstileWidgetIdRef.current && window.turnstile) {
          window.turnstile.remove(turnstileWidgetIdRef.current);
          turnstileWidgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [hasTurnstile, locale]);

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

  const resetTurnstile = () => {
    setTurnstileToken("");
    if (turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("statusFixFields");
      return;
    }

    // Fallback to mailto draft if Worker URL is not configured yet
    if (!hasApi) {
      const subject = encodeURIComponent(
        `[Blue Canvas Design] ${selectedProjectType} — ${form.name.trim()}`
      );
      const body = encodeURIComponent(buildBriefText());
      const mailtoUrl = `mailto:${info.email}?subject=${subject}&body=${body}`;
      setStatus("statusOpeningMail");
      window.location.assign(mailtoUrl);
      return;
    }

    if (hasTurnstile && !turnstileToken) {
      setStatus("statusCaptchaRequired");
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          projectType: selectedProjectType,
          message: form.message.trim(),
          website: form.website,
          elapsedMs: mountedAtRef.current
            ? currentTimeMs() - mountedAtRef.current
            : 5000,
          turnstileToken: hasTurnstile ? turnstileToken : undefined,
        }),
      });

      if (response.ok) {
        setForm({
          name: "",
          email: "",
          projectTypeIndex: 0,
          message: "",
          website: "",
        });
        setErrors({});
        mountedAtRef.current = currentTimeMs();
        resetTurnstile();
        setStatus("statusSent");
        return;
      }

      if (response.status === 429) {
        setStatus("statusRateLimited");
        return;
      }

      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (
        data?.error === "captcha_failed" ||
        data?.error === "captcha_required"
      ) {
        resetTurnstile();
        setStatus("statusCaptchaRequired");
        return;
      }

      setStatus("statusSendErrorPrefix");
    } catch {
      setStatus("statusSendErrorPrefix");
    } finally {
      setIsSubmitting(false);
    }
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

  const isErrorStatus =
    status === "statusFixFields" ||
    status === "statusFixCopy" ||
    status === "statusRateLimited" ||
    status === "statusCaptchaRequired" ||
    status === "statusSendErrorPrefix" ||
    status === "statusClipboardBlocked";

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
          {hasApi ? f.transparencyNote : f.fallbackNote}
        </p>
      </div>

      {/* Honeypot anti-spam field — invisible to real users */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`${idPrefix}-website`}>{f.honeypotLabel}</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, website: e.target.value }))
          }
        />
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
          maxLength={120}
          required
          disabled={isSubmitting}
          value={form.name}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, name: e.target.value }));
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
          placeholder={f.namePlaceholder}
          className="mt-2 min-h-12 w-full rounded-[2px] border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink disabled:opacity-60"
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
          maxLength={254}
          required
          disabled={isSubmitting}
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
          className="mt-2 min-h-12 w-full rounded-[2px] border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink disabled:opacity-60"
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
          disabled={isSubmitting}
          value={form.projectTypeIndex}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              projectTypeIndex: Number(e.target.value),
            }))
          }
          className="mt-2 min-h-12 w-full rounded-[2px] border border-border bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink disabled:opacity-60"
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
          maxLength={3000}
          required
          disabled={isSubmitting}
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
          className="mt-2 w-full rounded-[2px] border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink disabled:opacity-60"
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

      {hasTurnstile ? (
        <div ref={turnstileContainerRef} className="min-h-[65px]" />
      ) : null}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[2px] bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-vermilion disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{f.submittingButton}</span>
            </>
          ) : (
            <>
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{hasApi ? f.submitButton : f.fallbackSubmitButton}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleCopyBrief}
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-ink px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper-alt disabled:opacity-60"
        >
          {copiedBrief ? (
            <>
              <Check
                className="h-4 w-4 text-vermilion-ink"
                aria-hidden="true"
              />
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
          <p
            className={`font-mono-tech text-xs ${
              status === "statusSent"
                ? "text-ink"
                : isErrorStatus
                  ? "text-vermilion-ink"
                  : "text-muted-text"
            }`}
          >
            {status === "statusCopiedPrefix" ||
            status === "statusSendErrorPrefix"
              ? `${f[status]} ${info.email}.`
              : f[status]}
          </p>
        ) : null}
      </div>
    </form>
  );
}
