import type { Metadata, Viewport } from "next";
import {
  Alex_Brush,
  Amiri_Quran,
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
const amiriQuran = Amiri_Quran({
  weight: "400",
  subsets: ["arabic"],
  variable: "--font-amiri-quran",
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const title = `${invitation.event.type} — ${invitation.child.name} | ${invitation.brand.name}`;
const description = `Undangan ${invitation.event.type} ${invitation.child.name}, ${invitation.event.dateLabel}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "id_ID" },
  twitter: { card: "summary", title, description },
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
      className={`${lancelot.variable} ${alexBrush.variable} ${amiriQuran.variable} ${firaMono.variable} ${jakarta.variable}`}
    >
      <body>
        <div className="paper-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
