import type { Metadata } from "next";
import {
  Big_Shoulders,
  Noto_Sans_SC,
  Oswald,
  Roboto_Condensed,
} from "next/font/google";
import "./globals.css";

const body = Noto_Sans_SC({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const condensed = Roboto_Condensed({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const display = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

/** ULogix counter font (formerly Big Shoulders Text → Big Shoulders) */
const counter = Big_Shoulders({
  variable: "--font-counter",
  subsets: ["latin"],
  weight: ["400", "700"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "IRIS SHIPPING | 艾瑞斯航运",
  description:
    "Breakbulk shipping, project logistics and bulk chartering — IRIS SHIPPING.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh"
      className={`${body.variable} ${condensed.variable} ${display.variable} ${counter.variable} h-full`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
