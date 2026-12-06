"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Leaf, MapPin, Quote, Zap } from "lucide-react";
import { PROJECTS } from "@/data/solarData";
import { PropertyType } from "@/types/solar";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

type FilterType = "all" | PropertyType;

const FILTERS: { value: FilterType; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
];

export function ProjectPortfolio() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-surface solar-grid-pattern-light py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-block rounded-full bg-solar-navy/10 border border-solar-navy/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-solar-navy">
              Verified Installations
            </span>
            <h2
              id="projects-heading"
              className="mt-3 font-heading text-3xl font-extrabold text-solar-navy sm:text-4xl"
            >
              Real Roofs. Real Savings.
            </h2>
            <p className="mt-2 text-slate-600">
              Explore our recent residential, commercial, and industrial solar
              deployments with actual client savings data.
            </p>
          </div>

          {/* Filter Pills with Spring Active Pill */}
          <div className="flex flex-wrap gap-1.5 rounded-full bg-white p-1.5 border border-slate-200 shadow-xs">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`relative z-10 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-slate-600 hover:text-solar-navy"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-solar-navy shadow-sm"
                    />
                  )}
                  {filter.label}
                </button>
              );
            })}
          </div>
        </FadeInUp>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm hover:border-solar-amber/50 hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={project.imageUrl}
                    alt={`${project.title} in ${project.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-solar-navy/40 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="rounded-full bg-solar-navy/90 backdrop-blur-sm px-3 py-1 text-xs font-bold text-white capitalize">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-solar-amber px-3 py-1 text-xs font-extrabold text-solar-navy shadow-sm">
                      {project.capacityLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-solar-amber-hover" />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="mt-1.5 font-heading text-xl font-bold text-solar-navy group-hover:text-solar-amber-hover transition-colors">
                      {project.title}
                    </h3>

                    {/* Key Metrics */}
                    <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3.5">
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-slate-500 flex items-center gap-1">
                          <Zap className="h-3 w-3 text-solar-amber-hover" />
                          Annual Savings
                        </p>
                        <p className="mt-0.5 font-heading text-base font-extrabold text-eco-emerald-dark">
                          {project.annualSavingsLabel}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-slate-500 flex items-center gap-1">
                          <Leaf className="h-3 w-3 text-eco-emerald" />
                          Carbon Offset
                        </p>
                        <p className="mt-0.5 font-heading text-base font-bold text-solar-navy">
                          {project.co2OffsetLabel}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Client Testimonial */}
                  <blockquote className="mt-5 border-t border-slate-100 pt-4">
                    <div className="flex gap-2.5">
                      <Quote className="h-4 w-4 shrink-0 text-solar-amber mt-0.5" />
                      <p className="text-sm italic text-slate-600 leading-relaxed">
                        &ldquo;{project.testimonial.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-2.5 pl-6 text-xs font-semibold text-solar-navy">
                      — {project.testimonial.author},{" "}
                      <span className="font-normal text-slate-500">
                        {project.testimonial.role}
                      </span>
                    </footer>
                  </blockquote>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
