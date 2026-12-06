"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Info, ShieldCheck, Zap } from "lucide-react";
import { SOLUTIONS } from "@/data/solarData";
import { SolutionItem } from "@/types/solar";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FadeInUp,
  MotionActionLink,
  MotionButton,
} from "@/components/ui/MotionPrimitives";

const SOLUTION_IMAGES: Record<string, string> = {
  residential:
    "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=80",
  commercial:
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80",
  hybrid:
    "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1000&q=80",
  amc:
    "https://images.unsplash.com/photo-1595437193398-f24279553f4f?auto=format&fit=crop&w=1000&q=80",
};

export function SolutionsGrid() {
  const [activeTab, setActiveTab] = useState<string>(SOLUTIONS[0].id);
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(
    null
  );

  const currentSol =
    SOLUTIONS.find((s) => s.id === activeTab) || SOLUTIONS[0];

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-eco-emerald/10 border border-eco-emerald/25 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-eco-emerald-dark">
            <Zap className="h-3.5 w-3.5" />
            Tailored Solar Engineering
          </span>
          <h2
            id="solutions-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-solar-navy sm:text-4xl"
          >
            Solar Solutions for Every Roof &amp; Load
          </h2>
          <p className="mt-3 text-slate-600">
            Whether you&apos;re powering a 3BHK home or a 2 MW manufacturing
            facility, we engineer systems built for maximum 25-year yield.
          </p>
        </FadeInUp>

        {/* Spring Animated Tab Bar */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 border border-slate-200/70 sm:grid-cols-4">
          {SOLUTIONS.map((sol) => {
            const isActive = sol.id === activeTab;
            return (
              <button
                key={sol.id}
                type="button"
                onClick={() => setActiveTab(sol.id)}
                className={`relative z-10 rounded-xl px-3 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-slate-600 hover:text-solar-navy"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="solutions-active-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-solar-navy shadow-md"
                  />
                )}
                {sol.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Tab Card with Photo + Specs */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSol.id}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.99 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid gap-8 rounded-2xl border border-slate-200/90 bg-surface p-6 sm:p-10 lg:grid-cols-12 items-start shadow-sm"
          >
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <Badge className="bg-solar-amber/20 text-solar-navy border border-solar-amber/30 hover:bg-solar-amber/25 font-bold">
                {currentSol.badge}
              </Badge>
              <div>
                <h3 className="font-heading text-2xl font-extrabold text-solar-navy sm:text-3xl">
                  {currentSol.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-eco-emerald-dark">
                  {currentSol.subtitle}
                </p>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {currentSol.description}
              </p>

              <ul className="space-y-2.5 pt-1">
                {currentSol.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-eco-emerald" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Ideal Use Cases
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentSol.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <MotionActionLink
                  href="#lead-form"
                  fullWidthOnMobile={false}
                  className="inline-flex items-center justify-center bg-solar-navy text-white hover:bg-solar-navy-light text-sm font-bold rounded-xl px-6 py-3 shadow-md shadow-solar-navy/15 transition-colors"
                >
                  Request Custom Proposal
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </MotionActionLink>

                <MotionButton
                  type="button"
                  onClick={() => setSelectedSolution(currentSol)}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white text-solar-navy hover:border-solar-amber hover:bg-solar-amber/5 h-11 px-5 text-sm font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Info className="mr-2 h-4 w-4 text-solar-amber-hover" />
                  Technical Specs
                </MotionButton>
              </div>
            </div>

            {/* Right Visual Photo + Specs Card */}
            <div className="lg:col-span-5 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-md">
              <div className="group relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={SOLUTION_IMAGES[currentSol.id]}
                  alt={currentSol.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-solar-navy/35 via-transparent to-transparent" />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <ShieldCheck className="h-5 w-5 text-eco-emerald" />
                  <h4 className="font-heading font-bold text-solar-navy">
                    System Specifications
                  </h4>
                </div>

                <dl className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                    <dt className="text-slate-500">Capacity Range</dt>
                    <dd className="font-semibold text-solar-navy text-right">
                      {currentSol.specs.capacityRange}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                    <dt className="text-slate-500">Typical Payback</dt>
                    <dd className="font-semibold text-eco-emerald-dark text-right">
                      {currentSol.specs.paybackPeriod}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                    <dt className="text-slate-500">Warranty</dt>
                    <dd className="font-semibold text-solar-navy text-right">
                      {currentSol.specs.warranty}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Grid Architecture</dt>
                    <dd className="font-semibold text-solar-navy text-right">
                      {currentSol.specs.gridType}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Learn More Technical Specs Dialog */}
        <Dialog
          open={Boolean(selectedSolution)}
          onOpenChange={(open) => !open && setSelectedSolution(null)}
        >
          <DialogContent className="sm:max-w-lg bg-white">
            {selectedSolution && (
              <>
                <DialogHeader>
                  <DialogTitle className="font-heading text-xl font-bold text-solar-navy">
                    {selectedSolution.title}
                  </DialogTitle>
                  <DialogDescription>
                    {selectedSolution.subtitle}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2 text-sm text-slate-600">
                  <p>{selectedSolution.description}</p>
                  <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-2">
                    <p className="font-semibold text-solar-navy">
                      Included Engineering Deliverables:
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-xs">
                      <li>Tier-1 ALMM &amp; MNRE approved solar modules</li>
                      <li>Hot-dip galvanized / anodized aluminum mounting</li>
                      <li>ACDB, DCDB, surge protection &amp; earthing kit</li>
                      <li>Complete DISCOM net-metering &amp; subsidy filing</li>
                    </ul>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
