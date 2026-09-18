"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { ScheduleArea, ScheduleRow } from "@/content/schedule";

function emptyRow(): ScheduleRow {
  return { vessel: "", laycan: "", lp: "", dp: [] };
}

export function AdminScheduleEditor({ initial }: { initial: ScheduleArea[] }) {
  const router = useRouter();
  const [areas, setAreas] = useState(initial);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [pending, setPending] = useState(false);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  function showToast(type: "ok" | "err", text: string) {
    setToast({ type, text });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  }

  function updateArea(id: string, patch: Partial<ScheduleArea>) {
    setAreas((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  }

  function updateRow(id: string, index: number, patch: Partial<ScheduleRow>) {
    setAreas((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const rows = a.rows.map((row, i) => (i === index ? { ...row, ...patch } : row));
        return { ...a, rows };
      }),
    );
  }

  function addRow(id: string) {
    setAreas((prev) =>
      prev.map((a) => (a.id === id ? { ...a, rows: [...a.rows, emptyRow()] } : a)),
    );
  }

  function removeRow(id: string, index: number) {
    setAreas((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, rows: a.rows.filter((_, i) => i !== index) } : a,
      ),
    );
  }

  async function save() {
    if (pending) return;
    setPending(true);
    try {
      const res = await fetch("/api/admin/schedule", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ areas }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        showToast("err", data.error || "保存失败");
        return;
      }
      showToast("ok", "已保存");
    } catch {
      showToast("err", "网络错误");
    } finally {
      setPending(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#f4f6f8]">
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ulogix-red)]">
            Admin
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--ulogix-deep)]">
            更新船期
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            目的港多个请用逗号或换行分隔。保存后无需重新部署网站。
          </p>
        </div>
        <div className="flex gap-2">
          <a
            href="/zh/schedule"
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-gray-300 px-4 py-2 text-sm"
          >
            查看前台
          </a>
          <button
            type="button"
            onClick={() => void logout()}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm"
          >
            退出
          </button>
          <button
            type="button"
            onClick={() => void save()}
            disabled={pending}
            className="inline-flex h-9 w-[4.5rem] shrink-0 items-center justify-center rounded-md bg-[var(--ulogix-red)] text-sm font-semibold text-white disabled:opacity-70"
          >
            保存
          </button>
        </div>
      </div>

      {toast ? (
        <div
          role="status"
          className={`pointer-events-none fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full px-4 py-2 text-sm text-white shadow-lg ${
            toast.type === "ok" ? "bg-emerald-600" : "bg-red-600"
          }`}
        >
          {toast.text}
        </div>
      ) : null}

      <div className="space-y-8">
        {areas.map((block) => (
          <section key={block.id} className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/5">
            <div className="mb-4 grid gap-3 md:grid-cols-3">
              <label className="text-sm text-gray-600">
                航线代码
                <input
                  className="mt-1 w-full rounded-md border px-3 py-2"
                  value={block.area}
                  onChange={(e) => updateArea(block.id, { area: e.target.value })}
                />
              </label>
              <label className="text-sm text-gray-600">
                中文说明
                <input
                  className="mt-1 w-full rounded-md border px-3 py-2"
                  value={block.labelZh}
                  onChange={(e) => updateArea(block.id, { labelZh: e.target.value })}
                />
              </label>
              <label className="text-sm text-gray-600">
                English
                <input
                  className="mt-1 w-full rounded-md border px-3 py-2"
                  value={block.labelEn}
                  onChange={(e) => updateArea(block.id, { labelEn: e.target.value })}
                />
              </label>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="border-b text-gray-500">
                    <th className="py-2 pr-2 font-medium">Vessel</th>
                    <th className="py-2 pr-2 font-medium">Laycan</th>
                    <th className="py-2 pr-2 font-medium">L/P</th>
                    <th className="py-2 pr-2 font-medium">D/P</th>
                    <th className="py-2 font-medium" />
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, index) => (
                    <tr key={`${block.id}-${index}`} className="border-b border-gray-100 align-top">
                      <td className="py-2 pr-2">
                        <input
                          className="w-full rounded border px-2 py-1.5"
                          value={row.vessel}
                          onChange={(e) =>
                            updateRow(block.id, index, { vessel: e.target.value })
                          }
                        />
                      </td>
                      <td className="py-2 pr-2">
                        <input
                          className="w-full rounded border px-2 py-1.5"
                          value={row.laycan}
                          onChange={(e) =>
                            updateRow(block.id, index, { laycan: e.target.value })
                          }
                        />
                      </td>
                      <td className="py-2 pr-2">
                        <input
                          className="w-full rounded border px-2 py-1.5"
                          value={row.lp}
                          onChange={(e) =>
                            updateRow(block.id, index, { lp: e.target.value })
                          }
                        />
                      </td>
                      <td className="py-2 pr-2">
                        <textarea
                          className="h-16 w-full rounded border px-2 py-1.5"
                          value={row.dp.join("\n")}
                          onChange={(e) =>
                            updateRow(block.id, index, {
                              dp: e.target.value
                                .split(/[,，\n]/)
                                .map((s) => s.trim())
                                .filter(Boolean),
                            })
                          }
                        />
                      </td>
                      <td className="py-2">
                        <button
                          type="button"
                          onClick={() => removeRow(block.id, index)}
                          className="text-xs text-red-600"
                        >
                          删除
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              type="button"
              onClick={() => addRow(block.id)}
              className="mt-3 text-sm font-medium text-[var(--ulogix-red)]"
            >
              + 添加一航次
            </button>
          </section>
        ))}
      </div>
    </div>
    </div>
  );
}
