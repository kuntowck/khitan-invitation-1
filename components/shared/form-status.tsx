import { CircleAlert, CircleCheck } from "lucide-react";

export type FormState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function FormStatus({ state }: { state: FormState }) {
  return (
    <p
      role="status"
      aria-live="polite"
      className="flex min-h-[18px] items-center justify-center gap-2 text-center text-[11px] text-taupe"
    >
      {state.kind === "loading" && "Sedang mengirim data..."}
      {state.kind === "success" && (
        <>
          <CircleCheck size={14} aria-hidden="true" />
          {state.message}
        </>
      )}
      {state.kind === "error" && (
        <>
          <CircleAlert size={14} aria-hidden="true" className="shrink-0" />
          {state.message}
        </>
      )}
    </p>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-1.5 text-[11px] text-[#9b3d2e]">
      {message}
    </p>
  ) : null;
}
