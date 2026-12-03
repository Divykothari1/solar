"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ClipboardList,
  Compass,
  FileCheck2,
  MessageSquare,
  Wrench,
} from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/solarData";

const ICONS = [
  MessageSquare,
  Compass,
  ClipboardList,
  FileCheck2,
  Wrench,
  CheckCircle2,
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-solar-navy text-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-solar-amber">
            Project Planning &amp; Work Process
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl"
          >
            Our Clear 6-Step Solar Process
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            A structured, transparent workflow so you understand every stage
            before work begins.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = ICONS[idx] || Compass;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm flex flex-col justify-between hover:border-solar-amber/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-solar-amber/15 text-solar-amber border border-solar-amber/30">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-heading text-3xl font-extrabold text-white/15">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-wider text-eco-emerald">
                    {item.duration}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}