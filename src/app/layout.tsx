import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CalculatorProvider } from "@/context/CalculatorContext";
import { ScrollProgress } from "@/components/ui/MotionPrimitives";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/data/solarData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.raameshtsolar.com"),
  title: {
    default: "RAAMESHT SOLAR ENERGY | Smart Residential & Commercial Solar",
    template: "%s | RAAMESHT SOLAR ENERGY",
  },
  description:
    "Based in Vadodara, Gujarat, RAAMESHT SOLAR ENERGY helps homes, housing societies, shops, offices, and industrial properties adopt practical rooftop solar solutions.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "RAAMESHT SOLAR ENERGY",
    title: "RAAMESHT SOLAR ENERGY | Let the Sun Power Your Tomorrow",
    description:
      "Site-specific rooftop solar planning for residential, commercial, and industrial properties in Vadodara & Gujarat. Calculate your estimated savings instantly.",
  },
  robots: { index: true, follow: true },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE_CONFIG.brandName,
  telephone: SITE_CONFIG.phone,
  email: SITE_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.address,
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    postalCode: "390019",
    addressCountry: "IN",
  },
  areaServed: SITE_CONFIG.serviceCities,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground pb-16 lg:pb-0">
        <JsonLd data={localBusinessSchema} />
        <CalculatorProvider>
          <ScrollProgress />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileStickyBar />
        </CalculatorProvider>
      </body>
    </html>
  );
}