import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/solarData";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#071222] text-slate-300 border-t border-white/10">
      {/* Subtle Solar Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 solar-grid-pattern opacity-30"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="#hero" className="inline-block focus:outline-none">
              <BrandLogo variant="dark" size="sm" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Practical rooftop solar solutions for homes, housing societies,
              shops, offices, and industrial properties across Vadodara &amp;
              Gujarat.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg bg-eco-emerald/10 border border-eco-emerald/25 px-3 py-1.5 text-xs font-semibold text-eco-emerald">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              Site-Specific Solar Planning
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 hover:text-solar-amber transition-all duration-200 hover:translate-x-1"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 text-solar-amber" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
              Service Areas
            </h3>
            <div className="flex flex-wrap gap-2">
              {SITE_CONFIG.serviceCities.map((city) => (
                <span
                  key={city}
                  className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 text-xs text-slate-300 hover:border-solar-amber/40 hover:text-white transition-colors"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-solar-amber shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-eco-emerald shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="hover:text-solar-amber transition-colors"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-solar-amber shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-solar-amber transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights
            reserved.
          </p>
          <p className="text-solar-amber/80 font-medium">{SITE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
