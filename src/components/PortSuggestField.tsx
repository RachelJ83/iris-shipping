"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { PortGroup } from "@/content/ports";

type Props = {
  id: string;
  name: string;
  label: string;
  required?: boolean;
  placeholder: string;
  hint: string;
  groups: PortGroup[];
  locale: "zh" | "en";
  className: string;
};

export function PortSuggestField({
  id,
  name,
  label,
  required,
  placeholder,
  hint,
  groups,
  locale,
  className,
}: Props) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((group) => ({
        ...group,
        ports: group.ports.filter((port) => port.toLowerCase().includes(q)),
      }))
      .filter((group) => group.ports.length > 0);
  }, [groups, value]);

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-[var(--iris-ink)]"
      >
        {label}
        {required ? (
          <span className="ml-0.5 text-[var(--ulogix-red)]" aria-hidden>
            *
          </span>
        ) : null}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          name={name}
          value={value}
          required={required}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          className={`${className.replace(/\bmt-\S+/g, "")} ${value ? "pr-10" : ""}`}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        />
        {value ? (
          <button
            type="button"
            aria-label={locale === "zh" ? "清空" : "Clear"}
            className="absolute right-2 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-sm leading-none text-[var(--iris-steel)] transition hover:bg-[var(--iris-mist)] hover:text-[var(--ulogix-red)]"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setValue("");
              setOpen(false);
            }}
          >
            ×
          </button>
        ) : null}
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-[var(--iris-steel)]">
        {hint}
      </p>

      {open && filtered.length > 0 ? (
        <div
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 z-20 mt-1 max-h-64 overflow-auto rounded-md border border-[var(--iris-navy)]/15 bg-white py-2 shadow-lg"
        >
          {filtered.map((group) => (
            <div key={group.regionEn} className="px-1 pb-1">
              <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ulogix-red)]">
                {locale === "zh" ? group.regionZh : group.regionEn}
              </p>
              <ul>
                {group.ports.map((port) => (
                  <li key={port}>
                    <button
                      type="button"
                      role="option"
                      className="flex w-full px-3 py-2 text-left text-sm text-[var(--iris-ink)] transition hover:bg-[var(--iris-mist)]"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setValue(port);
                        setOpen(false);
                      }}
                    >
                      {port}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
