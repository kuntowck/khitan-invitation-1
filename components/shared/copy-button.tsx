"use client";

import { Check, Copy, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type CopyButtonProps = { value: string; label: string };

async function copyText(value: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const helper = document.createElement("textarea");
  helper.value = value;
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  const ok = document.execCommand("copy");
  helper.remove();
  if (!ok) throw new Error("Clipboard unavailable");
}

export function CopyButton({ value, label }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function handleClick() {
    try {
      await copyText(value);
      setState("done");
    } catch {
      setState("error");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="btn btn-outline w-full justify-between px-4 py-3 text-[9px] tracking-[.14em]"
    >
      <span>{label}</span>
      <span className="flex items-center gap-2" role="status" aria-live="polite">
        {state === "done" ? (
          <>
            Berhasil disalin <Check size={13} aria-hidden="true" />
          </>
        ) : state === "error" ? (
          <>
            Gagal menyalin <TriangleAlert size={13} aria-hidden="true" />
          </>
        ) : (
          <>
            Salin <Copy size={13} aria-hidden="true" />
          </>
        )}
      </span>
    </button>
  );
}
