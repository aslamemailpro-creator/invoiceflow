import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://invoiceflow.netlify.app";

export const metadata: Metadata = {
  title: {
    default: "InvoiceFlow - Free Invoice Generator for Freelancers",
    template: "%s | InvoiceFlow",
  },
  description:
    "Create professional invoices in seconds. Free invoice generator for freelancers and small businesses. Download PDF invoices, track payments, get paid faster.",
  keywords: [
    "invoice generator",
    "free invoice maker",
    "freelance invoice",
    "invoice template",
    "PDF invoice",
    "online invoice",
    "small business invoice",
    "billing software",
    "invoice creator",
    "send invoice online",
  ],
  authors: [{ name: "InvoiceFlow" }],
  creator: "InvoiceFlow",
  metadataBase: new URL(appUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: appUrl,
    siteName: "InvoiceFlow",
    title: "InvoiceFlow - Free Invoice Generator for Freelancers",
    description:
      "Create professional invoices in seconds. Free for freelancers. Download as PDF, track payments, get paid faster.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "InvoiceFlow - Professional Invoices in Seconds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InvoiceFlow - Free Invoice Generator",
    description:
      "Create professional invoices in seconds. Free for freelancers.",
    images: ["/og-image.png"],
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
  alternates: {
    canonical: appUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "InvoiceFlow",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: [
      {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        name: "Free Plan",
      },
      {
        "@type": "Offer",
        price: "9",
        priceCurrency: "USD",
        name: "Pro Plan",
        billingIncrement: "P1M",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "127",
    },
    description:
      "Free invoice generator for freelancers and small businesses.",
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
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
