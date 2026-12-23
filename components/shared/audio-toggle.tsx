"use client";

import { Music, VolumeX } from "lucide-react";
import { useRef, useState } from "react";
import { invitation } from "@/lib/invitation";

const src = invitation.media.audio;

export function AudioToggle() {
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);

  async function toggle() {
    if (!src) return;
    // Created only after a user click, so audio never loads or autoplays beforehand.
    audio.current ??= Object.assign(new Audio(src), { loop: true });
    if (playing) {
      audio.current.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.current.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={src ? "Putar atau jeda musik latar" : "Musik latar belum tersedia"}
      title={src ? undefined : "Musik latar belum tersedia"}
      className={`flex items-center gap-2 rounded-pill border border-espresso/15 px-3 py-2 font-mono text-[9px] tracking-[.12em] backdrop-blur ${
        playing ? "bg-espresso text-bone" : "bg-bone/80 text-taupe"
      } ${src ? "" : "opacity-60"}`}
    >
      {playing ? <Music size={12} aria-hidden="true" /> : <VolumeX size={12} aria-hidden="true" />}
      {playing ? "SOUND ON" : src ? "SOUND OFF" : "SOUND SOON"}
    </button>
  );
}
