"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useSyncExternalStore } from "react";
import { audioStore, hasAudio, toggleAudio } from "@/lib/audio";

/** Floating, icon-only sound control pinned to the bottom-right of the invitation column. */
export function AudioToggle() {
  const playing = useSyncExternalStore(
    audioStore.subscribe,
    audioStore.getSnapshot,
    audioStore.getServerSnapshot,
  );
  if (!hasAudio) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 mx-auto w-[min(100vw,430px)]">
      <button
        type="button"
        onClick={toggleAudio}
        aria-pressed={playing}
        aria-label={playing ? "Matikan musik latar" : "Putar musik latar"}
        className={`pointer-events-auto absolute bottom-[max(2.5rem,calc(env(safe-area-inset-bottom)+1.25rem))] right-5 grid size-11 place-items-center rounded-full border border-espresso/15 shadow-[0_8px_24px_rgba(38,31,27,.18)] backdrop-blur transition-colors ${
          playing ? "bg-espresso text-bone" : "bg-bone/85 text-taupe"
        }`}
      >
        {playing ? (
          <Volume2 size={18} aria-hidden="true" />
        ) : (
          <VolumeX size={18} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
