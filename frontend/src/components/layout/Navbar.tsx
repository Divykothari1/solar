"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, PhoneCall, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/solarData";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { MotionActionLink } from "@/components/ui/MotionPrimitives";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "glass-nav py-2.5"
          : "bg-white/95 backdrop-blur-md border-b border-slate-100 py-3.5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Custom Designed Solar Brand Logo */}
        <Link
          href="#hero"
          className="focus:outline-none rounded-xl focus-visible:ring-2 focus-visible:ring-solar-amber"
        >
          <BrandLogo variant="light" size="md" />
        </Link>

        {/* Desktop Navigation with Spring Hover Pill */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden items-center gap-1 lg:flex"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onMouseEnter={() => setHoveredNav(link.href)}
              className="relative px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:text-solar-navy rounded-lg"
            >
              {hoveredNav === link.href && (
                <motion.span
                  layoutId="navbar-hover-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-solar-amber/12 border border-solar-amber/25"
                />
              )}
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-4 lg:flex">
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-sm font-semibold text-solar-navy hover:border-eco-emerald/40 hover:bg-eco-emerald/5 transition-colors"
          >
            <PhoneCall className="h-4 w-4 text-eco-emerald" />
            <span>{SITE_CONFIG.phone}</span>
          </motion.a>

          <MotionActionLink
            href="#lead-form"
            fullWidthOnMobile={false}
            className="inline-flex items-center justify-center bg-gradient-to-r from-solar-amber to-amber-400 text-solar-navy text-sm font-extrabold hover:from-amber-400 hover:to-solar-amber shadow-md shadow-solar-amber/25 rounded-xl px-5 py-2.5 transition-all"
          >
            Get Free Quote
            <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </MotionActionLink>
        </div>

        {/* Mobile Hamburger */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 text-solar-navy hover:bg-slate-100 lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </motion.button>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden"
          >
            <nav className="flex flex-col space-y-1 px-4 py-4">
              {SITE_CONFIG.navLinks.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-xl px-3.5 py-2.5 text-base font-semibold text-slate-700 hover:bg-solar-amber/10 hover:text-solar-navy transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-solar-navy active:scale-[0.98] transition-transform"
                >
                  <PhoneCall className="h-4 w-4 text-eco-emerald" />
                  {SITE_CONFIG.phone}
                </a>
                <Link
                  href="#lead-form"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-solar-shimmer inline-flex w-full items-center justify-center rounded-xl bg-solar-amber py-3 text-sm font-extrabold text-solar-navy hover:bg-solar-amber-hover active:scale-[0.98] transition-all shadow-sm"
                >
                  Get Free Quote
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
