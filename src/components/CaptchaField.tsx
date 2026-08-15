"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

export type CaptchaCopy = {
  label: string;
  placeholder: string;
  refresh: string;
  invalid: string;
};

export type CaptchaHandle = {
  validate: () => boolean;
  reset: () => void;
};

type Props = {
  copy: CaptchaCopy;
  id?: string;
};

function makeCaptchaCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function drawCaptcha(canvas: HTMLCanvasElement, code: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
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
}

export const CaptchaField = forwardRef<CaptchaHandle, Props>(function CaptchaField(
  { copy, id = "captcha" },
  ref,
) {
  const [captchaCode, setCaptchaCode] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const refreshCaptcha = useCallback(() => {
    const code = makeCaptchaCode();
    setCaptchaCode(code);
    setCaptchaInput("");
    setCaptchaError(false);
    requestAnimationFrame(() => {
      if (canvasRef.current) drawCaptcha(canvasRef.current, code);
    });
  }, []);

  useEffect(() => {
    refreshCaptcha();
  }, [refreshCaptcha]);

  useImperativeHandle(ref, () => ({
    validate: () => {
      if (captchaInput.trim().toUpperCase() !== captchaCode) {
        setCaptchaError(true);
        refreshCaptcha();
        return false;
      }
      setCaptchaError(false);
      return true;
    },
    reset: refreshCaptcha,
  }));

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-[var(--iris-ink)]"
      >
        {copy.label}
        <span className="ml-0.5 text-[var(--ulogix-red)]" aria-hidden>
          *
        </span>
      </label>
      <div className="mt-1.5 flex flex-wrap items-center gap-3">
        <input
          id={id}
          name={id}
          required
          value={captchaInput}
          onChange={(e) => {
            setCaptchaInput(e.target.value);
            setCaptchaError(false);
          }}
          placeholder={copy.placeholder}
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
          {copy.refresh}
        </button>
      </div>
      {captchaError ? (
        <p className="mt-1.5 text-xs text-[var(--iris-steel)]">{copy.invalid}</p>
      ) : null}
    </div>
  );
});
