import React from "react";
import Link from "next/link";
import { Mail, MapPin, PhoneCall, ShieldCheck, Sun } from "lucide-react";
import { SITE_CONFIG } from "@/data/solarData";

export function Footer() {
  return (
    <footer className="bg-solar-navy text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-solar-amber text-solar-navy">
                <Sun className="h-5 w-5" />
              </div>
              <span className="font-heading text-lg font-extrabold text-white">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Precision-engineered residential, commercial, and industrial
              rooftop solar EPC delivering guaranteed 25-year savings.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-semibold text-eco-emerald">
              <ShieldCheck className="h-4 w-4" />
              MNRE &amp; ISO 9001:2015 Certified
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-solar-amber transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4">
              Service Areas
            </h3>
            <div className="flex flex-wrap gap-2">
              {SITE_CONFIG.serviceCities.map((city) => (
                <span
                  key={city}
                  className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Details */}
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
                  className="hover:text-white"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-solar-amber shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights
            reserved.
          </p>
          <p>Built with Next.js App Router • API-Ready Architecture</p>
        </div>
      </div>
    </footer>
  );
}