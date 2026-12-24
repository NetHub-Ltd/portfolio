import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const siteUrl = "https://davie.nethub.co.ke";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Davie Karanja | Software Engineer & ICT Professional",
    template: "%s | Davie Karanja",
  },
  description:
    "Davie Karanja is a software engineer and ICT professional building web applications, payment integrations, business systems and digital platforms through NetHub.",
  applicationName: "Davie Karanja — Professional Portfolio",
  authors: [{ name: "Davie Karanja", url: siteUrl }],
  creator: "Davie Karanja",
  publisher: "Davie Karanja",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    title: "Davie Karanja | Software Engineer & ICT Professional",
    description:
      "Software, websites and technology systems built to solve practical business problems.",
    siteName: "Davie Karanja",
  },
  twitter: {
    card: "summary_large_image",
    title: "Davie Karanja | Software Engineer & ICT Professional",
    description:
      "Software, websites and technology systems built to solve practical business problems.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#f4f1eb",
  colorScheme: "light",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Davie Karanja",
  url: siteUrl,
  jobTitle: "Software Engineer and ICT Professional",
  description:
    "Software engineer and ICT professional building software, websites and technology systems through NetHub.",
  email: "hello@nethub.co.ke",
  sameAs: ["https://github.com/daviekaranja", "https://nethub.co.ke"],
  worksFor: {
    "@type": "Organization",
    name: "NetHub",
    url: "https://nethub.co.ke",
  },
  knowsAbout: [
    "Software development",
    "Web application development",
    "API integration",
    "Payment integrations",
    "Database design",
    "Business systems",
    "Linux and server infrastructure",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const structuredData = JSON.stringify(personSchema).replace(/</g, "\\u003c");

  return (
    <html lang="en">
      <body className={`${manrope.variable} ${dmSerifDisplay.variable} min-h-screen antialiased`}>
        <a
          className="skip-link"
          href="#main"
        >
          Skip to main content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
      </body>
    </html>
  );
}
