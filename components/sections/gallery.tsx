"use client";

import { useCallback, useState } from "react";
import { Lightbox } from "@/components/shared/lightbox";
import { ParallaxImage, Reveal } from "@/components/shared/motion";
import { Photo } from "@/components/shared/photo";
import { invitation } from "@/lib/invitation";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  const items = invitation.media.gallery;
  const current = active === null ? null : items[active];

  return (
    <section className="px-7 pb-16 pt-16">
      <Reveal className="flex items-end justify-between gap-4">
        <div>
          <div className="eyebrow">03 — Little moments</div>
          <h2 className="mt-3 font-display text-[clamp(34px,10.5vw,43px)] leading-[.9]">
            A glimpse of
            <br />
            our happiness.
          </h2>
        </div>
        <div className="mb-1 font-script text-[23px] text-script">memories</div>
      </Reveal>
      <div className="mt-8 grid grid-cols-12 gap-3">
        {items.map((item, i) => {
          const tile = (
            <>
              <ParallaxImage><Photo
                src={item.src}
                alt={item.alt}
                sizes="(max-width: 430px) 90vw, 400px"
                placeholderLabel={`Galeri ${i + 1}`}
                className="transition-transform duration-700 group-hover:scale-[1.035]"
              /></ParallaxImage>
              <span className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[.12em] text-white drop-shadow">
                {item.caption}
              </span>
            </>
          );
          const cls = `${item.ratio} group relative block w-full overflow-hidden rounded-tile text-left`;
          return (
            <Reveal key={item.caption} from={i % 2 ? "right" : "left"} className={item.span}>
            {item.src ? (
            <button
              type="button"
              aria-label={`Buka foto: ${item.alt}`}
              onClick={() => setActive(i)}
              className={`${cls} cursor-zoom-in`}
            >
              {tile}
            </button>
          ) : (
            <div className={cls}>
              {tile}
            </div>
          )}
            </Reveal>
          );
        })}
      </div>
      <Reveal><p className="mt-4 text-right font-script text-[22px] text-script">
        a little collection of joy
      </p></Reveal>
      {current && <Lightbox src={current.src} alt={current.alt} onClose={close} />}
    </section>
  );
}
