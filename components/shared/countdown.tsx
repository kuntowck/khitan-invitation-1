"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}
const getNow = () => Math.floor(Date.now() / 1000);
const getServerNow = () => null;

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown({ target }: { target: string }) {
  const nowSec = useSyncExternalStore(subscribe, getNow, getServerNow);
  const diff =
    nowSec === null ? null : Math.max(0, new Date(target).getTime() - nowSec * 1000);

  const parts =
    diff === null
      ? ["--", "--", "--", "--"]
      : [
          pad(Math.floor(diff / 86_400_000)),
          pad(Math.floor((diff % 86_400_000) / 3_600_000)),
          pad(Math.floor((diff % 3_600_000) / 60_000)),
          pad(Math.floor((diff % 60_000) / 1000)),
        ];
  const labels = ["Hari", "Jam", "Menit", "Detik"];

  return (
    <div>
      <div
        className="mt-5 grid grid-cols-4 text-center"
        role="timer"
        aria-label="Hitung mundur acara"
      >
        {parts.map((value, i) => (
          <div className="count-cell" key={labels[i]}>
            <div className="count-number">{value}</div>
            <div className="eyebrow mt-2 text-[8px]!">{labels[i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
