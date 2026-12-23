import { z } from "zod";

export const ATTENDANCE = ["Hadir", "Berhalangan Hadir"] as const;

export const rsvpSchema = z.object({
  action: z.literal("rsvp"),
  name: z
    .string()
    .trim()
    .min(1, "Nama wajib diisi.")
    .max(100, "Nama maksimal 100 karakter."),
  attendance: z.enum(ATTENDANCE, { message: "Pilih konfirmasi kehadiran." }),
});

export const wishesSchema = z.object({
  action: z.literal("wishes"),
  name: z
    .string()
    .trim()
    .min(1, "Nama wajib diisi.")
    .max(100, "Nama maksimal 100 karakter."),
  wishes: z
    .string()
    .trim()
    .min(1, "Ucapan wajib diisi.")
    .max(1000, "Ucapan maksimal 1000 karakter."),
});

export type RsvpPayload = z.infer<typeof rsvpSchema>;
export type WishesPayload = z.infer<typeof wishesSchema>;

export type SubmitResult = { ok: true } | { ok: false; message: string };

const ENDPOINT = process.env.NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL ?? "";

/**
 * Posts to the Google Apps Script Web App straight from the browser (the site is a
 * static export, so there is no server to proxy through). `text/plain` keeps the
 * request "simple" so no CORS preflight is needed; Apps Script answers the redirected
 * request with CORS headers, so the JSON body is readable and success is verified.
 */
export async function submit(
  payload: RsvpPayload | WishesPayload,
): Promise<SubmitResult> {
  if (!ENDPOINT) {
    return {
      ok: false,
      message: "Pengiriman belum dikonfigurasi. Silakan hubungi penyelenggara.",
    };
  }
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data: unknown = await response.json();
    if (
      typeof data === "object" &&
      data !== null &&
      (data as { success?: unknown }).success === true
    ) {
      return { ok: true };
    }
    throw new Error("Unconfirmed");
  } catch {
    return {
      ok: false,
      message: "Belum berhasil dikirim. Periksa koneksi lalu coba kembali.",
    };
  }
}

const wishItemSchema = z.object({
  name: z.string(),
  wishes: z.string(),
  createdAt: z.string(),
});
const wishListSchema = z.object({
  success: z.literal(true),
  items: z.array(wishItemSchema),
});

export type WishItem = z.infer<typeof wishItemSchema>;

/** Reads approved wishes. Rendered as plain text only. */
export async function fetchWishes(): Promise<WishItem[]> {
  if (!ENDPOINT) throw new Error("Endpoint not configured");
  const response = await fetch(`${ENDPOINT}?action=wishes`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return wishListSchema.parse(await response.json()).items;
}
