"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

type LightboxProps = { src: string; alt: string; onClose: () => void };

export function Lightbox({ src, alt, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      // Only one focusable element, so keep focus on it.
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pratinjau foto"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(24,20,17,.92)] p-5"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Tutup foto"
        className="absolute right-5 top-5 grid size-10 place-items-center rounded-full border border-white/35 text-[#fffaf2]"
      >
        <X size={16} aria-hidden="true" />
      </button>
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={1500}
        sizes="100vw"
        onClick={(e) => e.stopPropagation()}
        className="h-auto max-h-[82dvh] w-auto max-w-full rounded-lightbox object-contain shadow-[0_18px_60px_rgba(0,0,0,.35)]"
      />
    </div>
  );
}
