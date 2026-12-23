import { invitation } from "@/lib/invitation";

/** Tiny module-level store so the entrance button and the floating toggle share one player. */
const src = invitation.media.audio;
let audio: HTMLAudioElement | null = null;
let playing = false;
const listeners = new Set<() => void>();

function set(next: boolean) {
  playing = next;
  listeners.forEach((l) => l());
}

function getAudio() {
  if (!audio) {
    audio = new Audio(src);
    audio.loop = true;
    audio.preload = "auto";
  }
  return audio;
}

export const hasAudio = Boolean(src);

/** Must be called from a user gesture (click) so the browser allows playback. */
export async function playAudio() {
  if (!src) return;
  try {
    await getAudio().play();
    set(true);
  } catch {
    set(false);
  }
}

export function pauseAudio() {
  audio?.pause();
  set(false);
}

export function toggleAudio() {
  return playing ? pauseAudio() : playAudio();
}

export const audioStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  getSnapshot: () => playing,
  getServerSnapshot: () => false,
};
