import type React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Financiana - Plateforme d'Analyse Financière Intelligente",
    template: "%s | Financiana",
  },
  description:
    "Plateforme d'analyse financière avancée pour banques et institutions financières. 19 instruments, 10 thèmes d'analyse, reporting en temps réel et aide à la décision.",
  keywords: [
    "analyse financière",
    "banque",
    "institution financière",
    "dashboard financier",
    "reporting",
    "instruments financiers",
    "aide décision",
    "finance maroc",
    "analyse crédit",
    "risque financier",
  ],
  authors: [{ name: "Financiana" }],
  creator: "Financiana",
  publisher: "Financiana",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://financiana.ma"),
  alternates: {
    canonical: "/",
    languages: {
      fr: "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://financiana.ma",
    siteName: "Financiana",
    title: "Financiana - Plateforme d'Analyse Financière Intelligente",
    description:
      "Plateforme d'analyse financière avancée pour banques et institutions financières. 19 instruments, 10 thèmes d'analyse, reporting en temps réel.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Financiana - Analyse Financière",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Financiana - Plateforme d'Analyse Financière Intelligente",
    description:
      "Plateforme d'analyse financière avancée pour banques et institutions financières.",
    images: ["/twitter-image.jpg"],
    creator: "@financiana",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Financiana",
    description:
      "Plateforme d'analyse financière avancée pour banques et institutions financières",
    url: "https://financiana.ma",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "MAD",
    },
    provider: {
      "@type": "Organization",
      name: "Financiana",
      url: "https://financiana.ma",
    },
    featureList: [
      "Analyse de 19 instruments financiers",
      "10 thèmes d'analyse spécialisés",
      "Reporting en temps réel",
      "Aide à la décision financière",
    ],
  };

  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
