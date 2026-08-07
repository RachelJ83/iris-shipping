"use client";

import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Dictionary } from "@/content/types";

type Props = {
  copy: Dictionary["quote"];
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.com$/i;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ACCEPT =
  ".pdf,.jpg,.jpeg,.png,.doc,.docx,application/pdf,image/jpeg,image/png,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const fieldClass =
  "mt-1.5 w-full rounded-md border border-[var(--iris-navy)]/15 bg-white px-3.5 py-2.5 text-sm text-[var(--iris-ink)] outline-none transition placeholder:text-[var(--iris-steel)] focus:border-[var(--ulogix-red)] focus:ring-2 focus:ring-[var(--ulogix-red)]/15";

const dateFieldClass = `${fieldClass} quote-date-input text-[var(--iris-steel)]`;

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

function makeCaptchaCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function QuoteForm({ copy }: Props) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [readyDate, setReadyDate] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [captchaCode, setCaptchaCode] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  }, []);

  const emailInvalid = emailTouched && email.length > 0 && !EMAIL_RE.test(email);

  const drawCaptcha = useCallback((code: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    // Same ink color for glyphs + noise so OCR / casual reading is harder
    const ink = "#4b5563";
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#e8eaed";
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 28; i += 1) {
      ctx.fillStyle = ink;
      ctx.globalAlpha = 0.18 + Math.random() * 0.22;
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 0.6 + Math.random() * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (let i = 0; i < 7; i += 1) {
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.35 + Math.random() * 0.35;
      ctx.lineWidth = 1 + Math.random() * 1.2;
      ctx.beginPath();
      ctx.moveTo(Math.random() * w, Math.random() * h);
      ctx.bezierCurveTo(
        Math.random() * w,
        Math.random() * h,
        Math.random() * w,
        Math.random() * h,
        Math.random() * w,
        Math.random() * h,
      );
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    ctx.font = "bold 24px ui-sans-serif, system-ui, sans-serif";
    ctx.textBaseline = "middle";
    for (let i = 0; i < code.length; i += 1) {
      const x = 16 + i * 28;
      const y = h / 2 + (Math.random() * 10 - 5);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((Math.random() * 0.55 - 0.27) * Math.PI);
      ctx.fillStyle = ink;
      ctx.globalAlpha = 0.75 + Math.random() * 0.25;
      ctx.fillText(code[i], 0, 0);
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    // Overlay more same-color strokes across the glyphs
    for (let i = 0; i < 3; i += 1) {
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(4, Math.random() * h);
      ctx.lineTo(w - 4, Math.random() * h);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }, []);

  const refreshCaptcha = useCallback(() => {
    const code = makeCaptchaCode();
    setCaptchaCode(code);
    setCaptchaInput("");
    setCaptchaError(false);
    requestAnimationFrame(() => drawCaptcha(code));
  }, [drawCaptcha]);

  useEffect(() => {
    refreshCaptcha();
  }, [refreshCaptcha]);

  function onFilesSelected(list: FileList | null) {
    if (!list?.length) return;
    const next = [...files];
    for (const file of Array.from(list)) {
      if (file.size > MAX_FILE_BYTES) continue;
      if (next.some((f) => f.name === file.name && f.size === file.size)) continue;
      next.push(file);
    }
    setFiles(next.slice(0, 8));
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setEmailTouched(true);
    if (!EMAIL_RE.test(email)) return;
    if (!form.reportValidity()) return;
    if (captchaInput.trim().toUpperCase() !== captchaCode) {
      setCaptchaError(true);
      refreshCaptcha();
      return;
    }
    setStatus("submitting");
    window.setTimeout(() => setStatus("success"), 450);
  }

  if (status === "success") {
    return (
      <div className="rounded-lg bg-white p-8 text-center ring-1 ring-[var(--iris-navy)]/10 md:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ulogix-red)]/10 text-2xl text-[var(--ulogix-red)]">
          ✓
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ulogix-red)]">
          IRIS SHIPPING
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--iris-navy)] md:text-3xl">
          {copy.successTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[var(--iris-steel)] md:text-base">
          {copy.successBody}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setEmail("");
            setEmailTouched(false);
            setReadyDate("");
            setFiles([]);
            refreshCaptcha();
          }}
          className="mt-8 inline-flex bg-[var(--ulogix-deep)] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[var(--ulogix-red)]"
        >
          {copy.reset}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-10 rounded-lg bg-white p-6 ring-1 ring-[var(--iris-navy)]/10 md:p-10"
    >
      {/* Contact */}
      <fieldset className="space-y-5">
        <legend className="flex w-full items-center gap-3 border-b border-[var(--iris-navy)]/10 pb-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--iris-navy)]">
          <span className="flex h-7 w-7 items-center justify-center bg-[var(--ulogix-red)] text-xs font-bold text-white">
            01
          </span>
          {copy.sections.contact}
        </legend>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <Label htmlFor="company" required>
              {copy.fields.company}
            </Label>
            <input id="company" name="company" required className={fieldClass} />
          </div>
          <div>
            <Label htmlFor="pic" required>
              {copy.fields.pic}
            </Label>
            <input id="pic" name="pic" required className={fieldClass} />
          </div>
          <div>
            <Label htmlFor="phone" required>
              {copy.fields.phone}
            </Label>
            <div className="mt-1.5 flex overflow-hidden rounded-md border border-[var(--iris-navy)]/15 focus-within:border-[var(--ulogix-red)] focus-within:ring-2 focus-within:ring-[var(--ulogix-red)]/15">
              <span className="flex shrink-0 items-center bg-[var(--iris-mist)] px-3 text-sm font-medium text-[var(--iris-steel)]">
                {copy.phonePrefix}
              </span>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                placeholder={copy.placeholders.phone}
                className="w-full border-0 bg-white px-3.5 py-2.5 text-sm text-[var(--iris-ink)] outline-none placeholder:text-[var(--iris-steel)]"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="email" required>
              {copy.fields.email}
            </Label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setEmailTouched(true)}
              placeholder="name@company.com"
              pattern="[^\s@]+@[^\s@]+\.com"
              className={fieldClass}
            />
            {emailInvalid ? (
              <p className="mt-1.5 text-xs text-[var(--iris-steel)]">
                {copy.emailInvalid}
              </p>
            ) : null}
          </div>
        </div>
      </fieldset>

      {/* Cargo */}
      <fieldset className="space-y-5">
        <legend className="flex w-full items-center gap-3 border-b border-[var(--iris-navy)]/10 pb-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--iris-navy)]">
          <span className="flex h-7 w-7 items-center justify-center bg-[var(--ulogix-red)] text-xs font-bold text-white">
            02
          </span>
          {copy.sections.cargo}
        </legend>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <Label htmlFor="cargo" required>
              {copy.fields.cargo}
            </Label>
            <input
              id="cargo"
              name="cargo"
              required
              placeholder={copy.placeholders.cargo}
              className={fieldClass}
            />
          </div>
          <div>
            <Label htmlFor="quantity" required>
              {copy.fields.quantity}
            </Label>
            <input
              id="quantity"
              name="quantity"
              type="number"
              min={1}
              step={1}
              required
              placeholder={copy.placeholders.quantity}
              className={fieldClass}
            />
          </div>
          <div>
            <Label htmlFor="weight" required>
              {copy.fields.weight}
            </Label>
            <input
              id="weight"
              name="weight"
              type="number"
              min={0}
              step="0.01"
              required
              placeholder={copy.placeholders.weight}
              className={fieldClass}
            />
          </div>
          <div>
            <Label htmlFor="volume" required>
              {copy.fields.volume}
            </Label>
            <input
              id="volume"
              name="volume"
              type="number"
              min={0}
              step="0.01"
              required
              placeholder={copy.placeholders.volume}
              className={fieldClass}
            />
          </div>
          <div>
            <Label htmlFor="pol" required>
              {copy.fields.pol}
            </Label>
            <input
              id="pol"
              name="pol"
              list="quote-port-suggestions"
              required
              placeholder={copy.placeholders.port}
              className={fieldClass}
              autoComplete="off"
            />
          </div>
          <div>
            <Label htmlFor="pod" required>
              {copy.fields.pod}
            </Label>
            <input
              id="pod"
              name="pod"
              list="quote-port-suggestions"
              required
              placeholder={copy.placeholders.port}
              className={fieldClass}
              autoComplete="off"
            />
          </div>
          <datalist id="quote-port-suggestions">
            {[
              "Shanghai / 上海",
              "Ningbo / 宁波",
              "Qingdao / 青岛",
              "Tianjin / 天津",
              "Guangzhou / 广州",
              "Shenzhen / 深圳",
              "Xiamen / 厦门",
              "Dalian / 大连",
              "Singapore",
              "Busan",
              "Rotterdam",
              "Hamburg",
              "Antwerp",
              "Callao",
              "Guayaquil",
              "Santos",
              "Buenos Aires",
              "Lagos",
              "Tema",
              "Durban",
              "Jakarta",
              "Ho Chi Minh",
              "Bangkok",
              "Dubai / Jebel Ali",
            ].map((port) => (
              <option key={port} value={port} />
            ))}
          </datalist>
          <div className="md:col-span-2">
            <p className="text-sm font-medium text-[var(--iris-ink)]">
              {copy.fields.ldTerm}
              <span className="ml-0.5 text-[var(--ulogix-red)]" aria-hidden>
                *
              </span>
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {copy.ldOptions.map((opt) => (
                <label
                  key={opt.value}
                  className="flex cursor-pointer items-start gap-2.5 rounded-md border border-[var(--iris-navy)]/12 bg-[var(--iris-mist)]/60 px-3 py-2.5 text-sm text-[var(--iris-ink)] transition hover:border-[var(--ulogix-red)]/40 has-[:checked]:border-[var(--ulogix-red)] has-[:checked]:bg-white has-[:checked]:ring-1 has-[:checked]:ring-[var(--ulogix-red)]/30"
                >
                  <input
                    type="radio"
                    name="ldTerm"
                    value={opt.value}
                    required
                    className="mt-0.5 accent-[var(--ulogix-red)]"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </fieldset>

      {/* Schedule */}
      <fieldset className="space-y-5">
        <legend className="flex w-full items-center gap-3 border-b border-[var(--iris-navy)]/10 pb-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--iris-navy)]">
          <span className="flex h-7 w-7 items-center justify-center bg-[var(--ulogix-red)] text-xs font-bold text-white">
            03
          </span>
          {copy.sections.schedule}
        </legend>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <Label htmlFor="readyDate" required>
              {copy.fields.readyDate}
            </Label>
            <input
              id="readyDate"
              name="readyDate"
              type="date"
              required
              min={minDate}
              value={readyDate}
              onChange={(e) => setReadyDate(e.target.value)}
              className={
                readyDate
                  ? `${fieldClass} text-[var(--iris-ink)]`
                  : dateFieldClass
              }
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="remarks">{copy.fields.remarks}</Label>
            <textarea
              id="remarks"
              name="remarks"
              rows={4}
              placeholder={copy.placeholders.remarks}
              className={`${fieldClass} resize-y`}
            />
          </div>
          <div className="md:col-span-2">
            <p className="text-sm font-medium text-[var(--iris-ink)]">
              {copy.fields.attachments}
            </p>
            <p className="mt-1 text-xs text-[var(--iris-steel)]">
              {copy.attachmentsHint}
            </p>
            <p className="mt-0.5 text-xs text-[var(--iris-steel)]">
              {copy.attachmentsTypes}
            </p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept={ACCEPT}
              className="sr-only"
              onChange={(e) => onFilesSelected(e.target.files)}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-3 inline-flex items-center gap-2 rounded-md border border-[var(--iris-navy)]/20 bg-[var(--iris-mist)] px-4 py-2.5 text-sm font-medium text-[var(--iris-navy)] transition hover:border-[var(--ulogix-red)]/40 hover:bg-white"
            >
              {copy.attachmentsButton}
            </button>
            {files.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {files.map((file) => (
                  <li
                    key={`${file.name}-${file.size}`}
                    className="flex items-center justify-between gap-3 rounded-md border border-[var(--iris-navy)]/10 bg-[var(--iris-mist)]/50 px-3 py-2 text-sm"
                  >
                    <span className="truncate text-[var(--iris-ink)]">
                      {file.name}
                      <span className="ml-2 text-xs text-[var(--iris-steel)]">
                        ({(file.size / 1024).toFixed(0)} KB)
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFiles((prev) => prev.filter((f) => f !== file))
                      }
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded text-lg leading-none text-[var(--ulogix-red)] transition hover:bg-[var(--ulogix-red)]/10"
                      aria-label={copy.attachmentsRemove}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </fieldset>

      {/* Submit */}
      <div className="space-y-5 border-t border-[var(--iris-navy)]/10 pt-6">
        <div>
          <Label htmlFor="captcha" required>
            {copy.fields.captcha}
          </Label>
          <div className="mt-1.5 flex flex-wrap items-center gap-3">
            <input
              id="captcha"
              name="captcha"
              required
              value={captchaInput}
              onChange={(e) => {
                setCaptchaInput(e.target.value);
                setCaptchaError(false);
              }}
              placeholder={copy.placeholders.captcha}
              autoComplete="off"
              className="w-40 rounded-md border border-[var(--iris-navy)]/15 bg-white px-3.5 py-2.5 text-sm text-[var(--iris-ink)] outline-none placeholder:text-[var(--iris-steel)] focus:border-[var(--ulogix-red)] focus:ring-2 focus:ring-[var(--ulogix-red)]/15"
            />
            <canvas
              ref={canvasRef}
              width={128}
              height={44}
              className="rounded-md border border-[var(--iris-navy)]/10"
              aria-hidden
            />
            <button
              type="button"
              onClick={refreshCaptcha}
              className="text-xs font-medium text-[var(--iris-steel)] underline-offset-2 hover:text-[var(--ulogix-red)] hover:underline"
            >
              {copy.captchaRefresh}
            </button>
          </div>
          {captchaError ? (
            <p className="mt-1.5 text-xs text-[var(--iris-steel)]">
              {copy.captchaInvalid}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex bg-[var(--ulogix-red)] px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[var(--ulogix-deep)] disabled:cursor-wait disabled:opacity-70"
          >
            {status === "submitting" ? copy.submitting : copy.submit}
          </button>
          <p className="text-xs text-[var(--iris-steel)]">
            <span className="text-[var(--ulogix-red)]">*</span> {copy.required}
          </p>
        </div>

        <p className="text-xs leading-relaxed text-[var(--iris-steel)]">
          {copy.privacy}
        </p>
      </div>
    </form>
  );
}
