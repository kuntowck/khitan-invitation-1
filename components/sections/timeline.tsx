import { Reveal } from "@/components/shared/motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Countdown } from "@/components/shared/countdown";
import { invitation } from "@/lib/invitation";

export function Timeline() {
  const { event, venue } = invitation;
  return (
    <section className="bg-sand/65 px-7 pb-16 pt-14">
      <Reveal className="text-center">
        <p className="mt-4 font-script text-[32px] text-script">Simpan Tanggalnya</p>
        <h2 className="mt-1 font-display text-[40px] leading-none">Hari yang kami nantikan</h2>
        <p className="mt-4 text-[14px] text-taupe font-bold">{event.dateLabel}</p>
        <p className="mt-2 text-[12px] text-taupe">{event.mainTimeLabel}</p>
      </Reveal>
      <Reveal className="mt-9 border-y border-espresso/15 py-5">
        <div className="eyebrow text-center">Menuju hari bahagia</div>
        <Countdown target={event.startAt} />
      </Reveal>
      {/* <div className="mt-9 space-y-3">
        {schedule.map((item, i) => (
          <Reveal key={item.title} from={i % 2 ? "right" : "left"}>
          <article className="soft-card relative overflow-hidden p-5">
            <div
              className="absolute -right-3 -top-7 font-display text-[100px] leading-none text-espresso/[.045]"
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <div className="eyebrow">{item.time}</div>
                <h3 className="mt-2 font-display text-[31px]">{item.title}</h3>
                <p className="mt-1 text-[11px] text-taupe">{item.note}</p>
              </div>
              <div className="mt-1 rounded-full border border-espresso/15 p-3 text-[17px] text-taupe" aria-hidden="true">
                ✳
              </div>
            </div>
          </article>
          </Reveal>
        ))}
      </div> */}
      <Reveal className="mt-10 border-l border-[#a99884] pl-5">
        <h3 className="mt-2 font-display text-[30px]">Lokasi acara</h3>
        <p className="mt-3 text-[12px] leading-[1.9] text-taupe font-bold">
          {venue.addressLines.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </p>
        <a
          href={venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline font-bold mt-5 px-5 py-3 text-[9px] tracking-[.15em]"
        >
          <MapPin size={14} aria-hidden="true" />
          Buka Google Maps <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  );
}
