"use client";

import { ArrowUp } from "lucide-react";
import { Drift, Reveal } from "@/components/shared/motion";

export function Closing() {
  function toTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }
  return (
    <section className="relative overflow-hidden px-7 pb-20 pt-20 text-center">
      <Drift distance={40} className="absolute -right-12 top-10"><div className="size-52 rounded-full border border-espresso/[.07]" aria-hidden="true" /></Drift>
      <Drift distance={20} className="absolute -right-7 top-16"><div className="size-40 rounded-full border border-espresso/[.07]" aria-hidden="true" /></Drift>
      <Reveal>
      <div className="eyebrow">07 — Until we meet</div>
      <div className="ornament mt-7" aria-hidden="true"><span>✳</span></div>
      </Reveal>
      <Reveal><p className="mx-auto mt-7 max-w-[315px] font-display text-[clamp(22px,6.8vw,27px)] leading-[1.35]">
        “Semoga Allah menjadikan putra kami anak yang sholeh, berbakti, serta
        senantiasa dalam lindungan dan keberkahan-Nya.”
      </p></Reveal>
      <Reveal><p className="mt-7 text-[10px] leading-[1.9] text-taupe">
        Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan
        hadir dan memberikan doa restu.
      </p></Reveal>
      <Reveal className="mt-9">
      <div className="font-script text-[30px] text-script">Wassalamu&apos;alaikum</div>
      <div className="font-display text-[23px]">Wr. Wb.</div>
      </Reveal>
      <button type="button" onClick={toTop} className="btn btn-outline mt-10 px-6 py-3 text-[9px] tracking-[.16em]">
        <ArrowUp size={13} aria-hidden="true" /> Kembali ke atas
      </button>
    </section>
  );
}
