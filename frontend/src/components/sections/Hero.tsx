"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { SITE_CONFIG, TRUST_METRICS } from "@/data/solarData";
import { MotionActionLink } from "@/components/ui/MotionPrimitives";

export function Hero() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello RAAMESHT SOLAR ENERGY, I would like to discuss a rooftop solar enquiry."
  )}`;

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-solar-navy text-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-solar-amber/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-eco-emerald/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <div className="mb-4 inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/10 text-solar-amber border border-solar-amber/30 px-3 py-1.5 text-[10px] sm:text-xs font-semibold tracking-wide leading-snug">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span className="whitespace-normal break-words">
                {SITE_CONFIG.tagline}
              </span>
            </div>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              Powering a Brighter Future with{" "}
              <span className="text-solar-amber">Smart Rooftop Solar</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
              Based in <strong className="text-white">Vadodara, Gujarat</strong>
              , RAAMESHT SOLAR ENERGY helps homes, housing societies, shops,
              offices, and industrial properties adopt practical solar solutions
              through site-specific planning and clear coordination.
            </p>

            {/* Tactile Spring CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MotionActionLink
                href="#calculator"
                className="inline-flex w-full sm:w-auto items-center justify-center bg-solar-amber text-solar-navy font-bold hover:bg-solar-amber-hover h-12 px-6 text-sm sm:text-base rounded-xl shadow-lg shadow-solar-amber/20 transition-colors"
              >
                Calculate Your Savings
                <ArrowRight className="ml-2 h-4 w-4" />
              </MotionActionLink>

              <MotionActionLink
                href={whatsappUrl}
                external
                className="inline-flex w-full sm:w-auto items-center justify-center border border-eco-emerald/40 bg-eco-emerald/15 text-white hover:bg-eco-emerald/25 h-12 px-6 text-sm sm:text-base font-semibold rounded-xl transition-colors"
              >
                <MessageCircle className="mr-2 h-4 w-4 text-eco-emerald" />
                WhatsApp Enquiry
              </MotionActionLink>
            </div>

            {/* Quick Verification Bullets */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-eco-emerald shrink-0" />
                Residential &amp; Societies
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-eco-emerald shrink-0" />
                Commercial &amp; Industrial
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-eco-emerald shrink-0" />
                On-Grid, Hybrid &amp; Off-Grid
              </span>
            </div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=85"
                alt="Rooftop solar panel installation by RAAMESHT SOLAR ENERGY"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-solar-navy/85 via-transparent to-transparent" />

              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 rounded-xl bg-solar-navy/85 backdrop-blur-md border border-white/15 p-3.5 sm:p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-solar-amber font-bold">
                    {SITE_CONFIG.shortLocation}
                  </p>
                  <p className="font-heading text-sm sm:text-base font-bold text-white truncate">
                    {SITE_CONFIG.heroSubtitle}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-eco-emerald/20 px-2.5 py-1 text-[11px] font-bold text-eco-emerald">
                  Site Survey
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Core Service Principles Trust Bar */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 gap-3 sm:gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5 backdrop-blur-sm md:grid-cols-4">
          {TRUST_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              whileHover={{ y: -2 }}
              className="flex items-center gap-3 px-1.5 py-1 min-w-0"
            >
              <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-solar-amber">
                {idx === 0 && <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />}
                {idx === 1 && <Compass className="h-4 w-4 sm:h-5 sm:w-5" />}
                {idx === 2 && <Users className="h-4 w-4 sm:h-5 sm:w-5" />}
                {idx === 3 && <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" />}
              </div>
              <div className="min-w-0">
                <p className="font-heading text-sm sm:text-lg font-extrabold text-white truncate">
                  {metric.value}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                  {metric.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}