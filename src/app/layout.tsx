import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/data/site";
import SmoothScroll from "@/components/smooth-scroll";
import SoundFeedbackProvider from "@/components/sound-feedback";

// Latin subset of the variable font. The full originals are in src/fonts/source.
// Not preloaded: it would compete with the CSS and delay first paint on slow networks.
const hanken = localFont({
  src: "../fonts/HankenGrotesk-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  preload: false,
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  title: `${site.name} — Portfolio`,
  description: site.bio,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={hanken.variable}>
      <body>
        <SmoothScroll />
        <SoundFeedbackProvider>{children}</SoundFeedbackProvider>
      </body>
    </html>
  );
}
