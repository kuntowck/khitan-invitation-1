import { Drift, ParallaxImage, Reveal } from "@/components/shared/motion";
import { Photo } from "@/components/shared/photo";
import { invitation } from "@/lib/invitation";

export function Introduction() {
  const { child, parents, media } = invitation;
  return (
    <section className="relative px-7 pb-16 pt-24 text-center">
      <Drift
        distance={18}
        className="absolute left-0 top-0 h-48 w-24 opacity-30"
      >
        <div className="h-full w-full" aria-hidden="true">
          <svg viewBox="0 0 110 180" fill="none" className="h-full w-full">
            <path
              d="M-8 145C25 125 25 74 64 56C83 47 91 24 88 -8M8 174C40 153 42 104 78 85C99 73 106 47 103 21"
              stroke="#9b8b78"
              strokeWidth=".8"
            />
            <path
              d="M59 57C44 44 30 46 22 60C39 69 51 68 59 57ZM78 86C65 72 52 75 45 89C59 98 71 97 78 86Z"
              stroke="#9b8b78"
              strokeWidth=".8"
            />
          </svg>
        </div>
      </Drift>
      <Reveal>
        <p className="font-script text-[34px] leading-none text-script">
          Assalamu&apos;alaikum
        </p>
        <h2 className="mt-2 font-display text-[26px]">Wr. Wb.</h2>
        <div className="ornament mt-5" aria-hidden="true">
          <span className="text-[11px]">✳</span>
        </div>
      </Reveal>
      <Reveal>
        <p className="mx-auto mt-3 max-w-[310px] text-[12px] leading-[2.1] text-taupe">
          Dengan memohon rahmat dan ridho Allah SWT, kami mengundang
          Bapak/Ibu/Saudara/i untuk hadir dan turut mendoakan dalam acara
          walimatul khitan putra kami.
        </p>
      </Reveal>
      <Reveal from="scale" className="mx-auto mt-10 w-[220px]">
        <div className="arch-frame arch-radius">
          <div className="arch-radius relative aspect-[4/5] overflow-hidden rounded-b-[2px]! bg-[#ddd2c3]">
            <ParallaxImage>
              <Photo
                src={media.portrait}
                alt={`Potret ${child.name}`}
                sizes="220px"
                placeholderLabel="Foto Kamil"
              />
            </ParallaxImage>
          </div>
        </div>
        <div className="mt-5 text-center">
          <div className="eyebrow text-[8px]!">
            Putra tercinta{" "}
            <span className="mx-1.5 text-[11px] text-[#cbbba7]">✳</span> 2027
          </div>
        </div>
      </Reveal>
      <Reveal className="mt-5">
        <h2 className="mt-3 font-display text-[clamp(38px,12vw,47px)] leading-[.92]">
          {child.firstLine}
          <br />
          {child.secondLine}
        </h2>
        <div className="mx-auto mt-5 h-px w-10 bg-[#a99884]" />
        <p className="mt-5 text-[11px] leading-6 text-taupe">
          Putra dari
          <br />
          <span className="font-semibold text-[14px] text-espresso">{parents.father}</span>
          <br />
          &amp;
          <br />
          <span className="font-semibold text-[14px] text-espresso">{parents.mother}</span>
        </p>
      </Reveal>
    </section>
  );
}
