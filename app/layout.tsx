import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: {
    default: "Gift Choice — Lighting Gifts for Indian Festivals | Delhi",
    template: "%s — Gift Choice",
  },
  description:
    "Gift Choice is a Delhi-based gifting store specializing in lighting gifts — lamps, lanterns, LED decor — perfect for Diwali, Raksha Bandhan, Eid, Holi, Christmas, New Year, Karva Chauth, Navratri, Dussehra, Pongal, Onam, Lohri, and Ganesh Chaturthi.",
  keywords: [
    "gifts",
    "gifting",
    "lighting gifts",
    "lamps",
    "lanterns",
    "LED decor",
    "Diwali gifts",
    "Holi gifts",
    "Eid gifts",
    "Christmas gifts",
    "New Year gifts",
    "Raksha Bandhan gifts",
    "Karva Chauth gifts",
    "Navratri gifts",
    "Dussehra gifts",
    "Pongal gifts",
    "Onam gifts",
    "Lohri gifts",
    "Ganesh Chaturthi gifts",
    "Delhi gift shop",
    "India gifts",
  ],
  openGraph: {
    title: "Gift Choice — Lighting Gifts for Indian Festivals | Delhi",
    description:
      "Discover lighting gifts for every Indian festival. Curated lamps, lanterns, and LED decor. Based in Delhi.",
    url: "https://gift-choice.example",
    siteName: "Gift Choice",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gift Choice — Lighting Gifts for Indian Festivals | Delhi",
    description:
      "Curated lighting gifts ideal for Diwali, Holi, Eid, Christmas, New Year and more. Delhi, India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
    >
      <body className="font-sans">
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var d=t==='dark'||(!t&&m);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`}
        </Script>
        <Script
          id="ld-json"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Store",
            name: "Gift Choice",
            url: "https://gift-choice.example",
            telephone: "+91 98765 43210",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Connaught Place",
              addressLocality: "New Delhi",
              addressRegion: "DL",
              postalCode: "110001",
              addressCountry: "IN",
            },
            areaServed: "India",
            description:
              "Delhi-based gifting store specializing in lighting gifts for Diwali, Raksha Bandhan, Eid, Holi, Christmas, New Year and more.",
            sameAs: ["https://wa.me/919876543210"],
          })}
        </Script>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
