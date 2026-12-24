import type { Metadata, Viewport } from "next";
import {
  Alex_Brush,
  Scheherazade_New,
  Fira_Mono,
  Lancelot,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { invitation } from "@/lib/invitation";
import "./globals.css";

const lancelot = Lancelot({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lancelot",
});
const alexBrush = Alex_Brush({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-alex-brush",
});
const scheherazade = Scheherazade_New({
  weight: "400",
  subsets: ["arabic"],
  variable: "--font-scheherazade",
});
const firaMono = Fira_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-fira-mono",
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteUrl = rawSiteUrl
  ? /^https?:\/\//.test(rawSiteUrl)
    ? rawSiteUrl
    : `https://${rawSiteUrl}`
  : "http://localhost:3000";
const title = `${invitation.event.type} — ${invitation.child.name} | ${invitation.brand.name}`;
const description = `Undangan ${invitation.event.type} ${invitation.child.name}, ${invitation.event.dateLabel}.`;

// 1086x1448 (3:4) JPEG share image (WhatsApp/Instagram prefer a small JPEG over a large WebP).
const shareImage = "/images/og.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "id_ID",
    siteName: invitation.brand.name,
    images: [{ url: shareImage, width: 1086, height: 1448, alt: invitation.child.name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F1EA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${lancelot.variable} ${alexBrush.variable} ${scheherazade.variable} ${firaMono.variable} ${jakarta.variable}`}
    >
      <body>
        <div className="paper-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
