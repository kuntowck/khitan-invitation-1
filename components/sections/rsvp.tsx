"use client";

import { Reveal } from "@/components/shared/motion";

import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import {
  FieldError,
  FormStatus,
  type FormState,
} from "@/components/shared/form-status";
import { ATTENDANCE, rsvpSchema, submit } from "@/lib/submissions";

export function Rsvp() {
  const [name, setName] = useState("");
  const [attendance, setKehadiran] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<{ name?: string; attendance?: string }>(
    {},
  );
  const [state, setState] = useState<FormState>({ kind: "idle" });
  const pending = useRef(false);

  async function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const parsed = rsvpSchema.safeParse({ action: "rsvp", name, attendance });
    if (!parsed.success) {
      const fieldErrors: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "attendance")
          fieldErrors[key] ??= issue.message;
      }
      setErrors(fieldErrors);
      setState({
        kind: "error",
        message: "Mohon isi nama dan pilih kehadiran Anda.",
      });
      return;
    }
    setErrors({});

    // Honeypot: bots fill hidden fields. Pretend success, send nothing.
    if (honeypot) {
      setState({
        kind: "success",
        message: "Terima kasih, konfirmasi kehadiran Anda sudah kami terima.",
      });
      return;
    }

    pending.current = true;
    setState({ kind: "loading" });
    const result = await submit(parsed.data);
    pending.current = false;
    if (result.ok) {
      setState({
        kind: "success",
        message: "Terima kasih, konfirmasi kehadiran Anda sudah kami terima.",
      });
      setName("");
      setKehadiran("");
    } else {
      setState({ kind: "error", message: result.message });
    }
  }

  const loading = state.kind === "loading";

  return (
    <section
      className="bg-sand-deep px-7 pb-16 pt-14"
      aria-labelledby="rsvp-title"
    >
      <Reveal>
        <div className="mt-3 flex items-start justify-between gap-4">
          <h2
            id="rsvp-title"
            className="font-display text-[clamp(36px,11vw,46px)] leading-[.9]"
          >
            RSVP
          </h2>
        </div>
        <p className="mt-5 max-w-[290px] text-[11px] leading-[1.9] text-taupe">
          Kehadiran dan doa Anda akan menjadi kebahagiaan besar bagi keluarga
          kami.
        </p>
      </Reveal>
      <Reveal from="scale">
        <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
          <div>
            <label className="eyebrow mb-2 block" htmlFor="rsvpName">
              Nama Anda
            </label>
            <input
              id="rsvpName"
              className="field"
              placeholder="Tuliskan nama Anda"
              autoComplete="name"
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "rsvpNameError" : undefined}
              required
            />
            <FieldError id="rsvpNameError" message={errors.name} />
          </div>
          <fieldset
            aria-describedby={errors.attendance ? "rsvpAttError" : undefined}
          >
            <legend className="eyebrow mb-3">Kehadiran</legend>
            <div className="grid grid-cols-2 gap-2">
              {ATTENDANCE.map((option) => (
                <label key={option} className="radio-option relative">
                  <input
                    type="radio"
                    name="attendance"
                    value={option}
                    checked={attendance === option}
                    onChange={() => setKehadiran(option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            <FieldError id="rsvpAttError" message={errors.attendance} />
          </fieldset>
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          >
            <label>
              Website
              <input
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-dark w-full py-4 tracking-[.18em]!"
          >
            <span>{loading ? "Mengirim..." : "Kirim Konfirmasi"}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          <FormStatus state={state} />
        </form>
      </Reveal>
    </section>
  );
}
