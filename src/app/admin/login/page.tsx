"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "登录失败");
        return;
      }
      router.replace("/admin/schedule");
      router.refresh();
    } catch {
      setError("网络错误，请重试");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0f172a] px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-xl bg-white p-8 shadow-xl"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ulogix-red)]">
          IRIS Shipping
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--ulogix-deep)]">
          船期后台登录
        </h1>
        <label className="mt-6 block text-sm text-gray-600">
          账号
          <input
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-[var(--ulogix-deep)] outline-none focus:border-[var(--ulogix-red)]"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
        </label>
        <label className="mt-4 block text-sm text-gray-600">
          密码
          <input
            type="password"
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-[var(--ulogix-deep)] outline-none focus:border-[var(--ulogix-red)]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="mt-6 w-full rounded-md bg-[var(--ulogix-red)] py-2.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          {pending ? "登录中…" : "登录"}
        </button>
      </form>
    </div>
  );
}
