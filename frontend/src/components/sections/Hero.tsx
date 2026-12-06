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
  Sun,
  TrendingUp,
  Users,
  Zap,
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
      className="relative overflow-hidden bg-gradient-to-b from-[#071222] via-solar-navy to-[#0E223D] text-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24"
    >
      {/* Architectural Solar Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 solar-grid-pattern opacity-65 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_80%)]"
      />

      {/* Radiant Sun Aura Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-4 h-[460px] w-[460px] rounded-full bg-solar-amber/15 blur-3xl animate-solar-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-[380px] w-[380px] rounded-full bg-eco-emerald/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full bg-white/8 text-solar-amber border border-solar-amber/35 px-3.5 py-1.5 text-[10px] sm:text-xs font-bold tracking-wider leading-snug backdrop-blur-sm shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span className="whitespace-normal break-words">
                {SITE_CONFIG.tagline}
              </span>
            </motion.div>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Powering a Brighter Future with{" "}
              <span className="bg-gradient-to-r from-amber-300 via-solar-amber to-orange-400 bg-clip-text text-transparent">
                Smart Rooftop Solar
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
              Based in <strong className="text-white">Vadodara, Gujarat</strong>
              , RAAMESHT SOLAR ENERGY helps homes, housing societies, shops,
              offices, and industrial properties adopt practical solar solutions
              through site-specific planning and clear coordination.
            </p>

            {/* Tactile Spring CTAs with Shimmer & Arrow Motion */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <MotionActionLink
                href="#calculator"
                className="inline-flex w-full sm:w-auto items-center justify-center bg-gradient-to-r from-solar-amber via-amber-400 to-solar-amber text-solar-navy font-extrabold hover:from-amber-400 hover:to-solar-amber h-12.5 px-7 text-sm sm:text-base rounded-xl shadow-lg shadow-solar-amber/25 transition-all"
              >
                <Sun className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                Calculate Your Savings
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </MotionActionLink>

              <MotionActionLink
                href={whatsappUrl}
                external
                className="inline-flex w-full sm:w-auto items-center justify-center border border-eco-emerald/45 bg-eco-emerald/15 text-white hover:bg-eco-emerald/25 hover:border-eco-emerald/70 h-12.5 px-6 text-sm sm:text-base font-semibold rounded-xl backdrop-blur-sm transition-all"
              >
                <MessageCircle className="mr-2 h-4 w-4 text-eco-emerald transition-transform duration-200 group-hover:scale-110" />
                WhatsApp Enquiry
              </MotionActionLink>
            </div>

            {/* Quick Verification Bullets */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-300">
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

          {/* Right Visual Column with Solar Telemetry Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            {/* Top-Right Floating Solar Yield Badge */}
            <div className="hidden sm:flex absolute -top-4 -right-3 z-20 items-center gap-2.5 rounded-2xl border border-solar-amber/35 bg-solar-navy/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md animate-solar-float">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-solar-amber/20 text-solar-amber">
                <Zap className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Avg. Gujarat Yield
                </p>
                <p className="font-heading text-sm font-extrabold text-white flex items-center gap-1">
                  ~120 Units / kW
                  <TrendingUp className="h-3.5 w-3.5 text-eco-emerald" />
                </p>
              </div>
            </div>

            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=85"
                alt="Rooftop solar panel installation by RAAMESHT SOLAR ENERGY"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-solar-navy/90 via-solar-navy/20 to-transparent" />

              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 rounded-xl bg-solar-navy/85 backdrop-blur-md border border-white/15 p-3.5 sm:p-4 flex items-center justify-between gap-2 shadow-lg">
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-solar-amber font-bold">
                    {SITE_CONFIG.shortLocation}
                  </p>
                  <p className="font-heading text-sm sm:text-base font-bold text-white truncate">
                    {SITE_CONFIG.heroSubtitle}
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-eco-emerald/20 border border-eco-emerald/35 px-3 py-1 text-[11px] font-bold text-eco-emerald">
                  <span className="h-1.5 w-1.5 rounded-full bg-eco-emerald animate-pulse" />
                  Site Survey
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Core Service Principles Trust Bar */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 gap-3 sm:gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-4 sm:p-5 backdrop-blur-md md:grid-cols-4 shadow-lg">
          {TRUST_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22 + idx * 0.06 }}
              whileHover={{ y: -3, backgroundColor: "rgba(255,255,255,0.06)" }}
              className="group flex items-center gap-3 rounded-xl px-2.5 py-2 min-w-0 transition-colors"
            >
              <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-solar-amber/15 border border-solar-amber/25 text-solar-amber transition-transform duration-300 group-hover:scale-110 group-hover:bg-solar-amber group-hover:text-solar-navy">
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
