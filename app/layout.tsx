import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, Source_Serif_4 } from "next/font/google";
import { siteConfig } from "@/config/site";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const title = `${siteConfig.name} · ${siteConfig.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "donar lentes",
    "donar marcos ópticos",
    "lentes gratis",
    "marcos de lentes gratis",
    "banco de lentes",
    "ayuda social Chile",
    "lentes para personas de bajos recursos",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0F2942",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${sourceSerif.variable} ${barlowCondensed.variable}`}>
      <body className="flex min-h-dvh flex-col">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
