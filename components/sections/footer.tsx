import { Reveal } from "@/components/shared/motion";
import { invitation } from "@/lib/invitation";

export function Footer() {
  const { brand } = invitation;
  return (
    <footer className="border-t border-espresso/10 bg-sand-deep px-7 py-8 text-center">
      <Reveal>
      <div className="font-display text-[31px] tracking-wide">{brand.name}</div>
      <div className="mx-auto mt-2 flex max-w-[215px] items-center gap-3" aria-hidden="true">
        <div className="hairline flex-1" />
        <span className="text-[9px] text-taupe">✳</span>
        <div className="hairline flex-1" />
      </div>
      <p className="eyebrow mt-3 text-[8px]!">{brand.footerText}</p>
      <p className="mt-2 text-[9px] text-taupe">{brand.footerNote}</p>
      </Reveal>
    </footer>
  );
}
