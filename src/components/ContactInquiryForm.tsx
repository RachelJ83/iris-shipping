"use client";

import { FormEvent, useRef, useState } from "react";
import { CaptchaField, type CaptchaHandle } from "@/components/CaptchaField";
import type { Dictionary } from "@/content/types";

type Props = {
  copy: Dictionary["contact"]["form"];
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldClass =
  "mt-1.5 w-full rounded-md border border-[var(--iris-navy)]/15 bg-white px-3.5 py-2.5 text-sm text-[var(--iris-ink)] outline-none transition placeholder:text-[var(--iris-steel)] focus:border-[var(--ulogix-red)] focus:ring-2 focus:ring-[var(--ulogix-red)]/15";

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-[var(--iris-ink)]"
    >
      {children}
      {required ? (
        <span className="ml-0.5 text-[var(--ulogix-red)]" aria-hidden>
          *
        </span>
      ) : null}
    </label>
  );
}

export function ContactInquiryForm({ copy }: Props) {
  const captchaRef = useRef<CaptchaHandle>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [submitError, setSubmitError] = useState("");
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const emailInvalid = emailTouched && email.length > 0 && !EMAIL_RE.test(email);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEmailTouched(true);
    setSubmitError("");
    if (!EMAIL_RE.test(email)) return;
    if (!captchaRef.current?.validate()) return;

    const form = e.currentTarget;
    const payload = new FormData(form);
    payload.set("kind", "contact");
    payload.set("email", email);

    setStatus("submitting");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", body: payload });
      if (!res.ok) throw new Error("send_failed");
      setStatus("success");
    } catch {
      setStatus("idle");
      setSubmitError(copy.submitError);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-[var(--ulogix-red)]/20 bg-white p-8 text-center shadow-sm md:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ulogix-red)]/10 text-[var(--ulogix-red)]">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ulogix-deep)]">
          {copy.successTitle}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--iris-steel)]">
          {copy.successBody}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-black/5 bg-white p-6 shadow-sm md:p-8"
    >
      <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ulogix-deep)] md:text-2xl">
        {copy.title}
      </h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name" required>
            {copy.fields.name}
          </Label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldClass}
          />
        </div>
        <div>
          <Label htmlFor="contact-company" required>
            {copy.fields.company}
          </Label>
          <input
            id="contact-company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            className={fieldClass}
          />
        </div>
        <div>
          <Label htmlFor="contact-email" required>
            {copy.fields.email}
          </Label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setEmailTouched(true)}
            autoComplete="email"
            placeholder={copy.placeholders.email}
            className={fieldClass}
            aria-invalid={emailInvalid}
          />
          {emailInvalid ? (
            <p className="mt-1.5 text-xs text-[var(--ulogix-red)]">
              {copy.emailInvalid}
            </p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="contact-phone" required>
            {copy.fields.phone}
          </Label>
          <div className="mt-1.5 flex overflow-hidden rounded-md border border-[var(--iris-navy)]/15 focus-within:border-[var(--ulogix-red)] focus-within:ring-2 focus-within:ring-[var(--ulogix-red)]/15">
            <span className="flex shrink-0 items-center bg-[var(--iris-mist)] px-3 text-sm font-medium text-[var(--iris-steel)]">
              {copy.phonePrefix}
            </span>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              placeholder={copy.placeholders.phone}
              className="w-full border-0 bg-white px-3.5 py-2.5 text-sm text-[var(--iris-ink)] outline-none placeholder:text-[var(--iris-steel)]"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="contact-service" required>
            {copy.fields.serviceType}
          </Label>
          <select
            id="contact-service"
            name="serviceType"
            required
            defaultValue=""
            className={fieldClass}
          >
            {copy.serviceTypes.map((opt) => (
              <option key={opt.value || "default"} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="contact-message" required>
            {copy.fields.message}
          </Label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder={copy.placeholders.message}
            className={`${fieldClass} resize-y min-h-[120px]`}
          />
        </div>
      </div>

      <div className="mt-6 border-t border-[var(--iris-navy)]/10 pt-6">
        <CaptchaField
          ref={captchaRef}
          id="contact-captcha"
          copy={{
            label: copy.fields.captcha,
            placeholder: copy.placeholders.captcha,
            refresh: copy.captchaRefresh,
            invalid: copy.captchaInvalid,
          }}
        />
      </div>

      <div className="mt-8 flex flex-col items-stretch gap-3 sm:items-end">
        {submitError ? (
          <p className="w-full text-sm text-[var(--ulogix-red)]">{submitError}</p>
        ) : null}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center border border-[var(--ulogix-red)] bg-[var(--ulogix-red)] px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--ulogix-deep)] hover:shadow-lg disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? copy.submitting : copy.submit}
        </button>
      </div>
    </form>
  );
}
