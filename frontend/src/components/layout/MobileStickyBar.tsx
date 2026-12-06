"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calculator, MessageCircle, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/data/solarData";

export function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello RAAMESHT SOLAR ENERGY, I want to enquire about rooftop solar."
  )}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200/90 bg-white/95 backdrop-blur-md px-3 py-2 shadow-[0_-6px_24px_rgba(11,25,44,0.1)] lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <motion.a
          whileTap={{ scale: 0.94 }}
          href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-solar-navy transition-colors hover:bg-slate-100"
        >
          <PhoneCall className="h-3.5 w-3.5 text-solar-navy" />
          Call
        </motion.a>

        <motion.a
          whileTap={{ scale: 0.94 }}
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-solar-shimmer flex items-center justify-center gap-1.5 rounded-xl bg-eco-emerald py-2.5 text-xs font-bold text-white shadow-sm"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </motion.a>

        <motion.div whileTap={{ scale: 0.94 }}>
          <Link
            href="#calculator"
            className="btn-solar-shimmer flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-solar-amber to-amber-400 py-2.5 text-xs font-extrabold text-solar-navy shadow-sm"
          >
            <Calculator className="h-3.5 w-3.5" />
            Estimate
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
