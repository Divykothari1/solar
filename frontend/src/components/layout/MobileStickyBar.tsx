"use client";

import React from "react";
import Link from "next/link";
import { Calculator, MessageCircle, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/data/solarData";

export function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello RAAMESHT SOLAR ENERGY, I want to enquire about rooftop solar."
  )}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-md px-3 py-2 shadow-[0_-4px_20px_rgba(11,25,44,0.08)] lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-solar-navy active:scale-95 transition-transform"
        >
          <PhoneCall className="h-3.5 w-3.5 text-solar-navy" />
          Call
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-eco-emerald py-2.5 text-xs font-bold text-white shadow-xs active:scale-95 transition-transform"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>

        <Link
          href="#calculator"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-solar-amber py-2.5 text-xs font-extrabold text-solar-navy shadow-xs active:scale-95 transition-transform"
        >
          <Calculator className="h-3.5 w-3.5" />
          Estimate
        </Link>
      </div>
    </div>
  );
}