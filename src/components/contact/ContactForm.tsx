"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { contactSchema, inquiryTypes, productInterests, type FieldErrors } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type Status = { state: "idle" } | { state: "submitting" } | { state: "success"; reference: string } | { state: "error"; message: string };

const fieldBase =
  "w-full rounded-xl border bg-mist/60 px-4 text-[0.875rem] text-ink placeholder:text-muted transition-colors focus:bg-white focus:outline-none focus:ring-4 focus:ring-fe-blue/15";

type Mode = "contact" | "account" | "feedback";

/**
 * One accessible enquiry form, three uses:
 *  - contact: topic + message
 *  - account: account-opening enquiry with products of interest (as on the official “Open an Account” form)
 *  - feedback: name, email, phone and message
 */
export function ContactForm({ mode = "contact" }: { mode?: Mode }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  function readForm(form: HTMLFormElement) {
    const fd = new FormData(form);
    return {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      type: mode === "account" ? "Account opening" : mode === "feedback" ? "Feedback" : String(fd.get("type") ?? ""),
      message: String(fd.get("message") ?? ""),
      interests: fd.getAll("interests").map(String),
      consent: fd.get("consent") === "on",
      company: String(fd.get("company") ?? ""),
    };
  }

  function focusFirstError(errs: FieldErrors) {
    const first = Object.keys(errs)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = readForm(e.currentTarget);
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const errs: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && key !== "company" && !errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      setStatus({ state: "idle" });
      focusFirstError(errs);
      return;
    }
    setErrors({});
    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as { ok: boolean; reference?: string; error?: string; fieldErrors?: FieldErrors };
      if (json.ok) {
        setStatus({ state: "success", reference: json.reference ?? "" });
        formRef.current?.reset();
      } else {
        if (json.fieldErrors) {
          setErrors(json.fieldErrors);
          focusFirstError(json.fieldErrors);
        }
        setStatus({ state: "error", message: json.error ?? "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ state: "error", message: "Network error. Please check your connection, or email fes@fesecurities.in." });
    }
  }

  const describedBy = (name: keyof FieldErrors, hint?: boolean) =>
    [errors[name] ? id(`${name}-error`) : null, hint ? id(`${name}-hint`) : null].filter(Boolean).join(" ") || undefined;

  const border = (name: keyof FieldErrors) => (errors[name] ? "border-red-600" : "border-line-strong focus:border-fe-blue");

  if (status.state === "success") {
    return (
      <div role="status" aria-live="polite" className="py-10">
        <CircleCheck aria-hidden="true" className="size-8 text-fe-green" />
        <h3 className="mt-4 text-2xl font-semibold">Thank you, we have received your message.</h3>
        <p className="mt-2 max-w-md text-[0.9375rem] leading-relaxed text-body">
          Our team will get back to you during office hours (Monday to Saturday, 9:00 AM to 6:00 PM). Your reference number is{" "}
          <span className="num font-medium text-ink">{status.reference}</span>.
        </p>
        <button type="button" onClick={() => setStatus({ state: "idle" })} className="link mt-6 cursor-pointer text-[0.9375rem] font-medium">
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status.state === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={id("required-note")} className="space-y-5">
      <p id={id("required-note")} className="text-[0.8125rem] text-muted">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor={id("name")} required error={errors.name} errorId={id("name-error")}>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={cn(fieldBase, "h-11", border("name"))}
          />
        </Field>
        <Field label="Email" htmlFor={id("email")} required error={errors.email} errorId={id("email-error")}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={cn(fieldBase, "h-11", border("email"))}
          />
        </Field>
        <Field label="Phone" htmlFor={id("phone")} error={errors.phone} errorId={id("phone-error")} hint="Optional" hintId={id("phone-hint")}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone", true)}
            className={cn(fieldBase, "h-11", border("phone"))}
          />
        </Field>
        {mode === "contact" && (
        <Field label="Topic" htmlFor={id("type")} required error={errors.type} errorId={id("type-error")}>
          <select
            id={id("type")}
            name="type"
            required
            aria-required="true"
            aria-invalid={!!errors.type}
            aria-describedby={describedBy("type")}
            defaultValue=""
            className={cn(
              fieldBase,
              "h-11 cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%2363708a%22 stroke-width=%222%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[position:right_0.85rem_center] bg-no-repeat pr-10",
              border("type"),
            )}
          >
            <option value="" disabled>
              Select a topic
            </option>
            {inquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        )}
      </div>

      {mode === "account" && (
        <fieldset>
          <legend className="mb-2 text-[0.875rem] font-medium text-ink">Products you are interested in</legend>
          <div className="flex flex-wrap gap-2">
            {productInterests.map((p) => (
              <label
                key={p}
                className="group relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-white px-3.5 py-2 text-[0.8125rem] font-medium text-body transition-colors has-[:checked]:border-fe-blue has-[:checked]:bg-fe-blue-50 has-[:checked]:text-fe-blue-dark has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-fe-blue/20"
              >
                <input type="checkbox" name="interests" value={p} className="size-3.5 cursor-pointer accent-fe-blue" />
                {p}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <Field
        label={mode === "account" ? "Anything we should know?" : "Message"}
        htmlFor={id("message")}
        required={mode !== "account"}
        hint={mode === "account" ? "Optional" : undefined}
        hintId={id("message-hint")}
        error={errors.message}
        errorId={id("message-error")}
      >
        <textarea
          id={id("message")}
          name="message"
          rows={mode === "account" ? 3 : 5}
          required={mode !== "account"}
          aria-required={mode !== "account"}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          maxLength={2000}
          className={cn(fieldBase, "resize-y py-2.5", border("message"))}
        />
      </Field>

      {/* Honeypot, hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[0.9375rem] leading-relaxed text-body">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? id("consent-error") : undefined}
            className="mt-1 size-4 shrink-0 cursor-pointer accent-fe-blue"
          />
          {mode === "feedback"
            ? "I agree that FE Securities may contact me by email or phone about this feedback."
            : "I agree that FE Securities may contact me by email or phone about this enquiry."}
        </label>
        {errors.consent && <ErrorText id={id("consent-error")}>{errors.consent}</ErrorText>}
      </div>

      <div aria-live="assertive">
        {status.state === "error" && (
          <p className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[0.875rem] text-red-900">
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {status.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-fe-blue px-8 text-[0.875rem] font-medium text-white shadow-[0_8px_20px_-10px_rgba(27,120,179,0.7)] transition-colors hover:bg-fe-blue-dark disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {submitting ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Sending
          </>
        ) : mode === "account" ? (
          "Request a call back"
        ) : mode === "feedback" ? (
          "Send feedback"
        ) : (
          "Send message"
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  error,
  errorId,
  hint,
  hintId,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  errorId: string;
  hint?: string;
  hintId?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label htmlFor={htmlFor} className="text-[0.875rem] font-medium text-ink">
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
        {hint && (
          <span id={hintId} className="text-[0.8125rem] text-muted">
            {hint}
          </span>
        )}
      </div>
      {children}
      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] text-red-700">
      <CircleAlert aria-hidden="true" className="size-3.5" />
      {children}
    </p>
  );
}
