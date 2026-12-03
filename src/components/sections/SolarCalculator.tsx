"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Calculator,
  Factory,
  Home,
  Leaf,
  Lock,
  Sparkles,
  Trees,
} from "lucide-react";
import { PropertyType } from "@/types/solar";
import { calculateSolarROI, formatINR } from "@/lib/solarMath";
import { SITE_CONFIG } from "@/data/solarData";
import { useCalculatorContext } from "@/context/CalculatorContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const PROPERTY_OPTIONS: {
  value: PropertyType;
  label: string;
  icon: React.ReactNode;
  defaultBill: number;
  maxBill: number;
}[] = [
  {
    value: "residential",
    label: "Residential",
    icon: <Home className="h-4 w-4" />,
    defaultBill: 6500,
    maxBill: 50000,
  },
  {
    value: "commercial",
    label: "Commercial",
    icon: <Building2 className="h-4 w-4" />,
    defaultBill: 45000,
    maxBill: 300000,
  },
  {
    value: "industrial",
    label: "Industrial",
    icon: <Factory className="h-4 w-4" />,
    defaultBill: 150000,
    maxBill: 1000000,
  },
];

export function SolarCalculator() {
  const { lockEstimate } = useCalculatorContext();

  const [propertyType, setPropertyType] = useState<PropertyType>("residential");
  const [monthlyBill, setMonthlyBill] = useState<number>(6500);
  const [city, setCity] = useState<string>("Vadodara");
  const [roofAreaSqFt, setRoofAreaSqFt] = useState<number>(600);

  const activeConfig =
    PROPERTY_OPTIONS.find((p) => p.value === propertyType) ||
    PROPERTY_OPTIONS[0];

  const minBill = 1500;
  const clampedBill = Math.min(
    Math.max(monthlyBill, minBill),
    activeConfig.maxBill
  );
  const sliderPercent =
    ((clampedBill - minBill) / (activeConfig.maxBill - minBill)) * 100;

  const handlePropertyChange = (type: PropertyType) => {
    setPropertyType(type);
    const cfg = PROPERTY_OPTIONS.find((p) => p.value === type);
    if (cfg) {
      setMonthlyBill(cfg.defaultBill);
      setRoofAreaSqFt(
        type === "residential" ? 600 : type === "commercial" ? 3500 : 12000
      );
    }
  };

  const result = useMemo(
    () =>
      calculateSolarROI({
        monthlyBill,
        propertyType,
        city,
        roofAreaSqFt,
      }),
    [monthlyBill, propertyType, city, roofAreaSqFt]
  );

  const handleLockEstimate = () => {
    lockEstimate({ monthlyBill, propertyType, city, roofAreaSqFt }, result);
    const formEl = document.getElementById("lead-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-solar-amber/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-solar-navy">
            <Calculator className="h-3.5 w-3.5 text-solar-amber-hover" />
            Interactive ROI Engine
          </span>
          <h2
            id="calculator-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-solar-navy sm:text-4xl"
          >
            Calculate Your Exact Solar Savings
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Adjust your monthly electricity bill and property type to see your
            recommended kW capacity, government subsidy, and 25-year return.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid gap-6 sm:gap-8 lg:grid-cols-12 items-stretch">
          {/* Left Panel: Interactive Controls */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm flex flex-col justify-between">
            <div className="space-y-6 sm:space-y-7">
              {/* Property Type Toggle */}
              <div>
                <label className="block text-sm font-semibold text-solar-navy mb-2.5">
                  1. Select Property Type
                </label>
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                  {PROPERTY_OPTIONS.map((option) => {
                    const isActive = propertyType === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handlePropertyChange(option.value)}
                        className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-xl border px-2 sm:px-3 py-3 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          isActive
                            ? "border-solar-navy bg-solar-navy text-white shadow-sm"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                        }`}
                      >
                        {option.icon}
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Monthly Electricity Bill Slider + Input */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <label
                    htmlFor="bill-input"
                    className="text-sm font-semibold text-solar-navy"
                  >
                    2. Avg. Monthly Electricity Bill
                  </label>
                  <div className="relative w-32 sm:w-36">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">
                      ₹
                    </span>
                    <Input
                      id="bill-input"
                      type="number"
                      min={1000}
                      max={activeConfig.maxBill}
                      step={500}
                      value={monthlyBill}
                      onChange={(e) =>
                        setMonthlyBill(
                          Math.max(1000, Number(e.target.value) || 0)
                        )
                      }
                      className="pl-7 font-heading font-bold text-solar-navy text-right"
                    />
                  </div>
                </div>

                {/* High-Contrast Visible Amber Range Slider */}
                <div className="py-2">
                  <input
                    aria-label="Average monthly electricity bill slider"
                    type="range"
                    min={minBill}
                    max={activeConfig.maxBill}
                    step={propertyType === "residential" ? 500 : 2500}
                    value={clampedBill}
                    onChange={(e) => setMonthlyBill(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(to right, #F59E0B 0%, #F59E0B ${sliderPercent}%, #E2E8F0 ${sliderPercent}%, #E2E8F0 100%)`,
                    }}
                    className="h-2.5 w-full cursor-pointer appearance-none rounded-full accent-solar-amber [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-solar-navy [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-solar-amber [&::-webkit-slider-thumb]:shadow-md"
                  />
                </div>

                <div className="flex justify-between text-xs font-medium text-slate-500 mt-1">
                  <span>₹1,500</span>
                  <span>{formatINR(activeConfig.maxBill)}</span>
                </div>
              </div>

              {/* City & Roof Area Row */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="calc-city"
                    className="block text-sm font-semibold text-solar-navy mb-2"
                  >
                    3. City / Region
                  </label>
                  <select
                    id="calc-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-1 text-sm font-medium text-solar-navy shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {SITE_CONFIG.serviceCities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="roof-area"
                    className="block text-sm font-semibold text-solar-navy mb-2"
                  >
                    4. Shadow-Free Roof (sq. ft.)
                  </label>
                  <Input
                    id="roof-area"
                    type="number"
                    min={100}
                    step={50}
                    value={roofAreaSqFt}
                    onChange={(e) =>
                      setRoofAreaSqFt(
                        Math.max(100, Number(e.target.value) || 0)
                      )
                    }
                    className="h-10 bg-white font-medium"
                  />
                </div>
              </div>
            </div>

            <p className="mt-6 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 text-xs text-slate-600">
              <strong className="text-solar-navy">Engineering Note:</strong> 1
              kW requires ~100 sq. ft. of shadow-free roof area and generates
              ~120 units/month in {city}.
            </p>
          </div>

          {/* Right Panel: Live Output Dashboard */}
          <motion.div
            key={`${propertyType}-${result.recommendedKw}`}
            initial={{ opacity: 0.92 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-6 rounded-2xl bg-solar-navy text-white p-5 sm:p-8 shadow-xl flex flex-col justify-between relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-eco-emerald/15 blur-3xl"
            />

            <div className="relative space-y-5 sm:space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Recommended System Size
                  </p>
                  <p className="mt-1 font-heading text-4xl font-extrabold text-solar-amber">
                    {result.recommendedKw} kW
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Requires ~{result.requiredRoofSqFt.toLocaleString("en-IN")}{" "}
                    sq. ft. roof area
                  </p>
                </div>

                <div className="rounded-xl bg-eco-emerald/15 border border-eco-emerald/30 px-4 py-2.5 text-left sm:text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-eco-emerald">
                    Payback Period
                  </p>
                  <p className="font-heading text-2xl font-extrabold text-white">
                    {result.paybackYears} Years
                  </p>
                </div>
              </div>

              {/* Savings Metrics Grid — 1 col on mobile, 2 cols on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-xl bg-white/5 border border-white/10 p-4 min-w-0">
                  <p className="text-xs text-slate-300">Est. Monthly Savings</p>
                  <p className="mt-1 font-heading text-xl sm:text-2xl font-bold text-white tabular-nums">
                    {formatINR(result.monthlySavings)}
                  </p>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 p-4 min-w-0">
                  <p className="text-xs text-slate-300">25-Year Total Savings</p>
                  <p className="mt-1 font-heading text-xl sm:text-2xl font-bold text-eco-emerald tabular-nums">
                    {formatINR(result.twentyFiveYearSavings)}
                  </p>
                </div>
              </div>

              {/* Subsidy / Tax Benefit Callout */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-eco-emerald/10 border border-eco-emerald/25 px-4 py-3.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Sparkles className="h-5 w-5 text-eco-emerald shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-eco-emerald">
                      {result.benefitLabel}
                    </p>
                    <p className="text-[11px] text-slate-300">
                      Net Est. Investment: {formatINR(result.netCost)}
                    </p>
                  </div>
                </div>
                <span className="font-heading text-lg font-extrabold text-white whitespace-nowrap tabular-nums">
                  - {formatINR(result.estimatedSubsidyOrTaxBenefit)}
                </span>
              </div>

              {/* Environmental Impact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <Leaf className="h-4 w-4 text-eco-emerald shrink-0" />
                  <span>
                    <strong className="text-white">
                      {result.co2OffsetTonsPerYear} Tons
                    </strong>{" "}
                    CO₂ offset / year
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <Trees className="h-4 w-4 text-eco-emerald shrink-0" />
                  <span>
                    Equal to{" "}
                    <strong className="text-white">
                      {result.treesPlantedEquivalent} trees
                    </strong>{" "}
                    planted
                  </span>
                </div>
              </div>
            </div>

            <div className="relative mt-7">
              <Button
                type="button"
                size="lg"
                onClick={handleLockEstimate}
                className="w-full bg-solar-amber text-solar-navy font-extrabold hover:bg-solar-amber-hover h-12 rounded-xl text-sm sm:text-base shadow-lg shadow-solar-amber/20 cursor-pointer"
              >
                <Lock className="mr-2 h-4 w-4 shrink-0" />
                Lock In This {result.recommendedKw} kW Estimate
              </Button>
              <p className="mt-2 text-center text-[11px] text-slate-400">
                Pre-fills your free site survey form with these exact numbers.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}