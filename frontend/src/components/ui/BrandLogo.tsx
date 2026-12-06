"use client";

import React from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/solarData";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showSubtext?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  variant = "light",
  showSubtext = true,
  size = "md",
}: BrandLogoProps) {
  const isDarkSurface = variant === "dark";

  const iconSizes = {
    sm: "h-9 w-9",
    md: "h-11 w-11",
    lg: "h-12 w-12",
  };

  return (
    <div className="inline-flex items-center gap-3 group select-none">
      {/* Bespoke Solar Photovoltaic + Rising Sun Emblem */}
      <motion.div
        whileHover={{ scale: 1.06, rotate: -2 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 420, damping: 22 }}
        className={`relative flex ${iconSizes[size]} shrink-0 items-center justify-center`}
      >
        {/* Subtle Solar Glow Behind Emblem */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-solar-amber/25 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-full w-full drop-shadow-sm"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={`bgGrad-${variant}`}
              x1="8"
              y1="4"
              x2="56"
              y2="60"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor={isDarkSurface ? "#1A3354" : "#142842"}
              />
              <stop
                offset="100%"
                stopColor={isDarkSurface ? "#0F223B" : "#0B192C"}
              />
            </linearGradient>
            <linearGradient
              id={`sunGrad-${variant}`}
              x1="20"
              y1="12"
              x2="44"
              y2="34"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient
              id={`panelGrad-${variant}`}
              x1="12"
              y1="34"
              x2="52"
              y2="54"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#1E3A5F" />
              <stop offset="100%" stopColor="#0F233D" />
            </linearGradient>
            <linearGradient
              id={`ecoGrad-${variant}`}
              x1="14"
              y1="48"
              x2="50"
              y2="56"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>

          {/* Outer Precision Badge */}
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="16"
            fill={`url(#bgGrad-${variant})`}
            stroke="#F59E0B"
            strokeOpacity={isDarkSurface ? "0.55" : "0.35"}
            strokeWidth="1.6"
          />

          {/* Radiant Halo */}
          <circle cx="32" cy="26" r="14" fill="#F59E0B" fillOpacity="0.16" />

          {/* Sunburst Rays (subtly animated on hover) */}
          <g
            stroke="#FBBF24"
            strokeWidth="2.1"
            strokeLinecap="round"
            className="origin-[32px_26px] transition-transform duration-500 ease-out group-hover:scale-110"
          >
            <line x1="32" y1="8.5" x2="32" y2="12" />
            <line x1="19.6" y1="13.6" x2="22.1" y2="16.1" />
            <line x1="44.4" y1="13.6" x2="41.9" y2="16.1" />
            <line x1="14.5" y1="26" x2="18" y2="26" />
            <line x1="49.5" y1="26" x2="46" y2="26" />
          </g>

          {/* Rising Sun Core */}
          <path
            d="M22 28C22 22.4772 26.4772 18 32 18C37.5228 18 42 22.4772 42 28H22Z"
            fill={`url(#sunGrad-${variant})`}
          />

          {/* Angled Solar PV Panel Array */}
          <path
            d="M13 33.5L19 29H45L51 33.5L47.5 46H16.5L13 33.5Z"
            fill={`url(#panelGrad-${variant})`}
            stroke="#F59E0B"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />

          {/* PV Cell Grid */}
          <line
            x1="15"
            y1="36.5"
            x2="49"
            y2="36.5"
            stroke="#FBBF24"
            strokeOpacity="0.58"
            strokeWidth="1"
          />
          <line
            x1="16.2"
            y1="41.5"
            x2="47.8"
            y2="41.5"
            stroke="#FBBF24"
            strokeOpacity="0.58"
            strokeWidth="1"
          />
          <line
            x1="25.5"
            y1="29.5"
            x2="23.5"
            y2="45.5"
            stroke="#FBBF24"
            strokeOpacity="0.58"
            strokeWidth="1"
          />
          <line
            x1="32"
            y1="29"
            x2="32"
            y2="46"
            stroke="#FBBF24"
            strokeOpacity="0.75"
            strokeWidth="1.15"
          />
          <line
            x1="38.5"
            y1="29.5"
            x2="40.5"
            y2="45.5"
            stroke="#FBBF24"
            strokeOpacity="0.58"
            strokeWidth="1"
          />

          {/* Clean Energy Horizon Arc */}
          <path
            d="M16 50.5C22.5 54 41.5 54 48 50.5"
            stroke={`url(#ecoGrad-${variant})`}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="49" cy="49.5" r="2" fill="#34D399" />
        </svg>
      </motion.div>

      {/* Brand Wordmark */}
      <div className="flex flex-col">
        <span
          className={`font-heading text-base sm:text-lg font-extrabold tracking-tight leading-none ${
            isDarkSurface ? "text-white" : "text-solar-navy"
          }`}
        >
          RAAMESHT{" "}
          <span className="bg-gradient-to-r from-solar-amber via-amber-400 to-solar-amber-hover bg-clip-text text-transparent">
            SOLAR
          </span>
        </span>
        {showSubtext && (
          <span
            className={`mt-1 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] uppercase ${
              isDarkSurface ? "text-slate-400" : "text-slate-500"
            }`}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-eco-emerald" />
            Energy • MNRE Approved EPC
          </span>
        )}
        <span className="sr-only">{SITE_CONFIG.brandName}</span>
      </div>
    </div>
  );
}
