import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

// Adobe Portfolio used two Adobe Fonts here; Montserrat and Karla (from
// Google Fonts) are close stand-ins. They're stored in app/fonts so builds
// never depend on Google. To change fonts, swap those .woff2 files.
const heading = localFont({
  src: "./fonts/montserrat.woff2",
  weight: "400 700",
  variable: "--font-heading",
});
const body = localFont({
  src: "./fonts/karla.woff2",
  weight: "400 700",
  variable: "--font-body",
});

// The site's public address, used for link previews (set by the deploy workflow)
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.bio,
  openGraph: { title: site.name, images: [`${siteUrl}${site.headshot}`] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
