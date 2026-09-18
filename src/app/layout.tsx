import type { Metadata } from "next";
import { Noto_Sans_SC, Oswald, Roboto_Condensed } from "next/font/google";
import { SITE_URL } from "@/lib/site";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "IRIS SHIPPING | 艾瑞斯航运",
    template: "%s",
  },
  description:
    "IRIS Shipping — breakbulk, Ro-Ro and project logistics from China to South America, Africa and Southeast Asia.",
  applicationName: "IRIS Shipping",
  authors: [{ name: "IRIS Shipping" }],
  creator: "IRIS Shipping",
  publisher: "深圳艾瑞斯工程物流有限公司",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh"
      className={`${body.variable} ${condensed.variable} ${display.variable} h-full`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
