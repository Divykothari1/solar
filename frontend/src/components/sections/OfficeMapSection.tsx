"use client";

import React from "react";
import { MapPin, Clock, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/data/solarData";

const OFFICE_ADDRESS =
  "Sahjanand Landmark, Ajwa Road, Bapod, Vadodara, Gujarat";
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  OFFICE_ADDRESS
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  OFFICE_ADDRESS
)}`;

export function OfficeMapSection() {
  return (
    <section
      id="office-location"
      aria-labelledby="office-location-heading"
      className="bg-surface py-16 sm:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          {/* Left Office Details */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block rounded-full bg-solar-amber/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-solar-navy">
              Visit Our Office
            </span>
            <h2
              id="office-location-heading"
              className="font-heading text-3xl font-extrabold text-solar-navy sm:text-4xl"
            >
              Meet Our Vadodara Solar Team
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Drop by our office to discuss rooftop layouts, subsidy paperwork,
              and component options directly with {SITE_CONFIG.brandName}.
            </p>

            <div className="space-y-4 pt-1">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-eco-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-solar-navy text-sm">
                    Office Address
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {OFFICE_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-eco-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-solar-navy text-sm">
                    Working Hours
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Monday – Saturday, 9:30 AM – 7:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-solar-navy px-5 py-3 text-sm font-bold text-white hover:bg-solar-navy/90 transition-colors"
              >
                Open in Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Embedded Map */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <iframe
                title={`${SITE_CONFIG.brandName} Vadodara Office Location`}
                src={MAP_EMBED_URL}
                className="h-[320px] sm:h-[380px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}