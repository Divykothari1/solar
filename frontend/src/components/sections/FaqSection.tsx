"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/solarData";
import { JsonLd } from "@/components/seo/JsonLd";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="bg-surface solar-grid-pattern-light py-20 lg:py-24"
    >
      <JsonLd data={faqSchema} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center">
          <span className="inline-block rounded-full bg-solar-navy/10 border border-solar-navy/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-solar-navy">
            Got Questions?
          </span>
          <h2
            id="faq-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-solar-navy sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-slate-600">
            Clear answers on government subsidies, net metering, waterproofing,
            and long-term ROI.
          </p>
        </FadeInUp>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`rounded-xl border bg-white shadow-xs overflow-hidden transition-colors duration-200 ${
                  isOpen
                    ? "border-solar-amber/60 shadow-md shadow-solar-amber/5"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-bold text-solar-navy cursor-pointer hover:bg-slate-50/70 transition-colors"
                >
                  <span>{faq.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-solar-amber/20 text-solar-amber-hover"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600 border-t border-slate-100 pt-3">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
