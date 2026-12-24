"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/shared/motion";
import { fetchWishes, type WishItem } from "@/lib/submissions";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

function formatDate(iso: string) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : dateFormat.format(date);
}

const STALE_AFTER_MS = 60_000; // matches the 60 s server-side cache in Code.gs
const RETRY_AFTER_MS = 10_000;

export function WishList({ refreshToken = 0 }: { refreshToken?: number }) {
  // items === null means "not loaded yet". Existing items stay on screen during refreshes.
  const [items, setItems] = useState<WishItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const inFlight = useRef(false);
  const lastAttempt = useRef(0);
  const lastSuccess = useRef(0);

  const load = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    lastAttempt.current = Date.now();
    try {
      setItems(await fetchWishes());
      setFailed(false);
      lastSuccess.current = Date.now();
    } catch {
      setFailed(true);
    } finally {
      inFlight.current = false;
    }
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    // 1) First fetch only when the section is about to be seen.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !started.current) {
          started.current = true;
          observer.disconnect();
          void load();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(node);

    // 2) Refresh quietly when the tab becomes visible again and the data is stale.
    function onVisible() {
      if (document.visibilityState !== "visible" || !started.current) return;
      const age = Date.now() - lastSuccess.current;
      const sinceTry = Date.now() - lastAttempt.current;
      if (age > STALE_AFTER_MS && sinceTry > RETRY_AFTER_MS) void load();
    }
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [load]);

  // A new wish was just submitted: reload now (bypasses the staleness check).
  useEffect(() => {
    if (refreshToken === 0) return;
    started.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load() only sets state after the async fetch
    void load();
  }, [refreshToken, load]);

  const loading = items === null && !failed;

  return (
    <div ref={rootRef} className="mt-12">
      <div className="eyebrow">Doa &amp; ucapan tamu</div>

      <div aria-live="polite">
        {loading && <p className="mt-4 text-[11px] text-taupe">Memuat ucapan...</p>}
        {items === null && failed && (
          <p className="mt-4 text-[11px] text-taupe">
            Ucapan belum bisa dimuat.{" "}
            <button type="button" onClick={load} className="underline underline-offset-2">
              Coba lagi
            </button>
          </p>
        )}
        {items?.length === 0 && (
          <p className="mt-4 text-[11px] text-taupe">
            Belum ada ucapan. Jadilah yang pertama.
          </p>
        )}
      </div>

      {items && items.length > 0 && (
        <Reveal>
          {/* About five cards tall; the rest scrolls inside so the section stays short. */}
          <div
            role="region"
            aria-label="Daftar ucapan dan doa"
            tabIndex={0}
            className="mt-4 max-h-[560px] space-y-3 overflow-y-auto pr-1 [scrollbar-color:#b8a895_transparent] [scrollbar-width:thin]"
          >
            {items.map((item, i) => (
              <article key={`${item.createdAt}-${i}`} className="soft-card p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="min-w-0 wrap-break-word font-display text-[19px] leading-tight">
                    {item.name}
                  </h3>
                  <time className="shrink-0 font-mono text-[9px] text-taupe">
                    {formatDate(item.createdAt)}
                  </time>
                </div>
                <p className="mt-2 whitespace-pre-line wrap-break-word text-[12px] leading-[1.8] text-taupe">
                  {item.wishes}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      )}
    </div>
  );
}
