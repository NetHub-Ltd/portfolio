import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "Davie Karanja — Software Engineer & ICT Professional",
    template: "%s — Davie Karanja",
  },
  description:
    "I build software, websites and technology systems that solve practical business problems.",
  metadataBase: new URL("https://davie.nethub.co.ke"),
  openGraph: {
    type: "website",
    title: "Davie Karanja — Software Engineer & ICT Professional",
    description:
      "Software, websites and technology systems built to solve practical problems.",
    siteName: "Davie Karanja",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f1eb",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
          href="#main"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
