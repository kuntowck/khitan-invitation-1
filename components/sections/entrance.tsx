"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Photo } from "@/components/shared/photo";
import { playAudio } from "@/lib/audio";
import { invitation } from "@/lib/invitation";

const FALLBACK_GUEST = "Tamu Undangan";
const MAX_GUEST_LENGTH = 60;

const subscribe = () => () => {};
const getSearch = () => window.location.search;
const getServerSearch = () => "";

function readGuest(search: string): string {
  const raw = new URLSearchParams(search).get("to") ?? "";
  const clean = raw
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_GUEST_LENGTH)
    .trim();
  return clean || FALLBACK_GUEST;
}

export function Entrance() {
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const guest = readGuest(search);
  const [open, setOpen] = useState(false);

  // Lock background scroll only while the cover is showing.
  useEffect(() => {
    if (open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const { child, event, brand, media } = invitation;

  return (
    <section
      aria-label="Sampul undangan"
      aria-hidden={open}
      inert={open}
      className={`fixed inset-y-0 left-1/2 z-[80] min-h-dvh w-[min(100vw,430px)] -translate-x-1/2 overflow-hidden bg-[#6f6256] text-[#fffaf2] transition-[opacity,visibility] duration-700 min-[431px]:shadow-[0_0_80px_rgba(38,31,27,.28)] ${
        open ? "pointer-events-none invisible opacity-0" : ""
      }`}
    >
      <Photo
        src={media.cover}
        alt="Foto keluarga"
        sizes="430px"
        priority
        placeholderLabel="Foto keluarga"
      />
      <div className="cover-overlay absolute inset-0" />
      <div className="cover-ornament" />
      <div className="relative z-10 flex min-h-dvh flex-col items-center justify-between px-10 py-12 pt-[max(3rem,env(safe-area-inset-top))] pb-[max(3rem,env(safe-area-inset-bottom))] text-center">
        <div className="pt-3">
          <div className="font-display text-[27px] tracking-wide">{brand.name}</div>
          <div className="eyebrow mt-1 text-[9px]! text-white/70!">{brand.footerNote}</div>
        </div>
        <div className="w-full pb-4">
          <div className="eyebrow mb-5 text-white/70!">Kami mengundang Anda ke</div>
          <div className="font-script text-[35px] leading-none text-[#e7d8c6]">
            {event.type}
          </div>
          <h1 className="mt-2 font-display text-[clamp(40px,13vw,54px)] leading-[.92] tracking-wide">
            {child.firstLine}
            <br />
            {child.secondLine}
          </h1>
          <div className="mx-auto mt-7 h-px w-14 bg-white/45" />
          <p className="eyebrow mt-5 text-white/75!">{event.dateShort}</p>
          <p className="mt-5 text-[12px] leading-6 text-white/80">Kepada Yth.</p>
          <p className="mt-1 wrap-break-word font-display text-[26px] tracking-wide">
            {guest}
          </p>
          <p className="mt-1 text-[10px] text-white/65">Di tempat</p>
          <button
            type="button"
            onClick={() => {
              setOpen(true);
              void playAudio();
              window.scrollTo(0, 0);
            }}
            className="btn mt-8 border border-white/65 px-7 py-3.5 tracking-[.2em]! hover:bg-white hover:text-espresso"
          >
            Buka Undangan <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
