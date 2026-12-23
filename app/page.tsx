import { Closing } from "@/components/sections/closing";
import { Entrance } from "@/components/sections/entrance";
import { Footer } from "@/components/sections/footer";
import { Gallery } from "@/components/sections/gallery";
import { Gifts } from "@/components/sections/gifts";
import { Introduction } from "@/components/sections/introduction";
import { Rsvp } from "@/components/sections/rsvp";
import { Timeline } from "@/components/sections/timeline";
import { Wishes } from "@/components/sections/wishes";
import { AudioToggle } from "@/components/shared/audio-toggle";

export default function HomePage() {
  return (
    <div className="invitation-shell" id="top">
      <Entrance />
      <main className="pb-4">
        <div className="absolute right-5 top-5 z-20">
          <AudioToggle />
        </div>
        <Introduction />
        <Timeline />
        <Gallery />
        <Rsvp />
        <Wishes />
        <Gifts />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
