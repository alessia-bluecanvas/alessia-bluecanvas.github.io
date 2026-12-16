import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { personalInfo } from "@/data/personal";
import { siteCopy } from "@/data/site-copy";
import { LanguageProvider } from "@/context/LanguageContext";

export const viewport: Viewport = {
  themeColor: "#F4F3EE",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteCopy.meta.siteUrl),
  title: {
    default: siteCopy.meta.title,
    template: siteCopy.meta.titleTemplate,
  },
  description: siteCopy.meta.description,
  authors: [{ name: personalInfo.realName }],
  creator: personalInfo.studioName,
  keywords: [
    "UX/UI Designer",
    "Alessia Raciti",
    "Blue Canvas Design",
    "Product Design",
    "Design Systems",
    "Interaction Design",
    "The Anatomy of Design",
    "Double Diamond",
  ],
  openGraph: {
    type: "website",
    locale: "it_IT",
    alternateLocale: ["en_US"],
    siteName: personalInfo.studioName,
    title: siteCopy.meta.title,
    description: siteCopy.meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteCopy.meta.title,
    description: siteCopy.meta.description,
  },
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
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.realName,
    alternateName: personalInfo.studioName,
    jobTitle: personalInfo.role,
    description: siteCopy.meta.description,
  };

  return (
    <html lang="it">
      <body className="bg-paper text-ink antialiased">
        <LanguageProvider>
          <a href="#main-content" className="skip-link">
            {siteCopy.skipLink}
          </a>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
          />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
