import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CalculatorProvider } from "@/context/CalculatorContext";
import { ScrollProgress } from "@/components/ui/MotionPrimitives";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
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
  metadataBase: new URL("https://www.solarecotech.example.com"),
  title: {
    default: "SolarEcoTech | Smart Residential & Commercial Solar Solutions",
    template: "%s | SolarEcoTech",
  },
  description:
    "Cut your electricity bills by up to 90% with MNRE-approved rooftop solar systems. Calculate your exact ROI, government subsidy, and 25-year savings instantly.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SolarEcoTech",
    title: "Cut Your Electricity Bills by Up to 90% with Smart Solar",
    description:
      "Data-driven rooftop solar engineering for homes, businesses, and industries. 25-year performance warranty & hassle-free net metering.",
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
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <JsonLd data={localBusinessSchema} />
        <CalculatorProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CalculatorProvider>
      </body>
    </html>
  );
}