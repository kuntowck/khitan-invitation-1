"use client";

import { Reveal } from "@/components/shared/motion";
import { WishList } from "@/components/shared/wish-list";

import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import {
  FieldError,
  FormStatus,
  type FormState,
} from "@/components/shared/form-status";
import { submit, wishesSchema } from "@/lib/submissions";

export function Wishes() {
  const [name, setName] = useState("");
  const [wishes, setWishes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<{ name?: string; wishes?: string }>({});
  const [state, setState] = useState<FormState>({ kind: "idle" });
  const pending = useRef(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (pending.current) return;

    const parsed = wishesSchema.safeParse({ action: "wishes", name, wishes });
    if (!parsed.success) {
      const fieldErrors: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "wishes") fieldErrors[key] ??= issue.message;
      }
      setErrors(fieldErrors);
      setState({ kind: "error", message: "Nama dan ucapan tidak boleh kosong." });
      return;
    }
    setErrors({});

    if (honeypot) {
      setState({ kind: "success", message: "Terima kasih atas doanya. Ucapan akan tampil setelah disetujui." });
      return;
    }

    pending.current = true;
    setState({ kind: "loading" });
    const result = await submit(parsed.data);
    pending.current = false;
    if (result.ok) {
      setState({ kind: "success", message: "Terima kasih atas doanya. Ucapan akan tampil setelah disetujui." });
      setName("");
      setWishes("");
    } else {
      setState({ kind: "error", message: result.message });
    }
  }

  const loading = state.kind === "loading";

  return (
    <section className="px-7 pb-16 pt-16" aria-labelledby="wishes-title">
      <Reveal>
      <div className="eyebrow">05 — A note from you</div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <h2 id="wishes-title" className="font-display text-[clamp(34px,10.5vw,43px)] leading-[.91]">
          Ucapan
          <br />
          &amp; Doa
        </h2>
        <span className="font-script text-[26px] text-script">with love</span>
      </div>
      <p className="mt-5 text-[11px] leading-[1.9] text-taupe">
        Tuliskan doa dan harapan terbaik untuk Labib dan keluarga. Ucapan akan
        tampil di bawah setelah disetujui oleh keluarga.
      </p>
      </Reveal>
      <Reveal from="scale"><form onSubmit={onSubmit} noValidate className="mt-7 space-y-5">
        <div>
          <label className="eyebrow mb-2 block" htmlFor="wishName">Your name</label>
          <input
            id="wishName"
            className="field"
            placeholder="Tuliskan nama Anda"
            autoComplete="name"
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "wishNameError" : undefined}
            required
          />
          <FieldError id="wishNameError" message={errors.name} />
        </div>
        <div>
          <label className="eyebrow mb-2 block" htmlFor="wishMessage">Your wishes</label>
          <textarea
            id="wishMessage"
            className="field min-h-[122px] resize-y"
            placeholder="Semoga Labib tumbuh menjadi anak yang..."
            rows={4}
            maxLength={1000}
            value={wishes}
            onChange={(e) => setWishes(e.target.value)}
            aria-invalid={!!errors.wishes}
            aria-describedby={errors.wishes ? "wishMessageError" : undefined}
            required
          />
          <FieldError id="wishMessageError" message={errors.wishes} />
        </div>
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </label>
        </div>
        <button type="submit" disabled={loading} className="btn btn-outline w-full py-4 tracking-[.18em]!">
          <span>{loading ? "Mengirim..." : "Kirim Ucapan"}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </button>
        <FormStatus state={state} />
      </form></Reveal>
      <WishList />
    </section>
  );
}
