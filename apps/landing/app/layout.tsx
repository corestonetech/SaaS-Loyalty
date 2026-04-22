import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://loyalstone.mx"),
  title: {
    default: "Loyal Stone — Tus clientes regresan",
    template: "%s | Loyal Stone",
  },
  description:
    "Programa de puntos por WhatsApp para negocios mexicanos. Sin app, sin complicaciones. 30 días gratis sin tarjeta de crédito. Actívate en 15 minutos.",
  keywords: [
    "programa de lealtad México",
    "programa de puntos WhatsApp",
    "fidelización clientes PyMEs",
    "loyalty app barberías cafeterías",
    "puntos sin app México",
  ],
  openGraph: {
    title: "Loyal Stone — Tus clientes regresan",
    description:
      "Programa de puntos por WhatsApp para tu negocio. Sin app. Sin complicaciones.",
    url: "https://loyalstone.mx",
    siteName: "Loyal Stone",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Loyal Stone — Tus clientes regresan",
    description:
      "Programa de puntos por WhatsApp para tu negocio. Sin app. Sin complicaciones.",
  },
  alternates: { canonical: "https://loyalstone.mx" },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Loyal Stone",
      description:
        "Programa de lealtad por WhatsApp para negocios mexicanos. Sin app.",
      url: "https://loyalstone.mx",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: [
        { "@type": "Offer", name: "Plan Básico", price: "299", priceCurrency: "MXN" },
        { "@type": "Offer", name: "Plan Pro",    price: "599", priceCurrency: "MXN" },
        { "@type": "Offer", name: "Plan Plus",   price: "999", priceCurrency: "MXN" },
      ],
    },
    {
      "@type": "Organization",
      name: "Corestone",
      url: "https://corestone.tech",
      contactPoint: {
        "@type": "ContactPoint",
        email: "hola@corestone.tech",
        contactType: "customer service",
        availableLanguage: "Spanish",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
